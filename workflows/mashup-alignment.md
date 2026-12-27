# Align two tracks using distant landmarks

A convincing first downbeat can hide a slow drift. Pick two equivalent musical events far apart in tracks you have permission to combine. Count the same number of bars on each side. Avoid using a vocal pickup as the first beat.

1. Mark the reference backing at 2 and 42 seconds. Suppose the corresponding source marks fall at 3 and 44 seconds.
2. Compare the spans. The source takes 41 seconds to cover 40 seconds of backing. In an editor with speed controls, use a playback multiplier of 41 / 40, or 1.025. A duration control instead needs 40 / 41, about 97.56%.
3. With speed applied from time zero, move the source by 2 − 3 / 1.025, about −0.927 seconds. Keep the pickup intact by adding lead-in space to both tracks if needed.
4. Listen halfway through. If the endpoints match and the middle slips, check for an extra bar, a tempo change or a mistaken landmark before adjusting individual sections.

Use the helper with reference marks first. A negative offset moves the processed source earlier.

From the repository root, run this optional [local calculation](timing-checks.mjs) with Node.js 20 or later. It uses only numbers.

```sh
node --input-type=module -e "import { align } from './workflows/timing-checks.mjs'; console.log(align(2,42,3,44))"
```

| Section | Backing marks (s) | Vocal marks (s) | Middle check |
| --- | --- | --- | --- |
|  |  |  |  |

## Product context

[AI Mashup Maker](https://aimashupmaker.com/?utm_source=github&utm_medium=referral&utm_campaign=resource_guides_202612&utm_content=mashup-alignment) can pair vocals from one track with backing from another. Check the preview before choosing a paid export.

The product team prepared this worksheet with AI assistance. The example uses synthetic timings. Send corrections to `support@aimashupmaker.com` without attaching private media.
