---
layout: page
title: "In Silico Screening for KMT2A::AFF1"
permalink: /research/kmt2a-aff1/
---
{% include social-links.html %}
{% include darkmode-toggle.html %}

# FusionTarget: In Silico Screening for KMT2A::AFF1

Deep-learning modeling of KMT2A-AFF1 fusion proteins and 3D structure validation using AlphaFold2 and Schrödinger Maestro — originating from my M.Sc. practicum at UTHealth Houston.

This work was published as *"FusionTarget: Computational framework for drug repurposing against modeled fusion protein structures from genomic breakpoints."* — Kumar H\*, Tsang S.V.\*, Lee M.-S.\*, **Huang Y.-H.\***, *et al.* [*(iScience, 2026)*](https://doi.org/10.1016/j.isci.2026.116076) — *\*co-first authorship*

FusionTarget models the KMT2A::AFF1 fusion protein from the genomic breakpoints in a patient's leukemia RNA-seq data, then screens FDA-approved and clinical-candidate drugs against that fusion structure instead of the wild-type partner. Thirteen FDA-approved or clinically advanced drugs came back with high-affinity predictions selective for the fusion, and the top candidate, brigatinib, killed KMT2A::AFF1-positive AML cells at low-nanomolar concentrations while sparing a KMT2A-negative line.

## From genomic breakpoint to a druggable fusion model

![Fig 9B-D](/assets/fig9_bcd.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 9B-D. Arriba fusion detection and in-frame isoforms retaining the AFF1 CHD domain (B, C), and the modeled fusion CHD pocket used as the docking target (D).</div>

Arriba called the KMT2A::AFF1 fusion from the RNA-seq and placed the breakpoints at chr11:118353210 and chr4:88011136, giving three in-frame isoforms (#7, #10, #16). All three retain the AFF1 chromodomain-helicase-DNA-binding (CHD) domain, which recruits the SEC complex and pairs with AFF4 (9C). Superimposing the modeled fusion on the known CHD PDB structure (4GQ6) and plotting per-residue pLDDT confidence showed a well-folded CHD region with a predicted binding pocket inside it, and that pocket became the docking target for the screen (9D).

## The screening design

![Fig 10A](/assets/fig10_a.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 10A. Grid-screen design: top fusion CHD sites (A, C), the known CHD pocket (B), and wild-type AFF1 top sites (D).</div>

The working assumption (10A) is that structure-based targeting of the fusion protein is more accurate than targeting the wild-type protein. The screen ran four grids: A, the top binding sites around the structured CHD of the modeled fusion; B, the reported CHD pocket of the known PDB structure; C, that same pocket scored on the fusion models; D, the top sites of the predicted wild-type AFF1. A drug was interesting only if it bound the fusion CHD pocket (grids A to C) and not the wild-type top sites (D).

## Thirteen repurposing candidates with fusion-over-WT selectivity

![Fig 11A](/assets/fig11_a.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 11A. The thirteen cancer-associated, clinically advanced candidates from the 75-drug screen.</div>

Of the 75 drugs with consistent high fold-change scores, 13 were cancer-associated and FDA-approved or clinically advanced (11A). Seven had prior leukemia trial records (phenylbutyric acid, methotrexate, clofarabine, belinostat, idarubicin, folic acid, levoleucovorin); the rest were untested in AML. Brigatinib, a tyrosine kinase inhibitor trialed in ALK-positive anaplastic large-cell lymphoma, scored -3.8 against the fusion CHD pocket and 0.0 against wild-type AFF1 (A/D = ∞), the only candidate predicted to bind the fusion pocket with no wild-type affinity.

## Brigatinib kills KMT2A::AFF1-positive cells

![Fig 11H](/assets/fig11_h.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 11H. Brigatinib viability curves in KMT2A::AFF1-positive lines versus the KMT2A-negative K562 line.</div>

In Sanger-confirmed KMT2A::AFF1-positive lines, brigatinib slowed proliferation with IC50 of 77.39 nM in MV4-11 and 138.1 nM in RS4-11, while the KMT2A-negative K562 line kept growing (11H). Pinometostat, the FDA-approved DOT1L inhibitor used for KMT2A-rearranged ALL, was cytotoxic only to MV4-11. Everolimus, the mTOR-inhibitor negative control, needed more than ten-fold higher concentrations for the same effect.

## What this means

Brigatinib had never been tested in AML, but docking against the modeled fusion predicted it would occupy the fusion's CHD pocket and leave wild-type AFF1 alone, and the viability assays held up. That makes it a concrete repurposing candidate for KMT2A::AFF1-driven AML, and the case only works because the target came from the fusion model: the CHD pocket brigatinib binds is the fusion's, not the wild-type protein's.