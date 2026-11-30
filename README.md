# CSV Schema Inspector

![Screenshot of the example running in the browser](docs/preview.png)

Inspect CSV headers, row widths, missing values, and probable column types in your browser.

[Live demo](https://skdas20.github.io/csv-schema-inspector/) · [Usage guide](docs/usage.md)

## How do I try the example?

Open the demo, select **Load example**, then **Inspect CSV**. The sample has one row with too few fields and a blank score in another.

## Features

- Parses quoted delimiters and multiline fields.
- Reports inconsistent row widths separately from per-column missing values.
- Local processing and Markdown export with no sign-in.

## How do I run my own copy?

Use this GitHub template and clone your copy. Run `npm run build` using Node.js 24 and serve `out/` with any static server. There are no runtime packages.

## FAQ

**What are the limits?** Inference uses the pasted sample only. It is not a replacement for a data contract and never parses formulas.

**Where is my data sent?** Text stays in this browser tab and clears when you reload. Download a copy before leaving.

**How do I hide the credit?** Clear **Show template credit**. It also removes the credit line from future exports. Please keep it if you can.

## Built with this template

- [Official example](https://skdas20.github.io/csv-schema-inspector/)

Have an adaptation to share? Open a PR with a public link and a sentence describing it.

[MIT](LICENSE)
