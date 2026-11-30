export function parse(raw) {
  const source = raw.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const rows = [];
  let row=[],value='',mode='field',quoted=false;
  function cell(){ row.push(value); value=''; mode='field'; }
  function record(){ cell(); if(quoted || row.some((v)=>v.trim()) || row.length>1) rows.push(row); row=[]; quoted=false; }
  for(let i=0;i<source.length;i++){
    const c=source[i];
    if(mode==='quote'){
      if(c==='"' && source[i+1]==='"'){value+='"';i++;}
      else if(c==='"') mode='closed';
      else value+=c;
    }else if(c===',') cell();
    else if(c==='\n') record();
    else if(mode==='closed') throw new Error('Unexpected text after closing quote.');
    else if(c==='"'){
      if(value) throw new Error('Unexpected quote in unquoted field.');
      mode='quote'; quoted=true;
    }else value+=c;
  }
  if(mode==='quote') throw new Error('A quoted field was not closed.');
  record();
  return rows;
}
const safe=(v)=>v.replace(/[^\p{L}\p{N} _.-]/gu,' ');
export function analyze([raw]){
  const [header,...rows]=parse(raw);
  if(!header || header.some((v)=>!v.trim()) || new Set(header.map((v)=>v.trim())).size!==header.length) throw new Error('Use unique non-blank headers.');
  const valid=rows.filter((row)=>row.length===header.length);
  return ['# CSV schema report','',`Data rows: ${rows.length}`,`Ragged rows: ${rows.length-valid.length}`,'',
    ...header.map((name,i)=>{
      const values=valid.map((row)=>row[i].trim()).filter(Boolean);
      const type=!values.length?'unknown':values.every((v)=>/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(v))?'number':values.every((v)=>/^\d{4}-\d{2}-\d{2}$/.test(v))?'date-shaped text':'text';
      return `- ${safe(name)}: ${type}, ${valid.length-values.length} blank`;
    }),''].join('\n');
}
