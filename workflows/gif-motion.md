# Compare GIF holds across a loop

A loop can keep its total length while losing a pause. Compare the cumulative frame boundaries in the original and enlarged files using a viewer that exposes frame delays.

1. Record each stored delay in hundredths of a second. Convert milliseconds to hundredths by dividing by ten if your viewer uses milliseconds.
2. For delays of 4, 12 and 4, the boundaries are 0, 40, 160 and 200 ms. Delays of 4, 4 and 12 produce the same 200 ms loop but move the second transition 80 ms earlier.
3. Scrub across the moving edge just before and after each transition. Look for a stale outline on transparency. Inspect the final frame followed by the first on both a light and a dark background.
4. Replay in the target browser. Short delays may be clamped. If frames were combined, compare visible states at the same elapsed times.

The helper returns encoded boundaries including the end of the last frame. A stored zero remains zero.

From the repository root, run this optional [local calculation](timing-checks.mjs) with Node.js 20 or later. It uses only numbers.

```sh
node --input-type=module -e "import { gifBoundariesMs } from './workflows/timing-checks.mjs'; console.log(gifBoundariesMs([4,12,4]))"
```

| State | Original end (ms) | Output end (ms) | Edge or hold change |
| --- | --- | --- | --- |
|  |  |  |  |

## Product context

[AI Upscale GIF](https://aiupscalegif.com/?utm_source=github&utm_medium=referral&utm_campaign=resource_guides_202612&utm_content=gif-motion) offers 2× enlargement for supported animated GIFs in a desktop browser. Check the downloaded file separately from the preview.

The product team prepared this worksheet with AI assistance. The example uses synthetic timings. Send corrections to `support@aiupscalegif.com` without attaching private media.
