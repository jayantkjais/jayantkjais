# Jayant Jaiswal's project examples

Open [the interactive examples](https://jayantkjais.github.io/jayantkjais/), or serve this directory with any static server. No package installation is required to run the site.

```sh
python3 -m http.server 8080 --directory docs --bind 127.0.0.1
```

The redirect panel imports [Pages Redirect Check](https://github.com/jayantkjais/pages-redirect-check/tree/c0517395e8b8fb89609916fe8f794cd61af5ccf9/src) from the vendored modules in `redirects/`. Change the request path to evaluate another match. The CSV and HTML panels replay the checked-in examples from [CSV Intake Check](https://github.com/jayantkjais/csv-intake-check/tree/main/examples) and [Static Copy Diff](https://github.com/jayantkjais/static-copy-diff/tree/main/examples). Expand a panel's CLI instructions to reproduce its result from the corresponding checkout.

The site has no analytics, external script, remote font or form endpoint. [Bricolage Grotesque](fonts/bricolage-grotesque-LICENSE.txt) and [Geist](fonts/geist-LICENSE.txt) are bundled under the SIL Open Font License. The redirect modules retain their [MIT license](redirects/LICENSE.txt). The profile and site are [MIT licensed](../LICENSE).
