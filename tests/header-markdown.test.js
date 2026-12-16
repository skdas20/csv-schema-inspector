import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';

test('renders Markdown punctuation in CSV headers as plain text',()=>{
 const report=analyze(['Qty[items]|`box` total,category\n12,example']);
 const columns=report.split('\n').filter((line)=>line.startsWith('- '));
 assert.deepEqual(columns.map((line)=>line.replace(/ +/g,' ')),[
  '- Qty items box total: number, 0 blank',
  '- category: text, 0 blank',
 ]);
});
