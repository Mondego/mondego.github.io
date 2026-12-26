---
layout: projects
title: Cloned and Non-cloned Java Methods
subtitle: A Comparative Study of Code Quality
order: 5
years: 2016–2018
image: /images/projects/clone-metrics/card.png
tags: [Code Clones, Empirical Study]
summary: >-
  A statistical comparison of 412,705 cloned and 616,604 non-cloned methods in 3,562 Java
  projects across 27 software quality metrics.
team: Vaibhav Saini, Hitesh Sajnani, Cristina V. Lopes
papers:
  - title: "Cloned and Non-Cloned Java Methods: A Comparative Study"
    venue: Empirical Software Engineering, 2018
    doi: https://doi.org/10.1007/s10664-017-9572-7
  - title: "Comparing Quality Metrics for Cloned and Non Cloned Java Methods: A Large Scale Empirical Study"
    venue: ICSME 2016
    doi: https://doi.org/10.1109/ICSME.2016.94
---

## Overview

Reusing code by copy and paste, with or without modification, is common in software engineering. Cloning has traditionally been considered a bad smell that points to flawed design decisions, and many studies target clone discovery, removal and refactoring. Few, however, empirically compare the quality of cloned code with that of code that has not been cloned.

This statistical study asks whether cloned and non-cloned methods in Java projects differ in quality. The dataset consists of 3,562 open-source Java projects containing 412,705 cloned and 616,604 non-cloned methods. The study uses 27 software metrics as a proxy for quality, covering complexity, modularity and documentation (code comments).

When controlling for size, there was no statistically significant difference between cloned and non-cloned methods for most metrics; only three differed. The main difference was that **cloned methods are on average 18% smaller** than non-cloned methods. A mixed-method analysis offers some insight into why.

## Note on the dataset

The dataset described here differs from the one used in the ICSME 2016 paper. We found and fixed an inconsistency; the fix did not change the study's conclusions, but it reduced the number of methods suitable for analysis.

The dataset was built from two tools: JHawk, to compute metrics, and SourcererCC, to find cloned methods. The two results were joined on the fully qualified method name (FQMN). That join works for methods with a unique FQMN, but overloaded methods share an FQMN and produced duplicate entries, so all overloaded methods were removed. The study previously analyzed 644,830 cloned and 842,052 non-cloned methods; it now reports on 412,705 cloned and 616,604 non-cloned methods.

## Data

- **Study artifacts** (`dataset.zip`, 1.3 GB): the artifacts generated and used in the study.
- **Subject projects** (`projects.zip`, 2.2 GB): the Java projects used to build the dataset.

The server that hosted these downloads is offline. To request the data, email [{{ site.email }}](mailto:{{ site.email }}).
