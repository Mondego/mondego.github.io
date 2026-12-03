#!/usr/bin/env python3
"""Build the encrypted student notes for Crista (hidden entrance on the People page).

Clicking a person's years on the People page asks for a passphrase, then shows the
message and photos they sent Crista. Only encrypted files are published, so the
messages stay private even though the site and the repo are public.

Usage (macOS; uses `sips` to resize photos and `node` for AES-GCM; needs PyYAML):
    NOTES_PASSPHRASE='...' python3 _scripts/build-notes.py /path/to/crista-gift/src

Reads   <gift>/students/*.md   (front matter: name, message, photos; body = longer note)
Writes  assets/n/index.json + assets/n/*.bin   (everything in assets/n/ is replaced)

Never published: contact_email, contact_phone, location, or any other front-matter field.
Encryption: PBKDF2-SHA256 (600k iterations) -> AES-256-GCM; js/notes.js decrypts in the browser.
"""
import base64
import hashlib
import json
import os
import re
import secrets
import shutil
import subprocess
import sys
import tempfile

import yaml

ITERATIONS = 600_000
MAX_PHOTO_PX = 1400
PLACEHOLDER = re.compile(r"^\s*\*?\(.*will go here|^\s*Optional longer note", re.I)

NODE_GCM = """
const c = require("crypto"), chunks = [];
process.stdin.on("data", d => chunks.push(d)).on("end", () => {
  const x = c.createCipheriv("aes-256-gcm", Buffer.from(process.env.K, "hex"), Buffer.from(process.env.IV, "hex"));
  process.stdout.write(Buffer.concat([x.update(Buffer.concat(chunks)), x.final(), x.getAuthTag()]));
});
"""

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, "assets", "n")


def slugify(name):
    return re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", name.lower()))


def paragraphs(text):
    """Split into paragraphs. Hard-wrapped paragraphs (all lines <= 90 chars) are re-flowed,
    keeping a break after a short line (e.g. a sign-off); other line breaks are kept."""
    text = re.sub(r"\s*\|\s*$", "", (text or "").strip())
    out = []
    for para in re.split(r"\n\s*\n", text):
        lines = [l.strip() for l in para.split("\n") if l.strip()]
        if not lines:
            continue
        if all(len(l) <= 90 for l in lines):
            s = lines[0]
            for prev, l in zip(lines, lines[1:]):
                s += ("\n" if len(prev) < 50 else " ") + l
            out.append(s)
        else:
            out.append("\n".join(lines))
    return out


def find_file(gift, src):
    path = os.path.join(gift, src.lstrip("/"))
    if os.path.isfile(path):
        return path
    d, base = os.path.split(path)
    if os.path.isdir(d):
        for f in os.listdir(d):
            if f.lower() == base.lower():
                return os.path.join(d, f)
    return None


def photo_data_uri(path, tmp):
    out = os.path.join(tmp, secrets.token_hex(6) + ".jpg")
    subprocess.run(["sips", "-Z", str(MAX_PHOTO_PX), "-s", "format", "jpeg",
                    "-s", "formatOptions", "82", path, "--out", out],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with open(out, "rb") as f:
        return "data:image/jpeg;base64," + base64.b64encode(f.read()).decode()


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: NOTES_PASSPHRASE=... python3 _scripts/build-notes.py /path/to/crista-gift/src")
    gift = sys.argv[1]
    passphrase = os.environ.get("NOTES_PASSPHRASE", "")
    if len(passphrase) < 16:
        sys.exit("Set NOTES_PASSPHRASE (at least 16 characters).")

    people = set()
    for f in ("_data/alumni.yml", "_data/members.yml"):
        with open(os.path.join(REPO, f)) as fh:
            people |= {slugify(m["name"]) for m in yaml.safe_load(fh)}

    salt = secrets.token_bytes(16)
    salt_b64 = base64.b64encode(salt).decode()
    key = hashlib.pbkdf2_hmac("sha256", passphrase.encode(), salt, ITERATIONS, 32)

    def encrypt(data):
        """AES-256-GCM via node (no native Python crypto needed). Output: iv | ciphertext | tag,
        the layout WebCrypto expects."""
        iv = secrets.token_bytes(12)
        res = subprocess.run(["node", "-e", NODE_GCM], input=data, capture_output=True, check=True,
                             env={**os.environ, "K": key.hex(), "IV": iv.hex()})
        return iv + res.stdout

    def file_id(slug):  # opaque, so the repo doesn't reveal who wrote a note
        return hashlib.sha256(f"{salt_b64}:{slug}".encode()).hexdigest()[:20]

    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    ids = []

    with tempfile.TemporaryDirectory() as tmp:
        sdir = os.path.join(gift, "students")
        for fname in sorted(os.listdir(sdir)):
            if not fname.endswith(".md"):
                continue
            with open(os.path.join(sdir, fname)) as fh:
                text = fh.read()
            m = re.match(r"\A---\n(.*?)\n---\s*\n?(.*)\Z", text, re.S)
            if not m:
                continue
            fm = yaml.safe_load(m.group(1)) or {}
            body = re.sub(r"<!--.*?-->", "", m.group(2), flags=re.S)
            name = str(fm.get("name") or "").strip()

            msg = str(fm.get("message") or "")
            if PLACEHOLDER.search(msg):
                msg = ""
            vm = re.search(r'<source[^>]+src="([^"]+)"', body)
            note = re.sub(r"<video.*?</video>", "", body, flags=re.S).strip()
            if PLACEHOLDER.search(note):
                note = ""

            paras = paragraphs(msg) + paragraphs(note)
            if not paras and not vm:
                continue
            slug = slugify(name)
            if slug not in people:
                print(f"SKIP {fname}: '{name}' is not on the People page", file=sys.stderr)
                continue

            srcs = [(str(p.get("src") or "").strip(), p.get("caption")) for p in (fm.get("photos") or [])]
            if not srcs and str(fm.get("photo") or "").strip():
                srcs = [(str(fm["photo"]).strip(), fm.get("photo_caption"))]
            elif srcs and not srcs[0][1] and fm.get("photo_caption"):
                srcs[0] = (srcs[0][0], fm["photo_caption"])  # caption written for the main photo
            photos, seen = [], set()
            for src, cap in srcs:
                path = find_file(gift, src)
                if not path:
                    print(f"  {name}: missing photo {src}", file=sys.stderr)
                    continue
                if path.lower() in seen:
                    continue
                seen.add(path.lower())
                photos.append({"src": photo_data_uri(path, tmp), "caption": str(cap or "").strip()})

            payload = {"name": name, "paragraphs": paras, "photos": photos}
            if vm:
                vpath = find_file(gift, vm.group(1))
                if vpath:
                    vid = secrets.token_hex(10) + ".bin"
                    with open(vpath, "rb") as fh, open(os.path.join(OUT, vid), "wb") as out:
                        out.write(encrypt(fh.read()))
                    payload["video"] = {"file": vid, "type": "video/mp4"}

            fid = file_id(slug)
            with open(os.path.join(OUT, fid + ".bin"), "wb") as out:
                out.write(encrypt(json.dumps(payload).encode()))
            ids.append(fid)
            print(f"{name}: {len(paras)} paragraph(s), {len(photos)} photo(s)"
                  + (", video" if "video" in payload else ""))

    index = {"v": 1, "salt": salt_b64, "iter": ITERATIONS,
             "check": base64.b64encode(encrypt(b"mondego")).decode(), "ids": sorted(ids)}
    with open(os.path.join(OUT, "index.json"), "w") as fh:
        json.dump(index, fh)
    print(f"Wrote {len(ids)} notes to {OUT}")


if __name__ == "__main__":
    main()
