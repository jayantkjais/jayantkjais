# Jayant Jaiswal

I build Python and JavaScript tools that catch problems before a data import or website launch. I also contribute fixes to command-line tools, editor plugins, and OpenAPI libraries.

![Editorial illustration of an inspection loupe, blue pencil, and ruled paper on a workbench](assets/workbench-cover.jpg)

[Try the CSV inventory example](https://github.com/jayantkjais/csv-intake-check#try-it-with-an-inventory-export) · [Preview a Cloudflare Pages redirect](https://github.com/jayantkjais/pages-redirect-check#preview-which-redirect-matches-a-path) · [Open the contact form checklist](https://jayantkjais.github.io/contact-form-checklist/)

## Open-source tools

<!-- oss-tools:start -->
- [CSV Intake Check](https://github.com/jayantkjais/csv-intake-check) finds missing columns, invalid values, and duplicate records in spreadsheet exports before you import them. [Try the inventory example](https://github.com/jayantkjais/csv-intake-check#try-it-with-an-inventory-export).
- [Pages Redirect Check](https://github.com/jayantkjais/pages-redirect-check) validates Cloudflare Pages `_redirects` files and previews which rule matches a path.
- [Static Copy Diff](https://github.com/jayantkjais/static-copy-diff) compares visible text in two HTML snapshots and can ignore navigation and footers.
<!-- oss-tools:end -->

The tools are MIT-licensed and ship with examples you can run locally. Each project has a release and a public test history.

| Project | Release | Tests |
| --- | --- | --- |
| CSV Intake Check | [Latest release](https://github.com/jayantkjais/csv-intake-check/releases/latest) | [GitHub Actions](https://github.com/jayantkjais/csv-intake-check/actions/workflows/tests.yml) |
| Pages Redirect Check | [Latest release](https://github.com/jayantkjais/pages-redirect-check/releases/latest) | [GitHub Actions](https://github.com/jayantkjais/pages-redirect-check/actions/workflows/tests.yml) |
| Static Copy Diff | [Latest release](https://github.com/jayantkjais/static-copy-diff/releases/latest) | [GitHub Actions](https://github.com/jayantkjais/static-copy-diff/actions/workflows/tests.yml) |


## Run the examples

<details>
<summary>See a CSV import fail on a duplicate record</summary>

Run this from the CSV Intake Check checkout.

```sh
python3 csv_intake_check.py examples/inventory-duplicate.csv --key item --key batch
```

```text
line 4: duplicate_key: Key duplicates record starting on line 2.
```

[Open the sample CSV](https://github.com/jayantkjais/csv-intake-check/blob/main/examples/inventory-duplicate.csv)

</details>

<details>
<summary>See which Cloudflare Pages rule matches an old URL</summary>

Run this from the Pages Redirect Check checkout.

```sh
node bin/pages-redirect-check.js --path /old-news/2024/sports-day examples/_redirects
```

```text
3 rules (2 static, 1 dynamic); 0 errors, 0 warnings
Path "/old-news/2024/sports-day": line 4, 301 redirect to "/news/2024/sports-day".
```

[Open the sample redirect rules](https://github.com/jayantkjais/pages-redirect-check/blob/main/examples/_redirects)

</details>

## Live projects

- **Contact Form Checklist** walks through testing phone, email, and WhatsApp links, then confirming a test submission arrives in the right inbox. [Live checklist](https://jayantkjais.github.io/contact-form-checklist/) · [Source code](https://github.com/jayantkjais/contact-form-checklist)
- **Muse Codes** is an independent guide to redeeming Meta Muse referral codes. [Live site](https://muse.jayantjaiswal.com/)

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
