import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parse,analyze} from '../site/model.js';
test('quoted commas, escaped quotes, and line breaks are preserved',()=>{
 assert.deepEqual(parse('a,b\n"x,""y""","one\ntwo"'),[['a','b'],['x,"y"','one\ntwo']]);
 assert.throws(()=>parse('a\n"missing'),/not closed/);
});
test('ragged rows do not count as blanks or influence inferred type',()=>{
 assert.match(analyze(['a,b\n1,x\n3\n,y']),/Ragged rows: 1[\s\S]*a: number, 1 blank/);
});

test('counts a quoted empty value as a row while skipping a blank line',()=>{
 assert.deepEqual(parse('column\n\n""\n'),[['column'],['']]);
 assert.match(analyze(['column\n""']),/Data rows: 1[\s\S]*column: unknown, 1 blank/);
});

test('handles CRLF line endings, blank lines, quoted empty fields, and multiline cells',()=>{
 const csv = 'note\r\n\r\n""\r\n"first\r\n\r\nlast"\r\nplain\r\n';
 assert.deepEqual(parse(csv),[['note'],[''],['first\n\nlast'],['plain']]);
 assert.match(analyze([csv]),/Data rows: 3[\s\S]*Ragged rows: 0[\s\S]*note: text, 1 blank/);
});
