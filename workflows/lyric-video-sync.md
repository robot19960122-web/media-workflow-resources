# Check highlight timing frame by frame

Use an exported constant-frame-rate sample with audio you control. Compare the visible highlight with its intended sound in the same editor. Disable wireless audio monitoring when checking a small delay.

1. Mark the first frame where the highlight changes, counting from frame zero. At 25 frames per second, frame 53 starts at 2.12 seconds.
2. If the intended onset is 2.04 seconds, the highlight is late by 80 ms. Moving it earlier by 0.08 seconds puts it at frame 51.
3. Repeat near the middle and end. Apply a global shift only if all three errors agree within your chosen tolerance. A growing error calls for checking frame rate and audio length.
4. Re-export and inspect the first line for clipping at the start. For variable frame rates, read the displayed frame timestamps directly.

The helper rounds to the nearest frame with half frames rounded up. Supply the actual rate, such as 30000/1001, and a signed shift in seconds.

From the repository root, run this optional [local calculation](timing-checks.mjs) with Node.js 20 or later. It uses only numbers.

```sh
node --input-type=module -e "import { nearestFrame } from './workflows/timing-checks.mjs'; console.log(nearestFrame(2.12,25,-0.08))"
```

| Line | Intended onset (s) | Observed frame | Revised frame |
| --- | --- | --- | --- |
|  |  |  |  |

## Product context

[Lyric Video Generator](https://lyricvideogenerator.net/?utm_source=github&utm_medium=referral&utm_campaign=resource_guides_202612&utm_content=lyric-video-sync) can turn pasted lyrics, LRC or a transcription into a timed lyric video. Review the line timing and highlights before exporting.

The product team prepared this worksheet with AI assistance. The example uses synthetic timings. Send corrections to `support@lyricvideogenerator.net` without attaching private media.
