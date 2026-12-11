<h1 align="center">Evaluating and Improving Emotion Alignment in Human-Centric Video Generation via Human Preferences</h1>

<p align="center">Haoyuan Xia<sup>1,2</sup> · Hui Li<sup>3</sup> · Chunyu Li<sup>3</sup> · Chaoyang Zhang<sup>2</sup> · Hongyan Xiang<sup>1</sup><br>Baoyou Chen<sup>3</sup> · Dong Liu<sup>1</sup> · Siyu Zhu<sup>2,3</sup></p>

<p align="center"><sup>1</sup>University of Science and Technology of China &nbsp; <sup>2</sup>Shanghai Innovation Institute &nbsp; <sup>3</sup>Fudan University</p>

<p align="center"><a href="https://arxiv.org/abs/2612.16259"><img src="assets/arxiv.svg" alt="arXiv 2612.16259"></a></p>

**EmoPref-12K** contains **12,000 human-annotated video pairs** across **6.3k unique generation prompts**. For each pair, annotators watch two generated videos and judge which one better matches the requested facial expression over time, or mark a tie.

<p align="center"><a href="#overview-video">Overview video</a> · <a href="#human-preference-examples">Preference pairs</a> · <a href="#emopref-12k">Dataset</a> · <a href="#generation-before-and-after-post-training">Generation examples</a> · <a href="#download">Download</a></p>

<a name="supplementary-video"></a>
<a name="overview-video"></a>

## 🎬 Overview Video

https://github.com/user-attachments/assets/c307c981-5395-4792-ac95-361c157a7be2

The film introduces the emotion targets, shows how people compare two performances, and ends with examples of generation before and after post-training.

<a name="human-preference-examples"></a>

## ⚖️ Human preference examples

Within each example, Video A plays on the left and Video B on the right. A tie means the annotators had no clear preference for either video given the target.

<table>
  <tr>
    <th width="50%">Steady anxiety</th>
    <th width="50%">Onset of happiness</th>
  </tr>
  <tr>
    <td valign="top">The person maintains moderate anxiety throughout.</td>
    <td valign="top">The person starts neutral, gradually develops strong happiness, and holds it through the end.</td>
  </tr>
  <tr>
    <td valign="top"><video src="https://github.com/user-attachments/assets/06500be4-0c20-4a75-9e47-f33aa21a4883" controls width="100%"></video></td>
    <td valign="top"><video src="https://github.com/user-attachments/assets/10d60947-aa84-43a6-b722-1315ae330822" controls width="100%"></video></td>
  </tr>
  <tr>
    <td><strong>Human preference · Video B</strong></td>
    <td><strong>Human preference · Tie</strong></td>
  </tr>
</table>

<details>
<summary>Anger to fear</summary>

The person shifts from moderate anger to moderate fear. **Human preference · Video A.**

https://github.com/user-attachments/assets/0ed7593f-03b9-4803-bb21-f081679461a9

</details>

<details>
<summary>Onset of sadness</summary>

The person starts neutral, then develops moderate sadness. **Human preference · Video A.**

https://github.com/user-attachments/assets/58c056d3-a39f-45e7-a772-1dfcad5987b1

</details>

<a name="emopref-12k"></a>

## 📖 EmoPref-12K

A prompt can ask someone to look surprised, to become more surprised, or to move from surprise to happiness. Each describes a different facial performance.

The targets cover nine emotion categories and three intensity levels. A trajectory can ask the subject to hold an expression, develop it from neutral, increase or decrease its intensity, or change from one emotion to another. Annotators watch both videos in full to judge the expression and the order in which it changes.

![Examples of emotion categories, intensity levels, and temporal trajectories](assets/figures/emotion-attributes.png)

<a name="data-construction-and-annotation"></a>

### 🛠️ Data construction and annotation

1. Combine emotion categories, intensities, and trajectories in prompt templates. Expand the templates with Gemma-3-12B, check that the requested attributes are preserved, and remove near-duplicate prompts.
2. Generate videos with five text-to-video models. Screen candidates for visual quality and face visibility, then pair videos from the same generator under the same emotion description.
3. Have two annotators independently watch each complete pair and choose A, B, or a tie. If they disagree, a third annotator reviews the pair independently. Retain pairs with at least two matching judgments.

<p align="center"><img src="assets/figures/annotation-pipeline.png" width="560" alt="Construction of EmoPref-12K from prompt synthesis to human annotation"></p>

<a name="dataset-statistics"></a>

### 📊 Dataset statistics

Annotators preferred Video A in **30.6%** of pairs and Video B in **29.4%**. They marked **40.0%** as ties when neither candidate better matched the target.

![Distributions of emotion categories, intensities, trajectories, and human preferences](assets/figures/dataset-distributions.png)

[Dataset description and generator breakdown](docs/dataset.md)

<a name="generation-before-and-after-post-training"></a>

## 🎭 Generation before and after post-training

The paper uses DiffusionNFT to post-train Wan2.2-TI2V-5B with three rewards: EmoPref-RM for emotion alignment, VideoReward for video quality, and HPSv3 for visual preference. Each example shows the pre-trained generator on the left and the post-trained generator on the right for the same target.

### Onset of surprise

The person starts neutral and develops moderate surprise.

https://github.com/user-attachments/assets/79c98828-d65c-4c97-a2a9-b6f87990d069

<details>
<summary>Increasing happiness</summary>

The person’s happiness gradually increases from mild to strong.

https://github.com/user-attachments/assets/32eadb27-dd4b-4bfb-9d32-193f88314489

</details>

<details>
<summary>Happiness to anxiety</summary>

The person’s moderate happiness changes to moderate anxiety.

https://github.com/user-attachments/assets/62767554-bd51-4700-a262-c2e7087dab68

</details>

<details>
<summary>Steady sadness</summary>

The person maintains moderate sadness.

https://github.com/user-attachments/assets/77a18b35-fbc0-42ff-877a-ced04985d55c

</details>

<details>
<summary>Decreasing surprise</summary>

The person’s surprise gradually decreases from strong to mild.

https://github.com/user-attachments/assets/ba6e04d5-4e6b-4b71-aae2-76c1419ac678

</details>

<details>
<summary>Surprise to happiness</summary>

The person’s moderate surprise changes to moderate happiness.

https://github.com/user-attachments/assets/0e76beb3-a775-4b2a-95c4-83c738380fd8

</details>

<a name="dataset-access"></a>
<a name="download"></a>

## 🔑 Download

To request access to EmoPref-12K, follow these steps.

1. **Fill out the form.** Complete the [dataset access request form](https://docs.google.com/forms/d/e/1FAIpQLSe3id9PcDe8mlVGP8L7GQRAbVWwgt38RydHTETmS7BUaJGXWA/viewform) with your affiliation and intended use. Double-check your **work email address** so we can reach you.
2. **Watch for the approval email.** We review each application. If yours is approved, we will email you a download link. Please check your inbox and spam folder.
3. **Download the dataset.** Open the link in your approval email and follow the instructions on the download page.

**Note.** We review requests to help prevent misuse. When using materials released by the authors, please follow the [dataset license (CC BY-NC-ND 4.0)](LICENSE). Third-party materials retain their applicable terms.
