---
layout: projects
title: RAGMan
subtitle: AI Tutors and Assistants that Answer from Your Own Documents
order: 0.7
recent: true
years: 2023
image: /images/projects/ragman/card.png
tags: [RAG, Education, Healthcare, Tool]
summary: >-
  An open source framework for AI tutors and assistants. It has run homework tutors in a course of 455
  students and an assistant that answers medical questions about a rare birth defect.
team: Iris Ma, Vanessa Klotzman, Alberto Krone-Martins, Cristina V. Lopes
collaborators: John Schomberg, Yostina S. Armanyous, Danielle Linden, Andreina Giron, Peter Yu, Hira Ahmad, Laura F. Goodman, Mustafa Kabeer, Yigit Guner (CDH assistant)
links:
  - label: Backend code
    url: https://github.com/irisma00/ragman-backend
  - label: Frontend code
    url: https://github.com/Mondego/ragman-frontend
  - label: AI tutor paper
    url: https://doi.org/10.1145/3649165.3690094
  - label: CDH paper
    url: https://doi.org/10.1007/978-3-031-88346-0_3
papers:
  - title: "Integrating AI Tutors in a Programming Course"
    venue: SIGCSE Virtual 2024
    url: https://doi.org/10.1145/3649165.3690094
  - title: "Development of a CDH-Specific Conversational Assistant Using RAG"
    venue: IPLDSC 2025
    url: https://doi.org/10.1007/978-3-031-88346-0_3
---

## Overview

RAGMan runs chat assistants that answer from a chosen set of documents. For each question, it finds the relevant passages and gives them to a language model along with strict instructions (retrieval-augmented generation, RAG). One server can run many assistants.

![RAGMan architecture: the user talks to the frontend, which calls the backend, which calls the language model](/images/projects/ragman/architecture.png)

## AI tutors for a programming course

Five homework tutors were an optional resource in an introductory programming course with 455 students. They help with the homework without giving the solution.

- About half of the students used the tutors.
- For questions within the intended scope, 98% of the answers were accurate.
- Of the students who used the tutors, 78% said they helped their learning.

## An assistant for congenital diaphragmatic hernia (CDH)

This assistant answers questions about CDH, a rare birth defect, from medical papers. Adding 770 papers to the first 230 made it much more accurate:

| Correct answers | 230 papers | 1,000 papers |
|---|---|---|
| Internal evaluation | 19 of 100 | 91 of 100 |
| Evaluation by healthcare professionals | 67 of 258 | 224 of 258 |
