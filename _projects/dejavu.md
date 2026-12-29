---
layout: projects
title: DéjàVu
subtitle: A Map of Code Duplicates on GitHub
order: 4
years: 2017
image: /images/projects/dejavu/card.png
tags: [Code Clones, Dataset, Empirical Study]
award: OOPSLA 2017 Distinguished Artifact Award
summary: >-
  An analysis of 428 million files in 4.5 million GitHub projects, which found that 70% of
  the code on GitHub is a clone of previously created files.
team: Cristina V. Lopes, Petr Maj, Pedro Martins, Vaibhav Saini, Di Yang, Jakub Zitny, Hitesh Sajnani, Jan Vitek
collaborators: PRL-PRG, Czech Technical University in Prague
links:
  - label: SourcererCC
    url: https://github.com/Mondego/SourcererCC
  - label: Artifact
    url: https://github.com/PRL-PRG/dejavu-artifact
papers:
  - title: "DéjàVu: A Map of Code Duplicates on GitHub"
    venue: OOPSLA 2017
    doi: https://doi.org/10.1145/3133908
---

## Code cloning is serious and ubiquitous

This work analyzes a corpus of 4.5 million non-fork GitHub projects, containing over 428 million files written in Java, C++, Python and JavaScript. Only 85 million of those files are unique. In other words, **70% of the code on GitHub consists of clones of previously created files.**

We built a map of file clones in all four languages. It is useful for systems built on open-source software and for researchers analyzing large code bases.

## Data

The clone mapping was released as one database dump per language:

| Language | Size |
|----------|------|
| Java | 6.3 GB |
| JavaScript | 54 GB |
| Python | 2.1 GB |
| C++ | 3.7 GB |

A VirtualBox virtual machine with a guided tutorial of the pipeline was also provided (8.7 GB).

The server that hosted these downloads, and the DéjàVu web service, are offline. To request the data, email [{{ site.email }}](mailto:{{ site.email }}).

## Software

The clone mapping was created with [SourcererCC](https://github.com/Mondego/SourcererCC) and the [DéjàVu artifact](https://github.com/PRL-PRG/dejavu-artifact).

## In the press

- [The Morning Paper](https://blog.acolyer.org/2017/11/20/dejavu-a-map-of-code-duplicates-on-github/)
- [Bleeping Computer](https://www.bleepingcomputer.com/news/software/82-percent-of-the-code-on-github-consists-of-clones-of-previously-created-files/)
- [The Register](https://www.theregister.co.uk/2017/11/21/github_duplicate_code/)
- [Slashdot](https://developers.slashdot.org/story/17/11/23/2352233/more-than-half-of-github-is-duplicate-code-researchers-find/)
- [Developpez](https://www.developpez.com/actu/175363/GitHub-des-chercheurs-estiment-que-plus-de-la-moitie-des-codes-ecrits-en-Java-Python-C-Cplusplus-et-JavaScript-sont-dupliques/) (French)
- [OpenNET](https://www.opennet.ru/opennews/art.shtml?num=47596) (Russian)
- [Toutiao](https://www.toutiao.com/a6491879685222302221/) (Chinese)
- [Sohu](http://www.sohu.com/a/206363660_114760) (Chinese)
