---
layout: page
title: "NHE6 in MM"
permalink: /research/nhe6-mm/
---
{% include social-links.html %}
{% include darkmode-toggle.html %}

# NHE6: an endosomal pH gate that keeps multiple myeloma alive under proteasome inhibition

This work was published as *"NHE6-driven endosome-autophagy axis confers proteasome inhibitor resistance in multiple myeloma."* — Chen L\*, Cheng F\*, **Huang Y.-H.\***, *et al.* [*(Drug Resistance Updates, 2026)*](https://doi.org/10.1016/j.drup.2026.101436) — *\*co-first authorship*

Proteasome inhibitors (bortezomib, carfilzomib) rewrote the treatment landscape for multiple myeloma (MM), but resistance is nearly universal at relapse. Myeloma cells are unusually dependent on the ubiquitin–proteasome system because they drown in misfolded immunoglobulin, so when that system is blocked they lean on a backup: autophagy. The question this paper asks is what upstream signal lets myeloma cells keep autophagy running under proteasome stress. The answer turns out to be an endosomal sodium/proton exchanger, **NHE6 (SLC9A6)**, that the authors identify by mining myeloma transcriptomic datasets and then validate from patient biopsies through mouse xenografts.

## NHE6 is overexpressed in MM and rises as patients become PI-resistant

The starting point is expression, not mechanism. Across independent myeloma datasets the authors flag SLC9A6 as a gene whose expression tracks with disease and with drug response. In normal plasma cells from healthy donors, primary MM cells from newly diagnosed patients, and MM cell lines, SLC9A6 mRNA is markedly higher in the myeloma samples (Fig. 1a). The same picture holds at the protein level: immunohistochemistry of bone marrow biopsies shows strong NHE6 staining in MM patient marrow compared with normal marrow (Fig. 1c).

![Fig 1a](/assets/fig1_a.png){: style="width:500px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1a. SLC9A6 mRNA across normal plasma cells (NPC, n=4), primary MM cells (PtMM, n=9), and MM cell lines (MMCL, n=5). Each dot is an independent sample.</div>

![Fig 1c](/assets/fig1_c.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1c. NHE6 immunohistochemistry in normal bone marrow versus MM patient bone marrow. Scale bar, 50 µm.</div>

The expression difference is not confined to the diagnosis. Comparing samples from the same patients before treatment and at the time of PI resistance, SLC9A6 is significantly higher in resistant disease (Fig. 1d–f, top). The same holds in vitro: BTZ-resistant and CFZ-resistant RPMI8226 derivatives show elevated SLC9A6 mRNA and NHE6 protein relative to parental cells (Fig. 1d–f, bottom). In the CoMMpass dataset, high SLC9A6 expression associates with poorer response to PI-based therapy and with shorter progression-free and overall survival. NHE6 is therefore not just a marker of myeloma — it is a marker of the cells that will not stay sensitive to proteasome inhibitors.

![Fig 1d-f](/assets/fig1_d_f.png){: style="width:900px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 1d-f. (d) SLC9A6 expression across NPC, MGUS plasma cells, MM, and MM cell lines (Zhan dataset, GSE2658). (e) Paired SLC9A6 mRNA in parental versus BTZ- and CFZ-resistant MM (GSE52369/GSE62237, n=6 pairs). (f) NHE6 protein (upper) and SLC9A6 mRNA (lower) in parental, BTZ-resistant, and CFZ-resistant RPMI8226 cells.</div>

## Deleting NHE6 makes myeloma cells vulnerable to PI therapy

If NHE6 drives resistance, removing it should restore drug sensitivity. The authors ablate NHE6 with CRISPR-Cas9 across a panel of MM cell lines and confirm knockdown by immunoblot. NHE6 knockout cells show markedly reduced viability and increased apoptosis when treated with BTZ or CFZ, while knockout alone (no drug) barely affects survival — the phenotype is specific to proteasome inhibition, not general growth.

The in vivo test uses a clean design (Fig. 2f): NSG mice are intravenously inoculated with luciferase-labeled MM.1S or ARP-1 cells stably expressing a control sgRNA or an SLC9A6 sgRNA, and three weeks later treated with BTZ or vehicle. Bioluminescence imaging shows that BTZ shrinks tumors in control mice, but the reduction is substantially greater in NHE6-knockout mice (Fig. 2g). Consistently, NHE6-knockout mice live significantly longer after BTZ treatment, in both the MM.1S and ARP-1 models (Fig. 2j). Genetic loss of a single endosomal exchanger is enough to resensitize myeloma to proteasome inhibition in a living animal.

![Fig 2f](/assets/fig2_f.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 2f. Experimental scheme: NSG mice inoculated IV with sgCtrl or sgSLC9A6 MM cells, then treated with BTZ or vehicle, with serial imaging and sample collection.</div>

![Fig 2g](/assets/fig2_g.png){: style="width:800px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 2g. Bioluminescent images of MM.1S-bearing mice over time, comparing vehicle vs BTZ in sgCtrl and sgSLC9A6 groups.</div>

![Fig 2j](/assets/fig2_j.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 2j. Kaplan–Meier survival of mice bearing MM.1S (top) or ARP-1 (bottom) cells after BTZ treatment; sgSLC9A6 cells prolong survival.</div>

## The mechanism runs through autophagy

To find out how NHE6 does this, the authors profile the transcriptome of NHE6-knockout versus control ARP-1 cells and run pathway enrichment. Autophagy- and endosome-related signatures — chaperone-mediated autophagy, clathrin-mediated endocytosis, negative regulation of autophagy — rank among the most strongly enriched terms (Fig. 3a), pointing the mechanism toward the autophagy machinery.

Autophagy is a plausible escape hatch: when the proteasome is blocked, cells route damaged proteins to the lysosome instead, and pharmacologic autophagy inhibition has been tried in myeloma with mixed clinical success. The authors confirm that NHE6 sustains autophagic flux. In control cells, autophagy proceeds; in NHE6-knockout cells, LC3B-II and the cargo receptor p62 accumulate, and acridine orange staining shows fewer acidic vesicles — the signature of a flux that is initiated but not completed (Fig. 3c). Critically, adding the lysosomal inhibitor bafilomycin A1 produces comparable LC3B-II/p62 accumulation in both control and knockout cells, meaning NHE6 loss causes a partial, not complete, block. This matches the idea that NHE6 sits upstream of autophagy, keeping the pathway competent rather than running it directly.

![Fig 3a](/assets/fig3_a.png){: style="width:750px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 3a. Pathway enrichment (normalized enrichment scores) from bulk RNA-seq of sgCtrl vs sgSLC9A6 ARP-1 cells. Autophagy- and endosome-related pathways rank near the top.</div>

![Fig 3c](/assets/fig3_c.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 3c. Immunoblotting for NHE6, p62, and LC3B-I/II in ARP-1 and MM.1S cells (± bafilomycin A1). LC3B-II and p62 accumulate in NHE6-knockout cells, indicating impaired autophagic flux.</div>

## NHE6 keeps early endosomes alkaline so they can mature

The next question is why losing a sodium/proton exchanger should touch autophagy at all. NHE6 localizes to early endosomes, and the authors confirm this in myeloma cells by sucrose-gradient subcellular fractionation: NHE6 partitions into fractions that co-migrate with the early-endosome marker EEA1, not with the late-endosome marker Rab7 (Fig. 4a). So NHE6 is positioned at the entry point of the endocytic pathway.

Its job, as the authors show, is to keep the early endosomal lumen relatively alkaline. As a Na⁺/H⁺ exchanger, NHE6 exports protons; when it is lost, early endosomes acidify (pH drops from ~6.5–6.8 to ~6.1). That acidification matters because endosomal maturation is pH-sensitive: below ~6.5, the Vps34 complex dissociates from the membrane, PI(3)P production falls, and the Rab7–Mon1–Ccz1 complex that drives early-to-late endosome conversion cannot assemble. Consistent with this, NHE6 knockout reduces Rab7 and Vps34 in endosome-enriched fractions without changing their whole-cell levels (Fig. 4b) — the proteins are present but no longer recruited to endosomes.

![Fig 4a](/assets/fig4_a.png){: style="width:550px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 4a. Subcellular fractionation of ARP-1 and MM.1S cells. NHE6 co-fractionates with the early-endosome marker EEA1, not the late-endosome marker Rab7.</div>

![Fig 4b](/assets/fig4_b.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 4b. Vps34, NHE6, and Rab7 in whole-cell lysate (WCL) versus endosome fraction (Endo) of sgCtrl vs sgSLC9A6 cells. Rab7 and Vps34 are reduced specifically in the endosome fraction after NHE6 loss.</div>

To prove the pH link rather than merely correlate it, the authors reconstitute knockout cells with wild-type NHE6 or a transport-deficient mutant (WST, W370-S371-T372) that is expressed but excluded from endosomes (Fig. 4i). Wild-type NHE6 restores endosomal alkalinization, PI(3)P levels, and autophagic flux; the WST mutant does neither, and cells expressing it remain sensitive to BTZ. The resistance function therefore requires NHE6 to be physically on the endosomal membrane and actively exchanging ions — not just present in the cell.

![Fig 4i](/assets/fig4_i.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 4i. Topology of NHE6 with its 12 transmembrane domains and the location of the WST (W370-S371-T372) transport-dead mutant; immunoblot of WT vs WST NHE6 in whole-cell lysate and endosome fraction.</div>

## Blocking NHE6 pharmacologically resensitizes resistant myeloma

Genetic knockout is a proof of concept; a drug would be the point. The authors use EMD 87580, a pan-NHE inhibitor, and show it lowers endosomal pH and autophagic flux in myeloma cells and synergizes with BTZ to induce apoptosis. The decisive experiment is in established resistant disease: mice engrafted with BTZ-resistant RPMI8226BR cells are essentially refractory to BTZ alone, but combining BTZ with EMD 87580 markedly reduces tumor burden, lowers serum M-protein, and extends survival (Fig. 6c). The same combination re-sensitizes resistant cells and primary MM cells from non-responders ex vivo.

![Fig 6c](/assets/fig6_c.png){: style="width:600px; display:block; margin: 20px auto 0px auto;"}
<div style="text-align: center; ">Figure 6c. Bioluminescence imaging of mice bearing parental RPMI8226 or BTZ-resistant RPMI8226BR cells, treated with vehicle, BTZ, EMD 87580, or the combination. BTZ+EMD overcomes resistance in vivo.</div>

## What this means

The paper's contribution is less "autophagy causes PI resistance" — that has been known for a while — and more precise about the upstream switch. NHE6 does not run autophagy; it keeps the early endosome's pH permissive enough for Vps34/PI(3)P/Rab7-dependent maturation, and maturation is what licenses autophagosome–endosome fusion and flux. That places a single endosomal ion exchanger, not the lysosome itself, as the control point.

This is attractive therapeutically for two reasons. First, it is an upstream, more selective intervention than late-stage lysosomal inhibitors like chloroquine, which carry dose-limiting toxicity and have underperformed in trials. Second, it works in already-resistant disease, where PI monotherapy fails — exactly the population with the fewest options. The obvious caveats are the use of a pan-NHE inhibitor (off-target effects across NHE isoforms) and the need for an NHE6-selective compound before this can move toward the clinic. Still, as a mechanism-to-target story, it is a clean one: mine the datasets, find the exchanger, prove the pH–maturation–autophagy chain, and show that blocking it resensitizes resistant myeloma in vivo.

Supported by a funded CPRIT grant (**RP220639**: *Targeting NHE6 to improve clinical efficacy of daratumumab in myeloma*).