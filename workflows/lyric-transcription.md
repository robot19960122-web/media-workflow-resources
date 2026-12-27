# Audit gaps and overlapping lyric cues

For material you have permission to transcribe, work from an editable copy. Keep cue numbers stable while reviewing words and timing separately.

1. Gather explicit start and end seconds in order of onset. A file containing only start marks needs a separate end-time pass before this test.
2. Suppose cues span 1–5, 3–4 and 8–9 seconds. Cue two starts two seconds before the first ends. Cue three follows three seconds of uncovered audio because the first cue lasts until second five.
3. Replay each flagged area with a little context. A second voice may explain overlap. A rest can explain a gap. Record the reason before shortening a line or adding text.
4. Check a repeated section independently for changed words. Reopen the export and compare the first and last cue numbers with the reviewed copy.

The helper reports the cue number starting at one, the flag and seconds relative to the furthest prior end. The default gap threshold is two seconds. It cannot detect missing words inside a cue.

From the repository root, run this optional [local calculation](timing-checks.mjs) with Node.js 20 or later. It uses only numbers.

```sh
node --input-type=module -e "import { cueFlags } from './workflows/timing-checks.mjs'; console.log(cueFlags([[1,5],[3,4],[8,9]]))"
```

| Cue | Flag | Listening evidence | Keep or revise |
| --- | --- | --- | --- |
|  |  |  |  |

## Product context

[LyricsExtractor](https://lyricsextractor.com/?utm_source=github&utm_medium=referral&utm_campaign=resource_guides_202612&utm_content=lyric-transcription) supports reviewing transcription and aligning supplied lyrics against a waveform. Check plan access before choosing timed exports.

The product team prepared this worksheet with AI assistance. The example uses synthetic timings. Send corrections to `support@lyricsextractor.com` without attaching private media.
