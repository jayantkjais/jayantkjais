<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/jayant-dark.svg">
    <img width="500" src="assets/jayant-light.svg" alt="Jayant Jaiswal — tools for safer releases">
  </picture>
</p>

<p align="center">
  I build tools that catch broken routes, content regressions, and bad data before a release.
</p>

<p align="center">
  <a href="#open-source-tools">Tools</a> · <a href="#try-an-example">Examples</a> · <a href="#merged-upstream">Upstream fixes</a> · <a href="#live-projects">Live projects</a>
</p>

## Open-source tools

<!-- oss-tools:start -->
- [CSV Intake Check](https://github.com/jayantkjais/csv-intake-check) finds missing columns, invalid values, and duplicate records in spreadsheet exports before you import them. [Try the inventory example](https://github.com/jayantkjais/csv-intake-check#try-it-with-an-inventory-export).
- [Pages Redirect Check](https://github.com/jayantkjais/pages-redirect-check) validates Cloudflare Pages `_redirects` files and previews which rule matches a path.
- [Static Copy Diff](https://github.com/jayantkjais/static-copy-diff) compares visible text in two HTML snapshots and can ignore navigation and footers.
<!-- oss-tools:end -->

## Try an example

<details>
<summary>Trace an old Cloudflare Pages URL to its new location</summary>

From the [Pages Redirect Check checkout](https://github.com/jayantkjais/pages-redirect-check#preview-which-redirect-matches-a-path), run:

```sh
node bin/pages-redirect-check.js --path /old-news/2024/sports-day examples/_redirects
```

```text
3 rules (2 static, 1 dynamic); 0 errors, 0 warnings
Path "/old-news/2024/sports-day": line 4, 301 redirect to "/news/2024/sports-day".
```

[View the redirect fixture](https://github.com/jayantkjais/pages-redirect-check/blob/main/examples/_redirects)

</details>

<details>
<summary>Find a duplicate inventory record before an import</summary>

From the [CSV Intake Check checkout](https://github.com/jayantkjais/csv-intake-check), run:

```sh
python3 csv_intake_check.py examples/inventory-duplicate.csv --key item --key batch
```

```text
line 4: duplicate_key: Key duplicates record starting on line 2.
```

[View the sample spreadsheet export](https://github.com/jayantkjais/csv-intake-check/blob/main/examples/inventory-duplicate.csv)

</details>

## Merged upstream

| Project | Change |
| --- | --- |
| tmuxinator | Fixed Bash completion for projects stored in custom configuration paths. [PR #1036](https://github.com/tmuxinator/tmuxinator/pull/1036) |
| Vim Airline | Refreshed the tabline when a file changed in an inactive split. [PR #2780](https://github.com/vim-airline/vim-airline/pull/2780) |
| VimTeX | Recognized LaTeX commands with spaces before optional arguments. [PR #3342](https://github.com/lervag/vimtex/pull/3342) |
| Cascadia | Updated select-size parsing in the CSS selector engine and incorporated maintainer feedback on the parser design. [PR #115](https://github.com/andybalholm/cascadia/pull/115) |
| Vim Table Mode | Preserved quoted CSV fields when turning lines into a table and fixed test isolation for custom delimiters. [PR #254](https://github.com/dhruvasagar/vim-table-mode/pull/254) |
| kin-openapi | Preserved local path references when converting OpenAPI 2 documents to OpenAPI 3. [PR #1547](https://github.com/getkin/kin-openapi/pull/1547) |

[Browse my public upstream merges](https://github.com/pulls?q=is%3Apr+is%3Apublic+is%3Amerged+author%3Ajayantkjais+-user%3Ajayantkjais) · [GitHub achievement: Pull Shark ×2](https://github.com/jayantkjais?achievement=pull-shark&tab=achievements)

## Live projects

- **Contact Form Checklist** helps you test phone, email, and WhatsApp links and confirm that a form submission reaches your inbox. [Open checklist](https://jayantkjais.github.io/contact-form-checklist/) · [Source](https://github.com/jayantkjais/contact-form-checklist)
- **Muse Codes** is an independent guide to redeeming Meta Muse referral codes. [Open guide](https://muse.jayantjaiswal.com/)
