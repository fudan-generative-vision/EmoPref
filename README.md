# EmoPref-12K

*Evaluating and Improving Emotion Alignment in Human-Centric Video Generation via Human Preferences*

[Supplementary video](#supplementary-video) · [Preference examples](#human-preference-examples) · [Generation examples](#generation-before-and-after-post-training) · [Dataset access](#dataset-access)

<p align="center"><img src="assets/figures/teaser.png" width="680" alt="EmoPref-12K paper teaser with video pairs and a human preference for a gradually intensifying expression of surprise"></p>

EmoPref-12K contains 12,000 human-annotated pairs of generated videos across 6.3k unique generation prompts. For each pair, annotators watched both videos against a shared target description, considering the emotion category, expression intensity, and change over time. They could prefer video A, prefer video B, or mark a tie.

## Supplementary video

[![Watch the EmoPref-12K supplementary video](assets/supplementary/poster.jpg)](assets/supplementary/emopref-12k.mp4)

[Watch the full film · 1 min 23 s](assets/supplementary/emopref-12k.mp4). It introduces the emotion attributes, shows how annotators compare video pairs, and presents generation results from the paper.

## Human preference examples

Each clip plays both candidates side by side. The label under each pair gives the human preference for the shared target. Select a preview to play the comparison.

| **Steady anxiety** | **Anger to fear** | **Onset of sadness** |
| --- | --- | --- |
| [![Play steady anxiety](assets/preference-examples/steady-anxiety.jpg)](assets/preference-examples/steady-anxiety.mp4) | [![Play anger to fear](assets/preference-examples/anger-to-fear.jpg)](assets/preference-examples/anger-to-fear.mp4) | [![Play onset of sadness](assets/preference-examples/onset-sadness.jpg)](assets/preference-examples/onset-sadness.mp4) |
| The person maintains moderate anxiety throughout. | The person shifts from moderate anger to moderate fear. | The person starts neutral, then develops moderate sadness. |
| Human preference · **Video B** | Human preference · **Video A** | Human preference · **Video A** |

## Dataset statistics

The targets span **nine emotion categories**, **three intensity levels**, and **five temporal trajectories**. A target can ask a person to hold an expression, develop one from neutral, increase or decrease its intensity, or move from one emotion to another.

[![Examples of target emotion categories, intensity levels, and temporal trajectories](assets/figures/emotion-attributes.png)](assets/figures/emotion-attributes.png)

<p align="center"><img src="assets/figures/human-preferences.png" width="310" alt="Human preferences across 12,000 pairs: A 30.6%, B 29.4%, tie 40.0%"></p>

Annotators preferred A in **30.6%** of pairs and B in **29.4%**. They marked **40.0%** as ties, indicating no clear preference between the two videos for that target.

[View the full distribution figure (PDF)](assets/figures/dataset-distributions.pdf) · [Read the dataset description](docs/dataset.md)

## Data construction and annotation

<p align="center"><img src="assets/figures/annotation-pipeline.png" width="510" alt="EmoPref-12K construction from target prompts through generation, filtering, pairing, and human review"></p>

1. Build target descriptions from emotion attributes and expand them into generation prompts.
2. Generate candidate videos and screen for visual quality and face visibility.
3. Pair videos from the same generator under a shared emotion description.
4. Collect independent judgments and send disagreements for a third review.

## Generation before and after post-training

These paired clips from the paper show how a generator responds to the same emotion target before and after reward-guided post-training. The pre-trained output is on the left and the post-trained output is on the right.

| **Onset of surprise** | **Increasing happiness** | **Happiness to anxiety** |
| --- | --- | --- |
| [![Play onset of surprise](assets/generation-examples/onset-surprise.jpg)](assets/generation-examples/onset-surprise.mp4) | [![Play increasing happiness](assets/generation-examples/increasing-happiness.jpg)](assets/generation-examples/increasing-happiness.mp4) | [![Play happiness to anxiety](assets/generation-examples/happiness-to-anxiety.jpg)](assets/generation-examples/happiness-to-anxiety.mp4) |
| The person starts neutral and develops moderate surprise. | The person’s happiness gradually increases from mild to strong. | The person’s moderate happiness changes to moderate anxiety. |

<details>
<summary>Show three more generation examples</summary>

| **Steady sadness** | **Decreasing surprise** | **Surprise to happiness** |
| --- | --- | --- |
| [![Play steady sadness](assets/generation-examples/steady-sadness.jpg)](assets/generation-examples/steady-sadness.mp4) | [![Play decreasing surprise](assets/generation-examples/decreasing-surprise.jpg)](assets/generation-examples/decreasing-surprise.mp4) | [![Play surprise to happiness](assets/generation-examples/surprise-to-happiness.jpg)](assets/generation-examples/surprise-to-happiness.mp4) |
| The person maintains moderate sadness. | The person’s surprise gradually decreases from strong to mild. | The person’s moderate surprise changes to moderate happiness. |

</details>

## Dataset access

**Applications are in preparation.** Applications will open here when the data are ready. Download access will be granted to approved applicants.

[Dataset access information](docs/access.md)
