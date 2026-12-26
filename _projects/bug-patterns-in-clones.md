---
layout: projects
title: Bug Patterns in Java Code Clones
subtitle: An Empirical Analysis
order: 6
years: 2014
image: /images/projects/bug-patterns-in-clones/card.png
tags: [Code Clones, Empirical Study]
summary: >-
  A study of 31 open-source Java projects (1.7 MSLOC) which found that cloned code has 3.7
  times lower defect density than the rest of the code.
team: Hitesh Sajnani, Vaibhav Saini, Cristina V. Lopes
papers:
  - title: "A Comparative Study of Bug Patterns in Java Cloned and Non-cloned Code"
    venue: SCAM 2014
    doi: https://doi.org/10.1109/scam.2014.12
---

## Overview

Code cloning by copy and paste is common in software engineering. It has traditionally been considered harmful, a symptom that some important design abstraction is being ignored, and many studies propose ways to discover, remove and refactor clones. Few, however, empirically investigate how code clones relate to code quality.

We studied 31 open-source Java projects (1.7 MSLOC) to explore the relationship between code clones and the bug patterns reported by FindBugs. We found that:

1. the defect density in cloned code is **3.7 times lower** than in the rest of the code;
2. 66% of the bug patterns associated with clones relate to coding style and practice, the two least problematic FindBugs categories, compared with 49% for non-cloned code; and
3. 75% of the bug patterns in cloned code are duplicated unchanged, while 25% appear in only one of the clones.

In practice, then, cloned code compares favorably with the rest of the code: it has considerably fewer bug patterns, and less serious ones. The study does not explain why, but more qualitative studies suggest that developers copy and paste intentionally and wisely, which may account for these observations. Overall, the results suggest that tool designers should take the practice of code cloning in Java, and possibly in other object-oriented languages, seriously.

## Data for reproducibility

- [FindBugs reports](/files/projects/bug-patterns-in-clones/findbugs-xmls.zip) (XML, 1 MB): FindBugs output for each subject system.
- [Parsed bug reports](/files/projects/bug-patterns-in-clones/findbugs-csv.zip) (CSV, 70 KB): bug-pattern information per method for each project. The delimiter is `~`.
- [Bug patterns merged with clone information](/files/projects/bug-patterns-in-clones/clones-findbugs-merged.zip) (1.6 MB): for each method, its bug patterns and whether it is a clone of another method in the system.
- [Per-project summary](/files/projects/bug-patterns-in-clones/summary.zip) (6 KB): a summary of each project's analysis.
- **Subject systems' source code** (`projects.zip`, 58 MB): to request it, email [{{ site.email }}](mailto:{{ site.email }}).
