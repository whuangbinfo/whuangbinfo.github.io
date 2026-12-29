---
layout: page
title: "CAF Heterogeneity"
permalink: /research/caf-heterogeneity/
---
{% include social-links.html %}
{% include darkmode-toggle.html %}

# Cancer-Associated Fibroblast (CAF) Heterogeneity in Bladder Cancer

## Pre-treatment CAF heterogeneity predicts poor response to neoadjuvant chemotherapy (NAC)

Cancer-associated fibroblasts (CAFs) are a heterogeneous population in the tumour microenvironment and have been shown to contribute to chemoresistance in various cancers.

In MIBC patients treated with NAC, I identified 4 major classes: iCAF, myCAF, Hybrid i/myCAF and DNCAF, and sorted them using αSMA and IL6. More importantly, using computational deconvolution algorithm EPIC on gene expression matrix of a NAC cohort (SWOG), we found that a high proportion of these hybrid CAFs are significantly enriched post-NAC and are associated with worse survival in patients.

This work was published as *"Caspase-1 dependent pyroptosis converts αSMA+ CAFs into collagen-III-high iCAFs to fuel chemoresistant cancer stem cells."* — Gao H., Wong S., Subel E., **Huang Y.-H.**, *et al.* [*(Science Advances 11, eadt8697, 2025)*](https://www.science.org/doi/10.1126/sciadv.adt8697).

![Fig1](/assets/dimplot.png){: style="width:300px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1. Uniform Manifold Approximation and Projection (UMAP) of the CAFs using all 20,000 highly variable genes from the combined dataset.</div>

![Fig2](/assets/dotplot_acta2_il6.png){: style="width:300px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 2. Dotplot showing the expression of ACTA2 and IL6 in each cluster.</div>

![Fig3](/assets/dotplot_markers.png){: style="width:300px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 3. Dotplot showing the expression of markers for iCAFs, myCAFs and DNCAFs.</div>

![Fig4](/assets/hybrid_swog.png){: style="width:200px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 4. EPIC deconvolution on pre- and post-NAC SWOG cohort.</div>

![Fig5](/assets/hybrid_swog_surv.png){: style="width:300px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 5. Survival analysis of Hybrid i/myCAF infiltration in SWOG cohort.</div>

## Pre-Muscle-Invasive CAF Heterogeneity and Niche in Tumour Microenvironment (ongoing)

Approximately 25% of non-muscle invasive bladder cancer (NMIBC) patients progressed in aggressive muscle invasive form (MIBC). This ongoing project aims to characterize the role of CAF in shaping the tumour microenvironment and priming malignant urothelial cells for infiltration into the muscle layer with single-nucleus RNAseq and spatial transcriptomics (10X Genomics Xenium) technology.

![Fig6](/assets/uro_xenium.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Different composition of urothelial cell types in non-progressor (left) and progressor (right). White color indicates muscle layer.</div>

![Fig7](/assets/PNP_trajectories.png){: style="width:300px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Distinct CAF trajectories between non-progressor (top) and progressor (bottom). </div>

![Fig8](/assets/spatial_cci.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Distinct spatial cell-cell interaction niches that could contribute to muscle invasion of urothelial cells.</div>