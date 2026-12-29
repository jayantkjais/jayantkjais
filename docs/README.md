# Jayant Jaiswal’s project examples

[Try the examples](https://jayantkjais.github.io/jayantkjais/) or serve the directory from the repository root.

```sh
python3 -m http.server 8080 --directory docs --bind 127.0.0.1
```

Open [localhost on port 8080](http://127.0.0.1:8080). No build or package install is required.

## What runs in your browser

- **Pages Redirect Check** runs the [redirect parser and matcher](https://github.com/jayantkjais/pages-redirect-check/tree/c0517395e8b8fb89609916fe8f794cd61af5ccf9/src) in `redirects/`. Edit a rule, try a path, then download the file. The preview accepts 16,000 characters and 1,000 characters per line. Use the CLI for a full file. A local match cannot account for edge settings or Pages Functions.
- **CSV Intake Check** shows two [inventory exports](https://github.com/jayantkjais/csv-intake-check/tree/main/examples). The item and batch form the key.
- **Static Copy Diff** replays the change between two [HTML pages](https://github.com/jayantkjais/static-copy-diff/tree/main/examples), with or without the surrounding text.

The last two examples use fixed data. Run the command in each panel from that tool’s checkout to compare the output. Use the project links to share a specific example. Edited rules stay in memory until you reload or reset.

The site uses local files, makes no requests for user input, and includes no analytics. The fonts are [Public Sans](fonts/public-sans-OFL.txt) and [JetBrains Mono](fonts/jetbrains-mono-OFL.txt), both under the SIL Open Font License. The [redirect modules](redirects/LICENSE.txt) and [site](../LICENSE) use the MIT license.
