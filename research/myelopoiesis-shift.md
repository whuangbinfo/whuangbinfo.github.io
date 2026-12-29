---
layout: page
title: "Myelopoiesis Shift"
permalink: /research/myelopoiesis-shift/
---
{% include social-links.html %}
{% include darkmode-toggle.html %}

# Chemotherapy-Induced Pyroptosis Skews Myelopoiesis

In muscle-invasive bladder cancer, chemotherapy can trigger a programmed, inflammatory death in the tumor cells themselves. This form of cell death, pyroptosis, is driven by epithelial caspase-1 (epiCaspase-1), and the inflammation it sets off recruits neutrophils and tracks with chemoresistance and worse patient outcomes.

- Developed a **caspase-1-driven pyroptosis gene signature (CASCADE)** via Cox proportional hazards modelling, for predicting treatment response in bladder cancer.
- Validated intratumoral lymphocyte-to-neutrophil spatial niches using **10x Xenium** spatial transcriptomics.
- This work resulted in an internal patent filing (**CASCADE**, Houston Methodist Research Institute #DISC2025014).

This work was published as *"Chemotherapy-induced caspase-1 dependent pyroptosis in cancer cells remotely skews myelopoiesis to drive pro-tumorigenic systemic neutrophil-dominant inflammation."* — Wong S.Q.\*, Hayashi K.\*, Subel E.\*, Gao H., **Huang Y.-H.**, *et al.* *Nature Communications* (2026).

## The inflammasome axis shows up in chemoresistant tumors

Gene-set enrichment analysis (GSEA) of bulk RNA from patients before and after chemotherapy (GSE48277), and of gemcitabine-treated versus untreated T24 bladder cancer cells, both ranked the NOD-like receptor signaling pathway (hsa04621) among the top enriched signatures in the resistant or post-treatment state. A heatmap of 12 pyroptosis- and inflammasome-related genes showed the same axis turning on after treatment.

![Figure 1a-c](/assets/fig1_abc.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1a-c. GSEA of the NOD-like receptor pathway in post- versus pre-chemotherapy tumors (a) and in gemcitabine- versus vehicle-treated T24 cells (b), with a heatmap of pyroptosis-related genes (c).</div>

## Deriving the CASCADE signature

The authors built CASCADE (Chemotherapy-Activated Signaling reflecting Caspase-1 Associated Death Effect) from genes that differed between pyroptotic (LPS/nigericin) and vehicle-treated cells, then narrowed it with Cox proportional-hazard regression on overall survival in a training cohort (GSE87304), ending with 61 genes. Patients with high CASCADE expression did worse in TCGA bladder cancer and, separately, in the breast cancer cohort GSE25066. Spatial profiling (10x Xenium) of one responder and one non-responder showed the non-responder tumor packed with CASCADE-high epithelial cells while the responder was mostly CASCADE-low.

![Figure 1m-o](/assets/fig1_mnop.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1m-o. How the signature was derived (m) and Kaplan-Meier survival for high versus low CASCADE in TCGA-BLCA (n) and GSE25066 (o).</div>

![Figure 1p](/assets/fig1_p.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1p. Xenium images with CASCADE-high (red) epithelium enriched in the non-responder.</div>

## Neutrophils track the signature

CIBERSORTx deconvolution of TCGA-BLCA found higher neutrophil scores in CASCADE-high tumors than in CASCADE-low tumors, connecting the pyroptosis signature to a neutrophil-rich, inflammatory tumor microenvironment of the kind that goes with chemoresistance and weak anti-tumor immunity.

![Figure 1s](/assets/fig1_s.png){: style="width:250px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1s. CIBERSORTx neutrophil signature score is higher in CASCADE-high than CASCADE-low TCGA-BLCA tumors.</div>

## What this means

Chemo-induced epiCaspase-1 pyroptosis leaves a neutrophil-rich, immunomodulatory tumor behind rather than a clean kill, and that state (CASCADE-high) tracks chemoresistance and poor survival. Targeting epiCaspase-1, the NLRP3-GSDMD axis, or neutrophil recruitment may turn a pro-tumor inflammatory response into an anti-tumor one.