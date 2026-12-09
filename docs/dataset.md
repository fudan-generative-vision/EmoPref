# EmoPref-12K

EmoPref-12K contains 12,000 human-annotated pairs of generated videos across 6.3k unique generation prompts. For each pair, annotators judge which video better matches a shared description of a facial expression over time.

## What an emotion target specifies

| Attribute | Values |
| --- | --- |
| Emotion category | Anger, contempt, disgust, fear, happiness, sadness, surprise, anxiety, or neutral |
| Expression intensity | Mild, moderate, or strong, where specified |
| Temporal trajectory | Steady expression, onset from neutral, intensity increase, intensity decrease, or cross-emotion transition |

A steady expression keeps its category and intensity. An onset starts from neutral and reaches a target expression. An intensity change stays within one emotion category, while a cross-emotion transition specifies two different categories. The target specifies the states and their order. The timing and duration of a transition are unconstrained.

## How the pairs were built

Template prompts specify the emotion attributes. Gemma-3-12B expands the templates with people, scenes, and observable cues. The expanded prompts are checked for the intended trajectory, intensity order, and emotion categories. Near-duplicate prompts are removed.

Five generators produced the candidates. Videos were screened for visual quality and face visibility. Each comparison pairs two videos from the same generator under the same emotion description.

| Generator | Annotated pairs |
| --- | ---: |
| LTX-2.3 | 3,342 |
| LongCat-Video | 3,168 |
| MiniMax-H3 | 2,907 |
| Wan2.2-T2V-A14B | 2,300 |
| HunyuanVideo-1.5 | 283 |
| **Total** | **12,000** |

## How a preference was assigned

Two annotators independently watched both complete videos and compared the emotion category, intensity, and trajectory. They could prefer A, prefer B, or mark a tie when neither video better matched the target. The first round yielded 6,889 agreements from 14,337 candidate pairs. A third annotator independently reviewed disagreements. A further 5,111 pairs received a majority label, bringing the total to 12,000.

| Final label | Share of annotated pairs |
| --- | ---: |
| Video A preferred | 30.6% |
| Video B preferred | 29.4% |
| Tie | 40.0% |

![Distributions of target categories, intensities, trajectories, and human preferences](../assets/figures/dataset-distributions.png)

[View the distribution figure as a PDF](../assets/figures/dataset-distributions.pdf) · [Dataset access](access.md)
