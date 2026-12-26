---
layout: projects
title: STRAT
subtitle: A Transformer Architecture that Separates Data from Control
order: 0
recent: true
years: 2026
image: /images/projects/strat/card.png
tags: [Neurosymbolic AI, Model Architecture]
summary: >-
  STRAT keeps values and the types that control them in separate subspaces. Trained from 10 base
  examples per dataset, it beats a Transformer by 26 points in mean accuracy across 11 datasets.
team: Cristina V. Lopes, Yuangang Li, Alberto Krone-Martins, Iris Ma, Md Rakib Hossain Misu
collaborators: Justin Tian Jin Chen (University of California, Davis)
links:
  - label: Paper (arXiv)
    url: https://arxiv.org/abs/2609.32927
  - label: Project site
    url: https://strat-paper.vercel.app/
  - label: OpenReview
    url: https://openreview.net/forum?id=kNE7WNxuZK
  - label: Source code
    url: https://github.com/Mondego/strat
papers:
  - title: "The Geometry of Logic: Stratification Induces Semantic Structure and Robust Reasoning"
    venue: ICLR 2027
    url: https://arxiv.org/abs/2609.32927
---

## Overview

Transformers can struggle to learn rules that generalize. One cause is that numerical values leak into the computation that decides what to do with them.

STRAT (STratified Registers And Types) splits the model's embedding space into two orthogonal subspaces: Data for values, and Type for control. Attention reads and updates only Type, and a gate driven by Type controls every update of Data.

![The STRAT block on the example 12 + 3 − 5: Type drives attention and the gate, and the gated transform is added back to Data](/images/projects/strat/architecture.png)

## Findings

- **Logic appears as geometry.** When the types are learned, plus and minus settle into opposite directions, and items to ignore collapse into one shared cluster.
- **Accurate with little data.** With 10 base training examples per dataset, STRAT's mean accuracy across 11 datasets is 93.5%, against 67.5% for a Transformer.
- **Robust to distribution shift.** STRAT loses 2.39 points of mean accuracy, against 11.75 for the Transformer.

![Accuracy of STRAT and a Transformer on 11 datasets, in distribution (ID) and under distribution shift (OOD)](/images/projects/strat/results.png)
