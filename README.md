# About The Site
This is the official website of [Mondego Research Group](https://mondego.github.io/) at [University of California, Irvine (UCI)](https://ics.uci.edu/).
<br>
This website is powered by [Jekyll](https://jekyllrb.com/) and some Bootstrap, Bootwatch. The design is adopted from
[Allan Lab](https://github.com/mpa139/allanlab). 

## How to Update Website Contents

The site contains a **[_data](/_data/)** directory to store all its content.
The directory contains several **_.yml_** files to store different types of contents as mentioned below:


* Members & Alumni
* Research Domains & Publications
* Software & Datasets
* Photos

Follow the steps to learn how to add/update each type of content.

* ### Add/Update Members & Alumni
The People page (`_pages/members.md`) has two sections, each driven by a data file.

**Current students** — append to **[members.yml](/_data/members.yml)** and put the photo in `images/group-members/students/`:

``` yml
- name: Jane Doe
  photo: jane-doe.jpg       # square image works best; leave empty to show initials
  role: PhD Student
  start: 2025               # shown as "since 2025"
  homepage: https://...     # clicking the photo/name opens this; leave empty for no link
```

**Alumni** — add to **[alumni.yml](/_data/alumni.yml)** (newest graduates first) and put the photo in `images/group-members/alumni/`.
`degree` decides whether they are listed under PhD or Master's.

``` yml
- name: Jane Doe
  degree: phd               # phd | ms
  photo: jane-doe.jpg
  position: Principal Scientist   # shown as "Principal Scientist @ Google"
  organization: Google
  start: 2019               # years in the lab, shown as "2019 – 2025"
  end: 2025
  linkedin: https://www.linkedin.com/in/...   # leave empty for no link
```

* ### Add/Update Research Domain

To add a Research Domain, it requires to append the following entry in the **[domains.yml](/_data/domains.yml)** file.

```yaml
# serial no
- domain_name: Code Search
  domain_id: code_search
```

* ### Add/Update Publications

To add a publication, it requires to append the following entry at **the top** of **[publications.yml](/_data/publications.yml)** file.

```yaml
  # Mandatory field
- title: "" 
  # Mandatory field. List of all authors, separated by comma 
  authors: 
  # Mandatory field
  # Add the full booktitle as DBLP provides and includes the page numbers and publisher as a single string . 
  # (For journal include volume, page number other information )
  booktitle: 
  # Mandatory field as the (filtering requires year)
  year: 2025
  # Mandatory field. Must include least one domain_id (provided in _data/domains.yml)
  # If the paper falls in multiple research domains, add multiple domain_id separated by 'space'
  # The domain_id must be presented in the domains.yml file before adding into the publications.
  domain_id:
  # Mandatory field, type must be one of these 4 (Journal, Conference, Arxiv, Thesis)
  type:
  # If available, provide the paper pdf link
  pdf:
  # If available, provide Digital Library (DL) url
  url:
  # If available, provide digital object identifier as provided in DBLP  
  doi:
  # If available, provide the paper artifacts link, such as source code GitHub link, or provided dataset link
  code_link:
```

* ### Add/Update Projects

Each project is one Markdown file in **[_projects](/_projects/)**. It gets its own page at `/projects/<file-name>/`
and a card on the Projects page (`_pages/projects.md`). Put images in `images/projects/<project>/` and small
downloadable data files in `files/projects/<project>/`. (Files over 50 MB don't belong in this repository.)

``` yml
---
layout: projects                 # Mandatory
title: SourcererCC               # Mandatory
subtitle: Scaling Type-3 Clone Detection to Large Software Repositories
order: 1                         # position on the Projects page (lowest first)
years: 2014–2016
tags: [Code Clones, Tool]
award: OOPSLA 2017 Distinguished Paper Award   # optional
summary: >-                      # one or two sentences, shown on the card
  A token-based clone detector that ...
team: Hitesh Sajnani, Vaibhav Saini, Cristina V. Lopes
collaborators: Chanchal K. Roy (University of Saskatchewan)   # optional
links:                           # optional buttons under the title
  - label: Source code
    url: https://github.com/Mondego/SourcererCC
papers:                          # optional, listed at the bottom of the page
  - title: "SourcererCC: Scaling Code Clone Detection to Big-Code"
    venue: ICSE 2016
    doi: https://doi.org/10.1145/2884781.2884877   # or url: for non-DOI links
---

## Overview

Page content in Markdown ...
```

* ### Add Photos

To add a new photo, it requires to append the following entry in **[photos.yml](/_data/photos.yml)**.
<br> However, to place the photo in  specific position, make the entry in exact serialization order.

```yaml
# serial no
- title: photo description
  image: photo_file_name.jpg
```

## Hidden notes for Crista

On the People page, clicking a person's years (e.g. "2020 – 2021") opens the message and photos
they sent Crista, after a passphrase. Only encrypted files are published (`assets/n/`), so the
messages stay private even though the site and this repo are public. Contact details are never included.

To rebuild after adding or editing messages (in the `crista-gift` project's `src/students/*.md`):

```
NOTES_PASSPHRASE='the passphrase' python3 _scripts/build-notes.py /path/to/crista-gift/src
```

Use the same passphrase, or Crista's old one stops working. Needs macOS (`sips`), Node, and PyYAML.
