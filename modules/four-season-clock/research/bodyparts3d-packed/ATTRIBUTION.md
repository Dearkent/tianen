# BodyParts3D packed research subset
BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.
Original dataset: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
License: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html ; https://creativecommons.org/licenses/by/4.0/
Pinned adapted source: https://github.com/JICio/tcm-3d/tree/e8b9ad1c17e67a25e94406100e3fb5c296c24f7a
Upstream attribution: https://github.com/JICio/tcm-3d/blob/e8b9ad1c17e67a25e94406100e3fb5c296c24f7a/public/ATTRIBUTION.md
Upstream adaptation: mm/Z-up to meter/Y-up, stage translation, meshoptimizer simplification target 0.2% relative per structure, quantized normals. Our change: select source concept members, copy byte ranges into seven smaller chunks, store original offsets, recompute bounds and select visual materials. No additional geometry simplification. Distinguish original OBJ files under research/bodyparts3d, which retain earlier mirror terms. Educational adult male reference, not representative of all variation. No upstream treatment functions or candidate acupoint coordinates imported.