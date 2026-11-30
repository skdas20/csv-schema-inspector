import { $, download } from './shared.js';
import { analyze } from './model.js';
import { sample } from './sample.js';

const fields = sample.map((_, index) => $('field-' + index));
let result = '';
function invalidate() {
  result = '';
  $('export').disabled = true;
  $('output').textContent = 'Run the tool to preview the current input.';
  $('status').textContent = '';
}
for (const field of fields) field.addEventListener('input', invalidate);
$('sample').addEventListener('click', () => {
  fields.forEach((field, index) => { field.value = sample[index]; });
  invalidate();
});
$('run').addEventListener('click', () => {
  invalidate();
  try {
    result = analyze(fields.map((field) => field.value));
    $('output').textContent = result;
    $('export').disabled = false;
    $('status').textContent = 'Preview ready. Review it before sharing.';
  } catch (error) {
    $('status').textContent = error.message;
  }
});
$('export').addEventListener('click', () => {
  if (!result) return;
  const credit = $('show-credit').checked ? '\\nBuilt with csv-schema-inspector by skdas20.\\n' : '';
  download('csv-schema-inspector.md', result + credit);
});
