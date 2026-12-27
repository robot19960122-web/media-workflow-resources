# Budget a tempo change and effect tail

When a clip must fit a fixed slot, reserve space for the decay after the last hit. Measure that decay in output seconds.

1. Mark the exact source selection and save a dry reference. Set a consistent listening level.
2. A 90-second selection at 1.2× lasts 75 seconds. With three seconds of trailing effect after the sped-up section, reserve 78 seconds.
3. If the slot is 76 seconds, the source allowance at the same settings is (76 − 3) × 1.2 = 87.6 seconds. Try an earlier musical ending and listen again.
4. Check the rendered waveform and the last few seconds by ear. Listen for an abrupt cutoff, a clipped transient or silence added by the encoder. Measure the file again if the effect is applied before the speed change.

The helper assumes constant playback speed and an additional tail. Use zero for the tail if it is already inside the selection.

From the repository root, run this optional [local calculation](timing-checks.mjs) with Node.js 20 or later. It uses only numbers.

```sh
node --input-type=module -e "import { renderLength } from './workflows/timing-checks.mjs'; console.log(renderLength(90,1.2,3))"
```

| Selection (s) | Speed | Tail (s) | Measured output (s) |
| --- | --- | --- | --- |
|  |  |  |  |

## Product context

[AI Song Remixer](https://ai-song-remixer.com/?utm_source=github&utm_medium=referral&utm_campaign=resource_guides_202612&utm_content=tempo-and-tail) offers single-track tempo and effect previews for MP3 or WAV input. Check export options for the selected preset.

The product team prepared this worksheet with AI assistance. The example uses synthetic timings. Send corrections to `support@ai-song-remixer.com` without attaching private media.
