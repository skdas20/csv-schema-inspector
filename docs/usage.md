# How do I use CSV Schema Inspector?

Paste a sample with a unique header for each column. Inspect row widths first, then decide whether inferred types match your schema. Only structurally valid rows contribute to type inference.

## Blank lines vs. quoted empty values

An empty physical line is skipped, whereas `""` counts as a row with a blank cell, and line breaks inside quotes stay inside the same cell:

```csv
note

""
"first

last"
plain
```

In this sample, the blank line after `note` is ignored, `""` is counted as `1 blank`, `"first\n\nlast"` stays one multiline cell, and `analyze()` reports `3` data rows with `0` ragged rows.
