const field=document.querySelector('#find'), results=document.querySelector('#results');
const prefix=document.body.dataset.prefix, clean=text=>text.toLowerCase().normalize('NFKC').replace(/\s+/g,' ').trim();
const outline=document.querySelector('.side details');
if(outline && matchMedia('(max-width:760px)').matches) outline.open=false;
function search(){
  const terms=clean(field.value).split(' ').filter(Boolean);
  results.replaceChildren();
  results.hidden=!terms.length;
  if(!terms.length) return;
  const hits=window.TOPICS.filter(t=>terms.every(w=>clean(t.text+' '+t.title).includes(w)));
  hits.sort((a,b)=>terms.filter(w=>clean(b.title).includes(w)).length-terms.filter(w=>clean(a.title).includes(w)).length);
  const note=document.createElement('small');note.setAttribute('role','status');note.textContent=hits.length?'找到 '+hits.length+' 个主题':'没有找到主题。试试“页码”“DOI”或“同步”。';results.append(note);
  for(const hit of hits){
    const a=document.createElement('a'), s=document.createElement('small');a.href=prefix+hit.path;a.textContent=hit.title;
    const pos=clean(hit.text).indexOf(terms[0]), start=Math.max(0,pos-20);
    s.textContent=hit.group+' · '+(start?'…':'')+hit.text.slice(start,start+60)+'…';a.append(s);results.append(a);
  }
}
field.addEventListener('input',search);field.addEventListener('focus',search);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){results.hidden=true;field.blur()}if(e.key==='ArrowDown'&&document.activeElement===field&&!results.hidden){e.preventDefault();results.querySelector('a')?.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.search')) results.hidden=true});
