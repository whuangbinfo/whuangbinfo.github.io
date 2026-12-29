---
layout: page
title: "BladdeR Shiny App"
permalink: /research/bladder-shiny/
---
{% include social-links.html %}
{% include darkmode-toggle.html %}

# BladdeR (R Package & Shiny App)

A side-project tool — **BladdeR** — an interactive R/Shiny web application for evaluating bladder-cancer gene signatures and survival correlations across public cohorts.

- It provides a one-liner code for assessing the prognostic value of a gene or gene signature of interest.
- Bladder cancer datasets include TCGA-BLCA/TCGA-KIRC, SWOG (NAC cohort), IMvigor210 (ICI cohort) and Lars et al. cohort (early-staged NMIBC cohort).

Web access for the package: [BladdeR](https://5plabx-winston-huang.shinyapps.io/BladdeR_Shiny/)

## Sample Usage: CASCADE Signature

Enter the signature genes (comma-separated) and a signature name under **Global Parameters**, then choose either analysis mode below.

### Survival Mode

In **Survival Mode**, patients are split into high- and low-signature groups by the signature score (here, Min Cutoff 0.25 and Max Cutoff 0.75 on TCGA-BLCA). The Kaplan–Meier plot shows the two survival curves with a log-rank test annotation; for the CASCADE signature, the high-score group has significantly worse survival (log-rank p < 0.0001).

![BladdeR survival analysis of the CASCADE signature in TCGA-BLCA](/assets/bladder_shiny_cascade_survival.png){: style="width:750px; display:block; margin: 20px auto 0px auto;"}

### Boxplot Mode

In **Boxplot Mode**, the signature score is compared across groups defined by a categorical variable (only columns with > 1 and < 10 unique values are listed). For example, grouping TCGA-BLCA patients by "ajcc_pathologic_stage.diagnoses" shows how the CASCADE score varies with pathologic stage, with pairwise significance annotations.

![BladdeR boxplots of the CASCADE signature score by AJCC pathologic stage](/assets/bladder_shiny_cascade_boxplot.png){: style="width:700px; display:block; margin: 20px auto 0px auto;"}