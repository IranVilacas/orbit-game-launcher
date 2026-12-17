(function(){'use strict';const KEY='orbit-launcher-v1';let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY));}catch(e){}
const lib=OrbitLauncher.createLibrary(saved&&saved.length?saved:undefined);
const $=id=>document.getElementById(id);
OrbitLauncher.GENRES.forEach(g=>{['genre','addGenre'].forEach(id=>{const o=document.createElement('option');o.value=o.textContent=g;$(id).appendChild(o);});});
function save(){localStorage.setItem(KEY,lib.exportJSON());}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){const q=$('search').value;let games=q?lib.search(q):lib.filter({genre:$('genre').value||undefined,favorites:$('fav').checked,installed:$('inst').checked});
 const sorted=lib.sort($('sort').value);const order=new Map(sorted.map((g,i)=>[g.id,i]));games.sort((a,b)=>order.get(a.id)-order.get(b.id));
 const s=lib.stats();$('stats').textContent=`${s.total} jogos · ${s.installed} instalados · ${s.favorites} favoritos · ${OrbitLauncher.formatPlaytime(s.totalPlaytimeMin)} jogados`;
 $('grid').innerHTML=games.length?games.map(g=>`<article class="card"><div class="cover">${esc(g.title.slice(0,1))}</div><h3>${esc(g.title)}</h3><p>${esc(g.description)}</p><p class="meta">${esc(g.genre)} · ${esc(g.platform)} · ${g.year} · ★ ${g.rating}</p><p class="meta">Tempo: ${OrbitLauncher.formatPlaytime(g.playtimeMin)}${g.lastPlayed?' · Último: '+new Date(g.lastPlayed).toLocaleDateString('pt-BR'):''}</p><div class="actions"><button data-act="play" data-id="${g.id}" ${g.installed?'':'disabled'}>▶ Jogar</button><button data-act="fav" data-id="${g.id}">${g.favorite?'★':'☆'}</button><button data-act="install" data-id="${g.id}">${g.installed?'Desinstalar':'Instalar'}</button><button data-act="remove" data-id="${g.id}">Remover</button></div></article>`).join(''):'<p>Nenhum jogo encontrado.</p>';}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b)return;const id=b.dataset.id;try{
 if(b.dataset.act==='fav')lib.toggleFavorite(id);
 if(b.dataset.act==='install'){const g=lib.list().find(x=>x.id===id);lib.setInstalled(id,!g.installed);}
 if(b.dataset.act==='remove'){if(confirm('Remover este jogo da biblioteca?'))lib.remove(id);}
 if(b.dataset.act==='play'){const r=lib.launch(id);lib.recordPlaytime(id,1);save();render();if(r.url&&r.url!=='#')window.open(r.url,'_blank','noopener');else $('msg').textContent='Jogo de demonstração iniciado (sem link externo).';return;}
 save();render();}catch(err){$('msg').textContent=err.message;}});
['search','genre','sort','fav','inst'].forEach(id=>$(id).addEventListener('input',render));
$('addForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);try{lib.add({id:f.get('id'),title:f.get('title'),genre:f.get('genre'),launchUrl:f.get('launchUrl')||'#',installed:true});save();e.target.reset();render();$('msg').textContent='Jogo adicionado.';}catch(err){$('msg').textContent=err.message;}});
$('exportBtn').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lib.exportJSON()],{type:'application/json'}));a.download='orbit-biblioteca.json';a.click();};
$('importFile').onchange=async e=>{try{lib.importJSON(await e.target.files[0].text());save();render();$('msg').textContent='Biblioteca importada.';}catch(err){$('msg').textContent=err.message;}};
render();})();
