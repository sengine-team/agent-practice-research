# Two-stage AI image and video pipelines: cheap blocking first, quality render second (landscape as of 4 Dec 2026)

**For:** Nate West's print/publish and creative pipeline. Local kit: RTX 5070 Ti (16 GB VRAM), ComfyUI, Blender.
**Researched:** 4 December 2026 (America/New_York). Prices and versions change monthly in this field. Every price below was read from a vendor page or a named third-party test on the date shown, and a model can retire within a quarter (see §10).

**Claim tags**
- **[sourced]**: stated on the cited page (release note, model card, pricing page, repo, or a named benchmark).
- **[estimate]**: my arithmetic or extrapolation from sourced numbers. The working is shown.
- **[design proposal]**: my recommendation. It is not a measured fact.

**Benchmark caveat (applies throughout).** Most 16 GB timings come from one source, VRAM16 (vram16.ullu-egg.com). One person runs it, with an AI assistant doing the testing, on an **RTX 5080** with **64 GB system RAM**. A 5070 Ti is slower, roughly 15–25% on these workloads **[estimate, from the two cards' shader counts and bandwidth. Not measured]**. Where a 5070 Ti-specific number exists I use it and say so.

---

## 0. TL;DR

1. **The two-stage idea is now built into vendor products, and one result changes how you should use it.** ByteDance's Seedance 2.5 ships a "draft" mode: a cheap 480p preview whose `draft_task_id` drives the 1080p final **[sourced, ComfyUI changelog v0.38.0, 29 Sep 2026]**. In Segmind's test, re-rendering the *same prompt and seed* at 1080p without the draft ID produced a different shot: 0.26 frame correlation, against 0.96 when the draft ID was used **[sourced, Segmind, 2 Oct 2026]**. **Lesson: a seed does not hold a shot across resolution changes. To keep a draft, carry the draft itself forward (latent upscale, low-denoise refine, or video-to-video). Do not re-roll it at a higher resolution.**
2. **Best new local layout tool: FLUX 3 Image Klein** (BFL, 15 Oct 2026). It is a 5.6B open-weights model with **bounding-box layout control**, meaning you draw boxes for "what goes where." It also does editing and up to 10 reference images. It takes about 2.9 s per 1 MP image in int8 on a 16 GB card **[sourced, BFL blog. VRAM16]**. Its licence is free for commercial use under $5M revenue **[sourced]**.
3. **Best local video stack for 16 GB: LTX-2.5** (Lightricks, Jul 2026, 22B, audio and video). It supports first/last-frame and multi-keyframe input, depth/pose/edge control through "IC-LoRAs," and a built-in 2× latent upscaler. On a **5070 Ti** it takes about 61–66 s per ~5 s shot in int8 **[sourced, 2BFT, 20 Nov 2026]**. One studio blocks camera moves in Blender with grey boxes, then has LTX-2.5 render them photoreal **[sourced, 2BFT]**.
4. **Licence warning: the MiniMax H3 open-weights video model excludes the United States.** Its licence lists the EU, UK, South Korea and **USA** as "Excluded Territories" **[sourced, LICENSE on Hugging Face]**. Nate is in the US, so he should not run it locally without MiniMax's separate licence application.
5. **Best local upscaler: SeedVR2 7B int8** (Apache 2.0, built into ComfyUI since Jun–Jul 2026). It takes 512→2048 px in about 2.1 s with a 10.8 GB peak, and a 5 s 480p video to 1664×960 in about 137 s **[sourced, VRAM16]**. It is conservative, meaning it adds detail without re-imagining the image, which is what you want against drift.
6. **Image-to-3D runs well on the 5070 Ti now.** TRELLIS.2 (MIT) and Pixal3D are built into ComfyUI. On a 5070 Ti they took 169 s and 108 s, with peaks of about 14–15 GB **[sourced, note.com test, 25 Oct 2026]**. Pixal3D stayed closer to the input image.
7. **LLM-to-Blender is official now.** Blender Lab ships an MCP server (MCP is the protocol that lets an AI assistant drive another app), and a Claude Desktop "Blender connector" built by Blender developers **[sourced]**. Treat it as a layout-and-scripting assistant, not a precise scene builder. In 2026 research, frontier models scored below 60% on precise 3D world editing **[sourced, VibeWorlding]**.
8. **Dead or dying services you should not build on:** World Labs **Marble shuts down 8 Jan 2027** (plan changes end 8 Dec 2026) **[sourced]**. **Sora** app closed 26 Apr 2026 and its API 24 Sep 2026 **[sourced]**. ComfyUI has also retired Veo 2, GPT Image 1.5 and Seedance 1.x nodes **[sourced]**.
9. **Best hosted keyframe video: Kling 4.0** (Oct 2026). It takes up to **10 keyframe images**, makes clips up to 30 s, and outputs up to 4K/HDR, at $0.157/s for 720p, $0.235/s for 1080p and $0.549/s for 4K on Runway Dev **[sourced]**.
10. **Unknown that matters most: Nate's system RAM.** The big local video models (LTX-2.5, Wan 2.2 A14B) push weights out to system RAM. VRAM16 saw peaks of about 53–55 GB. One 5070 Ti studio runs LTX-2.5 on 32 GB **[sourced]**, and a different 32 GB user hit memory exhaustion at 8 s 720p **[sourced, Qiita]**. **64 GB is the safe target [design proposal].**

---

## 1. The two-stage idea in plain language

"AI slop" mostly comes from asking one model to decide everything at once: what is in the frame, where it sits, the camera angle, the pose, the lighting and the surface detail. When the model guesses, you get generic composition, drifting faces and mushy hands. The fix film and game studios use is **separation of concerns**:

| Stage | What gets decided | Who decides | Cost | Why cheap is OK |
|---|---|---|---|---|
| **0. Blocking** | Where things are, camera lens and angle, poses, timing | **You**, in Blender (grey boxes, posed rigs, a real camera) or with an LLM writing Blender scripts | Seconds per change, no GPU diffusion | Geometry is exact. No AI guessing |
| **1. Drafts** | Rough look, mood, colour and composition, tried many times | A fast "distilled" model, guided by maps rendered from Stage 0 | ~2–10 s per image locally. Cents per image hosted | You will throw most of them away |
| **2. Final render** | Surface detail, texture, lighting finesse, resolution | A strong model refining the *chosen draft*, plus an upscaler | 10 s to minutes locally. $0.05–$3+ hosted | Only on approved frames |

**Terms used below, explained once:**
- **Conditioning / control map:** an extra image the model must obey, alongside the text prompt. Kinds of map:
  - **Depth map:** greyscale, where near is light and far is dark. It locks the 3D layout.
  - **Normal map:** colours that encode which way each surface faces. It locks the surface shape.
  - **Canny / lineart:** outlines. They lock edges.
  - **Pose / OpenPose / DWPose:** a stick-figure skeleton. It locks body position.
- **ControlNet:** an add-on network that makes a diffusion model follow a control map. A **Union** ControlNet handles several map types in one file. **T2I-Adapter** is a lighter variant of the same idea.
- **IP-Adapter / Redux / reference images:** feed an *example image* so the model copies its style or identity. In 2026 this has largely moved *inside* the base models as "multi-reference editing" (FLUX.2/3, Qwen-Image-Edit, Kling "Elements").
- **Distilled / turbo model:** a model retrained to finish in 4–16 steps instead of 30–50. It is several times faster, usually with slightly less detail.
- **img2img / denoise strength:** start from an existing image and repaint only part of the noise. Denoise 0.25 means "keep 75% of the structure." Low denoise is the main tool against drift.
- **Drift:** a later stage changes things the earlier stage settled, such as a different face, a moved object or a new colour grade.
- **LoRA:** a small add-on file (tens to hundreds of MB) that teaches a model a character, style or product.
- **Latent upscale:** enlarging the model's internal compressed image ("latent") and refining it. It keeps the draft's structure better than re-generating from scratch.
- **FLF2V / keyframe video:** "first-last-frame to video." You supply the start image, the end image, and optionally middle images, and the model fills in the motion between them.
- **Frame interpolation:** inventing in-between frames to raise the frame rate, for example 16→48 fps. It needs no diffusion. RIFE, FILM and GIMM-VFI do this.
- **Gaussian splat:** a 3D scene stored as millions of soft coloured blobs. It looks photoreal and is fast to view, but it is not a normal mesh you can easily edit or rig.

---

## 2. Stage 0–1 tools: cheap blocking and control (images)

### 2a. Control methods and draft models you can run locally

| Tool (release) | Where it runs | Role in pipeline | Control strength | Drift risk into Stage 2 | Cost on 16 GB | Licence (commercial?) |
|---|---|---|---|---|---|---|
| **Z-Image Turbo + Fun ControlNet Union 2.1** (Nov–Dec 2025, updated Feb 2026) | Local, ComfyUI core | **Fastest draft-with-control.** Depth, Canny, HED, Pose and inpaint, 8 steps | High (true ControlNet) | Medium. Turbo look differs from the final models | Base model ~2.2 s per 1 MP **[sourced, VRAM16]**. ControlNet adds VRAM. "24 GB more comfortable" per one guide **[sourced, Runpod]** | Apache 2.0, yes **[sourced, HF]** |
| **FLUX 3 Image Klein** (15 Oct 2026) | Local (ComfyUI day-one) and BFL API | **Layout by bounding boxes**, editing, up to 10 refs, native 4K | Medium-high for placement. Boxes "guide placement and scale but are not hard masks" **[sourced, BFL repo via search]**. No depth/pose ControlNet yet **[sourced, search of HF/GitHub, 4 Dec 2026]** | Low if Stage 2 uses Klein too | int8: 2.9 s per 1 MP, 11.8 GB peak. 9.5 s with the default prompt upsampler. 2K 14.5 s **[sourced, VRAM16]**. BFL: "under 9 s on RTX 4070" **[sourced]** | FLUX Kommunity: free under $5M revenue **[sourced]** |
| **Qwen-Image-Edit-2511** (23 Dec 2025) | Local and Qwen Chat | Edit with **native depth/edge/keypoint/sketch control** in the edit model. **Camera Angle** node plus "multiple angles" template re-renders a subject from a viewpoint you pick in a 3D viewport **[sourced, ComfyUI What's New]**. Built-in lighting and viewpoint LoRAs | High for pose transfer and re-angle | Low ("mitigate image drift" is a headline goal) **[sourced, model card]** | 20B-class. Fits with int8/fp8 and offload **[estimate. No 16 GB timing found]** | Apache 2.0 **[sourced, HF]** |
| **Qwen-Image 2.1 (+Turbo, +Fun ControlNet Union)** (Sep–Oct 2026) | Local | 7B text-to-image and edit, RGBA, 10 refs, 8-step Turbo | High with ControlNet | Low-medium | Turbo int8 ~3 s per 1 MP. Full 25-step ~8 s **[sourced, VRAM16]** | **Qwen Research License: research and evaluation only** **[sourced, HF / VRAM16]**. Not for Nate's commercial work |
| **FLUX.2 [dev] + Fun ControlNet Union 2602** (FLUX.2 Nov 2025. ControlNet Feb 2026) | Local, heavy | 32B quality model with Canny/HED/Depth/Pose/MLSD/Scribble/Gray | High | Low | 32B plus 8.2 GB ControlNet. Spills to RAM on 16 GB, slow **[sourced, InvokeAI docs]** | **FLUX [dev] Non-Commercial** **[sourced]**. Avoid for paid work |
| **FLUX.2 [klein] 4B** (Jan 2026) | Local | Very fast draft and edit, multi-ref | Medium (references, no ControlNet. The Union ControlNet is dev-only **[sourced, InvokeAI]**) | Medium | ~1.9–2.3 s per 1 MP **[sourced, VRAM16]** | 4B commercial OK per VRAM16 **[sourced]**. The 9B base is non-commercial **[sourced, VRAM16 UltraTex note]** |
| **FLUX.1 Kontext [dev] / Redux / Depth / Canny** (2024–May 2025) | Local | Legacy FLUX.1 tools. Still work, but superseded by FLUX.2/3 multi-ref | High (Depth/Canny) | Medium | ~12B | FLUX.1 [dev] non-commercial **[sourced, HF licence tag "other"]** |
| **SDXL + ControlNet / IP-Adapter / T2I-Adapter** (2023–24) | Local | Still the deepest ecosystem of pose/lineart/tile ControlNets and IP-Adapters. Good for stylised work | High | Medium-high (older aesthetic) | Fast, ~6–8 GB | OpenRAIL++, commercial OK (long-standing) |
| **SD 3.5 Large Turbo** (Oct 2024) | Local | Fast 4-step drafts | Medium (ControlNets exist but the ecosystem is thinner) | Medium | ~3 s per 1 MP **[sourced, VRAM16]** | Stability Community licence (revenue-capped) |
| **MOSS-Image Color and Depth Control** (Oct 2026) | Local | Compose from a **flat colour map plus a depth map**. The colour map is essentially a Blender flat-shaded render | High | Unknown | Unknown on 16 GB | Unknown, check card |

**Pose sources for Stage 0 [sourced unless tagged]:**
- **Blender rigs:** Rigify, or Mixamo-rigged characters posed in Blender, rendered as an OpenPose-style skeleton or as depth.
- **SAM 3D Body:** built into ComfyUI since Aug 2026. Detects a 3D body from a photo and exports pose and animation **[sourced, changelog v0.34.0]**.
- **DWPose / OpenPose / SDPose:** extract a skeleton from a reference photo.
- **Depth estimators:** Depth Anything 3 (built into ComfyUI since Jun 2026), Marigold V2 (depth, normals and *albedo*, built in since Sep 2026), and DepthCrafter for temporally stable video depth **[sourced, changelog, LTX docs]**.

### 2b. Blender ↔ ComfyUI bridges

| Tool | Status (checked 4 Dec 2026) | What it does | Verdict |
|---|---|---|---|
| **Blender's own render passes** (Z/Mist depth, Normal, Freestyle lines, Object/Material Index, Cryptomatte) | Built into Blender | Render each pass to PNG/EXR, then load as control maps. ComfyUI's Save EXR and ACEScg/LogC3 colour-space nodes handle 16-bit floats **[sourced, changelog]** | **Most reliable path. No plugin risk** **[design proposal]** |
| **StableGen** (sakalond) | 1,798★, pushed 4 Nov 2026, GPL-3.0 | A Blender add-on that renders guidance images from scene cameras, sends them to ComfyUI, and **projects the results back onto meshes** as textures. It also does TRELLIS.2 mesh generation plus auto-rig, masked texture edits, and Marigold PBR maps **[sourced, README]** | Best maintained AI-texturing bridge |
| **ComfyUI-Blender** (alexisrolland) | 224★, pushed 21 Aug 2026, GPL-3.0 | Runs ComfyUI workflows from inside Blender | Useful if you want a Blender-side UI |
| **ComfyUI-BlenderAI-node** (AIGODLIKE) | 1,609★, **last push 28 Nov 2025** | Node-based ComfyUI inside Blender | Was the standard. Now possibly stale |
| **Blended_Comfy** | **0★**, pushed 5 Sep 2026, MIT | Streams live depth, normal, UV, beauty and outline passes over localhost into ComfyUI nodes | Exactly the right idea, **but unproven** |
| **comfyui-blender-layout** | **0★**, pushed 5 Nov 2026, MIT | Blender (WebAssembly) inside a ComfyUI node: block scenes, animate people and cameras, render grey-model control passes | Unproven. Watch it |
| **comfyui-blender-temporal** | 0★, Jul 2026 | Loads EXR depth/normal *sequences* for video control | Unproven |
| **ComfyUI 3D camera nodes** (Camera Angle, Create Camera Info, Load3DAdvanced) | Core, Oct–Nov 2026 | Pick an orbit/look-at camera inside ComfyUI, output `camera_info` plus a plain-English shot description, frame any mesh **[sourced, changelog v0.40.0, v0.46.0]** | A lightweight alternative to opening Blender for simple re-angles |

### 2c. Hosted Stage 1 image options

| Service | Control features | Price (date) | Notes |
|---|---|---|---|
| **FLUX 3 Image** (BFL, 1 Oct 2026) | Bounding-box layout (`[top,left,bottom,right]` on a 0–1000 scale), editing, references | $0.041 at 768², **$0.048 at 1K**, $0.100 at 2K, $0.607 at 4K **[sourced, BFL release notes via search]** | Same box syntax as local Klein, so you can draft locally and finish hosted |
| **FLUX 3 Image Klein API** | Same, distilled. Includes "pixel restoration," which keeps unedited regions *exactly* | **$0.008 at 768², $0.009 at 1K**, $0.014 at 2K, $0.036 at 4K **[sourced, BFL docs]** | The cheapest high-quality draft API found |
| **Seedream 5.5** (ByteDance, Nov 2026) | T2I and edit, "Layers" variant | $0.02 at 1K–1.5K, $0.04 at 2K, $0.08 at 4K (Runway Dev) **[sourced]** | Cheap. Control is via references and prompt |
| **Nano Banana 2 / 2.1** (Google) | Multi-reference edit | 2.1: $0.04 at 1K, $0.06 at 2K, $0.12 at 4K **[sourced, Runway Dev]** | Strong instruction-following edit |
| **GPT Image 2 / 2.5 / 2.6** (OpenAI) | Edit and references | gpt-image-2 low $0.01 to high $0.20 at 1–2K. 2.6 $0.02–0.11 **[sourced, Runway Dev]** | GPT Image 1.5 is retired **[sourced]** |
| **Ideogram 4.6** | Precise Edit keeps untouched pixels unchanged, native 4K **[sourced, ComfyUI What's New]** | Not checked | Best for typography and covers **[design proposal]** |
| **Krea 3 Image** | Up to 8 references, precise edit **[sourced, changelog v0.41.1]** | Not checked | |

---

## 3. Stage 2 tools: high-quality render, refine and upscale (images)

### 3a. Strong base and refiner models (local unless noted)

| Model | Release | Size and 16 GB cost | Strengths | Licence |
|---|---|---|---|---|
| **FLUX 3 Image Klein (Base or Distilled)** | Oct 2026 | 5.6B. 2K ~14.5 s int8 **[sourced, VRAM16]** | BFL claims #1 open model on its *internal* Elo, ahead of Qwen-Image 2.1 and Krea 2 **[sourced, vendor claim, not independent]**. LoRAs trained on Base load into Distilled at scale ~0.75 **[sourced, BFL docs]** | Kommunity (<$5M free) |
| **Krea 2 (RAW + Turbo)** | Jun 2026 | 12B (BFL counts 12.9B). Turbo int8 1K ~5.3 s, 2K ~30 s **[sourced, VRAM16]** | Wide aesthetic range, 9 style LoRAs, train on RAW and run on Turbo **[sourced]** | Krea 2 Community License, gated. **Terms not verified** |
| **HiDream-O1 Image Dev** | May 2026 | Single 7.5 GB fp8 file. **2048² in ~16 s, 10.3 GB peak** **[sourced, VRAM16]** | Native 2K, edit, 10 refs | **MIT, commercial OK** **[sourced, HF]** |
| **Qwen-Image 2512 / Qwen-Image-Edit-2511** | Dec 2025 | 20B-class | Realism, text, consistency | Apache 2.0 **[sourced]** |
| **HunyuanImage 3.0 Instruct-Distil** | ComfyUI build Sep 2026 | 80B MoE (13B active). ~28 s per 1 MP, ~50 GB system RAM **[sourced, VRAM16]** | High quality. Heavy | Tencent licence (conditional) |
| **FLUX.2 [dev]** | Nov 2025 | 32B, slow on 16 GB | Top open quality at release | Non-commercial |
| **SD 3.5 Large** | Oct 2024 | ~15 s per 1 MP **[sourced, VRAM16]** | Mature. Now mid-pack | Stability Community |
| **Wan 2.2 (as image refiner)** / **Wan 2.6-T2I** | 2.2 Jul 2025 (open). 2.6 Dec 2025 (API) | — | Wan 2.2 low-noise expert is popular as a photoreal refiner **[estimate, community practice. Not verified this session]** | 2.2 Apache. 2.6 closed |

### 3b. Upscalers

| Upscaler | Local/hosted | Conservative or creative | Cost | Notes |
|---|---|---|---|---|
| **SeedVR2 3B/7B** (ByteDance, Jun 2025. ComfyUI core Jul 2026) | Local | **Conservative**, one step | Image 512→2048: 3B int8 1.85 s (6.1 GB), **7B int8 2.11 s (10.8 GB)**. 8× to 4096: 8.8 s **[sourced, VRAM16]** | Apache 2.0. Developers warn edges can over-sharpen on lightly degraded AI 720p **[sourced]**. Pair with colour match |
| **SUPIR** | Local (ComfyUI core since Apr 2026 **[sourced, changelog v0.20.0]**) | Creative-ish, SDXL-based | Slower, heavier **[estimate]** | Good for photos. Can hallucinate texture |
| **Tiled diffusion / Ultimate SD Upscale** (refine at low denoise in tiles) | Local | Tunable (denoise 0.2–0.35 is conservative) | Minutes per 4K **[estimate]** | Best when you want the *final model's* texture, not the upscaler's |
| **Real-ESRGAN / "Fast GAN"** | Local | Conservative, no diffusion | ~0.95 s 4× **[sourced, VRAM16]** | Clean lines for animation and graphics |
| **Iris-3B, Kandinsky ImageSR 2.0** | Local | — | 4.2 s / 10.8 s 4× **[sourced, VRAM16]** | Alternatives |
| **Magnific Precision Upscaler V2** | Hosted | Precision mode is conservative | **$0.25 per image ≤4096 px. $1.50 above** **[sourced, Runway Dev]** | Classic "creative" Magnific also exists in ComfyUI partner nodes |
| **Topaz (Wonder 4, Gigapixel-class)** | Hosted (ComfyUI partner node) or desktop | Both | Not checked | Wonder 4 added Nov 2026 **[sourced, changelog]** |
| **Clarity AI Crystal Upscaler** | Hosted | "Faithful," up to 200× **[sourced, changelog v0.39.2]** | Not checked | |
| **Bria Upscale Exact** | Hosted | Exact, up to 4× **[sourced, changelog v0.47.1]** | Not checked | Bria trains on licensed data. Matters for commercial safety **[design proposal]** |

### 3c. Keeping drift down between Stage 1 and Stage 2

Ranked by how much drift each removes **[design proposal, drawn from the sourced mechanics above]**:

1. **Carry the pixels or latents forward. Don't re-roll.** Refine the chosen draft with img2img at **denoise 0.2–0.4**, or use a latent upscaler. The Seedance result (0.96 frame correlation with the draft ID, 0.26 with only the same seed) is the clearest evidence that seeds alone do not transfer across resolutions **[sourced, Segmind]**.
2. **Re-apply the same control maps in Stage 2 at lower strength** (for example depth 0.4–0.6, ending at 60–70% of steps). This keeps geometry while letting the strong model repaint surfaces. For FLUX.2 Fun ControlNet the vendor recommends 0.65–0.80 **[sourced]**.
3. **Stay in one model family if you can.** Draft with FLUX 3 Klein Distilled and finish with Klein Base or the FLUX 3 Image API. They use the same box syntax and share text-encoder behaviour. A Turbo-to-different-model handoff is the largest drift source.
4. **Identity and style: train a LoRA** for any recurring character, product or book-series style. Use reference images (multi-ref edit) for one-offs. On Klein, LoRA strength ~0.75 on Distilled matched Base **[sourced, BFL]**.
5. **Regional control:**
   - FLUX 3 bounding boxes.
   - Masks from Blender Cryptomatte or Object Index, used for inpainting a region only.
   - Ideogram, FLUX 3 Klein API "pixel restoration," and Krea 3 "precise edit," which keep unedited pixels unchanged **[sourced]**.
6. **Colour lock:** ComfyUI v0.47's new **Transfer Color "wavelet"** method takes low frequencies (overall colour and grade) from a reference and keeps fine detail **[sourced, changelog 1 Dec 2026]**. Run it after upscaling.
7. **Fixed seeds are for A/B tests at the *same* resolution and settings only.**

---

## 4. Video: keyframes, control, interpolation, upscaling

### 4a. Keyframe and first/last-frame video models

| Model | Local/hosted (weights?) | Keyframe support | Motion/camera control | Cost | Licence / notes |
|---|---|---|---|---|---|
| **LTX-2.5** (Lightricks, Jul 2026. 22B, audio+video) | **Local**, ComfyUI templates. Also API | First frame and **any-frame image guides** (`--image PATH FRAME_IDX STRENGTH`). "Hold" uses the start image as a mid/end guide to stop camera wander **[sourced, HF card. 2BFT]** | **IC-LoRAs:** Union Control (depth/pose/edges), Motion Control (spline tracks drawn in the LTX Draw Tracks node), Pixel Spatial Upscaler, In/Outpainting **[sourced, LTX docs]**. Native multishot | **5070 Ti:** ~61–66 s per ~5 s shot. 15 s at 0.6 MP took 111 s. Plan 3–4 renders per kept shot **[sourced, 2BFT]**. 5080: 720p 5 s in 41 s, ~55 GB system RAM peak **[sourced, VRAM16]** | LTX-2.x Community: free commercial use under **$10M** revenue **[sourced]**. Gemma 4 12B text encoder |
| **Wan 2.2 A14B / TI2V-5B** (Alibaba, Jul 2025) | **Local** | FLF2V in the official ComfyUI templates. Multi-keyframe by chaining segments **[sourced, ComfyUI docs, note.com]** | **Fun Control** (pose/depth video), **VACE** (all-in-one control and edit), **Uni3C** camera ControlNet (core since 29 Jul 2026) **[sourced, Comfy docs, PR #14946]** | A14B with 4-step LoRA: 480p 5 s ~59 s, 720p ~226 s, ~53 GB RAM peak **[sourced, VRAM16]**. 5B: 720p 5 s ~234 s **[sourced]** | **Apache 2.0**, the cleanest licence. Biggest LoRA and guide ecosystem. Wan 2.5–3.0 are **API-only** **[sourced]** |
| **Wan-Animate-2** (Aug 2026, Wan 2.2 base) | Local (ComfyUI core v0.31.0) | Reference image plus pose video | Character animation and replacement from a driving pose | "Needs server-class GPUs" **[sourced, modeltrends]**. Not tested on 16 GB | Apache 2.0 |
| **HunyuanVideo 1.5** (Tencent, Nov 2025, 8.3B) | Local | I2V | — | 480p 5 s ~273 s. 720p impractical (~24 min) **[sourced, VRAM16]** | Tencent licence |
| **Hy-Nomas** (Tencent, 21 Oct 2026, 8B world model) | Local | Text or image start, then segment-by-segment steering | **Camera keys and timed actions per ~5 s segment** | 720p 10 s ~161 s **[sourced, VRAM16]** | Repo Apache 2.0, but VRAM16 reports the required decoder is **non-commercial** **[sourced, unverified at the primary source]** |
| **LIFT** (Sep 2026) | Local (Python only, no ComfyUI) | Single image | **Camera motion plus "what appears where in the last frame" boxes** | 640×352 5 s ~4 min after script edits **[sourced, VRAM16]** | Research. Interesting idea, not production-ready |
| **MiniMax H3 (open weights, 3 Aug 2026)** + pi-H3 1.5 2/4-step adapters (2 Dec 2026) | Local (heavy) and API | **First, last or both frames** (FL2VA checkpoint). Ref2VA checkpoint for references **[sourced]** | Fun ControlNet Union 2.0 **[sourced, changelog]** | FastH3 720p 5 s ~76 s on 5080. pi-H3 2-step 864×480 5 s 14.6 s on a 3090 **[sourced]** | **Licence excludes the USA, EU, UK and Korea** **[sourced, LICENSE]**. **Not usable by Nate without a separate licence** |
| **PAN 2** (Nov 2026, 29B world model) | Local | Text and first image, up to 20 s | Prompt must be fixed JSON (scene, timed events, camera) **[sourced, VRAM16]** | 1248×704 5 s ~506 s (50 steps) or ~113 s (25 steps) | Commercial OK per VRAM16 **[sourced, unverified at source]** |
| **CogVideoX** (2024) | Local | I2V | CameraCtrl-style LoRAs | — | Effectively superseded by Wan, LTX and Hunyuan **[design proposal]** |
| **Kling 4.0** (Kuaishou, Oct 2026) | Hosted | **Up to 10 keyframe images** (first, last, intermediate) **[sourced, Kling API manual]** | Camera via prompt or a **reference video for camera path and pacing**. "Elements" for persistent subjects. Video edit | Runway Dev: **$0.157/s 720p, $0.235/s 1080p, $0.549/s 4K**. 4.0 Flash $0.094/s **[sourced]** | 3–30 s, 720p/1080p/4K, HDR at 1080p+ **[sourced]** |
| **Seedance 2.5 (+ Draft/Final)** (ByteDance) | Hosted | I2V, references | — | Runway Dev: 480p $0.20/s, 720p $0.30/s, 1080p $0.68/s, 4K $1.10/s. Flash 480p $0.13/s **[sourced]**. Draft billed as 480p. Final at the normal 1080p rate. **Break-even is 1.22 takes** **[sourced, Segmind]** | Draft ID valid 7 days. The final cannot change prompt, duration or aspect ratio **[sourced]** |
| **Veo 3.1 / Veo 3.1 Fast** (Google) | Hosted | I2V, first/last frame (Veo 3.x feature, not re-verified this session) | — | 3.1: $0.40/s with audio, $0.20/s without. Fast: $0.15/s / $0.10/s **[sourced, Runway Dev]** | 4–8 s clips **[sourced, ComfyUI docs]**. Veo 2 retired |
| **Runway Gen-4.5 / Aleph 2.0 / Act Two** | Hosted | I2V | **Aleph 2.0: video-to-video edits** (restyle or change parts of a shot you blocked). Act Two: performance capture | Gen-4.5 $0.12/s. **Aleph 2.0 $0.28/s**. Act Two $0.05/s **[sourced]** | Aleph is the hosted "render my grey-box video" tool **[design proposal]** |
| **Luma Ray3.2 Modify Video V2** (Jun 2026) | Hosted | **Up to 64 keyframes at exact source-frame indexes** on a 20 s, 1080p video-to-video **[sourced, Luma via search]** | Restyle, reframe | 1080p ~144 credits/s. Plans from $30/month **[sourced via search. Credit→$ not verified]** | Dream Machine deprecated |
| **Wan 3.0 / 3.0 Prime** (Aug 2026) | Hosted | I2V, up to 30 s | — | $0.05/s 480p, $0.10/s 720p, $0.20/s 1080p. Prime $0.068–0.28/s **[sourced, Runway Dev]** | Closed weights |
| **MiniMax H3 Max / Hailuo 3** | Hosted | Recast, Extend, Reframe, Insert, **Camera Control** nodes **[sourced, changelog v0.44.0]** | — | H3 Max $0.05–0.08/s. Hailuo 3 Lite $0.03–0.04/s **[sourced]** | Hosted use is fine. The licence issue applies to the open weights |
| **Gemini Omni 1.2 Flash** (Google) | Hosted | — | — | $0.02/s 360p, $0.07/s 720p, $0.10/s 1080p, $0.21/s 4K **[sourced]** | **Cheapest hosted draft tier found** |
| **World Labs Atlas** (1 Sep 2026) | Hosted (web app and API) | 1–6 reference images | **"Pixel-perfect" camera control from explicit camera geometry**, up to 1 min at 1440p **[sourced, vendor claim]** | **Price not found** | Replaces Marble (shutting down) |
| **Sora** | — | — | — | — | **Discontinued**: app 26 Apr 2026, API 24 Sep 2026 **[sourced]** |

### 4b. Camera and motion control research models (open)

- **Uni3C** (Alibaba DAMO, SIGGRAPH 2025): unified 3D camera and human-motion control for Wan. Native in ComfyUI core since v0.29.0 (29 Jul 2026) **[sourced]**. Feed it a camera path, which you can export from Blender, to drive Wan.
- **ReCamMaster** (Kuaishou): re-renders an existing video from a new camera trajectory **[sourced, repo exists (moved). Current status not verified]**.
- **CameraCtrl** (2024): camera-pose conditioning for AnimateDiff/SVD-era models. Largely superseded by Uni3C and LTX Motion Control **[design proposal]**.
- **LTX Motion Control IC-LoRA:** draw spline tracks per object. Start with 3–4 keypoints per track **[sourced, LTX docs]**.

### 4c. Frame interpolation (cheap motion smoothing, no diffusion)

| Tool | Where | Speed | Use |
|---|---|---|---|
| **RIFE 4.26** | ComfyUI core since Apr 2026, plus the Frame-Interpolation pack | ~22 ms per 1080×1920 frame **[sourced, fastforks via search]** | Drafts, clean footage, odd retimes (16→24/25 fps). Can ghost on incoherent AI frames **[sourced]** |
| **FILM** | Core since Apr 2026 **[sourced]** | Medium | Large motions between keyframes |
| **GIMM-VFI** (NeurIPS 2024) | ComfyUI-Frame-Interpolation (MIT, pushed Mar 2026) | ~1,520 ms per 1080×1920 frame, about **70× slower than RIFE** **[sourced]** | Finals on AI video. Fewer tears, a bit softer |
| **Topaz Apollo / Runway "Enhance Frame Rate"** | Hosted | Runway: $0.30 per minute of video **[sourced]** | Hosted alternative |

**Rule [design proposal]:** generate at the model's native frame rate (Wan 16 fps, LTX 24 fps), interpolate *last*, after upscaling. Use RIFE to preview and GIMM-VFI for the final.

### 4d. Video upscalers and restorers

| Tool | Where | Cost | Character |
|---|---|---|---|
| **LTX-2.5 latent spatial upscaler ×2** and **Pixel Spatial Upscaler IC-LoRA** | Local, part of the LTX stack | Included in the shot time | **Least drift.** It refines the same latent rather than a new render **[sourced, HF card two-stage example]** |
| **SeedVR2 3B/7B int8** | Local, core | 5 s 832×480→1664×960: 3B 124 s, 7B 137 s. →2560×1408: 504 s and +30 GB system RAM **[sourced, VRAM16]** | Conservative. Doesn't fix already-broken text **[sourced]** |
| **FlashVSR** | Local and WaveSpeed API | 10 s 720p→1080p ~41 s, →4K ~52 s (5090) **[sourced, ComfyUI docs]** | Fast and conservative |
| **RelayVSR** | Local, core since Nov 2026 **[sourced]** | Unknown | New. Untested |
| **Topaz Starlight Fast / Astra (Creative)** | Hosted | 10 s 720p→1080p ~374 s **[sourced, ComfyUI docs]**. $ not checked | Astra is "strongest for fixing AI-generated video" but can be "more creative than expected" **[sourced]** |
| **Magnific Video Upscaler** | Hosted | $0.007/frame at 720p/1K, $0.012/frame at 4K **[sourced]** → about **$0.17/s at 24 fps** for 1K **[estimate: 0.007×24]** | |
| **Runway Ruby** | Hosted | $0.20/s below 4K, $0.40/s at 4K **[sourced]** | |
| **Flux Video Upscale V2, Pruna P-Video Upscale, ByteDance vCube (to 8K), Clarity Crystal Video** | Hosted partner nodes | Prices not checked | Exist in ComfyUI as of Aug–Dec 2026 **[sourced, changelog]** |

**Order of operations [design proposal, consistent with ComfyUI's "fix first, then upscale gradually" tip, sourced]:**
1. Fix bad frames (re-take, inpaint, or a Video Deflicker node, which is in core since Nov 2026).
2. Latent ×2 inside LTX.
3. SeedVR2 or FlashVSR to 1080p/2K.
4. Optionally Topaz or Magnific to 4K.
5. GIMM-VFI interpolation.
6. Grade.

---

## 5. Hybrid 2D/3D pipelines (2025–2026)

### 5a. Image → 3D mesh (to place, re-light and re-angle in Blender)

| Tool | Where | 5070 Ti / 16 GB cost | Quality notes | Licence / price |
|---|---|---|---|---|
| **Pixal3D** | Local, ComfyUI core since Aug 2026 | **108 s**, 14.5 GB peak (5070 Ti, 32 GB RAM) **[sourced, note.com]** | **Closer to the input image.** It estimates the camera with MoGe and aligns the shape to pixels. Small hole artefact in the test | Check card |
| **TRELLIS.2-4B** (Microsoft, Dec 2025) | Local, ComfyUI core | **169–227 s**, 13.9 GB peak (5070 Ti) **[sourced]** | Clean shape, but **repainted the texture pattern** (runes changed) **[sourced]**. Outputs ~700k faces, 4K PBR | **MIT** |
| **Hunyuan3D 2.1** (Tencent, Jun 2025) | Local | Shape 10 GB. Texture 21 GB. Both 29 GB **[sourced, repo via search]** → **shape-only on 16 GB** | PBR materials | Tencent community licence (excludes EU/UK/KR. US OK) **[sourced via search]** |
| **Hunyuan3D 3.6** | Hosted (ComfyUI partner node, 1 Dec 2026) | — | 2K/4K/8K textures, PBR **[sourced]** | Price not found |
| **Tripo H3.5** (v3.5-20261108) | Hosted | — | Text, image or multiview to 3D, upscale input | **$0.30 untextured, $0.40 textured**. HD texture +$0.10. Auto-rig $0.25 **[sourced, Tripo pricing]** |
| **Meshy 7.1 / N1 texture** | Hosted | — | N1 texture from up to 4 reference views. Image-to-relief | 20 credits mesh, 30 with 2K/4K texture, 35 with 8K **[sourced]**. **$ per credit not verified** |
| **Hyper3D Rodin Gen-2.5** | Hosted | — | — | 0.5 credits base **[sourced via search]**. **$ per credit not verified** |
| **SAM 3D Body** | Local, core | — | Person to 3D body, pose and animation export | — |

### 5b. Gaussian splats and world models

- **TripoSplat / Idol** (core since Jun and Nov 2026): one image to a 3D Gaussian splat, exported as SPZ, GLB or video. ComfyUI has native splat nodes, **Render Splat** with `camera_info`, and SPZ v4 loading **[sourced]**. *Use:* get a photoreal background you can orbit for camera blocking, render a frame from the chosen angle, then use it as a Stage 2 reference **[design proposal]**.
- **World Labs Marble:** **shutting down 8 Jan 2027**. No plan changes or credit purchases after **8 Dec 2026** **[sourced]**. **Do not adopt.**
- **World Labs Atlas** (Sep 2026): replaces Marble. Offers camera-controlled generation from 1–6 images, 3D reconstruction, and 360° panoramas **[sourced]**. Pricing not found.
- **Google Project Genie (Genie 4, 18 Nov 2026):** interactive, promptable worlds with native audio. **Google AI Ultra only (US, 18+)** **[sourced]**. It is built for exploring, not as an asset pipeline. I found no mesh or splat export **[sourced: not mentioned in launch post. Absence not proven]**. Use it for location scouting and mood only **[design proposal]**.
- **Hy-Nomas, PAN 2:** local world-model video with camera steering (see §4a).

### 5c. "Render in Blender, then diffuse" (the anti-slop core)

1. Block the scene in Blender: primitives, kitbash, image-to-3D meshes, a posed rig, and a real camera with a focal length.
2. Render passes:
   - depth (Mist, normalised)
   - normal
   - Freestyle line art
   - Object Index / Cryptomatte for masks
   - a flat-colour "clay" pass
   - for video, the same passes as image sequences
3. Stage 1 draft from those maps.
4. Stage 2 refine.
5. Optional: **StableGen projects the approved look back onto the meshes as textures.** Then the 3D scene can be re-rendered from new angles *without* re-generating, which keeps everything consistent across shots **[sourced: StableGen README. Workflow is design proposal]**.

**AI texturing options:**
- **StableGen** (GPL, active).
- **UltraTex** (core since Nov 2026): 6 views at 2048 baked to 4096. Took 187 s on 16 GB. **Built on FLUX.2 klein base 9B, which is non-commercial** **[sourced, VRAM16]**.
- **Meshy N1 / Tripo texture** (hosted).

---

## 6. LLM → 3D scene construction

| Tool | Type | Status | What it can do | Caveats |
|---|---|---|---|---|
| **Blender Lab MCP Server** (official) | Local add-on plus MCP server | Blender **5.1+** **[sourced]** | Any MCP client (llama.cpp, Claude, etc.) can inspect the scene and run Blender Python: build blockouts, set cameras, batch edits, explain node trees | **Runs LLM-generated code "without any guards"**. Blender recommends a VM or a machine without sensitive data **[sourced]** |
| **Claude Desktop "Blender connector"** | Connector, part of "Claude for Creative Work" | Built by Blender developers. Blender 4.2+. Any Claude plan **[sourced, Claude Academy]** | Same as above, plus works with Claude Code | Nate already pays for Claude Max, so this costs nothing extra |
| **mcp-for-blender** (ahujasid, formerly blender-mcp) | Community MCP | **37,228★, pushed 4 Dec 2026**, GPL-3.0 **[sourced, GitHub API]** | The popular community version. Also integrates asset sources (from the original project. Not re-verified) | Not affiliated with Blender |
| **SceneWeaver** (NeurIPS 2025) | Research agent | BSD-3, 1★ | Self-reflective tool-using agent that builds and refines indoor scenes in Blender **[sourced]** | Research code |
| **Holodeck / Holodeck 2.0** (CVPR 2024 / Aug 2025) | Research | Apache 2.0 (v1) | LLM-planned 3D environments. 2.0 adds open-domain editing **[sourced]** | Indoor and embodied-AI focus |
| **InteriorAgent** | Research | Pushed Aug 2026 | Text to `.blend` interior layout with relational constraints plus VLM feedback **[sourced]** | |
| **VibeWorlding** (HKUST(GZ) + Tencent, 2026) | Benchmark plus trained agent | — | MCP-controlled Blender sandbox. The agent sees 5 rendered views each turn **[sourced]** | **Key finding:** GPT-5.5 57.3%, Qwen3.8-Max 56.9% Pass@1. "The bottleneck traces to precise 3D world editing" **[sourced]** |
| LayoutGPT, SceneCraft, 3D-GPT (2023–24) | Research | Older | LLM writes layout specs or Blender code | Ideas absorbed into the MCP tools above |

**How to use LLMs here [design proposal]:**
- Have the LLM write *parameterised* Blender scripts that build the blockout, for example "a two-shot at a café table, 35 mm lens, eye level, characters 1.2 m apart." Then *you* nudge the result by hand.
- Ask it for the camera rig, the render-pass setup, and the batch export of control maps. That is where it saves the most time.
- Do not trust it for exact placement. The best models still fail about 40% of precise edits.
- The MCP loop is image-in-the-loop: the LLM renders, looks, and fixes. That fits Nate's orchestration model. A cheaper model can iterate on the blockout, with a human approval gate before Stage 2 spend.

---

## 7. Recommended pipeline for Nate's 5070 Ti + ComfyUI + Blender

All steps are **[design proposal]** unless a number carries a source tag. The commercial-licence filter was applied, since Nate sells printed and published work.

### 7a. Still images (covers, interiors, illustration)

| Step | Tool | Settings | Time (5070 Ti) |
|---|---|---|---|
| 0. Block | Blender (+ Claude Blender connector for scripting) | Grey boxes, posed rig (Rigify/Mixamo), real camera. Render **depth, normal, lineart, object-index masks** at the final aspect ratio | Minutes, human time |
| 1a. Draft with control | **Z-Image Turbo + Fun ControlNet Union 2.1** (Apache) | 8 steps, 1 MP, depth 0.6–0.8 + lineart 0.3–0.5, batch of 8–16 | ~3–6 s each **[estimate: 2.2 s base on 5080 + ControlNet overhead + 5070 Ti factor]** |
| 1b. *Or* draft by layout boxes (no Blender) | **FLUX 3 Image Klein Distilled** int8 | Boxes per element, prompt upsampler on | ~3–11 s each **[estimate from 2.9 / 9.5 s on 5080]** |
| 1c. Re-angle or re-pose an approved draft | **Qwen-Image-Edit-2511** + Camera Angle node / keypoint map | — | Unknown on 16 GB |
| 2a. Refine | Same family where possible: **FLUX 3 Klein Base** at 2K, *or* **HiDream-O1** (MIT) at 2K | img2img **denoise 0.25–0.4** from the chosen draft, same depth map at 0.4–0.5, character/style LoRA | ~15–25 s at 2K **[estimate from 14.5–16 s on 5080]** |
| 2b. Upscale | **SeedVR2 7B int8** | 2–4× for print (300 dpi cover ≈ 1800×2700+ px) | ~2–10 s **[sourced 5080 + factor]** |
| 2c. Colour lock and fix | Transfer Color (wavelet) to the approved draft. Masked inpaint for hands, eyes and text | — | Seconds |
| Gate | **Human approval before any print run** (Nate's irreversibility boundary) | — | — |

**Licence picks:** Z-Image, HiDream-O1, Qwen-Image-Edit-2511, Wan 2.2, SeedVR2 and TRELLIS.2 are **Apache or MIT**. FLUX 3 Klein (<$5M) and LTX-2.5 (<$10M) are fine at Nate's scale **[sourced licence terms. Scale assumption is mine]**. Avoid for paid work: FLUX.2 dev, FLUX.1 dev/Kontext dev, Qwen-Image 2.1, UltraTex outputs, and MiniMax H3 open weights (US excluded).

### 7b. Video

| Step | Tool | Settings | Time (5070 Ti) |
|---|---|---|---|
| 0. Block motion | Blender: animate the camera and rig as grey models. Render depth and pose **sequences** at 24 fps | Export the camera path too (for Uni3C if you use Wan) | Human time |
| 1. Keyframes | §7a pipeline for the first, last and key middle frames | Same LoRA, same grade | As above |
| 2a. Draft motion | **LTX-2.5 distilled int8** at ~0.5–0.6 MP: keyframe guides + **Union Control IC-LoRA** on the Blender depth/pose sequence. Use "hold" to stop the camera wandering | 4–7 s shots, over-generate 3–4×, trim before drift | **~60–110 s per shot** **[sourced, 2BFT]** |
| 2b. *Alt. (Apache)* | **Wan 2.2 A14B** + 4-step LoRA at 480p, **Fun Control / VACE** for depth/pose, **Uni3C** for camera | 81 frames, 16 fps | ~59 s+ per 5 s at 480p (5080) **[sourced]** |
| 3. Final | Keep the chosen take. **Do not re-roll.** LTX latent ×2 upscaler / Pixel Spatial Upscaler IC-LoRA → **SeedVR2 3B/7B int8** to ~1664×960–1920×1080 | — | ~2–4 min per 5 s **[sourced 5080: 124–213 s]** |
| 4. Smooth | **GIMM-VFI** for finals, **RIFE 4.26** for previews | Interpolate last | Seconds to minutes |
| 5. Optional 4K | Hosted: Topaz Astra or Magnific video (~$0.17/s at 24 fps 1K **[estimate]**) | Only on locked edits | — |

**Hardware note:** check system RAM. 64 GB lets LTX-2.5 and Wan A14B offload cleanly (~53–55 GB peaks on VRAM16 **[sourced]**). With 32 GB, use the low-VRAM flags (`--disable-pinned-memory`, `--cache-none` helped on Hy-Nomas **[sourced]**) and stay at ≤0.6 MP and ≤5 s.

### 7c. Hosted alternative (minimal local GPU)

| Stage | Service | Unit cost | Example |
|---|---|---|---|
| Layout drafts | **FLUX 3 Image Klein API** with boxes (or Gemini/Nano Banana 2.1 edits) | **$0.009 per 1K image** **[sourced]** | 100 drafts ≈ **$0.90** **[estimate]** |
| Final still | **FLUX 3 Image** 2K ($0.10) → **Magnific Precision V2** ($0.25) | **[sourced]** | ≈ **$0.35 per final** **[estimate]** |
| Video draft | **Seedance 2.5 Draft** 480p ($0.20/s) *or* **Gemini Omni 1.2 Flash** 360p ($0.02/s) | **[sourced]** | 5 s Seedance draft ≈ **$1.00**. 5 s Omni 360p ≈ **$0.10** **[estimate]** |
| Video final with keyframes | **Kling 4.0** 1080p, up to 10 keyframes ($0.235/s) *or* Seedance Draft→Final ($0.68/s) | **[sourced]** | 5 s Kling 1080p ≈ **$1.18**. 5 s Seedance final ≈ **$3.40** **[estimate]** |
| Grey-box → photoreal video | **Runway Aleph 2.0** v2v ($0.28/s) or **Luma Ray3.2 Modify** (64 keyframes) | **[sourced]** | 5 s Aleph ≈ **$1.40** **[estimate]** |
| Upscale | Magnific video $0.007/frame, Runway Ruby $0.20/s | **[sourced]** | |

**Hybrid recommendation [design proposal]:** do blocking, drafts and approvals locally, which costs only electricity (2BFT logged a 277 W GPU peak **[sourced]**). Spend hosted money only on Kling 4.0 or Seedance finals for hero shots, and on 4K upscales of locked edits.

---

## 8. Anti-slop checklist

1. **Decide composition with geometry, not words.** Blender camera, focal length and blockout come first. If you can't sketch the frame, the model will invent a generic one.
2. **One shot = one control set** (depth + lineart + pose + masks), versioned and saved beside the output.
3. **Draft wide, finish narrow.** 8–16 cheap drafts, pick one, and only then spend.
4. **Carry the chosen draft forward:** low-denoise refine or latent upscale. **Never re-roll at a higher resolution and expect the same shot** (Segmind 0.26 vs 0.96) **[sourced]**.
5. **Same model family across stages** when possible.
6. **A LoRA for every recurring character, product or style.** References for one-offs.
7. **Conservative upscaler for finals** (SeedVR2, FlashVSR, Precision). Use creative upscalers only deliberately.
8. **Fix, then upscale, then interpolate, then grade.**
9. **Never trust the model with text, logos or prices.** Add them in layout or post **[sourced, 2BFT rule]**.
10. **Prompt concretely:** lens, light direction, materials, "tripod locked," small physical motions with a visible cause. Avoid "cinematic" and "premium feel" **[sourced, Kling manual and 2BFT]**.
11. **Trim video before the drift point.** Shots of 4–7 s are the sweet spot **[sourced, 2BFT]**.
12. **Pin versions.** Save the ComfyUI workflow JSON, model filenames and hashes, and use Comfy Desktop snapshots **[sourced, feature exists]**. Models retire fast (§10).
13. **Check the licence before a commercial output** (§7a list), and keep a log of which model made which asset.
14. **Use a critic pass.** A separate reviewer agent or human scores the cut before it ships. 2BFT went from 5.5 to 7.5/10 over two critic rounds **[sourced]**. This maps onto Nate's reviewer role.

---

## 9. Gaps and uncertainties

- **5070 Ti timings:** only LTX-2.5 (2BFT) and TRELLIS.2/Pixal3D (note.com) were measured on a 5070 Ti. Everything else is RTX 5080 (VRAM16) or vendor numbers. VRAM16 is **one AI-run site**. It is consistent and detailed, but not independently replicated.
- **Nate's system RAM is unknown**, and it decides whether the big video models are comfortable.
- **Licences not fully read:** Krea 2 Community License, Pixal3D, MOSS-Image, PAN 2, Hunyuan3D 2.1 (read only via search summary), and the Hy-Nomas decoder.
- **Prices not found or not converted:** Atlas, Hunyuan3D 3.6 API, Topaz, Ideogram 4.6, Krea 3, Luma credit→$, Meshy credit→$, Rodin credit→$.
- **Search-summary-only facts** (not confirmed on the primary page this session): Kling 4.0 launch date (15 Oct 2026; the ComfyUI nodes landed 27 Oct), Luma Ray3.2 keyframe and credit details, RIFE/GIMM timings, the Hunyuan3D 2.1 VRAM split, the Z-Image ControlNet VRAM note.
- **Unproven bridges:** Blended_Comfy and comfyui-blender-layout have zero stars.
- **No hands-on testing** was done on this box. It has no GPU. All workflow advice is assembled from sources.
- **Vendor benchmark claims** (BFL's "#1 open model," Atlas "pixel-perfect") are self-reported.
- **Genie 4 export:** not mentioned. I'm assuming there is none until shown otherwise.

---

## 10. Churn log (things that died or changed in 2026, so pin versions)

- **Sora:** app shut down 26 Apr 2026, API 24 Sep 2026 **[sourced, OpenAI Help / TechCrunch]**.
- **World Labs Marble:** discontinued 8 Jan 2027. Purchases end 8 Dec 2026 **[sourced]**.
- **ComfyUI removals:** Veo 2.0 node, GPT Image 1.5, Seedance 1.x (deprecated), Seedance 1.5 Pro, Sora nodes, DALL·E 2/3, Seedream 3, Tripo v2.5, and the LTX-2 partner nodes **[sourced, changelog]**.
- **Wan:** open weights stop at 2.2. Versions 2.5, 2.6, 2.7 and 3.0 are API-only **[sourced]**.

---

## 11. Sources (accessed 4 Dec 2026)

**ComfyUI (release notes and docs)**
- Changelog (v0.5–v0.47.1, Dec 2025–2 Dec 2026): https://docs.comfy.org/changelog
- What's New (weekly): https://docs.comfy.org/whats-new
- Releases: https://github.com/Comfy-Org/ComfyUI/releases
- Video upscaling guide: https://docs.comfy.org/tutorials/utility/video-upscale
- SeedVR2 tutorial: https://docs.comfy.org/tutorials/utility/seedvr2
- Wan 2.2 (T2V/I2V/FLF2V): https://docs.comfy.org/tutorials/video/wan/wan2_2
- Wan 2.2 Fun Control: https://docs.comfy.org/tutorials/video/wan/wan2-2-fun-control
- Uni3C native PR: https://github.com/Comfy-Org/ComfyUI/pull/14946
- TRELLIS.2 tutorial: https://docs.comfy.org/tutorials/3d/trellis2
- Wan 2.2 14B FLF2V template: https://comfy.org/hub/workflows/wan-2-2-14b-first-last-frame-to-video-7016f027bcf1/

**Image models**
- FLUX 3 Image Klein blog (15 Oct 2026): https://bfl.ai/blog/flux-3-image-klein
- FLUX 3 Image Klein docs and pricing: https://docs.bfl.ai/flux_3/flux3_image_klein
- FLUX 3 bounding boxes: https://docs.bfl.ai/flux_3/flux3_image_bounding_boxes
- BFL release notes: https://docs.bfl.ml/release-notes
- FLUX.2 launch (25 Nov 2025): https://bfl.ai/blog/flux-2
- FLUX.2 pose/layout via references: https://docs.bfl.ai/guides/usecases_editing_controlnets
- FLUX.2-dev Fun ControlNet Union: https://huggingface.co/alibaba-pai/FLUX.2-dev-Fun-Controlnet-Union
- InvokeAI FLUX.2 docs: https://v7.invoke.ai/users-guide/models/local-models/flux-2/
- Qwen-Image-Edit-2511: https://huggingface.co/Qwen/Qwen-Image-Edit-2511
- Qwen-Image-Edit-2511 blog: https://www.alibabacloud.com/blog/qwen-image-edit-2511-improve-consistency_602762
- Qwen-Image 2.1: https://huggingface.co/Qwen/Qwen-Image-2.1
- Qwen-Image variants (DeepWiki): https://deepwiki.com/QwenLM/Qwen-Image/1.2-model-variants
- Z-Image Turbo: https://huggingface.co/Tongyi-MAI/Z-Image-Turbo
- Z-Image Turbo Fun ControlNet Union 2.1: https://huggingface.co/alibaba-pai/Z-Image-Turbo-Fun-Controlnet-Union-2.1
- Krea 2 open source: https://www.krea.ai/krea-2-open-source
- Krea 2 Turbo: https://huggingface.co/krea/Krea-2-Turbo
- HiDream-O1: https://huggingface.co/HiDream-ai/HiDream-O1-Image-Dev
- FLUX.1 Kontext dev: https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev

**Video models**
- LTX-2.5 model card: https://huggingface.co/Lightricks/LTX-2.5
- LTX IC-LoRA docs: https://docs.ltx.io/open-source-model/usage-guides/ic-lo-ra
- LTX announcement: https://ltx.io/newsroom/introducing-ltx-2-5
- ComfyUI-LTXVideo: https://github.com/Lightricks/ComfyUI-LTXVideo
- 2BFT, LTX-2.5 on an RTX 5070 Ti (20 Nov 2026): https://2bft.in/blog/ltx-2-5-offline-ai-films-rtx-5070-ti/
- Qiita, LTX-2.5 on 5070 Ti 16 GB: https://qiita.com/auto_ai_techlab/items/fa72cf9a0754bc1f54d9
- Wan versions compared: https://reapi.ai/resources/wan-video-versions-compared
- Which Wan models are open: https://modeltrends.ai/ai-model-guides/which-wan-models-are-open-source
- Wan 2.6 press release: https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone
- Wan 2.2 Fun Control weights: https://huggingface.co/alibaba-pai/Wan2.2-Fun-A14B-Control
- Wan 2.2 I2V weights: https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B
- WanVideoWrapper: https://github.com/kijai/ComfyUI-WanVideoWrapper
- VACE: https://github.com/ali-vilab/VACE
- Uni3C: https://github.com/alibaba-damo-academy/Uni3C
- Wan 2.2 VACE pose workflow: https://www.runcomfy.com/comfyui-workflows/wan-2-2-vace-in-comfyui-pose-driven-motion-video-workflow
- MiniMax H3 open-source post (3 Aug 2026): https://www.minimax.io/news/minimax-h3-open-source
- MiniMax H3 model card: https://huggingface.co/MiniMaxAI/MiniMax-H3
- MiniMax H3 licence (Excluded Territories incl. USA): https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE
- MiniMax H3 VRAM: https://willitrunai.com/blog/minimax-h3-vram-requirements
- pi-H3 1.5 (2 Dec 2026): https://comfyui-wiki.com/en/news/2026-12-02-pi-h3-1-5
- HunyuanVideo 1.5: https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5
- Hy-Nomas: https://huggingface.co/tencent/Hy-Nomas
- Kling 4.0 API manual: https://kling.ai/document-api/api/usage-guide/kling-4-0.md
- Kling 4.0 release note: https://kling.ai/release-note/release-notes/Kling_4
- Runway Dev pricing (Kling, Seedance, Veo, Wan 3.0, Aleph, Gen-4.5, upscalers, images): https://dev.runway.com/pricing
- Seedance 2.5 Draft→Final cost test (Segmind, 2 Oct 2026): https://blog.segmind.com/seedance-2-5-draft-final-5-clips-tested-and-the-real-cost-math/
- Seedance 2.5 draft mode docs: https://docs.oxen.ai/inference-api/reference/models/walkthroughs/seedance_2_5_draft_mode
- Luma Ray 3.2 video-to-video: https://lumalabs.ai/learning-center/articles/ray-3-2-video-to-video
- Luma pricing: https://lumalabs.ai/pricing
- Sora discontinuation (OpenAI Help): https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation
- Why OpenAI shut down Sora (TechCrunch): https://techcrunch.com/2026/03/29/why-openai-really-shut-down-sora/

**Upscaling and interpolation**
- SeedVR2: https://github.com/ByteDance-Seed/SeedVR
- SeedVR2 7B weights: https://huggingface.co/ByteDance-Seed/SeedVR2-7B
- SeedVR2 ComfyUI upscaler: https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler
- VRAM16 SeedVR2 benchmark: https://vram16.ullu-egg.com/en/models/seedvr2/
- ComfyUI-Frame-Interpolation: https://github.com/Fannovel16/ComfyUI-Frame-Interpolation
- GIMM-VFI: https://github.com/GSeanCDAT/GIMM-VFI
- Comfy-Org frame interpolation weights: https://huggingface.co/Comfy-Org/Frame-Interpolation
- Interpolation timings: https://fastforks.dev/tasks/interpolation

**16 GB benchmarks**
- VRAM16 index (RTX 5080, 64 GB RAM): https://vram16.ullu-egg.com/en/
- VRAM16 LTX-2.5 page: https://vram16.ullu-egg.com/en/models/ltx-2-5/

**3D, worlds and texturing**
- TRELLIS.2: https://github.com/microsoft/TRELLIS.2
- TRELLIS.2-4B weights: https://huggingface.co/microsoft/TRELLIS.2-4B
- TRELLIS.2 vs Pixal3D on a 5070 Ti (25 Oct 2026): https://note.com/alive_fowl8093/n/na37ccf41531b
- Comfy blog, TRELLIS.2 and Pixal3D native: https://blog.comfy.org/p/trellis2-and-pixal3d-are-now-native
- Hunyuan3D 2.1: https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1
- Hunyuan3D vs TRELLIS.2: https://prompttoprop.com/compare/hunyuan3d-vs-trellis-2/
- Tripo pricing: https://developers.tripo3d.ai/en/pricing
- Meshy pricing: https://docs.meshy.ai/en/api/pricing
- Rodin credits: https://hyper3d.ai/help/articles/how-many-credits-does-each-hyper3d-generation-cost
- StableGen: https://github.com/sakalond/StableGen
- ComfyUI-Blender: https://github.com/alexisrolland/ComfyUI-Blender
- ComfyUI-BlenderAI-node: https://github.com/AIGODLIKE/ComfyUI-BlenderAI-node
- Blended_Comfy: https://github.com/joris-sta/Blended_Comfy
- comfyui-blender-layout: https://github.com/minrixa02/comfyui-blender-layout
- comfyui-blender-temporal: https://github.com/ismael-joffroy-chandoutis/comfyui-blender-temporal
- Marble billing and discontinuation: https://docs.worldlabs.ai/marble/support/account-billing
- Marble discontinuation page: https://docs.worldlabs.ai/discontinuation
- World Labs Atlas (1 Sep 2026): https://worldlabs.ai/blog/atlas
- Genie 4 in Project Genie (18 Nov 2026): https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/
- Project Genie: https://labs.google/projectgenie

**LLM → 3D**
- Blender Lab MCP server: https://www.blender.org/lab/mcp-server/
- Blender MCP setup wiki: https://projects.blender.org/lab/blender_mcp/wiki/Setup
- Claude Blender connector: https://academy.claude.com/tutorials/using-the-blender-connector-in-claude
- mcp-for-blender (community): https://github.com/ahujasid/mcp-for-blender
- SceneWeaver: https://arxiv.org/abs/2509.20414
- SceneWeaver code: https://github.com/nepfaff/SceneWeaver
- Holodeck 2.0: https://arxiv.org/html/2508.05899
- Holodeck: https://github.com/allenai/Holodeck
- InteriorAgent: https://github.com/KunalMGupta/interioragent
- VibeWorlding: https://usail-hkust.github.io/VibeWorlding-Gym/
