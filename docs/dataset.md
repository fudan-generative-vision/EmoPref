# Dataset description

EmoPref-12K is a human preference dataset for fine-grained text–video emotion alignment. It contains 12,000 annotated pairs drawn from 16,827 distinct generated videos. Approximately 6,300 generation prompts describe the scenes to render. The 420 distinct evaluation targets specify what the annotators should look for when comparing two videos.

## What the target describes

| Attribute | Values |
| --- | --- |
| Emotion category | Anger, anxiety, contempt, disgust, fear, happiness, sadness, surprise, neutral |
| Expression intensity | Mild, moderate, strong, where specified |
| Temporal trajectory | Steady expression, onset from neutral, intensity increase, intensity decrease, cross-emotion transition |

A transition specifies a starting emotion and an ending emotion. An intensity change keeps the emotion category fixed. Annotators watch the complete videos to judge whether the requested states appear in the specified order.

## How a preference is assigned

The two candidates come from the same generator and share an emotion target. Annotators consider category, intensity, and trajectory before giving their overall preference. Disagreements go to a third reviewer. The pair label records the consensus choice.

| Label | Meaning | Pairs |
| --- | --- | ---: |
| A | Video A better matches the target | 3,672 |
| B | Video B better matches the target | 3,528 |
| Tie | Neither video is clearly preferred for the target | 4,800 |

The category and intensity charts describe the targets. They count 16,500 within-pair category labels and 16,901 explicitly specified intensity labels. Each pair contributes once to the trajectory and preference distributions.

![Distributions of target categories, intensity, trajectories, and human preferences](../assets/figures/dataset-distributions.png)

[Open the vector figure](../assets/figures/dataset-distributions.pdf) · [Dataset access](access.md)
