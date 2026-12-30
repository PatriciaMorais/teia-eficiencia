// Ronda (resumo e tela 1): abre pelo botão lateral, ao lado da página. Aberta, explica o número clicado, responde perguntas escritas e acende na tela os blocos de que fala.
// Tudo por regra, sem IA: o assunto é reconhecido por palavras e cada resposta sai dos dados do filtro.
// Só gestão e só números agregados: nada de paciente, avaliação individual, profissional ou conduta clínica.
(() => {
  const min = s => s[0].toLowerCase() + s.slice(1), NOT = ['de manhã', 'à tarde', 'à noite'], ART = ['a manhã', 'a tarde', 'a noite'], cap = s => s[0].toUpperCase() + s.slice(1);
  const lista = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1], T = n => `tela${n}.html`;
  const NOME = ['Adesão ao protocolo', 'Códigos acionados', 'Resposta no prazo', 'Reavaliação no prazo', 'Registros completos'], TELA = [T('1_visao_geral'), T('3_acionamento'), T('3_acionamento'), T('4_reavaliacao'), T('4_reavaliacao')];
  const REG = '2026-11-01', CM2 = UN.indexOf('Clínica Médica 2'); // o registro de quem viu os alertas começa em novembro
  const tuF = () => usa('tu') ? F.tu : null;
  const casos = (u, i) => filtra({un: u, tu: null}).filter(r => i == null || r.tu === i); // corte por turno feito aqui, porque o resumo não tem esse filtro
  const local = (u, i) => (u == null ? i == null ? 'no hospital' : 'no hospital, ' + NOT[i] : `na ${UN[u]}${i == null ? '' : ', ' + NOT[i]}`);
  // diferença só conta com 5 pontos ou mais, sinal estatístico de 95% e 5 casos esperados de cada lado (mesma régua do resumo)
  const sinal = (x1, n1, x2, n2) => { if (!n1 || !n2) return false; const p = (x1 + x2) / (n1 + n2); return Math.min(n1, n2) * Math.min(p, 1 - p) >= 5 && x2 / n2 - x1 / n1 >= .05 && (x2 / n2 - x1 / n1) / Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)) >= 1.96; };
  const pior = (f, grupos) => { // grupo mais baixo, se a diferença para os demais for consistente
    const l = grupos.map(([id, rs, resto]) => { const [x, n] = f(rs), [y, m] = f(resto); return {id, x, n, v: taxa(x, n), resto: taxa(y, m), ok: n >= NMIN && sinal(x, n, y, m)}; }).filter(z => z.ok); return l.length ? l.reduce((a, b) => b.v < a.v ? b : a) : null; };
  const piorTurno = (f, u) => { const rs = filtra({un: u, tu: null}); return pior(f, TURNOS.map((_, i) => [i, rs.filter(r => r.tu === i), rs.filter(r => r.tu !== i)])); };
  const piorUn = (f, i) => { const rs = casos(null, i); return pior(f, UN.map((_, u) => [u, rs.filter(r => r.un === u), rs.filter(r => r.un !== u)])); };
  const noAno = x => diaDe(x) >= F.de && diaDe(x) <= F.ate, criticos = u => DADOS.alertas.filter(x => x.nivel === 'crítico' && noAno(x.data) && (u == null || x.unidade === UN[u]));
  const acoes = u => DADOS.decisoes.filter(d => u == null || d.unidade === UN[u]), dias = d => Math.round((Date.parse(d.corte) - Date.parse(d.prazo)) / 864e5);
  const ganhos = () => UN.map((nome, u) => { const [x, n] = compl(filtra({un: u, tu: null})); return {u, nome, n, v: taxa(x, n), g: Math.max(0, META[0].v / 100 * n - x)}; }).filter(x => x.n >= NMIN);
  const mudanca = (k, u, i) => { if (i != null && !usa('tu')) return ''; const x = mudou(IND[k][1], u, i, false); return x.st === 'Piorou' || x.st === 'Melhorou' ? `Na última semana completa, ${x.st === 'Piorou' ? 'caiu' : 'subiu'} de ${pct(x.antes, 0)} para ${pct(x.atual, 0)}.` : ''; };

  // resposta = {l: parágrafos, acende: chaves dos blocos, prox: próximos passos, tela, fonte}
  const R = {
    inicio() {
      const u = F.un, [x, n] = compl(filtra()), nv = criticos(u).filter(a => a.data >= REG), at = acoes(u).filter(d => d.atrasada).sort((a, b) => !!a.data_inicio - !!b.data_inicio)[0], inc = SEMS.filter(s => !s.ok && s.i <= F.ate && s.i + 6 >= F.de), t = piorTurno(compl, u);
      const w = UN.flatMap((_, k) => TURNOS.map((_, i) => { const rs = filtra(), a = compl(rs.filter(r => r.un === k && r.tu === i)), b = compl(rs.filter(r => !(r.un === k && r.tu === i))); return {k, i, v: taxa(...a), ok: a[1] >= 30 && sinal(...a, ...b)}; })).filter(y => y.ok).sort((a, b) => a.v - b.v)[0];
      return {l: [n ? `A adesão ao protocolo está em <b>${pct(taxa(x, n), 0)}</b> ${local(u, tuF())}.${w ? ` O ponto mais crítico é ${ART[w.i]}${u == null ? ` da <b>${UN[w.k]}</b>` : ''}, com ${pct(w.v, 0)}.` : ''}` : 'Nenhum caso exigiu o protocolo neste filtro.',
        [nv.length && `Alertas críticos de novembro sem registro de que alguém viu: ${fmt(conta(nv, a => !a.reconhecido_em))} de ${fmt(nv.length)}.`, at && `Ação em atraso: ${min(CURTO[at.id] || at.acao)}.`].filter(Boolean).join(' ')],
        fonte: inc.length ? `A semana de ${dias7(inc[0].i)} está com dados incompletos e ficou fora das comparações. Clique em um número da tela para entender.` : 'Clique em um número da tela para entender.', solta: 1, acende: [], prox: [t && 'tu:' + t.id, 'alertas', 'acoes', 'cobrar']};
    },
    ind(k, u, i) { // um indicador em qualquer recorte: hospital, unidade, turno ou unidade no turno
      k = +k; const f = IND[k][1], rs = casos(u, i), [x, n] = f(rs), l = [], ac = ['ind:' + k, u != null && 'un:' + u, i != null && 'tu:' + i];
      if (n < NMIN) return {l: [`Há poucos casos ${local(u, i)} neste período para calcular este indicador.`], acende: ac, prox: ['ind:0', 'cobrar'], fonte: min(NOME[k])};
      l.push(`${NOME[k]} ${local(u, i)}: <b>${pct(taxa(x, n), 0)}</b>, ou ${fmt(x)} de ${fmt(n)}. A meta de exemplo é ${pct(META[k].v, 0)}.`);
      const tu = i == null ? piorTurno(f, u) : null, pu = u == null ? piorUn(f, i) : null;
      if (u != null || i != null) { const [y, m] = f(casos(null, null).filter(r => !((u == null || r.un === u) && (i == null || r.tu === i)))); l.push(`${u == null ? 'Nos outros turnos' : i == null ? 'Nas outras unidades' : 'No restante do hospital'}, são ${pct(taxa(y, m), 0)}.`); }
      if (tu) { l.push(`O turno mais baixo é ${ART[tu.id]}, com ${pct(tu.v, 0)}, contra ${pct(tu.resto, 0)} nos outros.`); ac.push('tu:' + tu.id); }
      if (pu) { l.push(`A unidade mais baixa é a ${UN[pu.id]}, com ${pct(pu.v, 0)}.`); ac.push('un:' + pu.id); }
      if (i == null && !tu && !pu) l.push('As diferenças entre turnos são pequenas ou podem ser acaso.');
      l.push(mudanca(k, u, i));
      const q = i != null ? i : tu && tu.id; return {l, acende: ac, tela: TELA[k], fonte: min(NOME[k]) + ' no período', prox: [q != null && `motivo:${u == null ? '' : u}:${q}`, pu && 'un:' + pu.id, tu && u == null && 'tu:' + tu.id, k ? 'ind:0' : 'ind:2', 'acoes']};
    },
    loc(u, i, k) { const x = R.ind(k, +u, +i); x.acende.push(`loc:${u}:${i}:${k}`); return x; },
    tu(i) { const r = R.ind(0, F.un, +i); r.acende = ['tu:' + i, ...r.acende.filter(x => x !== 'ind:0')]; return r; },
    motivo(u, i) {
      u = u === '' || u == null ? F.un : +u; const t = piorTurno(compl, u); if (i === '' || i == null) i = t ? t.id : null;
      if (i == null) return {l: [`Os dados não apontam um turno claramente pior ${local(u)}: a diferença é pequena ou pode ser acaso. <b>Eles também não provam o motivo das falhas.</b>`], acende: ['tu:0', 'tu:1', 'tu:2'], prox: ['ind:0', 'cobrar', 'acoes'], fonte: 'adesão por turno, com teste estatístico', tela: TELA[0]};
      i = +i; const rs = filtra({un: u, tu: null}), a = med(rs.filter(r => r.tu === i)), b = med(rs.filter(r => r.tu !== i)), cond = m => taxa(m.aci - m.s[4], m.aci), h = i === 2 && (u == null || u === CM2);
      const e = [['na resposta no prazo', a.pResp, b.pResp, 'ind:2'], ['no acionamento do código', a.pAci, b.pAci, 'ind:1'], ['na reavaliação no prazo', a.pReav, b.pReav, 'ind:3'], ['no registro da conduta', cond(a), cond(b), 'etapa:3']].filter(x => x[1] != null && x[2] != null).sort((p, q) => (q[2] - q[1]) - (p[2] - p[1]))[0];
      const pq = e && e[2] - e[1] >= 5; return {l: [pq ? `${cap(NOT[i])}${u == null ? '' : ' na ' + UN[u]}, a maior diferença está ${e[0]}: <b>${pct(e[1], 0)}</b>, contra ${pct(e[2], 0)} nos outros turnos.` : `Nenhuma etapa se destaca ${local(u, i)}.`,
        h && 'Na Clínica Médica 2, a ronda de 29/11 testou se o atraso da reavaliação à noite vinha de troca de plantão, carga de trabalho, fim de semana, equipe ou perfil de risco. Nenhuma dessas causas se confirmou.',
        '<b>Os dados mostram onde, mas não provam o motivo.</b> Falta a escala de plantão e a data de admissão da equipe.'], acende: ['tu:' + i, pq && e[3], u != null ? 'un:' + u : h && 'un:' + CM2], prox: ['acoes', u == null && h ? 'un:' + CM2 : 'cobrar', 'alertas'], fonte: 'etapas do protocolo por turno' + (h ? ' e hipóteses da ronda de 29/11' : ''), tela: TELA[2]};
    },
    un(u) {
      u = +u; const rs = filtra({un: u, tu: null}), [x, n] = compl(rs), q = perdas(rs), k = q.indexOf(Math.max(...q)), t = piorTurno(compl, u), g = ganhos().find(z => z.u === u);
      if (n < NMIN) return {l: [`A ${UN[u]} tem poucos casos neste período.`], acende: ['un:' + u], prox: ['cobrar', 'ind:0'], fonte: 'quadro das unidades'};
      return {l: [`${UN[u]}: <b>${pct(taxa(x, n), 0)}</b> de adesão, ou ${fmt(x)} de ${fmt(n)} casos. A etapa em que mais casos param é ${['', 'o acionamento', 'a resposta', 'o registro da conduta', 'a reavaliação'][k]}, com ${fmt(q[k])}.`, t && `O turno mais baixo é ${ART[t.id]}, com ${pct(t.v, 0)}, contra ${pct(t.resto, 0)} nos outros.`,
        g && Math.round(g.g) > 0 ? `Chegar ao nível da ${META[0].nome} significaria mais ${fmt(Math.round(g.g))} casos com o protocolo completo.` : 'É a referência entre as unidades neste período.'],
        acende: ['un:' + u, t && F.un === u && 'tu:' + t.id], prox: [t && `motivo:${u}:${t.id}`, 'acoes:' + u, 'alertas:' + u, F.un === u ? 'filtro:' : 'filtro:' + u], fonte: 'adesão e etapas da unidade', tela: TELA[0]};
    },
    alertas(u) {
      u = u ? +u : F.un; const cr = criticos(u), nv = cr.filter(a => a.data >= REG), s = nv.filter(a => !a.reconhecido_em), o = cr.length - nv.length, g = {}; s.forEach(a => g[a.unidade] = (g[a.unidade] || 0) + 1); const l = Object.entries(g).sort((a, b) => b[1] - a[1]);
      return {l: [!cr.length ? `Nenhum alerta crítico ${local(u)} neste período.` : !nv.length ? `São ${fmt(cr.length)} alertas críticos ${local(u)}, todos de outubro. O registro de quem viu só começou em novembro.` : s.length ? `Alertas críticos de novembro ${local(u)} sem registro de que alguém viu: <b>${fmt(s.length)} de ${fmt(nv.length)}</b>. O mais recente é de ${br(s.map(a => a.data).sort().pop())}.` : `Todos os ${fmt(nv.length)} alertas críticos de novembro ${local(u)} foram vistos.`,
        s.length && u == null && `Por unidade: ${lista(l.map(([a, n]) => `${a} (${n})`))}.`, nv.length && o && `Outros ${fmt(o)} são de outubro, quando esse registro ainda não existia.`], acende: ['alertas', u != null ? 'un:' + u : l[0] && 'un:' + UN.indexOf(l[0][0])], prox: [u == null && l[0] && 'un:' + UN.indexOf(l[0][0]), 'acoes', 'pend'], fonte: 'alertas do motor e reconhecimentos de exemplo', tela: T('7_alertas')};
    },
    acoes(u) {
      u = u ? +u : F.un; const l = acoes(u).filter(d => d.atrasada).sort((a, b) => a.prazo.localeCompare(b.prazo)), se = acoes(u).some(falhou);
      return {l: l.length ? l.map(d => `<b>${CURTO[d.id] || d.acao}</b>: ${d.responsavel}, venceu em ${br(d.prazo)}, há ${dias(d)} dias${d.data_inicio ? '' : ', e não começou'}.`) : [`Nenhuma ação atrasada ${local(u)}.`], acende: ['acoes', ...new Set(l.map(d => 'un:' + UN.indexOf(d.unidade)))], prox: [se && 'semres', 'cobrar', 'alertas'], fonte: 'decisões de exemplo, situação em ' + br(DADOS.decisoes[0].corte), tela: T('8_ronda')};
    },
    semres() {
      const d = acoes(F.un).find(falhou); if (!d) return {l: ['Nenhuma ação concluída sem resultado neste filtro.'], acende: [], prox: ['acoes', 'cobrar'], fonte: 'decisões de exemplo'};
      return {l: [`A ação "${min(d.acao)}", na ${d.unidade}, foi concluída, mas a falha foi de <b>${pct(100 * d.pct_falha_antes, 0)} para ${pct(100 * d.pct_falha_depois, 0)}</b>.`, `No resto do hospital, foi de ${pct(100 * d.pct_falha_controle_antes, 0)} para ${pct(100 * d.pct_falha_controle_depois, 0)}. Trocar, ajustar ou manter a ação é decisão da direção.`], acende: ['semres', 'un:' + UN.indexOf(d.unidade)], prox: ['un:' + UN.indexOf(d.unidade), 'acoes'], fonte: 'decisões de exemplo e efeito medido pelo motor', tela: T('8_ronda')};
    },
    cobrar() {
      const l = ganhos(), a = [...l].sort((p, q) => q.g - p.g)[0], b = [...l].sort((p, q) => p.v - q.v)[0];
      if (!a || Math.round(a.g) < 1) return {l: ['Não há diferença suficiente entre as unidades neste período para apontar uma.'], acende: [], prox: ['ind:0', 'acoes'], fonte: 'adesão por unidade'};
      return {l: [`Pelos dados, a <b>${a.nome}</b>. Chegar ao nível da ${META[0].nome} significaria mais ${fmt(Math.round(a.g))} casos com o protocolo completo, o maior ganho entre as unidades.`, b.u !== a.u ? `A ${b.nome} tem a menor adesão (${pct(b.v, 0)}, contra ${pct(a.v, 0)}), mas menos casos: o ganho seria de ${fmt(Math.round(b.g))}.` : `Ela também tem a menor adesão, ${pct(b.v, 0)}.`, 'A ordem final é do gestor, que conhece o que os dados não mostram.'],
        acende: ['un:' + a.u, b.u !== a.u && 'un:' + b.u, 'cobrar'], prox: ['un:' + a.u, 'acoes:' + a.u, 'alertas:' + a.u], fonte: 'ganho até o nível da melhor unidade', tela: TELA[0]};
    },
    graves() { const g = graves(), f = conta(g, x => x[7]); return {l: [g.length ? `${fmt(g.length)} internações terminaram em UTI (${fmt(conta(g, x => x[2] !== 'Óbito'))}) ou óbito (${fmt(conta(g, x => x[2] === 'Óbito'))}). Em <b>${fmt(f)}</b> delas houve código não acionado ou resposta fora do prazo.` : 'Nenhuma internação terminou em UTI ou óbito neste filtro.', g.length && 'Isso não prova que a falha causou o desfecho. São casos para o Núcleo de Segurança do Paciente analisar.'], acende: ['graves', 'desf'], prox: ['ind:2', 'ind:1', 'alertas'], fonte: 'internações do período', tela: T('5_desfechos')}; },
    desf() { const r = R.graves(), it = inter(), a = conta(it, x => x[2] === 'Alta'); r.l.unshift(`Das ${fmt(it.length)} internações do período, ${fmt(a)} terminaram em alta (${pct(taxa(a, it.length), 1)}).`); return r; },
    vol() { const rs = filtra(), [, n] = compl(rs); return {l: [`Foram <b>${fmt(rs.length)}</b> avaliações NEWS2 em ${fmt(inter().length)} internações. Em ${fmt(n)} avaliações (${pct(taxa(n, rs.length), 0)}), o escore exigia acionar um código.`], acende: ['vol', 'cod'], prox: ['risco', 'cod', 'ind:0'], fonte: 'avaliações do período', tela: TELA[0]}; },
    cod() { const rs = filtra(), m = med(rs), [, n] = compl(rs); return {l: [`O protocolo exigia <b>${fmt(n)}</b> códigos: ${fmt(conta(rs, r => r.esp === 1))} amarelos e ${fmt(conta(rs, r => r.esp === 2))} azuis. ${fmt(m.s[0])} não foram acionados.`], acende: ['cod', 'ind:1'], prox: ['ind:1', 'tempo', 'risco'], fonte: 'códigos exigidos e acionados', tela: TELA[1]}; },
    risco() { const rs = filtra(), n = k => conta(rs, r => r.risco === k); return {l: [`Das avaliações, <b>${pct(taxa(n(2), rs.length), 0)}</b> são de risco alto (${fmt(n(2))}) e ${pct(taxa(n(1), rs.length), 0)} de risco médio (${fmt(n(1))}). São elas que exigem Código Azul e Código Amarelo.`], acende: ['risco', 'cod'], prox: ['cod', 'ind:0'], fonte: 'classificação de risco das avaliações'}; },
    tempo() { const rs = filtra(), v = k => { const a = rs.filter(r => r.aci === k); return a.length ? `${fmt(a.reduce((s, r) => s + r.tempo, 0) / a.length, 1)} min em média, com ${pct(taxa(conta(a, r => !tem(r, 1)), a.length), 0)} no prazo de ${DADOS.metas[k === 1 ? 'amarelo' : 'azul']} min` : 'nenhum acionamento'; }; return {l: [`Código Amarelo: ${v(1)}.`, `Código Azul: ${v(2)}.`, 'A média pode parecer boa e ainda esconder respostas atrasadas. Por isso, olhe também o percentual no prazo.'], acende: ['tempo', 'ind:2'], prox: ['ind:2', 'motivo::', 'cobrar'], fonte: 'tempo entre o acionamento e a chegada do médico', tela: TELA[2]}; },
    pend() { const m = med(filtra()), sa = conta(filtra(), r => (r.sin & 7) && !r.acao); return {l: [`São <b>${fmt(m.graves)}</b> avaliações com pendência grave, e ${fmt(sa)} (${pct(taxa(sa, m.graves), 0)}) não têm ação registrada.`, `Reavaliações vencidas: ${fmt(m.s[2])}. Respostas fora do prazo: ${fmt(m.s[1])}. Códigos não acionados: ${fmt(m.s[0])}. Uma avaliação pode ter mais de uma.`], acende: ['pend', 'ind:3'], prox: ['ind:3', 'alertas', 'acoes'], fonte: 'pendências críticas e altas do período', tela: T('2_pendencias')}; },
    etapa(i) { // mesma conta do quadro "Casos perdidos por etapa": cada caso conta só na primeira etapa em que falhou
      i = +i; const rs = filtra(), q = perdas(rs), tot = q.reduce((a, b) => a + b, 0), k = [, 'ind:1', 'ind:2', 'conduta', 'ind:3'][i];
      return {l: [`Dos ${fmt(tot)} casos que não completaram o protocolo, <b>${fmt(q[i])}</b> (${pct(taxa(q[i], tot), 0)}) pararam ${['', 'no acionamento', 'na resposta', 'no registro da conduta', 'na reavaliação'][i]}.`, 'Aqui, cada caso conta uma vez só, na primeira etapa em que falhou.'], acende: ['etapa:' + i], prox: [k, 'motivo::', 'cobrar'], fonte: 'etapas do protocolo, em sequência', tela: TELA[2]};
    },
    conduta() { const m = med(filtra()), x = m.aci - m.s[4]; return {l: [`A conduta foi registrada em <b>${pct(taxa(x, m.aci), 0)}</b> dos códigos acionados (${fmt(x)} de ${fmt(m.aci)}). Faltou o registro em ${fmt(m.s[4])}.`, 'Isso mede o registro, não a qualidade da conduta.'], acende: ['etapa:3'], prox: ['ind:4', 'ind:0', 'acoes'], fonte: 'conduta registrada após o acionamento', tela: TELA[3]}; },
    evol() { const rs = filtra(), s = semanas().filter(x => x[2]).map(([i, f]) => { const [x, n] = compl(rs.filter(r => r.dia >= i && r.dia <= f)); return {i, n, v: taxa(x, n)}; }).filter(x => x.n >= NMIN); if (s.length < 2) return {l: ['Há poucas semanas completas neste período para mostrar a evolução.'], acende: ['evol'], prox: ['ind:0'], fonte: 'adesão por semana'};
      const a = s.reduce((p, q) => q.v > p.v ? q : p), b = s.reduce((p, q) => q.v < p.v ? q : p), m = mudou(compl, F.un, tuF(), false); return {l: [`Entre as semanas completas, a adesão variou de ${pct(b.v, 0)} (semana de ${dias7(b.i)}) a ${pct(a.v, 0)} (semana de ${dias7(a.i)}).`, m.st === 'Piorou' || m.st === 'Melhorou' ? mudanca(0, F.un, tuF()) : m.st === 'Sem mudança clara' ? `Na última, ficou em ${pct(m.atual, 0)}, contra ${pct(m.antes, 0)} nas 4 anteriores. Não é uma mudança clara.` : 'Não há dados suficientes para dizer se a última semana mudou.'], acende: ['evol', 'ind:0'], prox: ['ind:0', 'motivo::', 'acoes'], fonte: 'adesão por semana completa', tela: TELA[0]}; },
    mud() { const l = IND.map(([, f], k) => ({k, ...mudou(f, F.un, tuF(), false)})), x = l.filter(y => y.st === 'Piorou' || y.st === 'Melhorou'); return {l: [x.length ? x.map(y => `<b>${NOME[y.k]}</b>: ${y.st === 'Piorou' ? 'caiu' : 'subiu'} de ${pct(y.antes, 0)} para ${pct(y.atual, 0)}.`).join(' ') : 'Nenhum indicador teve mudança clara na última semana completa.', x.length && x.length < 5 && 'Nos outros indicadores, não houve mudança clara ou há poucos dados.'], acende: x.length ? x.map(y => 'ind:' + y.k) : ['ind:0'], prox: [...x.map(y => 'ind:' + y.k).slice(0, 2), 'evol', 'acoes'], fonte: 'última semana completa contra as 4 anteriores, com teste estatístico', tela: TELA[0]}; },
    clinica: () => ({l: ['Não respondo sobre tratamento, exame ou conduta com o paciente. Isso é decisão da equipe clínica. Posso ajudar com a gestão do protocolo:'], acende: [], prox: MENU, fonte: ''}),
    pessoa: () => ({l: ['Não mostro dados de um paciente nem avalio um profissional. O painel olha o processo e só usa números somados. Posso ajudar com:'], acende: [], prox: MENU, fonte: ''}),
    nao: () => ({l: ['Ainda não sei responder isso com os dados do painel. Posso falar destes assuntos:'], acende: [], prox: MENU, fonte: ''})
  };
  const MENU = ['ind:0', 'mud', 'motivo::', 'alertas', 'acoes', 'cobrar', 'graves', 'pend'];
  const P = { // texto da pergunta de cada assunto
    ind: k => ['Como está a adesão?', 'Os códigos estão sendo acionados?', 'A resposta está saindo no prazo?', 'E a reavaliação dos pacientes?', 'Os registros estão completos?'][k], loc: (u, i, k) => `${NOME[k]} na ${UN[u]}, ${NOT[i]}`, tu: i => `Como está ${ART[i]}?`,
    motivo: (u, i) => i === '' || i == null ? 'Por que acontecem as falhas?' : `Por que ${ART[i]} está assim${u === '' || u == null ? '' : ' na ' + UN[u]}?`, un: u => `O que há na ${UN[u]}?`, alertas: u => 'Quais alertas ninguém viu' + (u ? ` na ${UN[u]}` : '') + '?', acoes: u => 'O que está atrasado' + (u ? ` na ${UN[u]}` : ' e com quem') + '?',
    semres: () => 'Qual ação não deu resultado?', cobrar: () => 'Qual unidade cobrar primeiro?', graves: () => 'O que houve nos casos graves?', desf: () => 'Como terminaram as internações?', vol: () => 'Quantas avaliações foram feitas?', cod: () => 'Quantos códigos eram exigidos?', risco: () => 'Qual o risco nas avaliações?', tempo: () => 'Quanto demora a resposta?',
    pend: () => 'Quais são as pendências graves?', etapa: i => `Quantos casos param ${['', 'no acionamento', 'na resposta', 'no registro da conduta', 'na reavaliação'][i]}?`, conduta: () => 'A conduta está sendo registrada?', evol: () => 'Como a adesão evoluiu?', mud: () => 'O que mudou na última semana?', filtro: u => u === '' ? 'Ver o hospital inteiro' : `Filtrar a tela: ${UN[u]}`};
  const inter = () => { const s = new Set(filtra({un: null, tu: null}).map(r => r.pac)); return DADOS.inter.filter((x, k) => s.has(k) && (F.un == null || x[1] === F.un)); }, graves = () => inter().filter(x => x[2] === 'Óbito' || x[2] === 'Transferido para UTI');

  // reconhece o assunto por palavras; "e à tarde?" continua o assunto anterior
  let ctx = {};
  function entende(txt) {
    const s = ' ' + txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ', h = re => re.test(s);
    if (h(/ (remedio|medicamento|medicacao|dose|antibiotic\w*|tratamento|tratar|diagnostic\w*|exame\w*|prescrev\w*|prescri\w*|intuba\w*|oxigenio|conduta (devo|deve|clinica)) /)) return 'clinica';
    if (h(/ (prontuario|cpf|culpad\w*|culpa|quem errou|nome d\w+ pacientes?|(qual|quais|que) (o |os )?(pacientes?|medicos?|enfermeir\w+|tecnic\w+|profissiona\w+)) /)) return 'pessoa';
    const un = [[/ (cirurgica|cirurgia|cc) /, 'Clínica Cirúrgica'], [/ (medica|cm) ?1 | cm1 /, 'Clínica Médica 1'], [/ (medica|cm) ?2 | cm2 /, 'Clínica Médica 2'], [/ (emergencia|pronto socorro|ps) /, 'Emergência'], [/ (oncologia|oncologica|onco) /, 'Oncologia Clínica']].find(([r]) => h(r));
    let u = un ? UN.indexOf(un[1]) : null, i = h(/ (noite|noturno|madrugada) /) ? 2 : h(/ (tarde|vespertino) /) ? 1 : h(/ (manha|matutino) /) ? 0 : null;
    let k = h(/ (registro\w*|incomplet\w*|preenchi\w*) /) ? 4 : h(/ reavalia\w* /) ? 3 : h(/ (respost\w*|respond\w*|chegada|atende\w*) /) ? 2 : h(/ (aciona\w*|chamad\w*) /) ? 1 : h(/ (adesao|protocolo|cumpr\w*|geral) /) ? 0 : null;
    if (/^ e /.test(s) && (u != null || i != null || k != null)) { u = u ?? ctx.u ?? null; i = i ?? (un ? null : ctx.i ?? null); k = k ?? ctx.k ?? 0; }
    if (h(/ (por ?que|motivo\w*|causa\w*|razao) /)) return `motivo:${u ?? (i == null ? ctx.u : null) ?? ''}:${i ?? (u == null ? ctx.i : null) ?? ''}`;
    if (h(/ (alerta\w*|viu|viram|visto\w*|ciente\w*) /)) return 'alertas:' + (u ?? '');
    if (h(/ (sem resultado|deu resultado|deram resultado|funciono\w*|funciona\w*|deu certo) /)) return 'semres';
    if (h(/ (acao|acoes|plano|responsave\w*|dono|com quem|quem esta|prazo venc\w*) /) || h(/ atrasad\w* /) && k == null) return 'acoes:' + (u ?? '');
    if (h(/ (cobrar|prioridade|priorizar|primeiro|comecar|(pior|qual|que) unidade|ganho|potencial) /)) return 'cobrar';
    if (h(/ (tempo|demora\w*|minutos?|rapid\w*) /) && u == null && i == null) return 'tempo';
    if (h(/ conduta\w* /)) return 'conduta';
    if (h(/ (obito\w*|morte\w*|morre\w*|uti|graves?) /) && !h(/ pendencia\w* /)) return 'graves';
    if (h(/ (desfecho\w*|internac\w*|altas) /)) return 'desf';
    if (h(/ pendencia\w* /)) return 'pend';
    if (h(/ (mudou|mudanca\w*|piorou|melhorou|caiu|subiu|ultima semana|esta semana) /) && u == null && i == null && k == null) return 'mud';
    if (h(/ (evolu\w*|tendencia|semanas?|historico) /) && u == null && i == null) return 'evol';
    if (h(/ (pior turno|turnos?|plantao) /) && i == null) { const t = piorTurno(compl, u ?? F.un); return t ? `motivo:${u ?? ''}:${t.id}` : `motivo:${u ?? ''}:`; }
    if (u != null || i != null) return u != null && i == null && k == null ? 'un:' + u : u == null && k == null ? 'tu:' + i : `rec:${k ?? 0}:${u ?? ''}:${i ?? ''}`;
    if (h(/ riscos? /)) return 'risco';
    if (h(/ (codigos?|amarelos?|azul|azuis) /) && k == null) return 'cod';
    if (k != null) return 'ind:' + k;
    if (h(/ (avaliac\w*|quantos pacientes|volume) /)) return 'vol';
    if (h(/ (unidades?) /)) return 'cobrar';
    return h(/ (resumo|como estamos|situacao|bom dia|boa tarde|boa noite|ola|oi) /) ? 'inicio' : 'nao';
  }
  R.rec = (k, u, i) => R.ind(+k, u === '' ? F.un : +u, i === '' ? null : +i);
  const resp = ch => { const [k, ...a] = ch.split(':'); return k === 'ind' ? R.ind(a[0], F.un, tuF()) : R[k](...a); };
  const contexto = ch => { const [k, ...a] = ch.split(':'), n = x => x === '' || x == null ? null : +x; ctx = k === 'ind' ? {k: n(a[0]), u: F.un, i: tuF()} : k === 'rec' ? {k: n(a[0]), u: n(a[1]), i: n(a[2])} : k === 'loc' ? {u: n(a[0]), i: n(a[1]), k: n(a[2])} : k === 'tu' ? {i: n(a[0]), u: F.un, k: 0} : k === 'un' ? {u: n(a[0]), k: 0} : k === 'motivo' ? {u: n(a[0]), i: n(a[1]), k: 0} : {}; };

  $('rd').innerHTML = `<div class="rd-t"><div><b>Ronda</b><span id="rdCtx"></span></div><button type="button" id="rdX" aria-label="Fechar a Ronda">×</button></div><div class="rd-m" id="rdM"><div class="rd-c" id="rdC" role="log" aria-live="polite"></div><div class="rd-n" id="rdV"></div><div class="rd-n" id="rdN"></div></div>
    <form id="rdF" autocomplete="off"><input id="rdI" type="text" maxlength="160" aria-label="Pergunta para a Ronda" placeholder="Escreva sua pergunta"><button>Perguntar</button></form><p class="rd-f" id="rdE"></p>`;
  const RODAPE = 'Respostas por regra, com dados simulados. A Ronda mostra e explica; quem decide é o gestor.', erro = t => { $('rdE').textContent = t || RODAPE; $('rdE').classList.toggle('rd-e', !!t); }; erro();
  const vai = (el, b) => el.scrollIntoView({block: b, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
  const botao = (cx, txt, cl, f) => { const b = Object.assign(document.createElement('button'), {type: 'button', textContent: txt, className: cl, onclick: f}); $(cx).appendChild(b); };
  let pilha0 = [];
  function mostra(ch, perg, volta) {
    if (ch.startsWith('filtro:')) { if (ch === 'filtro:') F.un = F.tu = null; else F.un = +ch.slice(7); atualiza(); return; }
    if (!volta) { if (ch === 'inicio') pilha0 = []; pilha0.push([ch, perg]); }
    const r = resp(ch), ac = new Set(r.acende.filter(Boolean)); contexto(ch);
    [['ind:1', 1], ['ind:2', 2], ['ind:3', 4]].forEach(([k, e]) => ac.has(k) && !document.querySelector(`.ex [data-r="${k}"]`) && ac.add('etapa:' + e)); // na tela 1 a taxa aparece como etapa
    if (r.tela && location.pathname.endsWith('/' + r.tela)) r.tela = ''; erro();
    $('rdC').innerHTML = (perg ? '<div class="rd-q"></div>' : '') + r.l.filter(Boolean).map(x => `<p>${x}</p>`).join('') + (r.fonte || r.tela ? `<small>${r.solta ? r.fonte : `Fonte: ${r.fonte}.`}${r.tela ? ` <a href="${r.tela + location.search}">Ver detalhes →</a>` : ''}</small>` : '');
    if (perg) $('rdC').firstChild.textContent = perg; $('rdM').scrollTop = 0;
    document.querySelectorAll('.ex [data-r]').forEach(e => { const on = ac.has(e.dataset.r); e.classList.toggle('aceso', on); });
    // atalhos para os blocos acesos que ficam mais abaixo
    $('rdV').innerHTML = ''; const vistos = new Set(); document.querySelectorAll('.ex .aceso').forEach(e => { const s = e.closest('section'), h = s ? s.querySelector('h2') : e.closest('.ex4,.fx'); if (h && !vistos.has(h) && vistos.size < 4) { vistos.add(h); botao('rdV', 'Ver: ' + (s ? h.textContent : h.id === 'k' ? 'Números principais' : 'Volumes'), 'ir', () => vai(e, 'center')); } });
    $('rdN').innerHTML = ''; [...new Set(r.prox.filter(Boolean))].filter(x => x !== ch).forEach(x => { const [k, ...a] = x.split(':'), q = P[k](...a); botao('rdN', q, '', () => mostra(x, q)); });
    if (pilha0.length > 1) botao('rdN', '← Voltar', 'vo', () => { pilha0.pop(); const [c, q] = pilha0[pilha0.length - 1]; mostra(c, q, true); });
  }
  // aberta: o clique explica o número; fechada: volume abre a tela de detalhe e unidade filtra
  const aberta = () => !$('rd').hidden, util = e => aberta() || e.dataset.tela || e.dataset.r.startsWith('un:') || usa('tu') && /^(loc|tu):/.test(e.dataset.r);
  const clica = e => { const el = e.target.closest('.ex [data-r]'); if (!el || e.target.closest('a')) return; const ch = el.dataset.r, [k, ...a] = ch.split(':');
    if (aberta()) return mostra(ch, P[k](...a));
    if (el.dataset.tela) location.href = el.dataset.tela + location.search; else if (k === 'un') { F.un = F.un === +a[0] ? null : +a[0]; atualiza(); }
    else if (usa('tu') && k === 'tu') { F.tu = F.tu === +a[0] ? null : +a[0]; atualiza(); }
    else if (usa('tu') && k === 'loc') { const m = F.un === +a[0] && F.tu === +a[1]; F.un = m ? null : +a[0]; F.tu = m ? null : +a[1]; atualiza(); } };
  const teclas = () => document.querySelectorAll('.ex [data-r]').forEach(e => { const u = util(e); if (u) e.tabIndex = 0; else e.removeAttribute('tabindex'); if (e.tagName !== 'TR') u ? e.setAttribute('role', 'button') : e.removeAttribute('role'); });
  function abre(v) { // a página se ajusta ao lado do quadro; o bloco que estava à vista continua à vista
    const ref = scrollY > 60 && [...document.querySelectorAll('.ex [data-r]')].find(e => e.getBoundingClientRect().top >= 0), y = ref && ref.getBoundingClientRect().top;
    $('rd').hidden = !v; $('rdAb').hidden = v; $('rdAb').setAttribute('aria-expanded', v); document.body.classList.toggle('com-rd', v); teclas();
    if (v) mostra('inicio'); else document.querySelectorAll('.aceso').forEach(e => e.classList.remove('aceso'));
    if (ref) scrollBy(0, ref.getBoundingClientRect().top - y);
    (v ? $('rdI') : $('rdAb')).focus({preventScroll: true});
  }
  $('rdAb').onclick = () => abre(true); $('rdX').onclick = () => abre(false); document.addEventListener('keydown', e => e.key === 'Escape' && aberta() && abre(false));
  document.querySelector('main').addEventListener('click', clica);
  document.querySelector('main').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-r]')) { e.preventDefault(); clica(e); } });
  $('rdF').onsubmit = e => { e.preventDefault(); const v = $('rdI').value.trim(); if (!v) return erro('Escreva uma pergunta ou clique em um número.'); mostra(entende(v), v); $('rdI').value = ''; };
  $('rdI').oninput = () => erro();
  window.rondaAtualiza = () => { $('rdCtx').textContent = `${nomeRecorte()} · ${br(iso(F.de))} a ${br(iso(F.ate))}`; teclas(); if (aberta()) mostra('inicio'); };
  window.rondaEntende = entende;
  rondaAtualiza();
})();
