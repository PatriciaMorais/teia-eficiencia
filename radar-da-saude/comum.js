// Partes comuns a todas as telas: menu, filtros, medidas, gráficos e ajuda.
// Regras calculam, pessoas decidem: sinalizadores e escore vêm prontos da base; aqui só se conta.
const TELAS = [['resumo.html', 'Resumo executivo'], ['tela1_visao_geral.html', 'Cumprimento'], ['tela2_pendencias.html', 'Problemas críticos'], ['tela3_acionamento.html', 'Acionamento e resposta'],
  ['tela4_reavaliacao.html', 'Reavaliação e registro'], ['tela5_desfechos.html', 'Desfechos'], ['tela6_simulador.html', 'Simulador'], ['tela7_alertas.html', 'Alertas'], ['tela8_ronda.html', 'Ronda e decisões']];
const TURNOS = ['Manhã', 'Tarde', 'Noite'], RISCOS = ['Baixo', 'Médio', 'Alto'], UN = DADOS.unidades, NMIN = 10; // abaixo de 10 casos: amostra pequena (mesma regra da ronda)
const SIN = [['Código não acionado', 'Crítica', 'Coordenação de enfermagem'], ['Resposta fora da meta', 'Alta', 'Coordenação médica'], ['Reavaliação vencida', 'Alta', 'Enfermagem da unidade'],
  ['Registro incompleto', 'Média', 'Enfermagem da unidade'], ['Conduta não registrada', 'Média', 'Coordenação médica']].map(([nome, grav, quem], k) => ({nome, grav, quem, bit: 1 << k}));
const GRAV = ['Crítica', 'Alta', 'Média'], DONOS = ['Enfermagem da unidade', 'Coordenação médica', 'Coordenação de enfermagem'];
const C = {navy: '#12304A', teal: '#0B6B66', red: '#B42318', amber: '#B45309', gray: '#A5ADBA', light: '#DDE2EA', ambar2: '#E3A65C', ambar1: '#F3D7AE', cAm: '#F2C230', cAz: '#2F6DB5'};
const CG = {'Crítica': C.red, 'Alta': C.amber, 'Média': C.gray};
const $ = id => document.getElementById(id);
const fmt = (v, d = 0) => v == null || isNaN(v) ? '–' : v.toLocaleString('pt-BR', {minimumFractionDigits: d, maximumFractionDigits: d});
const pct = (v, d = 1) => v == null || isNaN(v) ? '–' : fmt(v, d) + '%';
const pp = v => v == null ? '–' : (v > 0 ? '+' : '') + fmt(v, 1) + ' p.p.';
const taxa = (n, d) => d ? 100 * n / d : null;
const mediana = v => quantil(v, .5);
function quantil(v, q) { v = v.filter(x => x != null).sort((a, b) => a - b); if (!v.length) return null; const p = (v.length - 1) * q, i = Math.floor(p); return v[i] + (p - i) * ((v[i + 1] ?? v[i]) - v[i]); }
const dataDia = d => { const [a, m, x] = DADOS.inicio.split('-').map(Number); return new Date(Date.UTC(a, m - 1, x + d)); };
const iso = d => dataDia(d).toISOString().slice(0, 10), br = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '—', diaDe = s => Math.round((Date.parse(s) - Date.parse(DADOS.inicio)) / 864e5);
const quando = m => br(iso(Math.floor(m / 1440))) + ' ' + String(Math.floor(m % 1440 / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

// ---------- linhas da base (uma por avaliação)
const AV = (() => { const c = DADOS.av, k = Object.keys(c); return c.id.map((_, i) => { const o = {}; for (const x of k) o[x] = c[x][i]; return o; }); })();
const FIM = DADOS.dias - 1;

// ---------- filtros: seguem de uma tela para a outra pelo endereço
const q0 = new URLSearchParams(location.search), F = {};
(() => { const d = (k, p) => { const v = diaDe(q0.get(k) || ''); return v >= 0 && v <= FIM ? v : p; }, i = (k, n) => { const v = q0.get(k); return /^\d$/.test(v || '') && +v < n ? +v : null; };
  F.de = d('de', 0); F.ate = d('ate', FIM); if (F.de > F.ate) { F.de = 0; F.ate = FIM; } F.un = i('un', UN.length); F.tu = i('tu', 3); F.dono = i('dono', 3); })();
let USA = ['un', 'tu'];
const usa = k => USA.includes(k);
const filtra = (o = {}) => { const f = {...F, ...o}; return AV.filter(r => r.dia >= f.de && r.dia <= f.ate && (f.un == null || r.un === f.un) && (!usa('tu') || f.tu == null || r.tu === f.tu)); };
const hospital = () => filtra({un: null, tu: null});
const recortado = () => F.un != null || (usa('tu') && F.tu != null);
const nomeRecorte = () => [F.un != null ? UN[F.un] : 'Todo o hospital', usa('tu') && F.tu != null ? 'turno: ' + TURNOS[F.tu].toLowerCase() : '', usa('dono') && F.dono != null ? DONOS[F.dono] : ''].filter(Boolean).join(' · ');

// ---------- medidas (mesmas definições do catálogo validacao/medidas.md, com as correções da auditoria)
const tem = (r, k) => (r.sin >> k & 1) === 1;
const conta = (rs, f) => { let n = 0; for (const r of rs) if (f(r)) n++; return n; };
function med(rs) {
  const n = rs.length, esp = conta(rs, r => r.esp), aci = conta(rs, r => r.aci), s = [0, 1, 2, 3, 4].map(k => conta(rs, r => tem(r, k)));
  const reav = conta(rs, r => r.reav < 2), sim = conta(rs, r => r.reav === 1), nc = conta(rs, r => r.sin), graves = conta(rs, r => r.sin & 7), sem = conta(rs, r => r.sin && !r.acao);
  return {n, esp, aci, s, reav, nc, graves, sem, critSem: conta(rs, r => tem(r, 0) && !r.acao),
    pNc: taxa(nc, n), pAci: taxa(esp - s[0], esp), pResp: taxa(aci - s[1], aci), pReav: taxa(sim, reav), pReg: taxa(n - s[3], n), pSem: taxa(sem, nc),
    tempoMed: aci ? rs.reduce((t, r) => t + (r.aci ? r.tempo : 0), 0) / aci : null, p90: quantil(rs.map(r => r.aci ? r.tempo : null), .9),
    atraso: mediana(rs.map(r => r.reav === 0 ? r.atraso : null)), horas: mediana(rs.map(r => r.sin && r.acao ? r.hacao : null))};
}
// Semanas de segunda a domingo. "ok" = carga completa: pelo menos metade do volume mediano das 4 semanas boas anteriores.
// Sem isso, a última semana (só pacientes que restaram na base) pareceria melhora.
const SEMS = (() => { const r = []; for (let i = (8 - dataDia(0).getUTCDay()) % 7; i + 6 <= FIM; i += 7) { const n = conta(AV, x => x.dia >= i && x.dia <= i + 6), m = mediana(r.filter(x => x.ok).slice(-4).map(x => x.n)); r.push({i, n, ok: m == null || n >= m / 2}); } return r; })();
const cheias = () => SEMS.filter(x => x.ok && x.i + 6 <= F.ate).map(x => x.i);
const dias7 = i => `${br(iso(i))} a ${br(iso(i + 6))}`;
// última semana completa × 4 semanas completas anteriores. f(linhas) devolve [casos, total].
// Só chama de mudança com 5 p.p. ou mais e sinal estatístico (duas proporções, 95%). O teste só vale com ao menos 5 casos esperados de cada lado; abaixo disso, amostra pequena.
function mudou(f, un, tu, maiorPior) {
  const c = cheias(), u = c[c.length - 1], ant = c.slice(-5, -1); if (ant.length < 4) return {st: null, sem: null};
  const [x1, n1] = f(filtra({un, tu, de: u, ate: u + 6})), [x2, n2] = f(filtra({un, tu, de: ant[0], ate: ant[3] + 6}).filter(r => ant.some(i => r.dia >= i && r.dia <= i + 6)));
  const atual = taxa(x1, n1), antes = taxa(x2, n2), p = (x1 + x2) / (n1 + n2), ep = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)), dif = n1 && n2 ? atual - antes : null;
  const real = dif != null && Math.abs(dif) >= 5 && Math.abs(dif / 100) > 1.96 * ep;
  return {sem: u, atual, antes, n: n1, dif, st: dif == null || n1 < NMIN || n1 * Math.min(p, 1 - p) < 5 ? 'Amostra pequena' : !real ? 'Sem mudança clara' : (dif > 0) === !!maiorPior ? 'Piorou' : 'Melhorou'};
}
const selo = st => `<span class="flag ${st === 'Piorou' ? 's' : st === 'Melhorou' ? 'b' : ''}">${st || 'sem 4 semanas anteriores'}</span>`;
// protocolo do começo ao fim, em sequência (igual à cascata do motor da ronda)
const PASSOS = [['Código exigido', r => r.esp], ['Código acionado', r => r.aci], ['Resposta no prazo', r => !tem(r, 1)], ['Conduta registrada', r => !tem(r, 4)], ['Reavaliação em dia', r => !tem(r, 2)]];
function cadeia(rs) { let x = rs; return PASSOS.map(([, f]) => (x = x.filter(f)).length); }
// indicadores do protocolo: [nome, f(linhas) => [cumpridos, total]]
const compl = a => { const c = cadeia(a); return [c[4], c[0]]; };
const IND = [['Protocolo do começo ao fim', compl], ['Códigos acionados', a => { const m = med(a); return [m.esp - m.s[0], m.esp]; }], ['Resposta no prazo', a => { const m = med(a); return [m.aci - m.s[1], m.aci]; }],
  ['Reavaliação no prazo', a => { const n = conta(a, r => r.reav < 2); return [conta(a, r => r.reav === 1), n]; }], ['Registros completos', a => { const m = med(a); return [m.n - m.s[3], m.n]; }]];
// meta de EXEMPLO: o nível que a melhor unidade do hospital já alcança em todo o período
const META = IND.map(([, f]) => UN.map((nome, k) => { const [x, n] = f(AV.filter(r => r.un === k)); return {nome, v: taxa(x, n), n}; }).filter(x => x.n >= NMIN).reduce((a, b) => b.v > a.v ? b : a));
const semanas = () => { const s0 = (dataDia(0).getUTCDay() + 6) % 7, r = []; for (let i = -s0; i <= F.ate; i += 7) if (i + 6 >= F.de) r.push([Math.max(i, F.de), Math.min(i + 6, F.ate), i >= F.de && i + 6 <= F.ate && SEMS.some(x => x.i === i && x.ok)]); return r; };
const pares = rs => UN.flatMap((_, u) => TURNOS.map((_, t) => ({u, t, m: med(rs.filter(r => r.un === u && r.tu === t))}))).filter(x => x.m.n);

// ---------- etapas, ações e situação (resumo, tela 1 e Ronda)
const ETAPAS = ['', 'Acionamento', 'Resposta', 'Conduta', 'Reavaliação'], PERDA = ['', 'Acionamento', 'Resposta', 'Registro da conduta', 'Reavaliação'];
const perdas = a => { const c = cadeia(a); return c.map((v, i) => i ? c[i - 1] - v : 0); };
// nomes curtos das ações da demonstração; ação nova aparece com o texto do registro
const CURTO = {'DEC-01': 'Substituir o lembrete de reavaliação na Clínica Médica 2 (sugestão)', 'DEC-02': 'Concluir o treinamento de registro na Oncologia Clínica', 'DEC-03': 'Revisar a escala da noite na Clínica Médica 2'};
const falhou = d => d.situacao === 'concluída' && !d.status_efeito.startsWith('melhora');
const status = d => !d.data_inicio ? [0, 'Não iniciada', 'p'] : falhou(d) ? [2, 'Sem resultado', 'a'] : d.atrasada ? [1, 'Atrasada', 'p'] : d.situacao === 'concluída' ? [4, 'Com resultado', 'v'] : [3, 'Em andamento', ''];
// distância da meta de exemplo: até 5 pontos, até 15, acima de 15 (critério a validar)
const situacao = (v, n, u) => n < NMIN ? ['Amostra pequena', ''] : v >= META[0].v - 1e-9 ? [UN[u] === META[0].nome ? 'Referência' : 'Na meta', 'v'] : META[0].v - v <= 5 ? ['Próxima da meta', ''] : META[0].v - v <= 15 ? ['Atenção', 'a'] : ['Prioridade', 'p'];
const rotulos = {id: 'rot', afterDatasetsDraw(ch) { const x = ch.ctx; x.save(); x.font = '600 12px "Segoe UI",system-ui,sans-serif'; x.fillStyle = C.navy; x.textAlign = 'center'; ch.getDatasetMeta(0).data.forEach((p, i) => { const v = ch.data.datasets[0].data[i]; if (v != null) x.fillText(pct(v, 0), p.x, p.y + 20); }); x.restore(); }};

// ---------- gráficos
if (window.Chart) { Chart.defaults.font.family = '"Segoe UI",system-ui,sans-serif'; Chart.defaults.font.size = 11; Chart.defaults.color = '#5B6577'; Chart.defaults.plugins.legend.labels.boxWidth = 10; Chart.defaults.animation = false; }
const charts = {};
function desenha(id, cfg) { if (!window.Chart) { $(id).parentElement.innerHTML = '<p class="nota">Gráfico indisponível sem internet.</p>'; return; } if (charts[id]) charts[id].destroy(); cfg.options = {maintainAspectRatio: false, ...cfg.options}; charts[id] = new Chart($(id), cfg); }
const eixo = (o = {}) => ({grid: {color: '#EEF1F5'}, border: {display: false}, ...o}), semGrade = {grid: {display: false}, border: {display: false}};
const eixoPct = (o = {}) => eixo({beginAtZero: true, max: 100, ticks: {callback: v => v + '%'}, ...o});
// barras deitadas; itens: {label, v, n, k}
function barras(id, itens, {f = v => pct(v), ref = null, piorAlto = false, onPick, max, cores} = {}) {
  const pequena = x => x.n != null && x.n < NMIN;
  desenha(id, {type: 'bar', data: {labels: itens.map(x => x.label), datasets: [{data: itens.map(x => x.v), borderRadius: 3, barThickness: 14,
      backgroundColor: itens.map((x, i) => cores ? cores[i] : pequena(x) ? C.light : ref != null && (piorAlto ? x.v > ref + .05 : x.v < ref - .05) ? C.amber : C.gray)}]},
    options: {indexAxis: 'y', plugins: {legend: {display: false}, tooltip: {callbacks: {label: c => f(c.raw) + (itens[c.dataIndex].n != null ? ' · n = ' + fmt(itens[c.dataIndex].n) : '') + (pequena(itens[c.dataIndex]) ? ' (amostra pequena)' : '') + (ref != null ? ' · hospital ' + f(ref) : '')}}},
      scales: {x: eixo({beginAtZero: true, max, ticks: {callback: v => fmt(v) + (f(1).includes('%') ? '%' : '')}}), y: semGrade}, onClick: onPick && ((e, el) => el.length && onPick(itens[el[0].index].k)), onHover: onPick && ((e, el) => e.native.target.style.cursor = el.length ? 'pointer' : '')}});
}
function pilha(id, labels, ds, {cem = false, onPick, unid = ''} = {}) {
  const tot = labels.map((_, i) => ds.reduce((s, d) => s + d.data[i], 0));
  desenha(id, {type: 'bar', data: {labels, datasets: ds.map(d => ({label: d.label, bruto: d.data, data: cem ? d.data.map((v, i) => taxa(v, tot[i])) : d.data, backgroundColor: d.cor, borderColor: '#fff', borderWidth: {right: 1}, barThickness: 18}))},
    options: {indexAxis: 'y', plugins: {legend: {position: 'bottom'}, tooltip: {callbacks: {label: c => `${c.dataset.label}: ${fmt(c.dataset.bruto[c.dataIndex])}${unid} (${pct(taxa(c.dataset.bruto[c.dataIndex], tot[c.dataIndex]))})`}}},
      scales: {x: cem ? eixoPct({stacked: true}) : eixo({stacked: true, beginAtZero: true, ticks: {precision: 0}}), y: {stacked: true, ...semGrade}}, onClick: onPick && ((e, el) => el.length && onPick(el[0].index))}});
}
function linhas(id, labels, ds, {y = eixoPct(), f = v => pct(v), parcial = [], tx} = {}) {
  desenha(id, {type: 'line', data: {labels, datasets: ds.map(d => ({label: d.label, data: d.data, borderColor: d.cor, backgroundColor: d.cor, borderDash: d.ref ? [4, 4] : undefined, borderWidth: d.ref ? 1.5 : 2, pointRadius: d.ref ? 0 : d.r || (c => parcial[c.dataIndex] ? 4 : 3), pointBackgroundColor: d.ref ? undefined : c => parcial[c.dataIndex] ? '#fff' : d.cor, tension: .2, spanGaps: true}))},
    options: {interaction: {mode: 'index', intersect: false}, plugins: {legend: {position: 'bottom', labels: {filter: i => !i.text.includes('hospital')}, display: ds.length > 1}, tooltip: {callbacks: {label: c => (c.dataset.label ? c.dataset.label + ': ' : '') + f(c.raw), footer: c => parcial[c[0].dataIndex] ? 'semana incompleta' : ''}}},
      scales: {y, x: {...semGrade, title: {display: !!tx, text: tx}}}}});
}
const aviva = id => (document.querySelector('#' + id + ' tbody') || $(id)).querySelectorAll('.clk,.c').forEach(e => { e.tabIndex = 0; e.onkeydown = ev => { if (ev.key === 'Enter') e.click(); }; });
function matriz(id, rs, val, sub, piorAlto, base) { // unidade × turno; destaca só a pior célula (não é meta)
  const cs = pares(rs).map(x => ({...x, v: val(x.m), n: base(x.m)})), v = cs.filter(x => x.v != null && x.n >= NMIN), pior = v.length > 1 ? v.reduce((a, b) => (piorAlto ? b.v > a.v : b.v < a.v) ? b : a) : null;
  const lim = v.map(x => piorAlto ? x.v : 100 - x.v), mn = Math.min(...lim), mx = Math.max(...lim);
  $(id).innerHTML = `<table class="mat"><thead><tr><th>Unidade</th>${TURNOS.map(t => `<th class="n">${t}</th>`).join('')}</tr></thead><tbody>` + UN.map((u, i) => cs.some(x => x.u === i) ? `<tr><td>${u}</td>` + TURNOS.map((_, t) => {
    const x = cs.find(c => c.u === i && c.t === t); if (!x || x.v == null) return '<td class="c">–</td>';
    const peq = x.n < NMIN, k = mx > mn && !peq ? ((piorAlto ? x.v : 100 - x.v) - mn) / (mx - mn) : 0;
    return `<td class="c${x === pior ? ' pior' : ''}" data-u="${i}" data-t="${t}" style="background:rgba(180,83,9,${(.04 + .30 * k).toFixed(2)})">${pct(x.v)}<small>${peq ? 'amostra pequena' : sub(x.m)}</small></td>`; }).join('') + '</tr>' : '').join('') + '</tbody></table>';
  $(id).querySelectorAll('td[data-u]').forEach(td => td.onclick = () => { F.un = +td.dataset.u; F.tu = +td.dataset.t; atualiza(); }); aviva(id);
  return pior;
}
const kpi = (l, v, d, cls = '') => `<div class="kpi ${cls}"><div class="l">${l}</div><div class="v">${v}</div><div class="d">${d || '&nbsp;'}</div></div>`;
const kpiPct = (l, v, h, n, d = 'meta: a definir') => kpi(l, pct(v), (recortado() ? `hospital ${pct(h)}` : d) + (n < NMIN ? ' · amostra pequena' : ''));
const fazer = (itens, nota = 'Recomendações de gestão, calculadas sobre todo o período e todo o hospital (não mudam com o filtro). Não substituem o julgamento clínico.') => `<div class="fazer">${itens.map(([t, q]) => `<div>${t}<small>→ ${q}</small></div>`).join('')}</div><p class="nota">${nota}</p>`;
const escolheUn = k => { F.un = F.un === k ? null : k; atualiza(); }, escolheTu = k => { F.tu = F.tu === k ? null : k; atualiza(); };
const melhorPior = (v, alto) => v.reduce((a, b) => (alto ? b.v > a.v : b.v < a.v) ? b : a);

// marca Teia, versão simples (a mesma do site)
const LOGO = `<svg width="70" height="38" viewBox="10 22 236 128" role="img" aria-label="Teia Eficiência" fill="none"><defs><linearGradient id="iaM3" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="145"><stop offset="0" stop-color="#D4F4EF"/><stop offset="1" stop-color="#6CC9BE"/></linearGradient><filter id="sM3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5"/></filter></defs><text x="20" y="140" font-family="Fraunces" font-size="150" letter-spacing="-2"  style="font-weight:400;font-variation-settings:'SOFT' 100,'WONK' 0,'opsz' 144"><tspan fill="#FFFFFF" fill-opacity="1">te</tspan><tspan font-style="italic" fill="#A6E2DA" style="font-variation-settings:'SOFT' 100,'WONK' 1,'opsz' 144">ia</tspan></text><circle cx="156" cy="52" r="10.5" fill="#E0A030"/></svg>`;

// ---------- montagem da página
let desenhar = () => {};
function atualiza() {
  const q = new URLSearchParams(); if (F.de > 0) q.set('de', iso(F.de)); if (F.ate < FIM) q.set('ate', iso(F.ate)); ['un', 'tu', 'dono'].forEach(k => F[k] != null && q.set(k, F[k]));
  const s = q.toString() ? '?' + q : ''; try { history.replaceState(null, '', location.pathname + s); } catch (e) { /* arquivo aberto direto do disco */ }
  document.querySelectorAll('nav a').forEach(a => a.href = a.dataset.h + s);
  $('fDe').value = iso(F.de); $('fAte').value = iso(F.ate); $('fDe').max = $('fAte').value; $('fAte').min = $('fDe').value;
  [['fUn', 'un'], ['fTu', 'tu'], ['fDono', 'dono']].forEach(([id, k]) => { if ($(id)) $(id).value = F[k] == null ? '' : F[k]; });
  $('ctx').textContent = `${nomeRecorte()} · ${br(iso(F.de))} a ${br(iso(F.ate))}/2026 · dados até ${DADOS.ate}`;
  desenhar();
}
function pagina({n, titulo, usa: u = ['un', 'tu'], ajuda = {}, fonte = '', render}) {
  USA = u; desenhar = render;
  const op = (id, rot, todos, l) => `<label>${rot}<select id="${id}"><option value="">${todos}</option>${l.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></label>`;
  document.head.appendChild(Object.assign(document.createElement('link'), {rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&display=swap'}));
  document.title = 'Radar da Saúde · ' + titulo;
  document.querySelector('header').innerHTML = `<div class="demo-faixa" role="note"><b>DEMONSTRAÇÃO COM DADOS SIMULADOS.</b> Nenhum número descreve um hospital, uma equipe ou um paciente real.</div>
    <div class="marca">${LOGO}<span>Radar da Saúde</span></div><nav aria-label="Telas">${TELAS.map(([h, t], i) => `<a data-h="${h}" href="${h}"${i === n ? ' class="on" aria-current="page"' : ''}>${i ? i + ' · ' : ''}${t}</a>`).join('')}</nav>
    <div class="top"><h1>${titulo}</h1><span class="ctx" id="ctx"></span></div>
    <div class="filtros"><label>De<input type="date" id="fDe" min="${iso(0)}" max="${iso(FIM)}"></label><label>Até<input type="date" id="fAte" min="${iso(0)}" max="${iso(FIM)}"></label>
      ${op('fUn', 'Unidade', 'Todas', UN)}${usa('tu') ? op('fTu', 'Turno', 'Todos', TURNOS) : ''}${usa('dono') ? op('fDono', 'Quem age', 'Todos', DONOS) : ''}<button class="limpar" id="limpar">Limpar filtros</button></div>`;
  document.querySelector('footer').innerHTML = `Protótipo para discussão · dados simulados · ${fonte || 'Fonte: Base_Simulada_NEWS2'} · paciente identificado só por código, sem nome, CPF ou prontuário. Painel retrospectivo de gestão do protocolo: avalia o processo, não pessoas, e não substitui o fluxo clínico.`;
  [['fDe', 'de'], ['fAte', 'ate']].forEach(([id, k]) => $(id).onchange = e => { const v = diaDe(e.target.value); if (v >= 0 && v <= FIM) { F[k] = v; if (F.de > F.ate) F[k === 'de' ? 'ate' : 'de'] = v; } atualiza(); });
  [['fUn', 'un'], ['fTu', 'tu'], ['fDono', 'dono']].forEach(([id, k]) => { if ($(id)) $(id).onchange = e => { F[k] = e.target.value === '' ? null : +e.target.value; atualiza(); }; });
  $('limpar').onclick = () => { F.de = 0; F.ate = FIM; F.un = F.tu = F.dono = null; atualiza(); };
  const pop = Object.assign(document.createElement('div'), {id: 'aj-pop', role: 'tooltip'}); document.body.appendChild(pop);
  let ab = null, fixo = false; const fecha = () => { pop.style.display = 'none'; if (ab) ab.setAttribute('aria-expanded', 'false'); ab = null; fixo = false; };
  Object.entries(ajuda).forEach(([id, t]) => {
    const box = $(id).closest('.ch'), b = Object.assign(document.createElement('button'), {type: 'button', className: 'aj-i', textContent: '?'}); b.setAttribute('aria-label', 'Como ler: ' + box.querySelector('h3').textContent); b.setAttribute('aria-expanded', 'false');
    const abre = () => { if (ab && ab !== b) fecha(); ab = b; b.setAttribute('aria-expanded', 'true'); pop.innerHTML = `<b>O que mostra</b>${t[0]}<b>Como ler</b>${t[1]}${t[2] ? `<b>Atenção</b>${t[2]}` : ''}`; pop.style.display = 'block';
      const r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px'; pop.style.top = (r.bottom + 6 + h > innerHeight && r.top - 6 - h > 0 ? r.top - 6 - h : r.bottom + 6) + 'px'; };
    b.onmouseenter = () => fixo || abre(); b.onmouseleave = () => fixo || fecha(); b.onfocus = abre; b.onblur = () => fixo || fecha();
    b.onclick = e => { e.stopPropagation(); if (fixo && ab === b) fecha(); else { abre(); fixo = true; } };
    box.classList.add('aj-box'); box.appendChild(b);
  });
  document.addEventListener('click', e => { if (fixo && !pop.contains(e.target)) fecha(); }); document.addEventListener('keydown', e => e.key === 'Escape' && fecha()); addEventListener('scroll', () => ab && fecha(), {passive: true});
  atualiza();
}
