# Prompting the Twelve Principles of Animation into Image-to-Video Diffusion Models
*Research memo. Compiled Dec 4, 2026 (America/New_York). This field changes month to month, so every claim below carries a date where the source gives one.*

**Scope.** This memo covers practitioner techniques for getting hand-drawn-feeling motion, armature-driven pose control, clean line work, multi-character control, and keyframe continuity out of Wan 2.1/2.2 (incl. VACE, Fun Control, Animate), LTX-Video/LTX-2.x, Seedance, Kling, Veo 3/3.1 and others. It's written for animating period-style illustrations (woodcut, engraving, cel).

**How to read the evidence labels**
- **[Official]**: model card, vendor docs, or the authors' repo or paper.
- **[Paper]**: peer-reviewed or arXiv research.
- **[Practitioner]**: a Civitai page, blog, tutorial, or Reddit post. These are anecdotal, usually one person's tests.
- **[Suggested]**: my own example prompt or recipe, built from the sources but not quoted from any of them.
- Reddit pages could be confirmed to exist (title and date), but their comment threads couldn't be fully retrieved (Reddit blocks scripted access). Where I cite a Reddit thread, the claim comes from the post title and body or from search snippets, so treat it as weak.

---

## 0. The core problem, and the one finding that frames everything

Video diffusion models learn a **physics prior** from photographic and 3D-rendered training video. The twelve principles are mostly deliberate *violations* of that prior: squash and stretch, smears, holds, exaggeration, stepped timing. Tencent's AniMatrix paper states this directly:

> "Video generation models internalize physical realism as their prior. Anime deliberately violates physics—smears, impact frames, chibi shifts… Physics-biased models therefore flatten the artistry that defines the medium." … "A character leaping in anime does not follow a parabolic arc. It squeezes in anticipation, stretches explosively, hangs mid-air for dramatic emphasis, and lands with an impact frame." [Paper] AniMatrix, Tencent HY Team, arXiv 2605.03652 (May 2026): https://arxiv.org/html/2605.03652v3

AniMatrix trains around this problem with a "style–motion–deformation curriculum" and a reward model that separates "intentional artistry from pathological collapse." As of v3, the authors say resources are being "prepared for public release," so **there is no usable checkpoint yet**.

Two benchmarks give rough numbers on which off-the-shelf models honor the principles:
- **AnimationBench** (arXiv 2604.15299, Apr 2026) "operationalizes the Twelve Basic Principles of Animation" into scored I2V dimensions (Anticipation, Follow-Through/Overlapping Action, Slow In/Slow Out, Squash & Stretch, Solid Drawing, Exaggeration and others). [Paper] https://arxiv.org/abs/2604.15299 · code https://github.com/VideoVerses/AnimationBench. My reading of the Squash & Stretch column in Table 2 (parsed from the PDF, so verify against the paper): Seedance 2.0 ≈ 79.5, Seedance-Pro ≈ 76.9, Veo 3.1 ≈ 66.5, Sora2-Pro ≈ 61.3, Kling 2.6 ≈ 58.7, **Wan 2.2 ≈ 50.9**, HunyuanVideo ≈ 30.8, FramePack ≈ 21.4. Open models lag closed ones on deformation.
- **Genativity "Squash and stretch" test** (single prompt, 15 models, judged blind by a vision model, so treat it as anecdotal): Kling 4.0 scored 5.00, Gemini Omni 4.88, Seedance 2.5 and Veo 3.1 4.75, and Wan 3.0 "barely deforms." Its notes are useful for failure modes: holds run too long ("squash is held for two seconds, longer than cartoon timing would"), the model drifts back to "glossy 3D model in a photographic room rather than flat 2D," and volume isn't kept ("stretch thins the body into a stick"). [Practitioner] https://genativity.com/test/anim-cartoon-squash

**Practical takeaway.** Text alone rarely gets you the principles. The approaches that work reliably (a) **supply the poses** (keyframes, pose or line control), so the principles are *drawn in* rather than requested, and (b) **impose timing in post** (decimating to 2s/3s), because no current open model reliably animates on 2s by itself.

---

## 1. Prompt phrasing and control for stylized, hand-drawn-feeling motion

### 1.1 What practitioners actually write

**Style anchor, then one action, then explicit negations of 3D.** This pattern shows up across sources.

Quoted example, filled template for Kling, Runway or Veo ("unverified" per the source itself) [Practitioner] https://superduperai.co/library/anime-cel-style-video-prompt/:
> "STYLE: hand-drawn 2D anime cel look, limited animation on twos (12 drawings per second), a consistent clean dark line weight around characters, thinner lines inside, backgrounds without outlines, slight paper-like texture… no 3D, no photoreal, no CGI shading … CAMERA: medium shot, eye level, static … ACTION: {one action, one beat, e.g. 'turns from the window and lets the curtain fall'}"

The same source notes what this breaks: "fast action (the model smears instead of drawing in-betweens)." It also says "'on twos' instruction is honoured more often from a still than from text alone," and it labels that claim "a suggestion… not a measurement."

Quoted timing and motion phrases for Seedance, Kling and Wan [Practitioner] https://kenerateai.com/blogs/best-ai-video-generators-for-anime-2026:
> Motion: "She turns her head toward camera, hair sways once, then holds the pose. Slow push-in."
> Timing: "Punchy anime timing, held frames between key poses, no floaty motion."
> Avoid: "cinematic lighting", "volumetric", "depth of field", "subsurface scattering" or "8K photoreal" — "they pull the model toward 3D or live-action." Negative: "3D render, photorealistic, CGI, realistic skin texture".

Why gradients creep in, and what to negate [Practitioner] https://genvidatlas.com/anime-cel/:
> "Diffusion models are trained on photographs and 3D renders, so they default to gradients inside shapes. Asking for 'anime style' gives you a 3D character with anime proportions. You have to negate the gradient explicitly: flat colour, no gradient, no soft shading, no ambient occlusion." Also: "A cel look at 60 fps reads as a 3D render. Ask for animation on twos, or add a frame hold."

Pika Academy's Wan 3.0 guide shows a "binding" ANIMATION STYLE block that asks for boil and judder [Practitioner/vendor-adjacent] https://pika.art/learn/wan-3-0-prompt-guide:
> "ANIMATION STYLE — this is equally binding: hand-painted frame-by-frame traditional animation running at 12 frames per second, on twos… Every 2 to 4 frames the brush texture, edge placement and pigment grain visibly shift and re-form… Do NOT smooth, interpolate, stabilise or motion-blur between frames — the judder and the boil ARE the style. No 24fps smoothness, no CG tweening."

Seedance 2.0 vocabulary [Practitioner, Jun 24 2026] https://www.seedance.tv/blog/seedance-2-0-animation-guide:
> 2D: "2D cartoon, flat vector illustration style, bold clean outlines, flat color shading, Saturday-morning cartoon, hand-drawn 2D animation." Anime: "anime style, cel-shaded, crisp line art, hard-edged shadows." Advice: "start from a locked character frame with image-to-video … keep each clip to one lead action with one camera move."

Wan's official structure [Official] Alibaba Cloud Model Studio prompt guide https://www.alibabacloud.com/help/en/model-studio/text-to-video-prompt: for I2V, "The image defines the entity, scene, and style. Your prompt should focus on motion and camera movements. Prompt = Motion + Camera…". "Line art illustration" is listed as a stylization term, and "a fixed camera signals stillness and focus."

### 1.2 Mapping each principle to a prompt or control lever

| Principle | What works as text (evidence) | What works better as control |
|---|---|---|
| Squash & stretch | Explicit phrasing in a cartoon context ("squashes flat on landing, stretches tall as it bounces back up"). Closed models (Seedance, Veo, Kling) honor it much more than Wan (AnimationBench, Genativity). | Draw squashed and stretched poses as keyframes (FLF2V or LTX multi-keyframe, §5), or drive with a deforming Blender mesh render or line render (§2). Skeletons can't express volume change. |
| Anticipation | "crouches before the leap," "winds up, then…" Scored separately in AnimationBench. | An anticipation pose as a middle keyframe (LTX `frame_idx`, Kling multi-keyframe). |
| Staging | Shot size, angle, "static camera / fixed camera" (Alibaba guide). Practitioners lock the camera to stop drift. | Wan2.2 Fun Control-Camera, Uni3C (§2), depth from a Blender camera. |
| Straight-ahead vs pose-to-pose | I2V without an end frame behaves like straight-ahead and drifts. FLF2V or keyframes behave like pose-to-pose. | FLF2V (Wan, Kling, Veo 3.1, LTX). Multi-keyframe LTX for golden poses. |
| Follow-through / overlap | "hair sways once, then holds," "coat and hair follow through" (Seedance guide). EasyWan22 advises "keeping the movement of hair and clothing subtle" for a cel feel. | Hard to control. Pose control fixes the body and lets the model invent the overlap. |
| Slow in / slow out | Little evidence that text controls easing. Distillation LoRAs (lightx2v) flatten timing into "slow motion" (§1.4). | Keyframe spacing. Wan-Move "per-trajectory speed curves" (§2). |
| Arcs | No reliable text control found. | Trajectory control: ByteDance ATI, Wan-Move (§2). |
| Secondary action | One secondary element at most, stated once ("hair sways once"). | Regional masking (VACE masks) to keep secondary motion off the line art. |
| Timing | Text "on twos" is unreliable. Holds come out too long or too short (Genativity). | **Post-decimation** (§1.3). Generate at native fps and hold frames afterwards. |
| Exaggeration | "classic cartoon timing" in cartoon prompts. Research exists (arXiv 2610.12316, controllable exaggeration via inference guidance), but it's for skeletal *motion* models, not video. | Exaggerate in the Blender armature (overshoot curves) and drive with pose or line control. |
| Solid drawing | Not promptable. AnimationBench scores it. | Depth or normal renders from Blender give consistent volume (§2). |
| Appeal | Depends on the start frame. Style LoRA plus a strong first frame. | Reference image (VACE R2V, Veo `referenceImages`, Wan Animate ref). |

Exaggeration paper: [Paper] "Controllable Exaggeration for Generative Motion Models via Training-Time Adaptation and Inference-Time Guidance," arXiv 2610.12316 (Oct 2026), https://arxiv.org/abs/2610.12316. It's relevant if you generate the armature motion with a text-to-motion model before rendering control passes.

### 1.3 Timing tricks: frame rate, decimation, and why not to interpolate

- **Wan generates at 16 fps** (Fun Control model card: "81 frames at 16 fps"; blender-wan-6gb README: "Wan 2.1 runs at 16 fps, the rate it was trained at"). [Official] https://huggingface.co/alibaba-pai/Wan2.1-Fun-1.3B-Control · [Practitioner] https://github.com/arasarkan/blender-wan-6gb
- **Decimate after decoding, not in latent space.** The VideoHelperSuite node *Select Every Nth Image* (`VHS_SelectEveryNthImage`) is the standard tool. https://comfy.icu/node/VHS_SelectEveryNthImage. The discussion in VHS issue #423 is about skipping frames with Wan's temporal VAE: https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite/issues/423
- **EasyWan22 prototype (Civitai article, Nov 8 2026)** [Practitioner]: Wan 2.2 I2V A14B, 16 fps, 33 frames, **VFI off**. The author's plan is "duplicate each image so that it lasts for two frames" and to separate "Video Frame Interpolation (VFI)… smoother motion" from "Frame Decimation (Thinning)… the 'choppy' motion characteristic of traditional animation." Style advice: "Omitting intermediate frames… more pronounced, distinct poses… hair and clothing subtle… camera static." https://civitai.com/articles/38324/prototype-by-easywan22
- A Reddit thread asks the same question ("Is Wan 2.2 or Hunyuan able to generate anime like low framerate videos?") and points to post-hoc frame holds. [Practitioner, weak: comments not retrievable] https://www.reddit.com/r/StableDiffusion/comments/1pdxrl1/is_wan_22_or_hunyuan_able_to_generate_anime_like/
- **[Suggested] Recipe for 24 fps delivery on 2s:** generate 16 fps → interpolate to 24 fps *only if you need it*, using an anime-aware VFI (GMFSS, §3.4) → keep every 2nd frame → hold each kept frame twice. For on 3s, keep every 3rd frame and hold ×3. A better variant is **variable holds**: hold 2s during action and 3s–4s on held poses and anticipations. This needs a small script that holds by motion magnitude. I found no off-the-shelf node for this, so it's a gap.

### 1.4 Speed and distillation LoRAs fight snappy timing

- The lightx2v / Wan2.2-Lightning 4-step LoRAs produce "slow motion," which is the opposite of snappy cartoon timing. There's an HF discussion on this ("The generated character shots are all in slow motion") [Official repo discussion] https://huggingface.co/lightx2v/Wan2.2-Lightning/discussions/20 and Reddit threads [Practitioner, weak] https://www.reddit.com/r/StableDiffusion/comments/1mr0sep/how_to_fix_slow_motion_in_wan_22/ · https://www.reddit.com/r/StableDiffusion/comments/1mujk6a/psa_speed_up_loras_for_wan_22_kill_everything/
- Community fix (from search summaries of those threads, unverified detail): a **three-sampler split**. Run the high-noise expert *without* the speed LoRA for 1–4 steps at CFG ~3.5, then continue with the high-noise and low-noise LoRA stages at CFG 1.
- The **PainterI2V** nodes expose `motion_amplitude` ("4-step LoRA fix. 1.1-1.2 normal, 1.2-1.5 fast motion") and `color_protect`. [Practitioner] https://github.com/LDNKS094/ComfyUI-Painter-I2V-AIO

### 1.5 Style and motion LoRAs found and verified

| LoRA | Base | Notes |
|---|---|---|
| **Anime Style [WAN 2.2 I2V]** (High/Low Noise v2.0), Civitai 2222779 | Wan 2.2 I2V-A14B | Triggers `An1meStyl3, AnimeStyle`. The author notes Wan 2.2 "appears to have a strong bias towards realistic generations" and recommends negative `((realistic))` or `(((realistic))), ((photograph))`. v2 was trained on stills plus ~200–250 clips for "more traditional character movement." License note: **non-commercial**, trained on unlicensed anime. A commenter says Wan animates anime "more like those chinese animations done with 2D parts being moved around, rather than the whole frame being redrawn." Another recommends a "3D style (3d anime, cel shading, toon shader, or NPR shader) mixed with a bit of Live2D" over pure 2D for I2V. https://civitai.com/models/2222779/anime-style-wan-22-i2v |
| Anime Style [WAN 2.2 T2V] | Wan 2.2 T2V | Same author. https://civitai.com/models/2200950/anime-style-wan-22-t2v |
| **Woodblock print: "Illustrated Biographies of One Hundred Beauties with New Poems"** (high/low) | Wan 2.2 T2V-A14B | Trained on a Qing-dynasty woodcut book. Few reviews (15). It's T2V, so test it for I2V compatibility. https://civitai.com/models/1988598/wan22-illustrated-biographies-of-one-hundred-beauties-with-new-poems |
| **link_style** (Chinese ink) | Wan (2.1) | Beta. Trigger "sm_style, This is an animation in the style of Chinese ink painting videos… bold black lines and heavy shadows." https://civitai.com/models/1533441/linkstyle |
| Woodcut/Etching/Engraving Print Art Style | SD 1.5 (image) | For making the **start frames**, not for video. https://civitai.com/models/630799/woodcutetchingengraving-print-art-style |

**Gap:** I found **no** published Wan, LTX or Hunyuan LoRA specifically for *smear frames*, *animating on 2s*, or *squash and stretch*. Training your own motion LoRA on public-domain cel animation (e.g., Fleischer or early Disney shorts) is an obvious opening. The SVI and SCAIL-2 repos show the Wan LoRA training tooling exists (§4, §5).

### 1.6 Per-model notes

- **Wan 2.1/2.2 (open):** Strongest realism bias of the group, and the weakest squash and stretch (AnimationBench). Wan works best when the start frame is already stylized and motion comes from *control* (Fun Control, VACE, Animate). Negative prompts work (CFG > 1). With the distilled 4-step setup (CFG 1), negatives are ignored unless you use the three-sampler trick.
- **LTX-2.x (open):** Frame counts must satisfy `(F-1) % 8 == 0` and dimensions must be divisible by 32. It has native multi-keyframe conditioning and IC-LoRA structure control (§2, §5). It's 24/25 fps native, so decimate 24 to 12 for on 2s. [Official] https://ltx.io/blog/first-last-frame-ai-video
- **Seedance 2.x (closed):** Best measured squash and stretch (AnimationBench) and multi-shot output. Text only, plus reference images. No negative prompt field is documented in the sources I checked.
- **Kling (closed):** Kling 4.0 tops the Genativity squash test. It has start/end frames and up to 10 keyframes per 30 s clip (§5).
- **Veo 3.1 (closed):** First/last frame and up to 3 `referenceImages` for style and content (§5). Note: **the Veo 3.1 *Preview* model IDs in the Gemini API "shut down on October 22, 2026"**. Google says to migrate to "Gemini Omni Flash (`gemini-omni-1.2-flash`)" or the GA models on its enterprise platform. [Official] https://aistudio.google.com/docs/veo
- **Hunyuan, Runway, Pika, Hailuo:** HunyuanVideo scored poorly on AnimationBench deformation. Runway Gen-4.5 lost the character's face for most of the Genativity squash clip. Hailuo 02 had "big, readable squash and stretch" but missed the staging (the ball never hopped off the table). Runway **Act-Two** transfers a filmed performance onto a character image or video (24 fps, up to 30 s, single subject framed waist-up; Runway says it "works well with a range of angles, non-human characters, and styles"): https://help.runwayml.com/hc/en-us/articles/42311337895827-Performance-Capture-with-Act-Two. It's useful if you act out a scene yourself, but it pushes toward realistic timing.

### 1.7 [Suggested] Prompt templates for this project
*My own examples, built from the patterns above. None is quoted.*

**Wan 2.2 I2V from an engraving still (positive):**
> "The man in the frock coat raises his hat, holds, then bows sharply. Fixed camera, no camera movement. Hand-drawn limited animation, held poses between key poses, crisp black engraved line work, cross-hatching stays fixed to the forms, flat paper-white background, no shading gradients."

**Negative:**
> "photorealistic, 3D render, CGI, realistic skin, subsurface scattering, depth of field, motion blur, volumetric light, smooth gradients, soft shading, camera shake, morphing lines, blurry lines, color, ((realistic))"

**Closed models (Kling, Veo, Seedance):** put the style block first, describe the *beats* in order with the hold made explicit ("anticipates by crouching low — leaps — stretches long in mid-air — lands and squashes flat — holds still for half a second"), and state "static camera."

---

## 2. Pose sequences from Blender armatures as motion priors and control

### 2.1 Getting control passes out of Blender

| Tool | What it exports | Source |
|---|---|---|
| **toyxyz, "Character bones that look like Openpose for blender" (Ver_101)** | A rig styled like OpenPose bones, plus depth, canny, landmark, MediaPipe face, fingers and camera pose passes. You attach it to your own rig ("Align and Attach"). Render writes the passes to a MultiControlnet folder. Paid (Gumroad). | https://toyxyz.gumroad.com/l/ciojz |
| **B2ControlNet** (mili-inch) | Exports COCO-18 keypoints "as seen from the camera" for **all frames as images or JSON**, supports **multiple armatures**, and maps Rigify automatically. The author's tip: "the neck bone should be on the line connecting the two shoulders." | https://gist.github.com/mili-inch/dca1578bdfd0f30bb6cb10468600dfaf |
| aiposture / controlNet-openpose-blender | A Blender OpenPose rig and exporter. | https://github.com/aiposture/controlNet-openpose-blender |
| coolzilj / Blender-ControlNet | Sends Blender passes to an SD WebUI ControlNet API (older, image-era). | https://github.com/coolzilj/blender-controlnet |
| **Blender Grease Pencil Line Art modifier** (built in) | Contour, silhouette, crease and material-border lines from the 3D scene, bakeable over the frame range. This is the cleanest way to get a **line-art control video** with no estimator noise. | [Official] https://docs.blender.org/manual/en/latest/grease_pencil/modifiers/generate/line_art.html |
| Blender depth / Z pass (built in) | Exact, temporally stable depth. "Depth comes from Blender, not from an estimator… stays stable from frame to frame." | https://github.com/arasarkan/blender-wan-6gb |

**Option without a skeleton:** render the animated Blender character itself (gray or toon-shaded) and run DWPose or OpenPose on the render in ComfyUI. The r/comfyui post "New experiments with WAN 2.2 Animate: from 3D model to final animation" does this: an FBX character → pose video → Wan 2.2 Animate + character image → RIFE. [Practitioner] https://www.reddit.com/r/comfyui/comments/1ojbuyt/new_experiments_with_wan_22_animate_from_3d_model/

### 2.2 Video models that take those passes

**Wan2.1/2.2 Fun Control (alibaba-pai / VideoX-Fun)** [Official]
- Accepts control videos of "Canny… depth… OpenPose… MLSD… trajectory." 81 frames, 16 fps, 512/768/1024. https://huggingface.co/alibaba-pai/Wan2.1-Fun-1.3B-Control · repo https://github.com/aigc-apps/VideoX-Fun/ · ComfyUI node `WanFunControlToVideo` https://docs.comfy.org/built-in-nodes/WanFunControlToVideo · tutorial https://docs.comfy.org/tutorials/video/wan/fun-control
- Camera variant: **Wan2.2-Fun-A14B-Control-Camera** (pan, zoom, diagonal). https://huggingface.co/alibaba-pai/Wan2.2-Fun-A14B-Control-Camera · https://docs.comfy.org/tutorials/video/wan/wan2-2-fun-camera
- Japanese practitioner write-up, "Trying out OpenPose with Wan2.2 Fun Control": https://note.com/overhead_vfx/n/ndd30728880c2?hl=en

**Wan VACE (ali-vilab, ICCV 2025)** [Official] https://github.com/ali-vilab/VACE · user guide https://github.com/ali-vilab/VACE/blob/main/UserGuide.md
- One model for depth, pose, gray, scribble, layout and in/outpainting control. Compositions such as "**Animate Anything** (R2V + Pose V2V)" combine a reference image with pose control.
- Convention: "Gray areas (values equal to 127) represent missing video part," which is how you mix fixed frames with frames to generate.
- ComfyUI: `WanVaceToVideo` takes `control_video`, `control_masks` and `reference_image`. https://comfyui.nomadoor.net/en/basic-workflows/wan-2-1-vace/ · tutorial https://stable-diffusion-art.com/wan-vace-v2v/

**Wan 2.2 Animate** [Official] https://docs.comfy.org/tutorials/video/wan/wan2-2-animate
- "Move" mode animates a reference character with skeleton and face signals from a driving video (DWPose via comfyui_controlnet_aux). "Mix" mode replaces a character. Each Video Extend group adds 77 frames.
- The official preprocessing guide warns that pose retargeting matters "if the body proportions of the reference and driving characters are dissimilar." That's relevant for stylized proportions such as big-headed caricature engravings. https://github.com/Wan-Video/Wan2.2/blob/main/wan/modules/animate/preprocess/UserGuider.md

**SCAIL-2 (zai-org, open, Jun 2026)** [Official] https://github.com/zai-org/SCAIL-2/blob/wan-scail2/README.md
- Built to avoid relying on skeletons ("skeleton maps suffer from inherent ambiguity"). It accepts **mesh renderings** (SAM3D-Body) "in zero-shot manner." That suggests you could feed a **plain Blender mesh render** as the driver, though this is my inference and untested. It's in ComfyUI core (PR #14373, Jun 9 2026).

**LTX-2 IC-LoRAs (Lightricks)** [Official]
- Pose Control IC-LoRA: https://huggingface.co/Lightricks/LTX-2-19b-IC-LoRA-Pose-Control · Union Control (pose, canny, depth in one): https://huggingface.co/Lightricks/LTX-2-19b-IC-LoRA-Union-Control · LTX-2.3: https://huggingface.co/Lightricks/LTX-2.3-22b-IC-LoRA-Union-Control · docs https://docs.ltx.io/open-source-model/feature-guides/structural-control/union-control · ComfyUI nodes https://github.com/Lightricks/ComfyUI-LTXVideo/

**Camera and trajectory control (for staging and arcs)**
- **Uni3C** (Alibaba DAMO) unifies camera control with SMPL-X human motion control. https://github.com/alibaba-damo-academy/Uni3C · paper https://arxiv.org/html/2504.14899. It's also in Kijai's ComfyUI-WanVideoWrapper (which also has context windows for long clips). https://github.com/kijai/ComfyUI-WanVideoWrapper
- **ATI** (ByteDance, Any Trajectory Instruction) uses point trajectories on Wan2.1-I2V-14B. https://github.com/bytedance/ATI
- **Wan-Move** (NeurIPS 2025) uses latent trajectory guidance with a multi-trajectory editor and "per-trajectory speed curves." https://github.com/ali-vilab/Wan-Move/. Speed curves are the closest existing control to **slow in / slow out** and **arcs**. You could export Blender bone or empty paths as 2D tracks (my suggestion).

**End-to-end Blender → Wan pipelines**
- **blender-wan-6gb**: exact Blender depth → Wan 2.1 VACE 1.3B → RIFE 16→24 fps, using core ComfyUI nodes only, with `WanContextWindowsManual` for clips over 5 s. https://github.com/arasarkan/blender-wan-6gb
- **Mickmumpitz "Blender to ComfyUI AI Renderer 2.0"** (RunComfy-hosted): depth, outline or pose passes → Wan 2.1 VACE 14B (SkyReels V3 R2V merge) with `WanVideoVACEStartToEndFrame`. https://www.runcomfy.com/comfyui-workflows/blender-to-comfyui-ai-renderer-2-0-workflow-cinematic-video-output

**AnimateDiff (SD1.5/SDXL era):** still used with lineart and OpenPose ControlNets for strongly stylized looks, because SD1.5 style LoRAs (including woodcut and engraving) are plentiful. Its temporal coherence is weaker than Wan's. https://github.com/guoyww/AnimateDiff

**Why skeletons limit the principles.** OpenPose and DWPose skeletons carry joint positions only, so they **can't express squash and stretch, smears, or volume changes**, and the model fills them back in with realistic anatomy. If deformation matters, drive with **line-art or depth renders of a deforming mesh** (lattice or shape-key squash in Blender) through Fun Control, VACE or LTX Union. Pose control works for acting and gesture.

---

## 3. Keeping clean line work (woodcut, engraving, cel) intact

### 3.1 What causes "photoreal mush"
1. **Realism prior.** Wan in particular. See the Civitai LoRA author's note: "strong bias towards realistic generations."
2. **Gradient default.** "Diffusion models… default to gradients inside shapes" (genvidatlas).
3. **Fast motion.** "The model smears instead of drawing in-betweens" (superduperai).
4. **Fine high-frequency hatching** is what the VAE compresses worst. *This is my inference.* I found no source measuring line loss through the Wan or LTX VAE on engraving-style input, so it's a gap worth testing: encode and decode your plates *without* diffusion to see the floor.
5. **Distillation and speed LoRAs and fp16_fast** shift color and contrast (artokun SKILL.md, §5.3).
6. **Frame interpolation** warps and blends line art (§3.4).

### 3.2 Techniques reported to help
- **I2V from a finished plate, never T2V.** Every source agrees (Seedance guide, superduperai, Civitai comments).
- **Style LoRA at moderate strength** (Anime Style v2 author: strength 1.0 at 4 steps; v1 up to 1.2).
- **Line-art control from Blender** (Grease Pencil Line Art → Fun Control canny/lineart or VACE scribble), so the model doesn't have to invent where lines go.
- **Small motion, locked camera, one beat, under ~6 s** (superduperai, Seedance, EasyWan22).
- **[Suggested]** For Wan VACE or Fun Control, lower the control strength near the end of sampling and keep the reference image active, so lines follow the control while texture follows the plate. Tune this per shot. No source gives numbers.

### 3.3 Separating motion from line rendering
The most robust idea from the research is to **not ask the video model to draw the final lines.**

**A. Line-art colorization / reference propagation models**
- **AniDoc** colorizes a line-art sequence from a character-design reference (`--control_image` sketch video, `--ref_image`). Official code expects 14 frames. https://github.com/yihao-meng/AniDoc · ComfyUI port https://github.com/LucipherDev/ComfyUI-AniDoc
- **LVCD** does long lineart video colorization with sketch-guided ControlNet and reference attention. https://github.com/luckyhzt/LVCD
- **ToonCrafter** does generative cartoon keyframe interpolation. https://github.com/Doubiiu/ToonCrafter. A fork adds sketch guidance, including a middle-frame sketch: https://github.com/mattyamonaca/ToonCrafter_with_SketchGuidance
- For engraving, the flow inverts: *lines are the color*. A practical route is to render line art from Blender and composite your **real hatching texture** onto it (next item).

**B. Example-based propagation (non-generative)**
- **EbSynth 2** (2025) propagates painted keyframes with patch-based synthesis, "without using AI," so it doesn't hallucinate lines. https://ebsynth.com/ · CG Channel coverage https://www.cgchannel.com/2025/10/ebsynth-2-can-turn-video-into-animation-without-using-ai/ · settings guide https://ebsynth.com/advanced-settings-guide. Workflow: generate the motion with any video model (or render it from Blender) → hand-finish or generate engraving keyframes → EbSynth carries the hatching across frames. It breaks on large occlusions and fast motion. Add keyframes at clear poses.

**C. Procedural re-rendering**
- **pdoom.video "Woodcut Print" and "Copperplate Engraving" styles.** These are not diffusion. They're code-based renderers (the site credits Claude Opus for the style prompts and engines), and they encode the engraving grammar explicitly: "Tone is made of lines, never of fills"; "Every line swells and tapers"; the woodcut rule "Black is the wood, white is what the knife removed." The woodcut engine has a `woodcutFilter` for "re-drawing footage" with this advice: "For a moving shot, re-run it on twos (12 fps) with the same `seed` so the cuts stay stable where the image does." https://pdoom.video/styles/woodcut/ · https://pdoom.video/styles/engraving/
  - This fits a rule-based pipeline well: let diffusion (or Blender) provide **motion and tone**, then re-render the hatching **deterministically on 2s** with a fixed seed. That guarantees the line grammar. Evidence is a single demo site, so treat it as a promising direction, not proven at scale.

### 3.4 Interpolation choices
- Use **no interpolation** for stepped looks. The EasyWan22 author turns VFI off.
- If you need to interpolate (for example 16 → 24 fps before decimation), anime-aware options include **GMFSS** (fork: https://github.com/Houssemamor/GMFSS-Interp) and **AnimeInbet** for line-drawing inbetweening (paper: "Deep Geometrized Cartoon Line Inbetweening," https://arxiv.org/html/2309.16643). For held drawings, **deduplicate first**, then interpolate between distinct drawings only. TheAnimeScripter bundles dedup, VFI and upscaling: https://github.com/NevermindNilas/TheAnimeScripter
- RIFE is the default in most Wan workflows (blender-wan-6gb, the r/comfyui Animate post). Search summaries say it blurs flat-color line art, but I didn't find a controlled comparison, so that claim is anecdotal.

### 3.5 Post-processing for line consistency ([Suggested], standard compositing, not from a single source)
1. Grade each frame to a fixed reference plate (ColorMatch, §5.3).
2. Threshold or posterize to 2 values (woodcut) or 2–3 tones (cel). This removes the gradients the model sneaks in.
3. Re-extract lines (a lineart preprocessor or edge detection), clean them, and overlay or replace them. Or use EbSynth or procedural hatching as above.
4. Decimate to 2s/3s *after* steps 1–3, so you only clean the frames you keep.

---

## 4. Multi-character pose-guided animation

### 4.1 MultiAnimate (verified)
- **What it is:** "MultiAnimate: Pose-Guided Image Animation Made Extensible," **CVPR 2026** (Hu et al.). https://arxiv.org/abs/2602.21581 · CVF https://openaccess.thecvf.com/content/CVPR2026/html/Hu_MultiAnimate_Pose-Guided_Image_Animation_Made_Extensible_CVPR_2026_paper.html · project https://hyc001.github.io/MultiAnimate/ · code https://github.com/hyc001/MultiAnimate · weights `N00B0DY/MultiAnimate` on HF.
- **Method:** built on Wan2.1-I2V-14B-720P and the UniAnimate-DiT codebase. It adds per-person **tracking masks**, an **Identifier Assigner** (masks → one-hot identity label map), and an **Identifier Adapter** for positions and inter-person spatial relations. Trained on 2-person data, it generalizes to 3 (standard model) and **up to 7 (extended model)**. The paper explains why masks are needed: when two people rotate and swap places, "per-person tracking masks are necessary to fix a unique correspondence between each character and its motion trajectory."
- **Status:** the README has demo scripts (`examples/inference_multi3.py`) and pre-annotated 3- and 4-person demos. The repo is very new (0 stars when fetched), so expect rough edges. No ComfyUI node found.

### 4.2 Other options
- **SCAIL / SCAIL-2 (zai-org):** multi-character driving through **color-coded masks**. "Color — encodes the correspondence between character regions and the driving motion," and "Without a correct mask Animation mode collapse into Replacement-Mode behavior." It has multi-reference inference (Jun 2026), ComfyUI integration, and training code (Aug 2026). SCAIL-Pose extracts multi-person pose with SAM3 masks. https://github.com/zai-org/SCAIL-2/blob/wan-scail2/README.md · https://github.com/zai-org/SCAIL · https://github.com/zai-org/SCAIL-Pose · ComfyUI guide (Chinese) https://comfyui.nomadoor.net/zh/basic-workflows/scail-2/. **SCAIL-2 is the most production-ready open multi-character option I found.**
- **Wan 2.2 Animate:** officially single-person masking. "This mask extraction process is designed for single-person videos ONLY… For multi-person video, users are required to either develop their own solution or integrate a suitable open-source tool." The workaround is manual SAM2 or Points Editor (KJNodes) masks per person, swapping one character per pass. https://github.com/Wan-Video/Wan2.2/blob/main/wan/modules/animate/preprocess/UserGuider.md
- **UniAnimate-DiT:** single-person, Wan2.1-I2V-14B-based. It's the base MultiAnimate builds on. https://github.com/ali-vilab/UniAnimate-DiT
- **Animate-X (Ant Group):** for *anthropomorphic and non-human* characters, which is relevant for caricature or animal illustrations. https://github.com/antgroup/animate-x/
- **StableAnimator:** identity-preserving, human only. https://github.com/Francis-Rings/StableAnimator
- **DreamActor-M2:** universal and multi-character in the paper, but the authors restrict core code access. https://arxiv.org/abs/2601.21716
- **Wan 2.7 Reference-to-Video (API node in ComfyUI):** multiple named references ("character1", "character2") in the prompt. https://docs.comfy.org/built-in-nodes/Wan2ReferenceVideoApi

### 4.3 Attention Couple / regional masking
- **Attention Couple and Comfy Couple are SD1.5/SDXL UNet tools.** Search summaries say they don't apply to Wan's DiT. Node pages: https://comfy.icu/node/PromptChain_AttentionCouple · https://comfy.icu/node/Comfy-Couple. I found **no maintained regional-prompting implementation for Wan or LTX video DiTs.** It's still useful for the **still keyframes** (SDXL or AnimateDiff era), where it prevents trait bleed between two characters in one plate.
- What replaces it for video is **mask-conditioned identity**: MultiAnimate's identity map, SCAIL-2's color masks, and VACE `control_masks` for regenerating one character at a time.

### 4.4 Identity-bleed fixes reported
1. Per-character masks with consistent colors and IDs across reference, driving and extra refs (SCAIL-2, MultiAnimate).
2. Generate the composition, then regenerate each character separately with its own reference and mask. Apatero describes this two-pass approach [Practitioner] https://apatero.com/blog/multi-character-scenes-two-locked-identities
3. **[Suggested]** For Blender-driven shots, export **one armature per character** (B2ControlNet supports multiple) and also render an **ID mask pass** (Cryptomatte or object-index pass), which gives you the tracking masks MultiAnimate and SCAIL-2 need, with no SAM error.

---

## 5. First-frame / last-frame keyframe chaining

### 5.1 What each model supports
| Model | Feature | Key constraints | Source |
|---|---|---|---|
| **Wan 2.1 FLF2V / Wan 2.2 14B FLF2V** | Start and end image | `WanFirstLastFrameToVideo`. Width and height multiples of 16, length 4n+1 (81 ≈ 5 s @ 16 fps). | [Official] https://docs.comfy.org/tutorials/video/wan/wan2_2 · https://docs.comfy.org/built-in-nodes/WanFirstLastFrameToVideo · https://blog.comfy.org/p/wan22-flf2v-comfyui-native-support |
| **Wan VACE** | Any frames fixed, gray (127) for frames to generate. `firstclip` extension task | "generate 5s video clips one by one, while using `firstclip` video extension task to keep the temporal consistency" | [Official] https://github.com/ali-vilab/VACE/blob/main/UserGuide.md |
| **LTX-2.x** | First/last frame (`last_frame_uri`), **multi-keyframe** (`KeyframeInterpolationPipeline`, ComfyUI `LTXVAddGuide` chained or `LTXVAddGuideMulti`) | `(F-1)%8==0`, 32-px dims, explicit duration with a last frame. "Describe the path, not the endpoints." "Give distance room to happen… try 121 frames instead of 97." Guide `frame_idx` rounds to multiples of 8 for later guides. | [Official] https://ltx.io/blog/first-last-frame-ai-video · https://docs.comfy.org/built-in-nodes/LTXVAddGuide · https://github.com/Lightricks/LTX-2/blob/main/packages/ltx-pipelines/docs/conditioning.md |
| **Kling** | Start and end frame ("Add End Frame" in I2V). **Kling 4.0 "Keyframes" entry: up to 10 keyframe images (`first_frame`, `middle_frame`, `last_frame`), native clips up to 30 s.** Kling 4.0 Flash does *not* support first/last or multi-keyframe. | "content of the first and last frame… should be as similar as possible, as significant differences may cause a lens switch." The 4.0 manual example prompt: "@start is the first frame. @end is the last frame… Ensure the final frame matches the last frame reference." Ten keyframes in one 30 s clip make Kling 4.0 the closest closed-model match to pose-to-pose. | [Official] https://kling.ai/quickstart/ai-video-start-end-frames · manual https://kling.ai/document-api/api/usage-guide/kling-4-0.md |
| **Veo 3.1** | `image` + `lastFrame` (interpolation), `referenceImages` (≤3), video extension | **Preview IDs shut down Oct 22 2026 in the Gemini API.** Check current GA or Omni equivalents. | [Official] https://aistudio.google.com/docs/veo · https://ai.google.dev/gemini-api/docs/video · https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-capabilities-in-the-gemini-api/ |
| **Runway** | Gen-4/4.5 I2V is first frame only per a third-party guide. Use Runway's keyframe tools or API roles for last frame | Third-party, verify in app | [Practitioner] https://www.dreamdrive.ai/learn/runway/runway-first-and-last-frame-product-animation/ |
| **Hailuo / MiniMax** | Start and end frames on H3 and Hailuo 02, not on 2.3 (per a third-party API aggregator) | Verify against MiniMax's docs | [Practitioner] https://docs.unifically.com/models/video/minimax/hailuo |
| **ToonCrafter** | Cartoon interpolation between two keyframes, optional sketch guidance | 512 px, short clips | [Official] https://github.com/Doubiiu/ToonCrafter |

### 5.2 Chaining patterns
- **Last frame → next first frame.** LTX calls this "a workflow pattern assembled from documented inputs, not a dedicated feature." Wan users do the same. It's simple, but motion can stall or reverse at the seam, because the model only sees a still, not velocity.
- **Overlap continuation.** Condition the next segment on the last *N* frames (Wan VACE `firstclip`, PainterI2VExtend `overlap_frames` 4–8 and `continuity_strength` 0.1–0.2, the Pusa extension using "the last ~13 frames"). This carries momentum across the seam. https://github.com/LDNKS094/ComfyUI-Painter-I2V-AIO · https://comfyui-mcp.artokun.io/docs/blog/video-extend-pusa-comfyui
- **Context windows (one long shot).** `WanContextWindowsManual` (core ComfyUI) uses overlapping 81-frame windows. WanVideoWrapper's context options suggest a window around 81 and overlap around 16. https://github.com/arasarkan/blender-wan-6gb · https://github.com/kijai/ComfyUI-WanVideoWrapper
- **Stable Video Infinity (SVI), EPFL.** LoRAs trained with "error recycling" to reduce drift over very long Wan generations. A `svi_wan22` branch has SVI 2.0 / 2.0 Pro. https://github.com/vita-epfl/Stable-Video-Infinity · paper https://arxiv.org/html/2510.09212
- **Pose-to-pose with keyframes ([Suggested]):** treat your **golden poses as plates**. Each segment is FLF2V between adjacent key poses (Wan or Kling), or one LTX multi-keyframe pass with the key, anticipation and overshoot poses at chosen `frame_idx`. This is the closest mapping to classical pose-to-pose and keeps every key pose exactly as drawn.

### 5.3 Color, drift and seam fixes
- **Color-match every segment to one fixed reference, not the previous clip.** The ziziura blog (Japanese, Feb 5 2026; *note that the page also lists NSFW LoRAs*) explains that matching to each clip's first frame lets color drift accumulate across clip 1→2→3, so it routes all clips to a common reference image. https://ziziura.edolls.net/comfyui-workflow-wan22-customize/
- **KJNodes `ColorMatchV2`**, method `hm-mkl-hm`, strength 1.0 (drop to ~0.6 if washed out). Use **bf16 instead of fp16_fast** because "fp16_fast's reduced precision drifts over the generated tail and compounds the saturation." The same source also says to color-match each new segment to the previous one before concat. *Note the tension with ziziura.* For a fixed illustrated palette, the fixed-reference approach makes more sense. https://github.com/artokun/comfyui-mcp/blob/main/plugin/skills/video-extend/SKILL.md
- **Overlap and drop duplicates at the seam.** "Overlap a few frames between segments and drop duplicates at concat," and "restate the subject in the prompt each hop" (Pusa blog).
- **First-frame flicker in long Wan runs.** In Wan2.1 issue #369 (open), users report color shifts and flicker in the first frames above 81 frames, and one commenter attributes it to the VAE. The workaround is to trim the first few frames. https://github.com/Wan-Video/Wan2.1/issues/369
- **For engraving and woodcut specifically ([Suggested]):** posterizing or thresholding to 1-bit (§3.5) erases most color and exposure drift for free, which is a real advantage of monochrome styles.

---

## 6. Recommended end-to-end workflow for engraving and woodcut illustrations ([Suggested])
*A synthesis of the sources above. Each step names the source tools. It's untested as a whole.*

1. **Plates first.** Produce the key-pose stills in your existing image pipeline: golden poses, plus anticipation and overshoot poses for big actions, drawn with the squash and stretch you want. These are the "drawings." The video model only in-betweens.
2. **Block motion in Blender (optional, recommended for acting and multi-character shots).** Rig a proxy character, animate pose-to-pose with *stepped* or overshooting curves, and add lattice or shape-key squash. Export: (a) OpenPose per armature (B2ControlNet, or toyxyz rig), (b) a Grease Pencil **Line Art** pass, (c) a depth pass, (d) an object-ID mask pass. Render at 16 fps for Wan, or 24 for LTX.
3. **Generate motion.**
   - Single character, simple action: **Wan 2.2 FLF2V** between adjacent plates, or **LTX-2.x multi-keyframe** with all key poses at chosen frame indices. Static-camera prompt, negatives from §1.7, style LoRA if one fits.
   - Acting or complex motion: **Wan VACE or Fun Control** driven by the Blender line-art or depth pass plus the plate as reference. Use pose control only when deformation doesn't matter.
   - Two or more characters: **SCAIL-2** (color masks) or **MultiAnimate**, with Blender ID masks.
   - Closed-model fallback for deformation-heavy beats: **Seedance or Kling** start/end frames (best measured squash and stretch). Accept less control.
4. **Stabilize lines.** Color-match to a single master plate (ColorMatchV2) → threshold or posterize → then either (a) EbSynth 2 from hand-finished keyframes, or (b) a deterministic hatching or woodcut re-render on 2s with a fixed seed (pdoom-style procedural approach), or (c) for cel, line re-extraction plus flat fill.
5. **Impose timing.** No smooth VFI. Decimate to 2s for action and 3s for holds (select every Nth frame, then duplicate). Optionally hand-pick or insert smear frames as stills.
6. **Chain shots.** FLF2V or keyframes between plates. When chaining tails, use 4–8 overlapping frames, a fixed color reference, and drop the duplicate frames.
7. **QA against the principles.** AnimationBench's dimension definitions make a usable checklist: anticipation, follow-through, slow in/out, squash and stretch, solid drawing, exaggeration, IP/identity preservation. https://github.com/VideoVerses/AnimationBench

---

## 7. Open problems and gaps
1. **No smear, on-twos or squash-and-stretch motion LoRAs** for Wan, LTX or Hunyuan were found. Public-domain cel cartoons are a candidate training set.
2. **Variable-hold decimation** (holds on 2s, 3s or 4s depending on motion) has no off-the-shelf ComfyUI node. It needs a small script.
3. **Skeleton control can't encode volume change.** Squash and stretch through control requires line or depth renders of deforming meshes. I found no published tests of how well Fun Control or VACE follow *non-anatomical* deformation.
4. **Line-art survival through video VAEs** (fine hatching, engraving) is unmeasured in the sources. Test encode/decode round-trips before committing.
5. **Regional prompting (Attention Couple) has no maintained DiT-video equivalent.** Mask-based identity (MultiAnimate, SCAIL-2) is the current substitute.
6. **AniMatrix**, the one model built specifically for "art, not physics" motion, has no released weights as of v3.
7. **Text control of easing (slow in/out) and arcs** is basically absent. Trajectory tools (ATI, Wan-Move speed curves) are the only lever, and nobody has documented using them for classical arcs.
8. **Closed-model churn.** Veo 3.1 Preview IDs were retired Oct 22 2026. Kling, Seedance and Hailuo versions change every few months. Pin model versions in your pipeline and re-test.
9. **Evidence quality.** Most per-model prompting advice comes from single-author blogs or SEO-style guides, and the Genativity scores come from a vision-model judge. AnimationBench is the only systematic measurement found, and it doesn't cover LTX.
10. **Licensing.** The most useful anime-motion LoRA (Civitai 2222779) is non-commercial and trained on unlicensed material. Check the license on every LoRA before using it in a commercial edition.

---

## Source index
*Link check, Dec 4 2026: all 108 URLs in this file were requested. 104 returned HTTP 200 to curl. The other 4 (Runway help, ziziura blog, two GitHub blob pages that were rate-limited) were confirmed with a browser-style fetch or the raw file. Reddit and Civitai pages load, but Reddit comment threads couldn't be read in full. One candidate source (a Seedance '2d-anime-grammar.md' on GitHub) was dropped because the file was empty.*

Papers: AniMatrix https://arxiv.org/html/2605.03652v3 · AnimationBench https://arxiv.org/abs/2604.15299 · Controllable Exaggeration https://arxiv.org/abs/2610.12316 · MultiAnimate https://arxiv.org/abs/2602.21581 · Uni3C https://arxiv.org/html/2504.14899 · SVI https://arxiv.org/html/2510.09212 · AnimeInbet https://arxiv.org/html/2309.16643 · DreamActor-M2 https://arxiv.org/abs/2601.21716

Repos: VACE https://github.com/ali-vilab/VACE · VideoX-Fun https://github.com/aigc-apps/VideoX-Fun/ · Wan2.2 https://github.com/Wan-Video/Wan2.2 · WanVideoWrapper https://github.com/kijai/ComfyUI-WanVideoWrapper · ComfyUI-LTXVideo https://github.com/Lightricks/ComfyUI-LTXVideo/ · LTX-2 https://github.com/Lightricks/LTX-2 · MultiAnimate https://github.com/hyc001/MultiAnimate · SCAIL-2 https://github.com/zai-org/SCAIL-2 · SCAIL https://github.com/zai-org/SCAIL · UniAnimate-DiT https://github.com/ali-vilab/UniAnimate-DiT · Animate-X https://github.com/antgroup/animate-x/ · StableAnimator https://github.com/Francis-Rings/StableAnimator · Uni3C https://github.com/alibaba-damo-academy/Uni3C · ATI https://github.com/bytedance/ATI · Wan-Move https://github.com/ali-vilab/Wan-Move/ · SVI https://github.com/vita-epfl/Stable-Video-Infinity · ToonCrafter https://github.com/Doubiiu/ToonCrafter · AniDoc https://github.com/yihao-meng/AniDoc · LVCD https://github.com/luckyhzt/LVCD · AnimateDiff https://github.com/guoyww/AnimateDiff · blender-wan-6gb https://github.com/arasarkan/blender-wan-6gb · Painter-I2V-AIO https://github.com/LDNKS094/ComfyUI-Painter-I2V-AIO · GMFSS-Interp https://github.com/Houssemamor/GMFSS-Interp · TheAnimeScripter https://github.com/NevermindNilas/TheAnimeScripter · AnimationBench https://github.com/VideoVerses/AnimationBench

Docs and model cards: listed inline in §§1–5.
