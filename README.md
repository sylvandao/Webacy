# Smart-contract risk analytics · Webacy externship

**English** · [Tiếng Việt](README.vi.md) · **[Website](https://sylvandao.github.io/Webacy/)**

Which security risks show up most often in smart contracts, which ones come in pairs, and can contracts be sorted into a few risk profiles? This repository answers those questions for 1,093 contracts on Ethereum, Arbitrum, Polygon and Optimism, each labelled with 32 yes/no risk tags during the four-week **Web3 Security Data Analytics** externship run by [Webacy](https://www.webacy.com/) on Extern (July–August 2024).

![Smart-contract risk tags: what is common, what travels together, which profiles emerge](assets/solution_en.png)

## Findings

- **Exploitation is the most common risk:** 468 of 1,093 contracts carry the tag. That matches the literature; audits, bug bounties, testing and upgradeable contracts are the usual defences.
- **External dependencies are more common than expected:** 316 contracts, third of 32 tags. Reliance on outside contracts and services gets less attention in the literature than this frequency suggests.
- **Some risks travel together:** buy tax and sell tax have a phi coefficient of 0.71, the strongest pair in the dataset. Hidden owner and airdrop scam reach 0.33, a moderate link that justifies a closer look but is not evidence of fraud on its own.
- **Four risk profiles:** clustering on hidden owner, honeypot and exploitation splits the contracts into 535 with none of the three, 349 with exploitation only, 45 honeypots and 164 hidden-owner contracts with mixed risks.

All numbers above were recomputed from [`compiled_risk_data.xlsx`](compiled_risk_data.xlsx) and match the notebooks.

## How the analysis was built

| Week | Task | Method |
|---|---|---|
| 1 · Label | Read audits, blog posts and Q&A threads about each contract; mark which of 32 risks apply | Shared labelling sheet, free-text rationale per contract |
| 2 · Validate | Review labels applied by other participants | Peer review, compiled dataset (1,093 rows × 38 columns) |
| 3 · Count and correlate | How often each tag appears, which tags co-occur | pandas value counts, phi coefficient per tag pair, seaborn bar chart |
| 4 · Profile | Group contracts with similar risk patterns | Jaccard distance on binary tags, hierarchical clustering (SciPy), dendrogram cut into 4 clusters, centroid heatmap |

## Skills on show

| Area | Skills |
|---|---|
| Data work | Labelling with a fixed taxonomy, peer validation, data profiling with pandas |
| Statistics | Frequency analysis, phi coefficient for binary variables, reading association strength without over-claiming |
| Unsupervised learning | Distance choice for binary data (Jaccard, Hamming), hierarchical clustering, dendrogram interpretation, cluster profiling |
| Web3 security | Smart-contract risk categories: exploitation, honeypots, hidden owners, transfer taxes, centralisation, re-entrancy |
| Communication | Findings written up as slide decks and short written answers |

## Files

| File | What it is |
|---|---|
| [`Frequency_Analysis_of_Smart_Contract_Risks.ipynb`](Frequency_Analysis_of_Smart_Contract_Risks.ipynb) | Week 3: tag frequencies and bar chart · [Open in Colab](https://colab.research.google.com/github/sylvandao/Webacy/blob/main/Frequency_Analysis_of_Smart_Contract_Risks.ipynb) |
| [`Clustering_Analysis_of_Smart_Contract_Risk_tags.ipynb`](Clustering_Analysis_of_Smart_Contract_Risk_tags.ipynb) | Week 4: Jaccard distances, hierarchical clustering, cluster summary · [Open in Colab](https://colab.research.google.com/github/sylvandao/Webacy/blob/main/Clustering_Analysis_of_Smart_Contract_Risk_tags.ipynb) |
| [`compiled_risk_data.xlsx`](compiled_risk_data.xlsx) | The labelled dataset |
| [`Key findings.pdf`](Key%20findings.pdf) | Slide deck: frequency and correlation findings |
| [`Cluster Analysis_Tung Dao_Webacy.pdf`](Cluster%20Analysis_Tung%20Dao_Webacy.pdf) | Slide deck: cluster analysis |
| [`Result.txt`](Result.txt) · [`Result Interpretation.txt`](Result%20Interpretation.txt) | Written answers for weeks 3 and 4 |
| [`tools/`](tools/) | Source of the summary image (`python tools/render_synthesis.py`, needs Chrome) and a site check (`python tools/check_site.py`) |
| [`docs/`](docs/) | The website, served by GitHub Pages |

## Notes on method

- This is a practice dataset labelled by externship participants. The counts describe this dataset, not Web3 as a whole.
- The clustering uses three of the 32 tags, so "none of the three" does not mean "no risk".
- The linkage matrix was built with Ward's method on Jaccard distances. Ward assumes Euclidean distances, so average or complete linkage is the stricter match for Jaccard; Hamming distance is a reasonable alternative when every tag should weigh the same.
