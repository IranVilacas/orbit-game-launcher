// Orbit Game Launcher - original PC/web game library (no emulation, no console files)
(function (root) {
  'use strict';
  const GENRES = ['Ação','RPG','Estratégia','Corrida','Puzzle','Aventura','Esporte','Simulação'];
  const DEFAULT_GAMES = [
    {id:'neon-dungeon',title:'Neon Dungeon Roguelike',genre:'RPG',platform:'Web',year:2026,rating:4.8,playtimeMin:0,favorite:false,installed:true,lastPlayed:null,description:'Dungeon procedural por turnos no navegador.',launchUrl:'https://github.com/IranVilacas/neon-dungeon-roguelike',tags:['roguelike','turnos','procedural']},
    {id:'ecos-aurelia',title:'Ecos de Aurélia',genre:'RPG',platform:'PC',year:2026,rating:4.9,playtimeMin:0,favorite:true,installed:true,lastPlayed:null,description:'RPG original de fantasia com três capítulos.',launchUrl:'https://github.com/IranVilacas/ecos-de-aurelia-rpg',tags:['história','fantasia']},
    {id:'torres-eclipse',title:'Torres do Eclipse',genre:'Estratégia',platform:'PC',year:2026,rating:4.7,playtimeMin:0,favorite:false,installed:false,lastPlayed:null,description:'Cartas e torres em arena medieval.',launchUrl:'https://github.com/IranVilacas/torres-do-eclipse',tags:['cartas','arena']},
    {id:'star-racer',title:'Star Racer Demo',genre:'Corrida',platform:'Web',year:2025,rating:4.2,playtimeMin:0,favorite:false,installed:false,lastPlayed:null,description:'Corrida arcade fictícia para demonstrar a biblioteca.',launchUrl:'#',tags:['arcade']},
    {id:'puzzle-orbit',title:'Puzzle Orbit Demo',genre:'Puzzle',platform:'Web',year:2025,rating:4.4,playtimeMin:0,favorite:false,installed:true,lastPlayed:null,description:'Quebra-cabeça espacial fictício de demonstração.',launchUrl:'#',tags:['lógica']}
  ];
  function clone(g){return JSON.parse(JSON.stringify(g));}
  function validateGame(g){
    if(!g||typeof g!=='object') throw new Error('Jogo inválido');
    if(!g.id||!/^[a-z0-9-]+$/.test(g.id)) throw new Error('ID inválido: use letras minúsculas, números e hífen');
    if(!g.title||!String(g.title).trim()) throw new Error('Título obrigatório');
    if(g.launchUrl && !/^(https?:\/\/|#)/.test(g.launchUrl)) throw new Error('URL de lançamento inválida');
    if(g.rating!=null && (g.rating<0||g.rating>5)) throw new Error('Nota deve ficar entre 0 e 5');
    return true;
  }
  function createLibrary(seed){
    let games=(seed||DEFAULT_GAMES).map(clone); games.forEach(validateGame);
    return {
      list(){return games.map(clone);},
      add(game){validateGame(game); if(games.some(g=>g.id===game.id)) throw new Error('Jogo já existe: '+game.id); const g=Object.assign({genre:'Aventura',platform:'Web',year:new Date().getFullYear(),rating:0,playtimeMin:0,favorite:false,installed:false,lastPlayed:null,description:'',launchUrl:'#',tags:[]},clone(game)); games.push(g); return clone(g);},
      remove(id){const n=games.length; games=games.filter(g=>g.id!==id); return games.length<n;},
      toggleFavorite(id){const g=games.find(x=>x.id===id); if(!g) throw new Error('Jogo não encontrado'); g.favorite=!g.favorite; return clone(g);},
      setInstalled(id,v){const g=games.find(x=>x.id===id); if(!g) throw new Error('Jogo não encontrado'); g.installed=!!v; return clone(g);},
      launch(id,now){const g=games.find(x=>x.id===id); if(!g) throw new Error('Jogo não encontrado'); if(!g.installed) throw new Error('Instale o jogo antes de jogar'); g.lastPlayed=(now||new Date()).toISOString(); return {game:clone(g),url:g.launchUrl};},
      recordPlaytime(id,minutes){if(!(minutes>0)) throw new Error('Tempo deve ser positivo'); const g=games.find(x=>x.id===id); if(!g) throw new Error('Jogo não encontrado'); g.playtimeMin+=minutes; return clone(g);},
      search(q){q=String(q||'').toLowerCase().trim(); if(!q) return this.list(); return games.filter(g=>[g.title,g.genre,g.platform,g.description,(g.tags||[]).join(' ')].join(' ').toLowerCase().includes(q)).map(clone);},
      filter(opts){opts=opts||{}; return games.filter(g=>(!opts.genre||g.genre===opts.genre)&&(!opts.platform||g.platform===opts.platform)&&(!opts.favorites||g.favorite)&&(!opts.installed||g.installed)).map(clone);},
      sort(by){const arr=games.map(clone); const key={title:(a,b)=>a.title.localeCompare(b.title),rating:(a,b)=>b.rating-a.rating,playtime:(a,b)=>b.playtimeMin-a.playtimeMin,recent:(a,b)=>String(b.lastPlayed||'').localeCompare(String(a.lastPlayed||'')),year:(a,b)=>b.year-a.year}[by]||((a,b)=>a.title.localeCompare(b.title)); return arr.sort(key);},
      stats(){return {total:games.length,installed:games.filter(g=>g.installed).length,favorites:games.filter(g=>g.favorite).length,totalPlaytimeMin:games.reduce((s,g)=>s+g.playtimeMin,0),genres:[...new Set(games.map(g=>g.genre))]};},
      exportJSON(){return JSON.stringify(games,null,2);},
      importJSON(text){const data=JSON.parse(text); if(!Array.isArray(data)) throw new Error('Importação deve ser uma lista'); data.forEach(validateGame); const ids=new Set(); data.forEach(g=>{if(ids.has(g.id)) throw new Error('ID duplicado: '+g.id); ids.add(g.id);}); games=data.map(clone); return this.list();}
    };
  }
  function formatPlaytime(min){if(min<60) return min+' min'; const h=Math.floor(min/60),m=min%60; return m?h+'h '+m+'min':h+'h';}
  const api={GENRES,DEFAULT_GAMES,validateGame,createLibrary,formatPlaytime};
  if(typeof module!=='undefined'&&module.exports) module.exports=api; root.OrbitLauncher=api;
})(typeof window!=='undefined'?window:globalThis);
