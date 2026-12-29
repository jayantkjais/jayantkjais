<p align="center">
  <a href="https://jayantkjais.github.io/jayantkjais/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/jayant-dark.svg">
      <img width="880" src="assets/jayant-light.svg" alt="Jayant Jaiswal · interactive project examples">
    </picture>
  </a>
</p>

I build **Python and JavaScript tools** for website releases and data imports. I like bugs you can reproduce with four lines of CSV or a single URL.

<p align="center">
  <a href="https://jayantkjais.github.io/jayantkjais/"><strong>Try the examples</strong></a> &nbsp;·&nbsp;
  <a href="#open-source-tools">Tools</a> &nbsp;·&nbsp;
  <a href="#merged-upstream">Patches</a> &nbsp;·&nbsp;
  <a href="https://github.com/jayantkjais?tab=repositories&amp;type=source">Repos</a>
</p>

## Open-source tools

<!-- oss-tools:start -->

| Project | Example |
| --- | --- |
| <img src="docs/icons/pages-redirect-check.svg" width="24" align="absmiddle" alt=""> [Pages Redirect Check](https://github.com/jayantkjais/pages-redirect-check) | Which Cloudflare Pages rule handles an old URL? [Try a path](https://jayantkjais.github.io/jayantkjais/#pages-redirect-check) |
| <img src="docs/icons/csv-intake-check.svg" width="24" align="absmiddle" alt=""> [CSV Intake Check](https://github.com/jayantkjais/csv-intake-check) | Which two rows share the same item and batch? [Compare files](https://jayantkjais.github.io/jayantkjais/#csv-intake-check) |
| <img src="docs/icons/static-copy-diff.svg" width="24" align="absmiddle" alt=""> [Static Copy Diff](https://github.com/jayantkjais/static-copy-diff) | Did the article change, or just the footer? [Filter a diff](https://jayantkjais.github.io/jayantkjais/#static-copy-diff) |
| <img src="docs/icons/contact-form-checklist.svg" width="24" align="absmiddle" alt=""> [Contact Form Checklist](https://github.com/jayantkjais/contact-form-checklist) | Does a test inquiry reach the right inbox? [Run the checklist](https://jayantkjais.github.io/contact-form-checklist/) |
<!-- oss-tools:end -->

<details>
<summary><strong>Worked example</strong> · Why a CSV needs two key columns</summary>

A store can stock the same item in two batches. Treating the item name alone as a unique key would flag both batches. Checking the item and the batch together catches the repeated record on line 4.

```csv
item,batch,quantity
notebook,blue,15
notebook,green,8
notebook,blue,15
```

From a [CSV Intake Check checkout](https://github.com/jayantkjais/csv-intake-check#try-it-with-an-inventory-export), run

```sh
python3 csv_intake_check.py examples/inventory-duplicate.csv --key item --key batch
```

```text
line 4: duplicate_key: Key duplicates record starting on line 2.
```

[Compare both exports](https://jayantkjais.github.io/jayantkjais/#csv-intake-check) · [Read the test cases](https://github.com/jayantkjais/csv-intake-check/tree/main/tests)

</details>

## Merged upstream

I also contribute fixes to OpenAPI libraries, command-line tools and editor plugins.

| Project | Change |
| --- | --- |
| [kin-openapi · #1547](https://github.com/getkin/kin-openapi/pull/1547) | Preserved local path references during OpenAPI 2 to 3 conversion. |
| [Vim Table Mode · #254](https://github.com/dhruvasagar/vim-table-mode/pull/254) | Kept quoted CSV fields together when converting rows into a table. |
| [tmuxinator · #1036](https://github.com/tmuxinator/tmuxinator/pull/1036) | Fixed Bash completion for projects in custom configuration paths. |
| [Cascadia · #115](https://github.com/andybalholm/cascadia/pull/115) | Corrected how the CSS selector engine parses a select element’s size. |
| [VimTeX · #3342](https://github.com/lervag/vimtex/pull/3342) | Recognized spaces before optional arguments in LaTeX commands. |
| [Vim Airline · #2780](https://github.com/vim-airline/vim-airline/pull/2780) | Refreshed the tabline when a file changed in an inactive split. |

[All public upstream merges](https://github.com/pulls?q=is%3Apr+is%3Apublic+is%3Amerged+author%3Ajayantkjais+-user%3Ajayantkjais) · [GitHub achievements](https://github.com/jayantkjais?tab=achievements) · [Muse Codes guide](https://muse.jayantjaiswal.com/)
