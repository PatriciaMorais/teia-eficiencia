window.FIOS=['Comunicação aberta','Notificação','Trabalho em equipe','Cultura justa','Aprendizagem','Liderança comprometida'];
window.NIVEIS=['Patológica','Reativa','Calculada','Proativa','Participativa'];
MODULOS[2].aulas=[
{t:'O que está na parede',tipo:'O caso',min:10,noite:1,h:'Quinta-feira, 9h',b:[
 {k:'escolha',id:'m2retoma',p:'Para retomar: seu Antônio recebeu o medicamento errado e nenhum dano foi encontrado. Como se chama essa situação?',op:[
  ['Quase falha','Na quase falha, alguém percebe antes. Aqui o medicamento chegou ao paciente.',0],
  ['Evento adverso','O evento adverso causa dano. Aqui nenhum dano foi encontrado.',0],
  ['Incidente sem dano','A falha chegou ao paciente, sem dano percebido. O risco continua lá.',1]]},
 `<p class="lead">A direção convoca uma reunião sobre a troca. Na parede da sala, um cartaz diz: “Aqui, segurança vem em primeiro lugar”.</p><p>O diretor abre a conversa: “Temos protocolo, treinamento anual e cartaz em todos os andares. Nossa cultura de segurança está pronta. O que faltou foi alguém seguir o que está escrito.”</p><p>Você passou dois dias no setor. Abra cada item e compare o que a instituição diz com o que você viu.</p>`,
 {k:'abre',id:'m2parede',todos:1,itens:[
  ['“Temos protocolo”','<p>O protocolo pede dupla conferência. No plantão da tarde há uma pessoa só para aplicar os medicamentos. A segunda assinatura costuma ser colhida no fim do turno, de uma vez.</p>'],
  ['“Temos treinamento anual”','<p>O último treinamento foi uma apresentação de uma hora. Metade da equipe estava de plantão. Ninguém falou de pacotes parecidos.</p>'],
  ['“Temos cartaz em todos os andares”','<p>Embaixo do cartaz está a bandeja do corredor.</p>'],
  ['“Quem vê um risco pode avisar”','<p>Uma pessoa da equipe contou: “No ano passado avisei de um problema na maca. Perguntaram por que eu não estava cuidando do meu serviço. Nunca mais avisei.”</p>']]},
 `<p>Nada do que o diretor disse é mentira. O protocolo existe, o treinamento aconteceu e o cartaz está lá. Mesmo assim, ninguém no setor trabalha do jeito que a parede descreve.</p>`,
 {k:'campo',id:'m2parede2',cad:'O que se diz e o que se faz no meu setor',linhas:3,p:'No seu setor, existe alguma regra que está escrita, mas não acontece no dia a dia? O que impede?',dica:'Descreva a regra e o obstáculo. Por exemplo: “a dupla conferência não acontece à noite porque há uma pessoa só”. Não cite nomes.'}]},
{t:'Chernobyl, contado duas vezes',tipo:'Aula',min:14,b:[
 `<p class="lead">A expressão “cultura de segurança” nasceu de um desastre. E a história desse desastre precisou ser corrigida.</p><p>Na madrugada de 26 de abril de 1986, durante um teste, o reator 4 da usina de Chernobyl, na Ucrânia, saiu de controle e explodiu. É considerado o pior acidente da história da geração de energia nuclear. Meses depois, um grupo de especialistas da agência internacional de energia atômica publicou uma análise. Foi nela que apareceu, pela primeira vez, o termo <b>cultura de segurança</b>.</p><h3>A primeira versão</h3><p>O relatório de 1986 usou as informações apresentadas pelas autoridades soviéticas. O peso maior caiu sobre as ações dos operadores: eles teriam desrespeitado procedimentos e levado o reator a uma situação perigosa. A explicação tinha rosto, turno e horário.</p><p>Parece familiar? É a mesma estrutura de “a Marina se distraiu”.</p>`,
 {k:'escolha',id:'m2versao',livre:1,p:'Se você lesse apenas essa primeira versão, o que recomendaria às outras usinas?',op:[
  ['Punir com rigor quem descumprir procedimentos','Guarde a sua recomendação. Veja, na segunda versão, se ela teria evitado o próximo acidente.'],
  ['Treinar melhor os operadores','Guarde a sua recomendação. Veja, na segunda versão, o que os operadores não tinham como saber.'],
  ['Investigar também o reator e a organização','Você pediu mais informação antes de agir. Foi o que os especialistas fizeram depois.']]},
 `<h3>A segunda versão</h3><p>Em 1992, com novas informações, o mesmo grupo publicou uma revisão. Manteve a crítica a várias ações dos operadores, mas mudou a ênfase. Abra o que apareceu.</p>`,
 {k:'abre',id:'m2chern',todos:1,itens:[
  ['O projeto tinha um defeito','<p>As características do reator tornavam o seu funcionamento instável em certas condições. As próprias hastes usadas para desligá-lo podiam, em certas condições, aumentar a reação por alguns instantes.</p>'],
  ['O defeito já tinha dado sinais','<p>Um acidente em outra usina do mesmo tipo, em Leningrado, em 1975, já havia indicado fraquezas importantes. Em 1983, na usina de Ignalina, foi descoberto o problema das hastes. Nenhuma correção foi feita depois dessa descoberta.</p>'],
  ['Quem operava não foi avisado','<p>As usinas trocavam pouca informação entre si. Segundo a revisão, a equipe de Chernobyl não conhecia a natureza e as causas do acidente de Leningrado.</p>'],
  ['A falha estava em todo o sistema','<p>A conclusão foi que faltava cultura de segurança na usina e também nas organizações que projetavam, operavam e fiscalizavam a energia nuclear no país.</p>']]},
 `<div class="quadro forte"><h3>O que a segunda versão mudou</h3><p>A primeira terminava nas pessoas da sala de controle. A segunda começou nelas e seguiu até quem projetou, quem fiscalizou e quem soube do defeito e não avisou. Só a segunda versão permite corrigir as outras usinas.</p></div><p>Volte agora à bandeja do corredor. Alguém já tinha visto que os pacotes eram parecidos? Essa informação chegou a quem ia aplicar o medicamento? <b>Um risco conhecido por alguns e ignorado por quem está exposto a ele é um sinal de cultura de segurança fraca</b>, em uma usina ou em um hospital.</p>`,
 `<p class="fonte">INTERNATIONAL NUCLEAR SAFETY ADVISORY GROUP. The Chernobyl Accident: Updating of INSAG-1. INSAG-7. Viena: IAEA, 1992. Origem do conceito conforme Reis, 2014, citado nos slides de Thais Yoshida.</p>`]},
{t:'Quem espera a falha se prepara',tipo:'Aula',min:14,h:'Organizações que esperam a falha',b:[
 `<p class="lead">Há organizações que lidam todos os dias com perigos enormes e passam longos períodos sem acidentes graves. São chamadas de <b>organizações de alta confiabilidade</b>. A aviação comercial é o exemplo mais conhecido.</p><p>Elas também erram, e suas equipes são feitas de pessoas comuns. A diferença está naquilo em que acreditam e no que fazem por causa disso.</p>`,
 {k:'tabela',cab:['Alta confiabilidade','Saúde, com frequência'],lin:[
  ['Acredita que algo pode sair errado','Acredita que tudo vai dar certo'],
  ['Procura um sistema confiável','Procura um sistema eficiente'],
  ['Tem humildade para aprender o que não conhece','Acha que já sabe tudo de que precisa'],
  ['Valoriza o trabalho em equipe','Mantém grande distância entre os níveis de hierarquia']]},
 `<p>Leia a primeira linha com atenção. Acreditar que tudo vai dar certo parece otimismo e tem um custo: quem não espera a falha não se prepara para ela. Quando ela aparece, vira surpresa, e a surpresa procura um culpado.</p><p>A segunda linha também merece cuidado. Eficiência é importante, e recursos na saúde são sempre limitados. O problema surge quando o ganho de tempo retira uma proteção sem que ninguém perceba, como a bandeja que passou a sair de uma vez só porque a entrega estava atrasada.</p><h3>Cinco hábitos que podem ser aprendidos</h3>`,
 {k:'abre',id:'m2oac',todos:1,itens:[
  ['1. Preocupar-se com a falha','<p>Tratar a quase falha como notícia importante. <b>No setor:</b> começar o plantão perguntando “o que pode dar errado hoje?”.</p>'],
  ['2. Desconfiar da explicação simples','<p>“Foi distração” encerra a conversa cedo demais. <b>No setor:</b> perguntar o que mais contribuiu, até aparecer algo que possa ser mudado.</p>'],
  ['3. Conhecer a operação de perto','<p>Saber como o trabalho acontece de verdade, com seus improvisos. <b>No setor:</b> a gestão acompanha a rotina e escuta antes de propor.</p>'],
  ['4. Preparar-se para se recuperar','<p>Falhas vão ocorrer. O que conta é percebê-las cedo e conter o estrago. <b>No setor:</b> combinar antes quem faz o quê quando algo sai do previsto.</p>'],
  ['5. Ouvir quem mais sabe','<p>Diante de um risco, a palavra é de quem conhece aquela tarefa, seja qual for o cargo. <b>No setor:</b> quem aplica o medicamento opina sobre a bandeja.</p>']]},
 {k:'classifica',id:'m2hab',p:'Cada frase combina com qual dos dois modos de pensar?',cat:['Espera a falha','Confia na sorte'],dica:'Pergunte se a frase prepara a equipe para o que pode dar errado.',itens:[
  ['“Sempre fizemos assim e nunca aconteceu nada.”',1,'O passado sem dano pode ter sido sorte. A frase desliga a atenção.'],
  ['“Hoje temos dois pacientes com o mesmo nome. Quem confere com quem?”',0,'A equipe nomeou o risco e combinou a proteção antes da falha.'],
  ['“Não precisa registrar, já resolvemos aqui.”',1,'O problema foi resolvido hoje, neste lugar. Ninguém mais vai saber dele.'],
  ['“Se o sistema cair, onde está a lista impressa?”',0,'Preparar-se para se recuperar também é segurança.'],
  ['“Quem está na recepção percebeu primeiro. Vamos ouvir.”',0,'A palavra foi para quem conhece a situação, e não para o maior cargo.']]},
 `<p class="fonte">Comparação adaptada de Reis, 2014, citado nos slides de Thais Yoshida. Os cinco hábitos resumem os princípios de alta confiabilidade de Karl Weick e Kathleen Sutcliffe, divulgados na saúde pela agência norte-americana AHRQ. Exemplos elaborados para este curso.</p>`]},
{t:'O que é cultura, afinal',tipo:'Aula',min:12,b:[
 `<p class="lead">Cultura é o que as pessoas fazem quando ninguém está olhando e o que acontece com elas quando contam a verdade.</p><p>Toda organização tem uma cultura, mesmo que nunca tenha falado disso. Ela aparece nos valores reais, nos comportamentos e nos hábitos do dia a dia. O cartaz da parede mostra a intenção. A cultura aparece na segunda assinatura colhida no fim do turno.</p><h3>Três camadas</h3>`,
 {k:'tabela',cab:['Camada','O que é','No setor da Marina'],lin:[
  ['O que se vê','Cartazes, protocolos, uniformes, reuniões','“Segurança vem em primeiro lugar”'],
  ['O que se diz','Valores declarados, metas, discursos','“Quem vê um risco pode avisar”'],
  ['O que se aprende','Aquilo que cada pessoa conclui ao observar o que acontece de verdade','“Quem avisa arranja problema”']]},
 `<p>A terceira camada é a que manda. Uma pessoa recém-chegada lê o protocolo no primeiro dia. Na primeira semana, observa quem é elogiado, quem é repreendido e o que todos fingem não ver. Dali em diante, ela segue o que observou.</p><p>Por isso um plano excelente pode fracassar. Se o comportamento diário caminha na direção contrária, o plano fica no papel.</p><h3>A definição brasileira</h3><div class="quadro forte"><p style="font-size:20px">Cultura de segurança é o conjunto de valores, atitudes, competências e comportamentos que determinam o comprometimento com a gestão da saúde e da segurança, substituindo a culpa e a punição pela oportunidade de aprender com as falhas e melhorar a atenção à saúde.</p></div><p>Duas ideias merecem destaque. A primeira é <b>comprometimento</b>: não basta conhecer a regra. A segunda é a <b>troca</b> que a definição propõe: sai a culpa, entra a oportunidade de aprender. Isso não elimina a responsabilidade. O módulo 6 mostra quando ela precisa ser cobrada.</p><h3>Cinco características</h3><p>O Programa Nacional de Segurança do Paciente descreve o que uma organização com essa cultura faz:</p><ol style="margin:0;padding-left:24px;display:grid;gap:8px"><li><b>Todos assumem responsabilidade</b> pela segurança: a própria, a dos colegas, a dos pacientes e a dos familiares.</li><li><b>A segurança vem antes</b> das metas financeiras e operacionais.</li><li><b>Identificar, notificar e resolver</b> problemas é encorajado e recompensado.</li><li><b>Os incidentes geram aprendizado</b> para a organização inteira.</li><li><b>Há recursos, estrutura e responsabilização</b> para manter a segurança.</li></ol>`,
 {k:'escolha',id:'m2def',p:'No caso da maca, a pessoa avisou do risco e ouviu “por que você não está cuidando do seu serviço?”. Qual característica foi atingida mais diretamente?',op:[
  ['A segurança vem antes das metas financeiras','O caso não fala de dinheiro ou de metas. Olhe para o que aconteceu com quem avisou.',0],
  ['Identificar e notificar problemas é encorajado','A pessoa foi repreendida por avisar e aprendeu a se calar. Quem estava por perto aprendeu junto.',1],
  ['Os incidentes geram aprendizado para a organização','Isso também se perdeu, como consequência. Mas o golpe direto foi em outro ponto.',0]]},
 `<div class="quadro lider"><h3>O papel da liderança</h3><p>Quem lidera ensina cultura o tempo todo, principalmente pela reação. Quatro momentos valem mais do que qualquer cartaz:</p><ul><li><b>Quando alguém traz uma má notícia:</b> a primeira resposta é agradecer ou procurar o culpado?</li><li><b>Quando a meta e a segurança entram em conflito:</b> qual das duas cede?</li><li><b>Quando um improviso perigoso “dá certo”:</b> ele é elogiado ou questionado?</li><li><b>Quando alguém interrompe uma tarefa por segurança:</b> recebe apoio, mesmo que o risco não se confirme?</li></ul></div>`,
 `<p class="fonte">BRASIL. Agência Nacional de Vigilância Sanitária. RDC nº 36, de 25 de julho de 2013 (definição). BRASIL. Ministério da Saúde. Portaria nº 529, de 1º de abril de 2013, art. 4º (características, em redação resumida).</p>`]},
{t:'Os seis fios da teia',tipo:'Aula',min:16,b:[
 `<p class="lead">Uma cultura de segurança se sustenta em seis componentes ligados entre si. Quando um se rompe, os outros perdem força.</p><p>Toque em cada fio para acendê-lo.</p>`,
 {k:'teia',id:'m2teia',itens:[
  ['Transparência e honestidade para falar do que deu errado.','As pessoas contam o que viram, mesmo quando isso as envolve.','A equipe descobre os problemas pelos corredores.','Módulo 3'],
  ['Encorajar o relato de incidentes e quase falhas.','Relatar é simples, seguro e tem retorno.','Os registros estão em branco, e todos sabem de casos que não foram contados.','Módulo 4'],
  ['Colaboração entre profissões, setores e turnos.','Uma pessoa confere a outra sem que isso pareça desconfiança.','Cada área cumpre a sua parte, e a falha passa entre uma e outra.','Módulo 5'],
  ['Responsabilidade com critérios: apoiar o erro, orientar o risco, responder com firmeza à imprudência.','As pessoas sabem o que esperar depois de uma falha.','A punição depende do tamanho do dano ou de quem errou.','Módulo 6'],
  ['Aprender com os erros e mudar os processos.','A equipe sabe dizer o que mudou depois do último incidente.','O mesmo problema volta, e a resposta é sempre outro treinamento.','Módulo 7'],
  ['Alta direção e lideranças presentes, com exemplo e recursos.','A liderança pergunta, escuta e remove obstáculos.','A segurança depende do esforço de algumas pessoas.','Módulo 8']]},
 `<h3>Por que formam uma teia</h3><p>Veja como um fio puxa o outro. Sem <b>comunicação aberta</b>, ninguém conta. Sem relato, não há <b>notificação</b>. Sem relatos, não há o que <b>aprender</b>. Se a resposta ao erro for injusta, a <b>cultura justa</b> se rompe e leva junto a confiança que fazia as pessoas falarem. E, sem <b>liderança</b>, nada disso recebe tempo e recursos para durar.</p><p>Isso explica por que ações isoladas frustram tanto. Instalar um sistema de notificação em um lugar onde quem fala é punido produz um sistema vazio.</p>`,
 {k:'classifica',id:'m2fio',p:'Qual fio se rompeu primeiro em cada situação?',cat:['Comunicação','Notificação','Equipe','Justiça','Aprendizagem','Liderança'],dica:'Procure a causa mais direta descrita na frase. Depois tente de novo.',itens:[
  ['O mesmo tipo de queda aconteceu três vezes. Nas três, a resposta foi repetir a palestra.',4,'Os casos foram conhecidos, mas não mudaram o processo.'],
  ['Dois colegas cometeram o mesmo deslize. O que causou dano foi afastado. O outro nem foi chamado.',3,'A resposta seguiu o resultado, e não a conduta.'],
  ['Para relatar um incidente é preciso achar um formulário de quatro páginas e assinar.',1,'O caminho é longo e expõe quem relata.'],
  ['A enfermagem mudou o horário de um cuidado. O laboratório só soube quando a coleta falhou.',2,'Cada área fez a sua parte, e a informação se perdeu entre as duas.'],
  ['A equipe pediu uma prateleira para separar os medicamentos. Seis meses depois, ninguém da gestão respondeu.',5,'O risco foi apontado, e faltou decisão de quem podia resolver.'],
  ['Todos perceberam que o exame estava trocado. Ninguém falou, para não constranger o colega.',0,'O risco foi visto, e o silêncio venceu.']]},
 `<p class="fonte">Componentes da cultura de segurança: Halligan e Zecevic, 2011, conforme os slides de Thais Yoshida. Sinais e exemplos elaborados para este curso.</p>`]},
{t:'A régua de maturidade',tipo:'Aula',min:14,b:[
 `<p class="lead">Cultura não é algo que se tem ou não se tem. Ela amadurece por etapas, e dá para reconhecer em qual delas um serviço está.</p><p>O pesquisador Patrick Hudson descreveu essa evolução a partir de setores de alto risco. Leia de baixo para cima, do nível 1 ao 5.</p>`,
 {k:'tabela',cab:['Nível','Como pensa','Como reagiria à troca de medicamento'],lin:[
  ['5. Participativa','“Segurança faz parte do negócio, com a participação de todos”','A própria equipe redesenha o processo e conta aos outros setores o que aprendeu'],
  ['4. Proativa','“Procuramos as falhas antes que elas apareçam”','Alguém já teria apontado os pacotes parecidos, e a separação já teria mudado'],
  ['3. Calculada','“Segurança é gerenciada”, ainda com foco em coletar dados','O caso entra na planilha e no relatório do mês. A bandeja continua'],
  ['2. Reativa','“Segurança é importante”, mas a ação só vem depois do acidente','Reunião de urgência, cobrança e treinamento. Em um mês, tudo volta ao normal'],
  ['1. Patológica','“É um problema dos trabalhadores”','“Quem foi?” A pessoa é punida, e o assunto se encerra']]},
 `<h3>Como usar a régua</h3><ul><li><b>Olhe para o comportamento.</b> Documentos mostram a intenção. O nível aparece no que as pessoas fazem depois de uma falha.</li><li><b>Espere mistura.</b> Um serviço pode ser proativo na prevenção de quedas e reativo com medicamentos.</li><li><b>Suba um degrau por vez.</b> Quem está no nível 2 não chega ao 5 por decreto. O próximo passo útil costuma ser o degrau seguinte.</li><li><b>Não use para dar nota a pessoas.</b> A régua serve para escolher onde trabalhar.</li></ul><p>O nível 3 costuma enganar. Há indicadores, comissões e relatórios, e tudo parece avançado. A pergunta que o separa do nível 4 é simples: <b>o que mudou no trabalho por causa desses dados?</b></p>`,
 {k:'classifica',id:'m2niv',p:'Em que nível está cada fala?',cat:['1','2','3','4','5'],dica:'Repare no momento da ação: ela nunca vem, vem depois, vira dado, vem antes ou envolve todos?',itens:[
  ['“Depois daquela queda, colocamos grades em todos os leitos.”',1,'A proteção veio por causa do acidente. É a marca do nível 2, reativo.'],
  ['“Temos trinta indicadores e um relatório por mês.” E o que mudou? “Isso eu preciso verificar.”',2,'Há gestão e dados, mas ainda sem efeito visível no trabalho. Nível 3, calculada.'],
  ['“Se todo mundo prestasse atenção, não precisaríamos dessa conversa.”',0,'O problema é visto como das pessoas. Nível 1, patológica.'],
  ['“Uma vez por semana percorremos o setor procurando o que pode falhar.”',3,'A busca acontece antes do dano. Nível 4, proativa.'],
  ['“A higiene sugeriu a mudança, a farmácia testou, e hoje os outros andares usam.”',4,'Todos participam, e o aprendizado circula. Nível 5, participativa.']]},
 `<p class="fonte">HUDSON, P. Applying the lessons of high risk industries to health care. Quality and Safety in Health Care, v. 12, supl. 1, p. i7-i12, 2003. No artigo, o autor avaliou que a saúde tinha, naquele momento, uma cultura reativa. Nomes dos níveis conforme os slides de Thais Yoshida. Reações à troca elaboradas para este curso.</p>`]},
{t:'O nível do setor',tipo:'O caso',min:8,noite:1,h:'“Então me diga: em que nível estamos?”',b:[
 `<p class="lead">O diretor ouviu a sua explicação e faz a pergunta direta. Ele aposta no nível 3: “Temos protocolo, treinamento e indicadores.”</p><p>Antes de responder, você revê as suas anotações.</p><div class="quadro"><ul><li>A segunda assinatura é colhida no fim do turno.</li><li>A pessoa que avisou da maca foi repreendida.</li><li>O último treinamento veio depois de um acidente, há oito meses.</li><li>A reunião de hoje foi marcada por causa da troca.</li><li>Nos relatórios do setor, não há nenhum incidente em três meses.</li></ul></div>`,
 {k:'escolha',id:'m2nivel',p:'O que você responde?',op:[
  ['“Estamos no nível 3. Os documentos comprovam.”','Os documentos existem, mas o que acontece no setor aponta para outro lugar. Três meses sem registros, por exemplo, não combinam com uma segurança bem gerenciada.',0],
  ['“No nível 2. Nossas ações vieram depois dos problemas, e quem avisa antes não é ouvido.”','A resposta se apoia em fatos que qualquer pessoa pode conferir. Ela também mostra o próximo degrau: usar o que a equipe já sabe antes do dano.',1],
  ['“No nível 1. Aqui ninguém se importa com segurança.”','O setor treina, se reúne e se preocupa. A frase é injusta com a equipe e fecha a porta da conversa.',0]]},
 `<p>O diretor fica em silêncio por um momento. Depois pergunta: “E o que eu faço com isso?”</p><p>A sua resposta é um convite: “Começar pela conversa que ainda não aconteceu. Ninguém ouviu a Marina.”</p>`]},
{t:'O nível do meu setor',tipo:'Prática',min:40,h:'Em que nível está o meu setor?',b:[
 `<p class="lead">Use a régua no seu setor. O resultado será a segunda peça do seu plano e o ponto de comparação no fim do curso.</p><h3>1. Escute antes de marcar</h3><p>Converse com três pessoas de funções diferentes. Se puder, inclua alguém da limpeza, do transporte ou da recepção. Faça as mesmas perguntas a todas:</p><ul><li>“O que acontece aqui quando alguém conta que errou?”</li><li>“Qual foi a última coisa que mudou no setor por causa de um problema?”</li><li>“Se você visse um risco agora, o que faria?”</li></ul><p>Explique que é um estudo, que nomes não serão registrados e que ninguém é obrigado a responder. Anote as ideias, sem identificar quem falou.</p>`,
 {k:'campo',id:'m2escuta',cad:'O que ouvi de três pessoas',linhas:4,p:'O que você ouviu nas três conversas?',dica:'Registre o que se repetiu e o que foi diferente. Se só conseguiu falar com uma ou duas pessoas, diga isso.'},
 `<h3>2. Avalie cada fio</h3><p>Abra cada componente e escolha a frase mais parecida com o que <b>acontece hoje</b>. Na dúvida entre duas, fique com a mais baixa e pense em uma situação que comprove.</p>`,
 {k:'escada',id:'m2escada',cad:'Maturidade do meu setor, por componente',itens:[
  ['Quem fala de falha arranja problema.','Só se fala depois que algo grave acontece.','Há reuniões e formulários, mas pouca conversa franca.','A equipe fala dos riscos antes que virem dano.','Qualquer pessoa, inclusive pacientes, aponta um risco e é ouvida.'],
  ['Ninguém relata, ou relata para culpar alguém.','Só se relata o que causou dano.','Há relatos e números, mas pouco muda.','Quase falhas são relatadas, e a equipe procura falhas.','Relatar faz parte do dia, e todos sabem o que mudou por causa disso.'],
  ['Cada um cuida da sua parte, e a hierarquia cala.','As áreas só conversam na crise.','Há rotinas de troca de informação, cumpridas por obrigação.','As áreas conferem juntas e se avisam.','Qualquer pessoa pode interromper uma tarefa insegura e recebe apoio.'],
  ['Procura-se um culpado.','A punição depende do tamanho do dano.','Há regras escritas, aplicadas de modo desigual.','A conduta e o contexto são analisados antes de decidir.','Todos conhecem os critérios e confiam neles.'],
  ['O problema é esquecido ou escondido.','Depois do acidente, faz-se um treinamento.','Há análises e planos, mas poucos são acompanhados.','Os processos mudam antes do dano, e alguém verifica se funcionou.','O que um setor aprende chega aos outros.'],
  ['Segurança é problema de quem executa.','A liderança aparece quando há crise.','A liderança acompanha indicadores de longe.','A liderança vai ao setor, pergunta e remove obstáculos.','A liderança decide com a equipe e protege a segurança mesmo sob pressão.']]},
 `<h3>3. Comprove</h3>`,
 {k:'campo',id:'m2prova',cad:'Evidência do fio mais fraco',linhas:3,p:'Que fato mostra que o fio mais fraco está nesse nível?',dica:'Um fato pode ser visto ou conferido por outra pessoa. “As pessoas têm medo” é uma impressão. “Nenhuma quase falha foi registrada em seis meses” é um fato.'},
 {k:'campo',id:'m2degrau',cad:'Como seria o degrau seguinte',linhas:3,p:'Como seria um dia comum no seu setor se esse fio estivesse um degrau acima?',dica:'Descreva o que as pessoas fariam de diferente. Você vai voltar a esta resposta no módulo 9.'},
 `<p class="fonte">Este é um exercício de reflexão criado para o curso, a partir da régua de Hudson e dos seis componentes. Ele mostra a sua percepção e a de quem você ouviu. Para medir a cultura de uma instituição inteira, existem questionários próprios, respondidos de forma anônima pela equipe.</p>`]},
{t:'O que ficou claro',tipo:'Checagem',min:15,b:[
 `<p class="lead">Sete situações para checar o que ficou. Você pode tentar de novo.</p>`,
 {k:'escolha',id:'m2q1',p:'1. O que a segunda análise de Chernobyl acrescentou à primeira?',op:[
  ['Mostrou que os operadores não tiveram nenhuma responsabilidade','A revisão manteve críticas às ações dos operadores. O que mudou foi o alcance da análise.',0],
  ['Incluiu o projeto do reator, a fiscalização e os avisos que não circularam','Com essas informações, passa a ser possível corrigir outras usinas do mesmo tipo.',1],
  ['Concluiu que o acidente era inevitável','Já havia sinais anteriores. O problema foi o que se deixou de fazer com eles.',0]]},
 {k:'escolha',id:'m2q2',p:'2. Um hospital quer “implantar a cultura de segurança” em um mês, com um novo manual e cartazes. O que falta nesse plano?',op:[
  ['Um manual mais completo','O manual mexe no que se vê. O comportamento diário continua igual.',0],
  ['Um evento de lançamento com toda a equipe','O evento pode animar por alguns dias. Falta tratar do que acontece no trabalho de cada dia.',0],
  ['Mudar o que as pessoas vivem quando avisam, erram ou pedem ajuda','É dessa experiência que cada pessoa tira a conclusão sobre como agir. Leva tempo e exige constância.',1]]},
 {k:'escolha',id:'m2q3',p:'3. No centro cirúrgico, quem circula na sala percebe que falta um item na conferência e pede para esperar. O cirurgião para e agradece. Havia sido um engano: o item estava lá. O que essa reação ensina?',op:[
  ['Que vale a pena falar, mesmo sem ter certeza','Na próxima dúvida, a pessoa vai falar de novo. E as outras viram isso acontecer.',1],
  ['Que é melhor ter certeza antes de interromper','Quem espera a certeza pode falar tarde demais.',0],
  ['Que a conferência atrasou a cirurgia sem motivo','Um minuto de pausa mantém a proteção funcionando para o dia em que o item realmente faltar.',0]]},
 {k:'escolha',id:'m2q4',p:'4. Uma instituição comprou um ótimo sistema de notificação, e quase ninguém o usa. Qual é a primeira investigação útil?',op:[
  ['Verificar se o sistema tem poucas funções','Pode haver melhorias a fazer. Mas pessoas com medo não usam nem o melhor sistema.',0],
  ['Saber o que aconteceu com quem relatou antes','O fio da notificação depende da confiança. A experiência de quem já relatou mostra se ela existe.',1],
  ['Fixar uma quantidade mínima de relatos por pessoa','A meta produz registros para cumprir a cota. Ela não traz de volta a confiança.',0]]},
 {k:'escolha',id:'m2q5',p:'5. Um serviço acompanha dezenas de indicadores, mas ninguém sabe dizer o que mudou por causa deles. Em que nível da régua ele parece estar?',op:[
  ['Reativo','A segurança já é acompanhada mesmo sem acidente. Procure o nível em que o foco está nos dados.',0],
  ['Calculado','Os dados existem e são acompanhados. O próximo degrau é usá-los para agir antes do dano.',1],
  ['Proativo','Para ser proativo, seria preciso que os dados levassem a mudanças antes do dano.',0]]},
 {k:'escolha',id:'m2q6',p:'6. A entrega atrasou, e alguém propõe pular a conferência “só hoje”. O que uma cultura de segurança orienta?',op:[
  ['Pular, porque atrasar também prejudica os pacientes','O atraso é um problema real. Mas ele deve ser tratado sem retirar a proteção.',0],
  ['Manter a conferência, avisar do atraso e pedir apoio','A segurança vem antes da meta, e o atraso vira informação para quem pode agir.',1],
  ['Pular e registrar depois que a conferência foi feita','O registro falso esconde o risco e impede que alguém o corrija.',0]]},
 {k:'escolha',id:'m2q7',p:'7. Você avaliou o seu setor no nível 2 em notificação. Qual é um bom próximo passo?',op:[
  ['Anunciar que a meta é chegar ao nível 5 em três meses','O salto é grande demais e pode virar mais um cartaz.',0],
  ['Esperar a direção mudar para só então agir','A liderança é essencial, mas parte da mudança está ao alcance da equipe.',0],
  ['Escolher uma quase falha recente e mostrar à equipe o que mudou por causa do relato','É concreto, cabe no próximo degrau e mostra que relatar serve para alguma coisa.',1]]}]},
{t:'O que o módulo ensinou',tipo:'Conclusão',min:3,b:[
 `<p>O módulo começou com um cartaz na parede e terminou com um retrato do seu setor. No caminho, uma usina nuclear mostrou que procurar culpados na sala de controle deixa intacto o defeito que está em todas as outras salas.</p><p>Cultura de segurança é o que a equipe aprende ao observar o que acontece de verdade. Ela tem seis fios que dependem uns dos outros e amadurece por degraus. Ninguém a implanta por decreto, e qualquer pessoa pode fortalecer um fio a partir de onde está.</p>`,
 `<div class="quadro"><h3>Guarde isto</h3><ul><li>A cultura aparece no que acontece com quem conta a verdade.</li><li>Organizações confiáveis esperam a falha e se preparam para ela.</li><li>Um risco conhecido por alguns e desconhecido por quem está exposto precisa circular.</li><li>Dados só contam como avanço quando mudam o trabalho.</li></ul></div>`,
 `<p>No seu caderno já estão os <b>três maiores riscos</b> e o <b>nível de maturidade</b> do seu setor. Você sabe o que ameaça os pacientes e quanto a equipe está preparada para lidar com isso.</p>`,
 `<div class="quadro forte"><h3>A pergunta que fica</h3><p>Termina aqui a fase de compreender. Agora começa a de mudar. Dos seis fios, por onde se começa? Pela conversa que todos estão evitando. Marina continua à espera, e a primeira frase que ela ouvir vai decidir o que o setor ficará sabendo. É com ela que o módulo 3 começa.</p></div>`]}
];
