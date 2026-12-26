---
layout: projects
title: SourcererCC
subtitle: Scaling Type-3 Clone Detection to Large Software Repositories
order: 1
years: 2014–2016
image: /images/projects/sourcerercc/card.png
tags: [Code Clones, Tool]
summary: >-
  A token-based clone detector that finds Type-1, Type-2 and Type-3 clones and
  scales to inter-project repositories of 250 million lines of code on a standard workstation.
team: Hitesh Sajnani, Vaibhav Saini, Cristina V. Lopes
collaborators: Jeffrey Svajlenko and Chanchal K. Roy (University of Saskatchewan)
links:
  - label: Source code
    url: https://github.com/Mondego/SourcererCC
papers:
  - title: "SourcererCC: Scaling Code Clone Detection to Big-Code"
    venue: ICSE 2016
    doi: https://doi.org/10.1145/2884781.2884877
  - title: "SourcererCC and SourcererCC-I: Tools to Detect Clones in Batch Mode and During Software Development"
    venue: ICSE 2016 Companion
    doi: https://doi.org/10.1145/2889160.2889165
  - title: "SourcererCC: Scalable and Accurate Clone Detection"
    venue: Code Clone Analysis (Springer), 2021
    doi: https://doi.org/10.1007/978-981-16-1927-4_4
---

## Overview

Large source-code repositories have opened up many applications for clone detection. Yet, despite a decade of active research, few clone detectors scale to large repositories, especially for near-miss clones, where the copied code has been substantially edited.

SourcererCC is a token-based clone detector that targets the first three clone types. It uses an optimized inverted index to quickly query the potential clones of a given code block. Filtering heuristics based on token ordering greatly reduce the size of the index, the number of code-block comparisons needed to detect clones, and the number of token comparisons needed to judge a potential clone.

We evaluated SourcererCC's scalability, execution time, recall and precision against four publicly available, state-of-the-art tools. To measure recall we used two benchmarks: BigCloneBench, an exhaustive benchmark of real clones, and a mutation/injection-based framework of thousands of fine-grained artificial clones. SourcererCC has both high recall and high precision, and it scales to a large inter-project repository (250 MLOC) on a standard workstation.

## Using the tool

The source code and up-to-date instructions for running SourcererCC are on [GitHub](https://github.com/Mondego/SourcererCC).

**SourcererCC-I** is an interactive version of the tool integrated into the Eclipse IDE. It helps developers find clones instantly during development and maintenance.

## Precision data

We randomly selected 390 of the clone pairs detected by SourcererCC for manual inspection. This sample is statistically significant at a 95% confidence level with a ±5% confidence interval. The validation was split across three clone experts, so that no single judge's subjectivity could sway the whole measurement. The judges found 355 true positives and 35 false positives, a precision of **91%**.

| Reviewer | True positives | False positives |
|----------|----------------|-----------------|
| Judge 1  | [TP-1.txt](/files/projects/sourcerercc/precision/TP-1.txt) | [FP-1.txt](/files/projects/sourcerercc/precision/FP-1.txt) |
| Judge 2  | [TP-2.txt](/files/projects/sourcerercc/precision/TP-2.txt) | [FP-2.txt](/files/projects/sourcerercc/precision/FP-2.txt) |
| Judge 3  | [TP-3.txt](/files/projects/sourcerercc/precision/TP-3.txt) | [FP-3.txt](/files/projects/sourcerercc/precision/FP-3.txt) |

## Effectiveness of the filtering heuristics

The filtering heuristics were evaluated on 35 popular open-source Apache Java projects of varied size and domain: search and database systems, servers, distributed systems, machine learning and NLP libraries, network systems, and more.

The table below lists each project's size and number of methods: the total, the methods left after removing those under 25 tokens, and the methods that are not exact duplicates (unique). It also reports the time taken, the number of candidates compared and the number of tokens compared under three settings: **Naive** (no filtering), **Prefix** (sub-block filtering) and **Pos** (sub-block plus token-position filtering).

![Table of the 35 Apache subject systems with time taken, candidates compared and tokens compared under each filtering setting](/images/projects/sourcerercc/filtering-table.png)

In the charts below, the horizontal axis shows the 35 subject systems sorted by number of methods (smallest on the left). Black circles show no filtering, red triangles show sub-block filtering only, and green plus marks show sub-block and token-position filtering together.

![Charts comparing time, candidates and token comparisons with and without filtering across the 35 subject systems](/images/projects/sourcerercc/filtering-charts.png)
