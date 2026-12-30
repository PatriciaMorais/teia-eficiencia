{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],CH='teia-curso-nes-20h';
const M=window.MODULOS;
let E={v:'home',m:0,a:0,r:{},ok:{}};
try{const g=JSON.parse(localStorage.getItem(CH));if(g&&g.r&&g.ok)E={...E,...g}}catch(e){}
let gravou=true;const guarda=()=>{try{localStorage.setItem(CH,JSON.stringify(E))}catch(e){gravou=false}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.R=id=>E.r[id];
const aula=()=>M[E.m].aulas[E.a];

/* pecas de conteudo */
const P={
  html:b=>typeof b==='string'?b:b.h(),
  tabela:b=>`<table><thead><tr>${b.cab.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${b.lin.map(l=>`<tr>${l.map((c,i)=>`<td${i?` data-r="${b.cab[i]}${b.cab[i].endsWith('?')?'':':'}"`:''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
  abre:b=>`<div class="bloco">${b.itens.map((x,i)=>`<details class="abre" data-ab="${b.id}-${i}" ${(E.r[b.id]||[]).includes(i)?'open':''}><summary>${x[0]}</summary><div>${x[1]}</div></details>`).join('')}</div>`,
  /* opcoes: [texto, retorno, certo?]; livre = sem certo ou errado */
  escolha:b=>{const v=E.r[b.id],o=b.op[v];return `<div class="bloco"><p class="perg">${b.p}</p>${b.op.map((x,i)=>`<button type="button" class="op ${v===i?(b.livre||x[2]?'sim':'nao'):''}" aria-pressed="${v===i}" data-esc="${b.id}-${i}">${x[0]}</button>`).join('')}<div aria-live="polite">${o?`<p class="ret">${b.livre?'':`<b>${o[2]?'Isso mesmo.':'Ainda não.'}</b> `}${o[1]}${b.livre||o[2]?'':' Tente outra resposta.'}</p>`:''}</div></div>`},
  /* itens: [texto, categoria certa, explicacao] */
  classifica:b=>`<div class="bloco">${b.p?`<p class="perg">${b.p}</p>`:''}${b.itens.map((x,i)=>{const v=(E.r[b.id]||{})[i],ok=v===x[1];return `<div class="caso ${b.livre?'neutro':v===undefined?'':ok?'ok':'erro'}"><span>${x[0]}</span><div class="par" role="group" aria-label="Sua resposta">${b.cat.map((c,k)=>`<button type="button" aria-pressed="${v===k}" data-cla="${b.id}-${i}-${k}">${c}</button>`).join('')}</div>${b.livre||v===undefined?'':`<em aria-live="polite">${ok?x[2]:(b.dica||'Leia de novo e tente outra opção.')}</em>`}</div>`}).join('')}</div>`,
  campo:b=>`<label class="escreva"><span class="vez">Sua vez de escrever</span>${b.p}${b.dica?`<small>${b.dica}</small>`:''}${b.linhas===1?`<input type="text" placeholder="Escreva aqui a sua resposta" data-campo="${b.id}" value="${esc(E.r[b.id])}">`:`<textarea rows="${b.linhas||3}" placeholder="Escreva aqui a sua resposta" data-campo="${b.id}">${esc(E.r[b.id])}</textarea>`}</label>`,
  simula:b=>{const s=E.r[b.id]||{n:10,p:1},q=[.95,.99,.999][s.p],ok=Math.round(100*q**s.n);return `<div class="quadro sim"><label for="et">Quantas etapas tem o processo? <span><output style="font-weight:600">${s.n}</output></span><input id="et" type="range" min="1" max="50" value="${s.n}" data-sim="${b.id}"></label><div class="bloco neutro"><p class="perg">Quanto cada etapa acerta?</p><div class="par">${['95%','99%','99,9%'].map((t,i)=>`<button type="button" aria-pressed="${s.p===i}" data-simp="${b.id}-${i}">${t}</button>`).join('')}</div></div><output aria-live="polite" class="res">De cada 100 vezes, cerca de <b>${ok}</b> terminam sem nenhuma falha${ok<100?` e <b>${100-ok}</b> têm falha em algum ponto`:''}.</output><div class="grade" aria-hidden="true">${Array.from({length:100},(_,i)=>`<i class="${i>=ok?'f':''}"></i>`).join('')}</div></div>`},
  riscos:b=>{const v=E.r[b.id]||{};const F=['Raro','Às vezes','Frequente'],G=['Leve','Moderado','Grave'];
    const nt=i=>v['f'+i]===undefined||v['g'+i]===undefined?0:(v['f'+i]+1)*(v['g'+i]+1);
    const bt=(k,i,L)=>`<div class="par neutro">${L.map((t,x)=>`<button type="button" aria-pressed="${v[k+i]===x}" data-ris="${b.id}-${k}${i}-${x}">${t}</button>`).join('')}</div>`;
    const ord=[0,1,2].filter(i=>nt(i)&&(v['t'+i]||'').trim()).sort((x,y)=>nt(y)-nt(x));
    return `<div class="bloco neutro">${[0,1,2].map(i=>`<div class="risco"><label>Risco ${i+1}<small>O que pode dar errado, em qual momento</small><input type="text" data-rist="${b.id}-t${i}" value="${esc(v['t'+i])}"></label><label>O que protege o paciente hoje?<input type="text" data-rist="${b.id}-b${i}" value="${esc(v['b'+i])}"></label><div class="rot">Com que frequência a situação aparece?${bt('f',i,F)}</div><div class="rot">Se atingir o paciente, qual é o pior dano provável?${bt('g',i,G)}</div></div>`).join('')}<div aria-live="polite" id="ordem">${ord.length===3?`<div class="quadro"><h3>Sua ordem de prioridade</h3><ol style="margin:0;padding-left:22px">${ord.map(i=>`<li><b>${esc(v['t'+i])}</b> (${nt(i)} de 9 pontos)</li>`).join('')}</ol><p class="fonte">A conta multiplica frequência (1 a 3) por gravidade (1 a 3). Ela só ajuda a comparar. A decisão continua sua, e em caso de empate comece pelo risco mais grave.</p></div>`:''}</div></div>`}
};
/* teia: seis componentes que acendem ao toque */
const teiaSvg=on=>{
  const p=(i,r)=>{const a=(i*60-90)*Math.PI/180;return[(180+r*Math.cos(a)).toFixed(1),(150+r*Math.sin(a)).toFixed(1)]};
  let s='';for(let i=0;i<6;i++){for(const r of[46,84,122])s+=`<path d="M${p(i,r)}Q${p(i+.5,r*.8)} ${p(i+1,r)}" stroke="#5C8AA0" opacity=".5"/>`;
    const l=on.includes(i);s+=`<path d="M180 150L${p(i,122)}" stroke="${l?'#E0A030':'#5C8AA0'}" stroke-width="${l?3.5:1.4}"/><circle cx="${p(i,122)[0]}" cy="${p(i,122)[1]}" r="${l?9:6}" fill="${l?'#E0A030':'#5C8AA0'}"/>`}
  return `<svg viewBox="0 0 360 300" fill="none" role="img" aria-label="Teia com ${on.length} de 6 fios acesos">${s}<circle cx="180" cy="150" r="9" fill="#E0A030"/></svg>`};
P.teia=b=>{const v=E.r[b.id]||{on:[]},k=v.at,x=b.itens[k];return `<div class="quadro forte teia"><div>${teiaSvg(v.on)}<p>${v.on.length} de 6 fios acesos</p></div><div class="fios">${FIOS.map((n,i)=>`<button type="button" class="${v.on.includes(i)?'on':''}" aria-pressed="${k===i}" data-fio="${b.id}-${i}">${n}</button>`).join('')}</div></div><div aria-live="polite">${x?`<div class="quadro"><h3>${FIOS[k]}</h3><p>${x[0]}</p><p><b>Sinal de que está firme:</b> ${x[1]}</p><p><b>Sinal de que se rompeu:</b> ${x[2]}</p><p class="fonte">Você vai aprofundar este fio no ${x[3].toLowerCase()}.</p></div>`:''}</div>`};
/* escada: nivel de 1 a 5 por componente */
P.escada=b=>{const v=E.r[b.id]||{},n=Object.keys(v).length,mn=Math.min(...Object.values(v)),fr=FIOS.filter((_,i)=>v[i]===mn);return `<div class="bloco">${b.itens.map((L,i)=>`<details class="abre" data-dg="${b.id}-${i}" ${(b.ab??0)===i?'open':''}><summary><span>${FIOS[i]}${v[i]===undefined?'':` <small>nível ${v[i]+1}, ${NIVEIS[v[i]].toLowerCase()}</small>`}</span></summary><div>${L.map((t,k)=>`<button type="button" class="op ${v[i]===k?'sim':''}" aria-pressed="${v[i]===k}" data-deg="${b.id}-${i}-${k}">${t}</button>`).join('')}</div></details>`).join('')}<div aria-live="polite">${n===6?`<div class="quadro"><h3>O retrato do meu setor</h3><div class="perfil">${FIOS.map((f,i)=>`<span>${f}</span><span class="deg" role="img" aria-label="nível ${v[i]+1} de 5">${[0,1,2,3,4].map(k=>`<i class="${k<=v[i]?(v[i]===mn?'m':'c'):''}"></i>`).join('')}</span>`).join('')}</div><p><b>${fr.length===6?'Todos os fios estão no mesmo nível.':fr.length>1?'Os fios mais fracos: ':'O fio mais fraco: '}</b>${fr.length===6?' Escolha um deles para começar.':fr.join(', ').toLowerCase()+(fr.length>1?'. Escolha um deles para começar.':'.')}</p><p class="fonte">Não há média nem nota final. Uma média esconderia justamente o fio que mais precisa de cuidado.</p></div>`:`<p class="fonte">${n} de 6 componentes avaliados. O retrato aparece quando os seis estiverem prontos.</p>`}</div></div>`};
/* dialogo: cada fala escolhida muda o que a outra pessoa conta */
const pistas=(b,e)=>e.map((k,i)=>b.turnos[i].op[k][2]).filter(Boolean);
P.dialogo=b=>{const e=(E.r[b.id]||{e:[]}).e,n=e.length,T=b.turnos,fim=n===T.length,p=pistas(b,e);
  return `<div class="dialogo">${e.map((k,i)=>`<p class="eu">${T[i].op[k][0]}</p><p class="ela"><b>${b.nome}</b>${T[i].op[k][1]}</p>`).join('')}${fim?`<div class="quadro" id="agora" tabindex="-1"><h3>${p.length===0?'Nenhuma pista descoberta':`Você descobriu ${p.length} de ${T.length} pistas`}</h3>${p.length?`<ul>${p.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<p>${b.fim(p.length)}</p><button type="button" class="leve" data-denovo="${b.id}">Refazer a conversa</button></div>`:`<div class="bloco" id="agora" tabindex="-1"><p class="fonte">Passo ${n+1} de ${T.length}</p><p class="perg">${T[n].q}</p>${T[n].op.map((x,k)=>`<button type="button" class="op" data-fala="${b.id}-${k}">${x[0]}</button>`).join('')}</div>`}</div>`};
/* experimenta: testar cada caminho e ver a consequencia; lentes: o mesmo conjunto agrupado de formas diferentes */
P.experimenta=b=>{const v=E.r[b.id]||{on:[]},x=b.itens[v.at];return `<div class="bloco"><p class="fonte">${v.on.length} de ${b.itens.length} caminhos experimentados</p>${b.itens.map((y,i)=>`<button type="button" class="op ${v.at===i?'sim':''}" aria-pressed="${v.at===i}" data-ver="${b.id}-${i}">${y.f}${v.on.includes(i)?' <span aria-label="já experimentado">✓</span>':''}</button>`).join('')}<div aria-live="polite">${x?`<div class="quadro"><h3>${x.h}</h3><p>${x.c}</p><p><b>O que você descobriu:</b> ${x.s}</p><p><b>O que ficou sem resposta:</b> ${x.n}</p></div>`:''}</div></div>`};
P.lentes=b=>{const v=E.r[b.id]||{on:[]},L=b.lentes[v.at];let g=[];
  if(L){const m={};b.rel.forEach(r=>(m[r[L[1]]]??=[]).push(r[0]));g=Object.entries(m).sort((x,y)=>y[1].length-x[1].length)}
  return `<div class="bloco lentes"><div class="lt">${b.lentes.map((x,i)=>`<button type="button" class="${v.on.includes(i)?'on':''}" aria-pressed="${v.at===i}" data-ver="${b.id}-${i}">${x[0]}</button>`).join('')}</div><div aria-live="polite" class="quadro">${L?`${g.map(([n,r],i)=>`<div class="gr"><b>${n}</b><span class="n">${r.length}</span><span class="bs" aria-hidden="true">${r.map(()=>`<i class="${i?'':'m'}"></i>`).join('')}</span><small>${r.join(' · ')}</small></div>`).join('')}<p>${L[2]}</p>`:`<ol>${b.rel.map(r=>`<li>${r[0]}</li>`).join('')}</ol>`}</div></div>`};
/* raspe: raspar o registro para achar a pessoa, depois encaixar cada pessoa no que ela precisava */
P.raspe=b=>{const v={ab:[],vg:[],...E.r[b.id]};return `<div class="jogo" data-jogo="${b.id}"><section class="cena" aria-label="Raspadinha"><h3>1. Raspe o registro</h3><p>${b.p1}</p><p class="placar" data-p1 role="status"></p><div class="cartas">${b.itens.map((g,i)=>{const o=v.ab.includes(i);return `<div class="carta ${o?'feita':''}"><div class="raspa ${o?'aberta':''}"><div class="texto" ${o?'':'inert'}><strong>${g.n}</strong><p class="dita">“${g.f}”</p></div><canvas aria-hidden="true"></canvas></div><button type="button" class="semraspar" aria-label="Revelar sem raspar: ${g.r.join(', ')}">Revelar sem raspar</button></div>`}).join('')}</div></section><section class="cena monta" aria-label="Quebra-cabeça" ${v.ab.length<b.itens.length?'hidden':''}><h3>2. Monte o quebra-cabeça</h3><p>${b.p2}</p><p class="placar" data-p2 role="status"></p><div class="pecas">${b.itens.map((g,i)=>`<button type="button" class="peca" aria-pressed="false">${g.n}</button>`).join('')}</div><div class="tabuleiro"><svg aria-hidden="true"></svg><div class="vagas"></div></div><p class="aviso" role="status">Escolha uma peça para reler o que a pessoa disse.</p><div class="completa" hidden><div class="quadro forte"><h3>${b.fim[0]}</h3><p>${b.fim[1]}</p></div><button type="button" class="leve denovo">Montar de novo</button></div></section></div>`};
let refazJogo=null;
function ligaJogo(){
  refazJogo=null;const J=$('[data-jogo]');if(!J)return;
  const b=aula().b[acha(J.dataset.jogo)],G=b.itens,q=s=>J.querySelector(s),qq=s=>[...J.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const v=()=>({ab:[],vg:[],...E.r[b.id]}),poe=x=>{E.r[b.id]={...v(),...x};guarda();$('#falta').textContent=''};let sel=-1;
  const cobre=(c,g)=>{const w=c.clientWidth,h=c.clientHeight,d=devicePixelRatio||1;if(!w)return;c.width=w*d;c.height=h*d;const x=c.getContext('2d',{willReadFrequently:true});x.scale(d,d);
    const gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#B9C7D1');gr.addColorStop(.5,'#DDE6EB');gr.addColorStop(1,'#AEBECA');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.strokeStyle='rgba(18,48,74,.10)';for(let i=-h;i<w;i+=14){x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.stroke()}
    x.fillStyle='#12304A';x.textAlign='center';x.font='600 15px Inter,sans-serif';x.fillText(g.r[0].toUpperCase(),w/2,h/2-20,w-24);x.font='21px Fraunces,Georgia,serif';x.fillText(g.r[1],w/2,h/2+10,w-24);x.font='14px Inter,sans-serif';x.fillText('Raspe aqui',w/2,h-18)};
  const placar=()=>{const a=v().ab.length,n=v().vg.length;q('[data-p1]').textContent=a===4?'Quatro pessoas reveladas. O quebra-cabeça está logo abaixo.':`Pessoas reveladas: ${a} de 4`;q('[data-p2]').textContent=n===4?'Quebra-cabeça completo':`Peças encaixadas: ${n} de 4`};
  const revela=i=>{if(v().ab.includes(i))return;poe({ab:[...v().ab,i]});const c=qq('.carta')[i];c.classList.add('feita');c.querySelector('.raspa').classList.add('aberta');c.querySelector('.texto').inert=false;placar();
    if(v().ab.length===4){q('.monta').hidden=false;tabuleiro();q('.monta').scrollIntoView({block:'start',behavior:calmo?'auto':'smooth'})}};
  const raspa=(c,i)=>{let u=null;const x=()=>c.getContext('2d');
    const risca=e=>{const r=c.getBoundingClientRect(),p={x:e.clientX-r.left,y:e.clientY-r.top},k=x();k.globalCompositeOperation='destination-out';k.strokeStyle='#000';k.lineWidth=46;k.lineCap='round';k.beginPath();k.moveTo((u||p).x,(u||p).y);k.lineTo(p.x+.1,p.y);k.stroke();u=p};
    c.onpointerdown=e=>{u=null;c.setPointerCapture(e.pointerId);risca(e)};c.onpointermove=e=>{if(u)risca(e)};
    c.onpointerup=c.onpointercancel=()=>{if(!u)return;u=null;const a=x().getImageData(0,0,c.width,c.height).data;let l=0,t=0;for(let j=3;j<a.length;j+=148){t++;if(a[j]<40)l++}if(l/t>.45)revela(i)}};
  /* tabuleiro: 2 x 2, com um pino redondo em cada borda interna */
  const tabuleiro=()=>{const t=q('.tabuleiro'),W=t.clientWidth,H=t.clientHeight,a=W/2,h=H/2,r=17,k=13;if(!W)return;const vg=v().vg;
    const F=[`M0 0H${a}V${h/2-k}a${r} ${r} 0 1 1 0 ${2*k}V${h}H${a/2+k}a${r} ${r} 0 1 0 ${-2*k} 0H0Z`,`M${a} 0H${W}V${h}H${a+a/2+k}a${r} ${r} 0 1 1 ${-2*k} 0H${a}V${h/2+k}a${r} ${r} 0 1 0 0 ${-2*k}Z`,`M0 ${h}H${a/2-k}a${r} ${r} 0 1 1 ${2*k} 0H${a}V${h+h/2-k}a${r} ${r} 0 1 0 0 ${2*k}V${H}H0Z`,`M${a} ${h}H${a+a/2-k}a${r} ${r} 0 1 0 ${2*k} 0H${W}V${H}H${a}V${h+h/2+k}a${r} ${r} 0 1 1 0 ${-2*k}Z`];
    const g8=[...Array(8)].map((_,i)=>i*Math.PI/4+.2),teia=g8.map(g=>`M${a} ${h}L${a+Math.cos(g)*W} ${h+Math.sin(g)*W}`).join('')+[.3,.55,.8,1.05].map(z=>'M'+g8.map(g=>`${a+Math.cos(g)*a*z} ${h+Math.sin(g)*h*z*1.25}`).join('L')+'Z').join('');
    q('svg').setAttribute('viewBox',`0 0 ${W} ${H}`);q('svg').innerHTML='<defs>'+F.map((f,i)=>`<clipPath id="corte${i}"><path d="${f}"/></clipPath>`).join('')+'</defs>'+F.map((f,i)=>{const ok=vg.includes(i)?' ok':'';return `<path class="forma${ok}" d="${f}"/><g clip-path="url(#corte${i})"><path class="trama${ok}" d="${teia}" fill="none" stroke="#A6E2DA" stroke-width="1.5"/></g>`}).join('')+`<circle class="luz" cx="${a}" cy="${h}" r="13"/>`;
    q('.vagas').innerHTML=b.vagas.map((p,i)=>`<button type="button" class="vaga ${i%2?'dir':''}" data-v="${i}" style="left:${i%2*50}%;top:${i>1?50:0}%" ${vg.includes(i)?'disabled':''}>${vg.includes(i)?`<strong>${G[p].n}</strong>`:''}<span>${G[p].p}</span></button>`).join('');
    qq('.peca').forEach((x,i)=>x.classList.toggle('usada',vg.includes(b.vagas.indexOf(i))));
    const fim=vg.length===4;q('.monta').classList.toggle('pronto',fim);q('.pecas').hidden=q('.aviso').hidden=fim;q('.completa').hidden=!fim;placar()};
  const escolhe=i=>{sel=i;qq('.peca').forEach((x,j)=>x.setAttribute('aria-pressed',j===i));if(i>=0)q('.aviso').innerHTML=`<b>${G[i].n}</b> disse: “${G[i].f}”`};
  const encaixa=k=>{if(v().vg.includes(k))return;if(sel<0){q('.aviso').textContent='Primeiro escolha uma peça com o nome da pessoa.';return}
    const g=G[sel];if(b.vagas[k]!==sel){q('.aviso').innerHTML=`<b>Essa peça não encaixa aqui.</b> Releia o que ${g.q} disse: “${g.f}”`;return}
    poe({vg:[...v().vg,k]});q('.aviso').innerHTML=`<b>Encaixou.</b> Escolha a próxima peça.`;escolhe(-1);tabuleiro();(q('.peca:not(.usada)')?.offsetParent?q('.peca:not(.usada)'):q('.denovo')).focus({preventScroll:true})};
  qq('.peca').forEach((x,i)=>{let o=null,mov=false;
    x.onpointerdown=e=>{o={x:e.clientX,y:e.clientY};mov=false;x.setPointerCapture(e.pointerId)};
    x.onpointermove=e=>{if(!o)return;const dx=e.clientX-o.x,dy=e.clientY-o.y;if(!mov&&Math.hypot(dx,dy)<7)return;if(!mov){mov=true;escolhe(i);x.classList.add('voando')}x.style.transform=`translate(${dx}px,${dy}px)`};
    x.onpointerup=e=>{if(mov){x.style.transform='';const a=document.elementFromPoint(e.clientX,e.clientY)?.closest('.vaga');x.classList.remove('voando');if(a)encaixa(+a.dataset.v)}o=null};
    x.onpointercancel=()=>{o=null;x.style.transform='';x.classList.remove('voando')};
    x.onclick=()=>{if(mov){mov=false;return}escolhe(i)}});
  qq('.semraspar').forEach((x,i)=>x.onclick=()=>revela(i));
  q('.vagas').onclick=e=>{const a=e.target.closest('.vaga');if(a)encaixa(+a.dataset.v)};
  q('.denovo').onclick=()=>{poe({vg:[]});escolhe(-1);q('.aviso').textContent='Escolha uma peça para reler o que a pessoa disse.';tabuleiro();q('.peca').focus()};
  const cobreTudo=()=>qq('.carta:not(.feita) canvas').forEach(c=>cobre(c,G[qq('canvas').indexOf(c)]));
  qq('canvas').forEach(raspa);cobreTudo();tabuleiro();placar();
  Promise.all([document.fonts.load('21px Fraunces'),document.fonts.load('600 15px Inter')]).then(()=>{if(J.isConnected&&!v().ab.length)cobreTudo()}).catch(()=>{});
  let larg=J.clientWidth;refazJogo=()=>{if(J.clientWidth===larg)return;larg=J.clientWidth;cobreTudo();tabuleiro()};
}
addEventListener('resize',()=>refazJogo?.());
const bloco=(b,i)=>`<div data-b="${i}" class="bloco">${P[b.k||'html'](b)}</div>`;

/* o que falta responder na aula */
function falta(b){
  const v=E.r[b.id];
  if(b.opcional||!b.id)return false;
  if(b.k==='escolha')return v===undefined||!(b.livre||b.op[v][2]);
  if(b.k==='classifica')return b.itens.some((x,i)=>v?.[i]===undefined||(!b.livre&&v[i]!==x[1]));
  if(b.k==='abre')return b.todos&&(v||[]).length<b.itens.length;
  if(b.k==='campo')return !(v||'').trim();
  if(b.k==='riscos')return !v||[0,1,2].some(i=>!(v['t'+i]||'').trim()||v['f'+i]===undefined||v['g'+i]===undefined);
  if(b.k==='teia')return (v?.on||[]).length<6;
  if(b.k==='escada')return Object.keys(v||{}).length<6;
  if(b.k==='raspe')return (v?.vg||[]).length<b.itens.length;
  if(b.k==='dialogo')return !v?.pri;
  if(b.k==='experimenta')return (v?.on||[]).length<b.itens.length;
  if(b.k==='lentes')return (v?.on||[]).length<b.lentes.length;
  return false;
}
function mostra(foco){
  const x=E.v,t=$('#tela');document.body.classList.toggle('noite',x==='aula'&&!!aula().noite);$('footer').hidden=x!=='aula';$('.barra').hidden=x!=='aula';
  if(x==='home')t.innerHTML=home();
  else if(x==='caderno')t.innerHTML=caderno();
  else{
    const m=M[E.m],a=aula(),tot=m.aulas.length;
    t.innerHTML=`<div class="curso"><nav class="aulas" aria-label="Aulas do módulo"><details ${innerWidth>940?'open':''}><summary>Etapa ${E.a+1} de ${tot}<span>Ver todas</span></summary><ol>${m.aulas.map((y,i)=>`<li><button type="button" data-aula="${i}" class="${E.ok[E.m+'-'+i]?'foi':''}" ${i===E.a?'aria-current="step"':''}><i aria-hidden="true">✓</i><span>${y.t}</span></button></li>`).join('')}</ol></details></nav><article><p class="selo">${a.tipo}</p><h2 tabindex="-1">${a.h||a.t}</h2>${a.b.map(bloco).join('')}</article></div>`;
    $('#falta').textContent='';$('#volta').textContent=E.a?'Voltar':'Percurso';
    $('#vai').textContent=E.a<tot-1?'Continuar':M[E.m+1]?.aulas?`Ir para o Módulo ${E.m+1}`:'Concluir o módulo';
    const pc=Math.round((E.a+1)/tot*100);$('.barra i').style.width=pc+'%';$('.barra').setAttribute('aria-valuenow',pc);
  }
  $('#onde').textContent=x==='aula'?`Módulo ${E.m} · ${M[E.m].n}`:'';
  guarda();if(x==='aula')ligaJogo();scrollTo(0,0);if(foco)$('#tela h1,#tela h2')?.focus({preventScroll:true});
}
const feito=i=>M[i].aulas&&M[i].aulas.every((_,k)=>E.ok[i+'-'+k]);
function home(){
  const comecou=Object.keys(E.ok).length>0;
  return `<div class="capa"><div><h1 tabindex="-1">Cultura de Segurança</h1><p class="sub">A liderança e suas interfaces no desenvolvimento da Cultura Segura para o Paciente</p><p>Um curso para quem cuida e para quem lidera. Uma história, dez módulos e uma pergunta: <b>o que precisa mudar para que o próximo paciente não passe por isso?</b></p><button class="btn" type="button" data-segue>${comecou?'Continuar de onde parei':'Começar'}</button></div></div><div class="percurso" style="padding-top:44px"><h2>O seu percurso</h2>${window.FASES.map(f=>`<section class="fase"><div><h3>${f.n}</h3><p>${f.d}</p></div><ul class="mods">${f.m.map(i=>{const m=M[i],c=`<i>${i}</i><span><b>${m.n}</b>${m.q}</span>`;return m.aulas?`<li><button type="button" class="mod" data-mod="${i}">${c}<small>${feito(i)?'Concluído':'Abrir'}</small></button></li>`:`<li class="mod logo">${c}<small>Em preparação</small></li>`}).join('')}</ul></section>`).join('')}</div>`;
}
function resposta(b){
  const v=E.r[b.id];if(v===undefined||v==='')return'';
  if(b.k==='campo')return esc(v);
  if(b.k==='escolha')return esc(b.op[v][0].replace(/<[^>]+>/g,''));
  if(b.k==='classifica')return b.itens.map((x,i)=>v[i]===undefined?'':`${x[0]} ${b.cat[v[i]]}.`).filter(Boolean).join('\n');
  if(b.k==='riscos')return [0,1,2].filter(i=>v['t'+i]).map(i=>`${i+1}. ${esc(v['t'+i])}\n   Proteção hoje: ${esc(v['b'+i])||'não informada'}\n   Frequência: ${['rara','às vezes','frequente'][v['f'+i]]||'não avaliada'}. Dano provável: ${['leve','moderado','grave'][v['g'+i]]||'não avaliado'}.`).join('\n');
  if(b.k==='raspe')return v.vg?.length===b.itens.length?b.itens.map(g=>`${g.n}: ${g.p[0].toLowerCase()+g.p.slice(1)}.`).join('\n')+'\n'+b.guarda:'';
  if(b.k==='dialogo'){if(!v.pri)return'';const p=pistas(b,v.pri);return `Descobri ${p.length} de ${b.turnos.length} pistas.\nMinha primeira frase: ${b.turnos[0].op[v.pri[0]][0]}`+(p.length?'\n'+p.map(x=>'• '+x).join('\n'):'')}
  if(b.k==='escada')return FIOS.map((f,i)=>v[i]===undefined?'':`${f}: nível ${v[i]+1}, ${NIVEIS[v[i]].toLowerCase()}. ${b.itens[i][v[i]]}`).filter(Boolean).join('\n');
  return'';
}
function caderno(){
  const g=M.map((m,i)=>[m,i,(m.aulas||[]).flatMap(a=>a.b).filter(b=>b.cad).map(b=>[b.cad,resposta(b)]).filter(x=>x[1])]).filter(x=>x[2].length);
  return `<div class="caderno"><div class="bloco"><h2 tabindex="-1">Meu caderno</h2><p>Aqui ficam as suas respostas. No Módulo 9, elas formam o Plano de Segurança do Meu Setor.</p><p class="fonte">${gravou?'As respostas ficam guardadas só neste navegador. Se você limpar os dados dele ou trocar de aparelho, elas não aparecem. Salve uma cópia ao terminar cada módulo.':'Este navegador não permite guardar as respostas. Salve uma cópia antes de sair.'}</p></div>${g.length?g.map(([m,i,l])=>`<section class="bloco"><h3>Módulo ${i} · ${m.n}</h3>${l.map(x=>`<div class="resp"><p class="fonte">${x[0]}</p><p>${x[1]}</p></div>`).join('')}</section>`).join(''):'<p class="quadro">O caderno ainda está em branco. A primeira anotação vem no Módulo 0.</p>'}<div class="acoes"><button type="button" class="btn" data-imprime>Imprimir ou salvar em PDF</button><button type="button" class="leve" data-fecha>Voltar ao curso</button></div></div>`;
}
const acha=id=>aula().b.findIndex(b=>b.id===id);
function refaz(id,sel){const i=acha(id);$(`[data-b="${i}"]`).innerHTML=P[aula().b[i].k](aula().b[i]);guarda();if(sel)$(sel)?.focus({preventScroll:true});$('#falta').textContent=''}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.esc){const[id,i]=d.esc.split('-');E.r[id]=+i;refaz(id,`[data-esc="${d.esc}"]`)}
  else if(d.cla){const[id,i,k]=d.cla.split('-');E.r[id]={...E.r[id],[i]:+k};refaz(id,`[data-cla="${d.cla}"]`)}
  else if(d.simp){const[id,i]=d.simp.split('-');E.r[id]={n:10,p:1,...E.r[id],p:+i};refaz(id,`[data-simp="${d.simp}"]`)}
  else if(d.ris){const[id,k,x]=d.ris.split('-');E.r[id]={...E.r[id],[k]:+x};refaz(id,`[data-ris="${d.ris}"]`)}
  else if(d.fio){const[id,i]=d.fio.split('-'),v=E.r[id]||{on:[]};E.r[id]={at:+i,on:v.on.includes(+i)?v.on:[...v.on,+i]};refaz(id,`[data-fio="${d.fio}"]`)}
  else if(d.ver){const[id,i]=d.ver.split('-'),v=E.r[id]||{on:[]};E.r[id]={at:+i,on:v.on.includes(+i)?v.on:[...v.on,+i]};refaz(id,`[data-ver="${d.ver}"]`)}
  else if(d.deg){const[id,i,k]=d.deg.split('-');E.r[id]={...E.r[id],[i]:+k};const x=aula().b[acha(id)];const pr=x.itens.findIndex((_,j)=>E.r[id][j]===undefined);x.ab=pr<0?-1:pr;refaz(id);const s=$(`[data-dg="${id}-${pr<0?i:pr}"] summary`);s?.focus({preventScroll:true});s?.scrollIntoView({block:'nearest'})}
  else if(d.fala){const[id,k]=d.fala.split('-'),x=aula().b[acha(id)],v=E.r[id]||{e:[]},n=[...v.e,+k];E.r[id]={...v,e:n,pri:v.pri||(n.length===x.turnos.length?n:undefined)};refaz(id,'#agora');$('#agora').scrollIntoView({block:'center'})}
  else if(d.denovo){E.r[d.denovo]={...E.r[d.denovo],e:[]};refaz(d.denovo,'#agora');$('#agora').scrollIntoView({block:'center'})}
  else if(d.aula!==undefined){E.a=+d.aula;mostra(1)}
  else if(d.mod!==undefined){E.m=+d.mod;const p=M[E.m].aulas.findIndex((_,i)=>!E.ok[E.m+'-'+i]);E.a=Math.max(0,p);E.v='aula';mostra(1)}
  else if(d.segue!==undefined){E.v='aula';mostra(1)}
  else if(d.imprime!==undefined)print();
  else if(d.fecha!==undefined){E.v=E.de||'home';mostra(1)}
  else if(b.id==='cad'){if(E.v!=='caderno')E.de=E.v;E.v='caderno';mostra(1)}
  else if(b.id==='casa'){E.v='home';mostra(1)}
  else if(b.id==='volta'){if(E.a)E.a--;else E.v='home';mostra(1)}
  else if(b.id==='vai'){
    const i=aula().b.findIndex(falta);
    if(i>=0){const raspando=aula().b[i].k==='raspe'&&$('.carta:not(.feita)');$('#falta').textContent=({raspe:raspando?'Falta raspar um dos registros.':'Falta encaixar uma das peças.',campo:'Falta escrever a sua resposta.',abre:'Falta abrir um dos itens.',riscos:'Falta completar os três riscos.',experimenta:'Falta experimentar um dos caminhos.',lentes:'Falta tocar em uma das perguntas.',dialogo:'Falta terminar a conversa.',teia:'Falta acender um dos fios.',escada:'Falta avaliar um dos componentes.',classifica:'Falta responder um dos itens.'})[aula().b[i].k]||'Falta escolher a resposta.';const x=raspando||(aula().b[i].k==='raspe'?$('.monta'):$(`[data-b="${i}"]`));x.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});x.querySelector('button,textarea,input,summary')?.focus({preventScroll:true});return}
    E.ok[E.m+'-'+E.a]=1;
    if(E.a<M[E.m].aulas.length-1)E.a++;else if(M[E.m+1]?.aulas){E.m++;E.a=0}else E.v='home';
    mostra(1)}
});
document.addEventListener('input',e=>{const d=e.target.dataset;
  if(d.campo){E.r[d.campo]=e.target.value;guarda()}
  else if(d.rist){const[id,k]=d.rist.split('-');E.r[id]={...E.r[id],[k]:e.target.value};guarda()}
  else if(d.sim){E.r[d.sim]={p:1,...E.r[d.sim],n:+e.target.value};refaz(d.sim,'#et')}
});
document.addEventListener('change',e=>{const d=e.target.dataset;if(d.rist){const id=d.rist.split('-')[0],b=aula().b[acha(id)];const n=document.createElement('div');n.innerHTML=P.riscos(b);$('#ordem').innerHTML=n.querySelector('#ordem').innerHTML}});
document.addEventListener('toggle',e=>{const k=e.target.dataset?.ab;if(k&&e.target.open){const[id,i]=k.split('-');const v=E.r[id]||[];if(!v.includes(+i)){E.r[id]=[...v,+i];guarda()}}},true);
mostra();
}
