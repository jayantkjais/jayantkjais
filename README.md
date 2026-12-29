<a href="https://jayantkjais.github.io/"><picture><source media="(max-width: 660px)" srcset="assets/desk/signature-mobile.svg"><img width="100%" alt="Jayant Jaiswal · Open my portfolio" src="assets/desk/signature.svg"></picture></a>

[Can you still return an order on day 21?](https://jayantkjais.github.io/#static-copy-diff) I built Textwake to catch changes like a 30-day return window shrinking to 14.

### [Try my tools ↗](https://jayantkjais.github.io/#tools)

<p align="center">
<!-- oss-tools:start -->
<a href="https://jayantkjais.github.io/#static-copy-diff"><picture><source media="(max-width: 660px)" srcset="assets/desk/textwake-mobile.svg"><img alt="Textwake · Compare return policies" width="49%" src="assets/desk/textwake.svg"></picture></a>
<a href="https://jayantkjais.github.io/#pages-redirect-check"><picture><source media="(max-width: 660px)" srcset="assets/desk/routefinch-mobile.svg"><img alt="Routefinch · Test a Cloudflare redirect" width="49%" src="assets/desk/routefinch.svg"></picture></a>
<a href="https://jayantkjais.github.io/#csv-intake-check"><picture><source media="(max-width: 660px)" srcset="assets/desk/rowdock-mobile.svg"><img alt="Rowdock · Check a CSV for duplicates" width="49%" src="assets/desk/rowdock.svg"></picture></a>
<a href="https://jayantkjais.github.io/#contact-form-checklist"><picture><source media="(max-width: 660px)" srcset="assets/desk/inbox-run-mobile.svg"><img alt="Inbox Run · Test contact form delivery" width="49%" src="assets/desk/inbox-run.svg"></picture></a>
<!-- oss-tools:end -->
</p>

### Explore the code

<p>
<a href="https://github.com/jayantkjais/csv-intake-check/blob/main/csv_intake_check.py"><img height="23" width="23" align="absmiddle" alt="" src="assets/languages/python.svg">&#8288;&nbsp;Python</a> &nbsp; <a href="https://github.com/jayantkjais/pages-redirect-check/blob/main/src/check.js"><img height="23" width="23" align="absmiddle" alt="" src="assets/languages/javascript.svg">&#8288;&nbsp;JavaScript</a> &nbsp; <a href="https://github.com/getkin/kin-openapi/pull/1547/files"><img height="23" width="23" align="absmiddle" alt="" src="assets/languages/go.svg">&#8288;&nbsp;Go</a> &nbsp; <a href="https://github.com/MunifTanjim/nui.nvim/pull/423/files"><img height="23" width="23" align="absmiddle" alt="" src="assets/languages/lua.svg">&#8288;&nbsp;Lua</a> &nbsp; <a href="https://github.com/tmuxinator/tmuxinator/pull/1036/files"><img height="23" width="23" align="absmiddle" alt="" src="assets/languages/bash.svg">&#8288;&nbsp;Bash</a> &nbsp; <a href="https://github.com/dhruvasagar/vim-table-mode/pull/254/files"><img height="23" width="23" align="absmiddle" alt="" src="assets/languages/vim.svg">&#8288;&nbsp;Vim&nbsp;script</a>
</p>

### Selected patches

[90 merged PRs in 89 projects](https://github.com/pulls?q=is%3Apr+is%3Apublic+is%3Amerged+author%3Ajayantkjais+-user%3Ajayantkjais) · [See&nbsp;examples&nbsp;↗](https://jayantkjais.github.io/#patches)

<details>
<summary><strong>Vim Table Mode</strong> · How many cells are in <code>"York, PA, USA",24</code>?</summary>

Two. I ran the same line through Vim 9.1 before and after the fix. The old command split the city after York.

```diff
-| "York | PA, USA" | 24 |
+| "York, PA, USA" | 24 |
```

[Replay three examples](https://jayantkjais.github.io/#vim-table-mode) · [Read PR #254](https://github.com/dhruvasagar/vim-table-mode/pull/254)

</details>

<details>
<summary><strong>Oh My Zsh</strong> · When does one filename become two?</summary>

With `SH_WORD_SPLIT` on, the Arch Linux plugin could turn `"one file"` into two arguments. Quoting `"$@"` keeps each filename intact. Zsh already did this with its default settings.

[Compare the arguments](https://jayantkjais.github.io/#oh-my-zsh) · [Read PR #14398](https://github.com/ohmyzsh/ohmyzsh/pull/14398)

</details>

<details>
<summary><strong>kin-openapi</strong> · Why did an API upgrade leave an empty route?</summary>

The old path pointed to another path in the same file. Converting the document from Swagger 2 to OpenAPI 3 dropped the reference. Keeping it lets the resolver find the original GET operation.

[Follow the reference](https://jayantkjais.github.io/#kin-openapi) · [Read PR #1547](https://github.com/getkin/kin-openapi/pull/1547)

</details>

[Source](https://github.com/jayantkjais?tab=repositories&type=source) · [Achievements](https://github.com/jayantkjais?tab=achievements) · [Credits](assets/README.md)
