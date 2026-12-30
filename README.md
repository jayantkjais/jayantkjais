<a href="https://jayantkjais.github.io/"><picture><source media="(max-width: 660px)" srcset="assets/desk/signature-mobile.svg"><img width="100%" alt="Jayant Jaiswal · Open my portfolio" src="assets/desk/signature.svg"></picture></a>

I fix bugs in open-source software. Here are a few you can try in your browser.

### A bug that lasts two frames

At 59.96 seconds, Video Sense showed **0:60.0**. Step back one frame and the clock looks fine.

<a href="https://jayantkjais.github.io/#video"><picture><source media="(max-width: 660px)" srcset="assets/desk/frames-mobile.svg"><img width="100%" alt="Step through frames around 1797 in the Video Sense demo" src="assets/desk/frames.svg"></picture></a>

[**Step through ↗**](https://jayantkjais.github.io/#video) · [View fix](https://github.com/clean09/video-sense/pull/78)

<details>
<summary>Why did it say 60 seconds?</summary>

The preview split the time into minutes and seconds, then rounded the seconds. That turned 59.96 into 60.0 with the minute still at zero. I switched the preview to the same formatter as the report. It rounds first, so the label becomes `1:00.0`.

The regression test makes a 61-second video and checks the actual text passed to OpenCV.

</details>

### Try another example

**[Daybook Planner](https://jayantkjais.github.io/#tonight)** · Move the clock past 9 pm. Where should a reminder for “tonight” go once the evening slot has ended?

**[Oh My Zsh](https://jayantkjais.github.io/#oh-my-zsh)** · See how `"one file"` became two arguments when a shell option changed.

<!-- oss-tools:start -->
**[Pathlift](https://jayantkjais.github.io/#pathlift)** · Try booking a ferry during a site update. I built [a checker](https://jayantkjais.github.io/pathlift/) to find missing files before a release.
<!-- oss-tools:end -->

[Search 94 merged PRs](https://jayantkjais.github.io/#log) · [Eight fixes](https://jayantkjais.github.io/#patches)
