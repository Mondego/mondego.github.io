# Hidden notes for Crista

On the People page, clicking a person's years (e.g. "2020 – 2021") opens the message and photos
they sent Crista, after a passphrase. Only encrypted files are published (`assets/n/`), so the
messages stay private even though the site and this repo are public. Contact details are never included.

To rebuild after adding or editing messages (in the `crista-gift` project's `src/students/*.md`):

```
NOTES_PASSPHRASE='the passphrase' python3 _scripts/build-notes.py /path/to/crista-gift/src
```

Use the same passphrase, or Crista's old one stops working. Needs macOS (`sips`), Node, and PyYAML.
