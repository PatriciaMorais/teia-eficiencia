MODULOS[1].aulas=[
{t:'“Não foi nada”',tipo:'O caso',min:8,noite:1,h:'“Não foi nada. Vida que segue.”',b:[
 {k:'escolha',id:'m1retoma',p:'Para retomar: qual pergunta guia este curso?',op:[
  ['Quem deixou a falha acontecer?','Essa pergunta termina quando aparece um nome.',0],
  ['O que precisa mudar para que o próximo paciente não passe por isso?','Ela continua valendo depois que o nome aparece.',1],
  ['Como evitar que a família se preocupe?','Acolher a família é importante, mas isso ainda não protege o próximo paciente.',0]]},
 `<p class="lead">Terça-feira, 18h. Seu Antônio jantou, conversou com a filha e está bem. Nenhum dano foi encontrado.</p><p>O alívio toma conta do setor. Alguém comenta que foi só um susto. A bandeja já voltou para o corredor, com os pacotes da noite.</p><p>Você se senta para organizar os fatos do dia. Abra cada horário.</p>`,
 {k:'abre',id:'m1linha',todos:1,itens:[
  ['8h30 · Prescrição','<p>Dois medicamentos são prescritos, um para o leito 12 e outro para o leito 21.</p>'],
  ['11h · Separação','<p>Os dois pacotes, quase iguais, vão para a mesma bandeja.</p>'],
  ['14h · Aplicação','<p>O pacote do leito 21 é aplicado no paciente do leito 12.</p>'],
  ['14h15 · Descoberta','<p>Ao procurar o medicamento do leito 21, uma pessoa da equipe encontra só o pacote do 12. É assim que a troca aparece.</p>'],
  ['16h · Outro leito','<p>Dona Lúcia, do leito 21, recebe o medicamento dela com duas horas de atraso. Ninguém falou disso no corredor.</p>']]},
 `<p>A história tinha <b>dois pacientes</b>. Todos olharam para quem recebeu o medicamento errado, e quase ninguém lembrou de quem ficou sem o certo.</p>`,
 {k:'escolha',id:'m1antes',livre:1,cad:'O que eu faria se “não foi nada”, no começo do módulo',p:'Seu Antônio e dona Lúcia estão bem. O que você faria agora? Não vale nota. Você vai decidir de novo no fim do módulo.',op:[
  ['Encerrar o assunto, já que ninguém se feriu.','Decisão registrada. Vamos ver se ela se mantém.'],
  ['Conversar com a Marina e pedir mais atenção.','Decisão registrada. Vamos ver o que a conversa alcança e o que fica de fora.'],
  ['Tratar o caso com a mesma seriedade de um dano grave.','Decisão registrada. Ao longo do módulo, procure os argumentos que sustentam essa escolha.']]}]},
{t:'Mais eficaz, mais complexo',tipo:'Aula',min:12,h:'O cuidado ficou mais eficaz e mais complexo',b:[
 `<p class="lead">Há cem anos, quem adoecia tinha poucos recursos à disposição. Hoje tem muitos. Cada um deles salva vidas e também abre novas possibilidades de falha.</p><p>Pense no que mudou. Os antibióticos tornaram curáveis infecções que matavam. Os exames de imagem mostram o interior do corpo sem um corte. Cirurgias que exigiam grandes incisões hoje podem ser feitas por pequenas aberturas, algumas com a ajuda de robôs. Exames moleculares ajudam a identificar doenças com mais precisão.</p><p>Ninguém quer desfazer esse avanço. Mas ele tem um efeito que costuma passar despercebido. Em 1999, o médico britânico Cyril Chantler comparou dois momentos da assistência. A do passado era simples e fazia pouco efeito, inclusive para o mal. A de hoje, nas palavras dele, é <b>“complexa, eficaz e potencialmente prejudicial”</b>.</p><h3>De onde vem a complexidade</h3>`,
 {k:'abre',id:'m1complexo',itens:[
  ['Mais pessoas','<p>Um único dia de internação envolve muitos profissionais, em turnos diferentes. Cada passagem de informação entre eles é uma chance de algo se perder. No caso, quem prescreveu, separou, transportou e aplicou nunca conversou sobre aqueles dois pacotes.</p>'],
  ['Mais etapas','<p>Um medicamento é prescrito, separado, transportado, conferido e aplicado. Cada etapa depende de a anterior ter dado certo e quase nunca consegue enxergá-la por inteiro.</p>'],
  ['Mais opções','<p>Há mais medicamentos, com nomes, embalagens e doses parecidas. O que ajuda no tratamento dificulta na hora de distinguir um do outro.</p>'],
  ['Mais tecnologia','<p>Bombas, monitores e sistemas ajudam, e também pedem configuração, manutenção e interpretação. Um alarme que toca o tempo todo pode deixar de ser ouvido.</p>'],
  ['Mais pressa','<p>A entrega atrasada, o telefone que toca, a campainha do outro leito. A complexidade costuma chegar junto com a falta de tempo.</p>']]},
 `<h3>Por que “quase sempre certo” não basta</h3><p>Imagine um processo em que cada etapa dá certo 99 vezes em cada 100. Parece excelente. Agora junte várias etapas, uma depois da outra. Mexa no controle e veja o que acontece com o processo inteiro.</p>`,
 {k:'simula',id:'m1sim',opcional:1},
 `<p class="fonte">Conta ilustrativa, que supõe etapas independentes e igualmente confiáveis. Não é um dado sobre hospitais.</p><p>Com dez etapas de 99%, perto de 10 em cada 100 processos têm alguma falha no caminho. Ninguém precisou ser descuidado para isso. <b>É o efeito de somar muitas etapas quase perfeitas.</b></p><p>Isso ajuda a entender por que pedir “mais atenção” rende pouco. O pedido tenta melhorar uma única etapa, a da pessoa que está na ponta. Há outros caminhos: diminuir o número de etapas, facilitar cada uma delas e criar pontos em que a falha seja percebida antes de chegar ao paciente. Foi o que faltou na bandeja do corredor.</p>`,
 {k:'escolha',id:'m1c1',p:'Um setor quer reduzir trocas de medicamento. Qual proposta age sobre a complexidade?',op:[
  ['Um cartaz na sala: “Atenção redobrada na aplicação!”','O cartaz deixa o processo igual e pede mais da pessoa. As etapas e a semelhança entre os pacotes continuam lá.',0],
  ['Uma reunião para lembrar a equipe da gravidade da troca','A equipe já sabe que a troca é grave. O que falta é mudar o que a facilita.',0],
  ['Guardar os medicamentos parecidos em lugares separados','A mudança tira do caminho uma das condições que confundiram a equipe. Ela ajuda até no dia de maior correria.',1]]},
 `<p class="fonte">CHANTLER, C. The role and education of doctors in the delivery of health care. The Lancet, v. 353, p. 1178-1181, 1999. Tradução dos slides de Thais Yoshida.</p>`]},
{t:'O que é segurança do paciente',tipo:'Aula',min:8,b:[
 `<p class="lead">A definição da Organização Mundial da Saúde cabe em uma frase. Cada palavra dela tem uma consequência prática.</p><div class="quadro forte"><p style="font-size:20px">Segurança do paciente é reduzir, até um mínimo aceitável, o risco de dano desnecessário associado à assistência em saúde.</p></div><p>Abra cada parte da definição.</p>`,
 {k:'abre',id:'m1def',todos:1,itens:[
  ['“Risco”','<p>Risco é a probabilidade de um incidente ocorrer. Ele existe antes de qualquer dano. A bandeja com os dois pacotes parecidos já era um risco às 11h, três horas antes da troca. Quem trabalha com risco pode agir nessas três horas. Quem espera o dano chega depois.</p>'],
  ['“Dano desnecessário”','<p>Alguns danos fazem parte do tratamento. O corte de uma cirurgia machuca e é necessário. A definição trata do dano que não precisava ter ocorrido. E ele pode ser físico, social ou psicológico: sofrimento também conta.</p>'],
  ['“Associado à assistência”','<p>É o dano que vem do cuidado, separado daquele que vem da doença. Distinguir os dois nem sempre é fácil, e por isso os casos precisam ser analisados.</p>'],
  ['“Mínimo aceitável”','<p>O risco zero não existe, e aceitar isso não é desistir. O mínimo aceitável muda com o conhecimento disponível, os recursos e o contexto. O que era visto como inevitável há vinte anos pode ser inaceitável hoje.</p>']]},
 `<h3>Duas armadilhas</h3><p>A primeira é prometer <b>risco zero</b>. Quando a meta é impossível, as pessoas podem aprender a esconder o que a contraria. Um setor que comemora “nenhuma falha no mês” pode ser apenas um setor onde ninguém contou.</p><p>A segunda é a <b>resignação</b>: “hospital é assim mesmo”. Ela transforma em paisagem um risco que poderia ser reduzido. Todos passam pela bandeja do corredor, e ninguém mais a enxerga.</p><p>Entre as duas está o trabalho de segurança: reconhecer que falhas vão acontecer e preparar o serviço para que elas sejam poucas, sejam percebidas cedo e façam o menor estrago possível.</p>`,
 {k:'escolha',id:'m1c2',p:'A gestão anuncia a meta de “zero registros de falha” para o próximo semestre. Qual é o maior problema dessa meta?',op:[
  ['Ela é pequena demais para um serviço de saúde','O tamanho não é o problema. Pense no que a equipe faria para cumprir a meta.',0],
  ['Ela premia o silêncio, porque a forma mais fácil de cumpri-la é não registrar','A meta mede registros e deixa os riscos de fora. A equipe pode cumpri-la sem que nenhum paciente fique mais seguro.',1],
  ['Ela só funcionaria com mais treinamento','Treinar não resolveria. A meta continuaria empurrando as pessoas a não contar.',0]]},
 `<p class="fonte">Organização Mundial da Saúde. Conceptual Framework for the International Classification for Patient Safety, v. 1.1, 2009. Definições de risco e dano conforme o II Anuário da Segurança Assistencial Hospitalar no Brasil, 2018.</p>`]},
{t:'Quatro nomes para o que deu errado',tipo:'Aula',min:10,b:[
 `<p class="lead">“Deu problema” pode significar coisas muito diferentes. Dar o nome certo ajuda a equipe a enxergar o que ainda dá tempo de evitar.</p><p>A classificação da Organização Mundial da Saúde chama de <b>incidente</b> o evento ou a circunstância que poderia ter causado, ou causou, dano desnecessário ao paciente. Há quatro situações, e o que as separa é até onde a falha chegou.</p>`,
 {k:'tabela',cab:['Situação','Chegou ao paciente?','Exemplo com medicamentos'],lin:[
  ['Circunstância de risco','Nada ocorreu ainda, mas o potencial é claro','Dois pacotes quase iguais ficam na mesma bandeja'],
  ['Quase falha','Não. Alguém percebeu antes','A pessoa que ia aplicar nota que o pacote é de outro leito'],
  ['Incidente sem dano','Sim, sem dano percebido','O paciente recebe o medicamento trocado e nada acontece'],
  ['Evento adverso','Sim, e houve dano','O paciente recebe o medicamento trocado e passa mal']]},
 `<p>Repare na última coluna. A bandeja é a mesma nas quatro linhas. <b>O que muda de uma linha para outra pode ser só a sorte</b>: alguém olhou na hora certa, o organismo reagiu bem, a dose era pequena.</p><h3>Por que a quase falha vale tanto</h3><p>Quando há dano, o serviço investiga sob pressão, com a família sofrendo e a equipe com medo. Na quase falha, dá para aprender muito do mesmo sem que ninguém tenha se ferido. Ela mostra por onde a falha passou e o que a deteve. É uma oportunidade barata de aprender e costuma ser desperdiçada, porque termina em alívio.</p><p>No alívio, a frase “não foi nada” encerra a conversa. Uma pergunta melhor é: <b>“o que impediu o dano desta vez? Podemos contar com isso na próxima?”</b> Se a resposta for “sorte”, o risco continua inteiro.</p>`,
 {k:'classifica',id:'m1cl',p:'Sua vez. Classifique cada situação.',cat:['Circunstância de risco','Quase falha','Incidente sem dano','Evento adverso'],dica:'Pergunte primeiro se algo chegou ao paciente. Depois, se houve dano.',itens:[
  ['Seu Antônio recebeu o medicamento do leito 21. Nenhum dano foi encontrado.',2,'A falha chegou até ele, e nenhum dano foi percebido.'],
  ['O equipamento de emergência do setor não liga. Ninguém precisou dele ainda.',0,'Nada ocorreu, mas o potencial de dano é evidente. Já é motivo para relatar.'],
  ['Na conferência, a farmácia percebe que a dose separada é o dobro da prescrita e corrige.',1,'A falha existiu e foi detida antes de chegar ao paciente.'],
  ['O piso estava molhado e sem aviso. Uma paciente escorregou e fraturou o punho.',3,'A falha chegou à paciente e causou dano.'],
  ['Dona Lúcia recebeu o medicamento com duas horas de atraso e não teve nenhuma alteração.',2,'O atraso também chegou à paciente. Sem dano percebido, continua sendo um incidente.'],
  ['Um paciente ia ser levado para o exame errado. A pessoa do transporte confirmou o nome, percebeu e voltou.',1,'A confirmação do nome deteve a falha. Vale contar que essa proteção funcionou.']]},
 `<p class="fonte">Classificação Internacional para a Segurança do Paciente (OMS, 2009), conforme o II Anuário da Segurança Assistencial Hospitalar no Brasil, 2018, que usa os termos “circunstância notificável” e “near miss” para as duas primeiras situações. Exemplos elaborados para este curso.</p>`]},
{t:'O tamanho do problema',tipo:'Aula',min:10,b:[
 `<p class="lead">Números sobre mortes assustam e circulam rápido. Para usá-los bem, é preciso saber de onde vieram e o que eles permitem dizer.</p><h3>No mundo</h3><p>A Organização Mundial da Saúde calcula que cerca de <b>1 em cada 10 pacientes</b> sofre algum dano durante o cuidado. Mais da metade desse dano poderia ser evitada, e metade do que é evitável está ligada a medicamentos.</p><h3>No Brasil</h3><p>O II Anuário da Segurança Assistencial Hospitalar analisou 445.671 pacientes de 182 hospitais, em 13 estados. A partir deles, estimou o que ocorreu em todo o país em 2017:</p><div class="numeros"><div><strong>54.769</strong>mortes causadas por eventos adversos graves</div><div><strong>36.174</strong>dessas mortes poderiam ter sido evitadas</div><div><strong>6 por hora</strong>é a média, com 4 evitáveis</div></div><p>Há também um custo que não aparece como morte. Quem sofre um evento adverso costuma ficar mais tempo na internação. Segundo o mesmo estudo, os dias a mais em 2017 dariam para internar outros <b>2,9 milhões de pessoas</b>, um aumento de 15%, com os mesmos leitos. Cuidar da segurança também abre vagas.</p><h3>Quais danos aparecem mais</h3><p>Entre os eventos infecciosos, os mais frequentes foram septicemia (18,7%), pneumonia (17,9%), infecção urinária (15%) e infecção no local da cirurgia (11,7%). Entre os não infecciosos, lideraram as complicações com acessos e dispositivos nos vasos (22,3%).</p><p>E os medicamentos? O próprio Anuário avisa que os eventos ligados a eles tiveram <b>evidente subnotificação</b>. Aparecer pouco nos registros não quer dizer acontecer pouco. O caso do seu Antônio, por exemplo, entraria em alguma estatística? O módulo 4 trata desse silêncio.</p><h3>O que uma estimativa permite dizer</h3><p>Os autores explicam os limites do trabalho. Os hospitais não foram sorteados e ficam em cidades com mais de 100 mil habitantes e desenvolvimento acima da média. Por isso os números nacionais podem ter imprecisões. Os próprios autores acreditam que a situação real seja pior do que a estimada.</p><p>Quem apresenta um número com seus limites ganha confiança. Quem o exagera perde a discussão na primeira pergunta. Treine com as frases abaixo.</p>`,
 {k:'classifica',id:'m1num',p:'Os dados desta aula permitem afirmar isto?',cat:['Sim, dá para afirmar','Não dá'],dica:'Volte ao texto e veja o ano, o que foi medido e quem foi estudado.',itens:[
  ['“Uma estimativa para 2017 aponta cerca de 54,8 mil mortes por eventos adversos graves em hospitais do Brasil.”',0,'A frase traz o ano, o tipo de evento, o lugar e a palavra “estimativa”.'],
  ['“Morreram exatamente 36.174 pessoas por falhas evitáveis neste ano.”',1,'É uma estimativa e se refere a 2017. “Exatamente” e “neste ano” não se sustentam.'],
  ['“No nosso hospital, 1 em cada 10 pacientes sofre dano.”',1,'O número é uma média mundial. Para falar do seu hospital, é preciso medir nele.'],
  ['“Quase não há registro de falhas com medicamentos, então elas são raras.”',1,'Pouco registro pode significar pouco relato. O próprio estudo aponta subnotificação.'],
  ['“Reduzir eventos adversos também pode liberar leitos.”',0,'O estudo associa os eventos adversos a dias a mais de internação.']]},
 `<p class="fonte">COUTO, R. C. et al. II Anuário da Segurança Assistencial Hospitalar no Brasil, 2018. Médias por hora calculadas a partir dos totais anuais. Organização Mundial da Saúde, Patient safety: fact sheet, atualizado em 11 de setembro de 2023.</p>`]},
{t:'As pessoas por trás do número',tipo:'Aula',min:5,b:[
 `<p class="lead">Uma estatística soma pessoas até que nenhuma delas apareça. Vale fazer o caminho de volta.</p><p>Quem chega a um hospital entrega o próprio corpo aos cuidados de desconhecidos. Aceita medicamentos que não sabe pronunciar e procedimentos que não consegue conferir. Essa confiança torna o cuidado possível. Quando algo falha, ela pode se romper, mesmo que nenhum dano seja encontrado.</p>`,
 {k:'raspe',id:'m1raspe',cad:'Do que as pessoas da história precisavam',
  p1:'É isto que ficou escrito sobre a troca do medicamento. Raspe cada registro e descubra quem está por trás dele.',
  p2:'Do que cada pessoa precisava? Arraste cada nome até o lugar certo. Se preferir, toque no nome e depois no lugar.',
  itens:[
  {n:'Seu Antônio',q:'seu Antônio',r:['Paciente','“Sem dano.”'],f:'Disseram que estou bem, e eu acredito. Mas agora pergunto o nome de cada remédio, três vezes. De noite, não durmo quando ouço o carrinho chegar.',p:'Voltar a se sentir em segurança'},
  {n:'A filha dele',q:'a filha dele',r:['Familiar','“Nada a registrar.”'],f:'O que mais me doeu foi perceber que falavam baixo quando eu entrava. Eu só queria que alguém me explicasse.',p:'Uma explicação clara'},
  {n:'Dona Lúcia',q:'dona Lúcia',r:['Leito 21','“Dose atrasada. Sem dano.”'],f:'Avisei que o meu remédio não tinha vindo. Responderam que já estava a caminho. Só depois soube que tinha ido para outra pessoa.',p:'Que levassem o aviso a sério'},
  {n:'Marina',q:'Marina',r:['Profissional','“Nada a registrar.”'],f:'Faz oito anos que faço isso. Depois da troca, conferi tudo quatro vezes e, mesmo assim, minha mão tremia.',p:'Apoio depois da troca'}],
  vagas:[2,3,1,0], /* pessoa certa em cada lugar: 1o e 2o em cima, 3o e 4o embaixo */
  fim:['A imagem ficou completa','Nenhuma dessas quatro necessidades aparecia no registro. Dona Lúcia avisou. Quem está avisando no seu setor?'],
  guarda:'Para pensar: quem está avisando no meu setor?'},
 `<p>Nenhuma dessas falas apareceria em uma planilha de danos. As quatro são consequências da mesma troca. Cuidar da segurança é também cuidar da confiança de quem é atendido e das condições de quem atende.</p><p>Repare ainda na dona Lúcia. <b>Ela avisou.</b> Pacientes e familiares podem perceber falhas que a equipe não vê. Escutá-los também protege.</p>`]},
{t:'Decidir de novo',tipo:'O caso',min:5,noite:1,h:'Quarta-feira, 7h',b:[
 `<p class="lead">O plantão muda. Na bandeja do corredor, há quatro pacotes para esta manhã. Dois são quase iguais.</p>`,BANDEJA,
 `<p>Marina não veio trabalhar. Quem vai aplicar os medicamentos hoje chegou ao setor há uma semana e nem ficou sabendo da troca. Ninguém contou.</p>`,
 {k:'html',h:()=>{const v=R('m1antes');return v===undefined?'':`<p>No começo do módulo, a sua decisão foi: <b>${MODULOS[1].aulas[0].b.find(b=>b.id==='m1antes').op[v][0]}</b></p>`}},
 {k:'escolha',id:'m1depois',cad:'O que eu faria se “não foi nada”, no fim do módulo',p:'Com o que você sabe agora, qual decisão protege o próximo paciente?',op:[
  ['Encerrar o assunto, já que ninguém se feriu','O resultado de ontem pode ter sido só sorte. A situação de hoje é a mesma, com alguém que conhece menos o setor.',0],
  ['Conversar com a Marina e pedir mais atenção','A conversa com a Marina é importante, e o módulo 3 é sobre ela. Mas hoje a Marina nem está no setor, e o risco está.',0],
  ['Separar já os pacotes parecidos, avisar a equipe deste turno e tratar o caso como um alerta sério','Primeiro se reduz o risco imediato. Depois se investiga. O dano que poderia ter ocorrido define a seriedade do caso.',1]]},
 `<p>A primeira medida protege hoje. Ela ainda não explica como a situação ficou assim nem garante a semana que vem. É para isso que servem os próximos módulos.</p>`]},
{t:'Os riscos do meu setor',tipo:'Prática',min:20,h:'Os três maiores riscos do meu setor',b:[
 `<p class="lead">Agora é com você. Procure no seu setor o equivalente à bandeja do corredor: aquilo que todos veem e ninguém mais enxerga.</p><h3>1. Observe com calma</h3><p>Escolha um processo que se repete todos os dias, como a entrega de medicamentos, a identificação de pacientes ou a passagem de plantão. Fique em um ponto que não atrapalhe e acompanhe. Procure:</p><ul><li>coisas parecidas que ficam juntas;</li><li>interrupções no meio de uma tarefa;</li><li>informações passadas só de boca;</li><li>improvisos que já viraram rotina;</li><li>etapas em que ninguém confere o que veio antes.</li></ul><p>Se puder, pergunte a uma pessoa da equipe: “o que aqui te preocupa?”. Explique que é para um estudo e que você não vai registrar nomes.</p>`,
 {k:'campo',id:'m1processo',cad:'Processo que observei',linhas:2,p:'Que processo você observou?'},
 `<h3>2. Descreva e compare os riscos</h3><p>Um risco bem descrito diz o que pode dar errado e em que momento. Veja a diferença:</p>`,
 {k:'tabela',cab:['Vago','Bem descrito'],lin:[['Erro de medicação','Trocar pacotes parecidos ao retirar da bandeja no início da tarde'],['Falta de comunicação','Mudança na prescrição que não é avisada na troca de turno'],['Desatenção da equipe','Interrupção por telefone durante a conferência da dose']]},
 `<p>Na última linha, a versão vaga culpa pessoas. A versão bem descrita mostra uma condição que pode ser mudada.</p>`,
 {k:'riscos',id:'m1riscos',cad:'Os três maiores riscos do meu setor'},
 `<h3>3. Justifique</h3>`,
 {k:'campo',id:'m1prova',cad:'O que observei que sustenta a escolha',linhas:3,p:'O que você viu ou ouviu que sustenta essa ordem?',dica:'No módulo 5, você vai mapear o processo por trás de um desses riscos.'},
 `<p class="fonte">Se você encontrar uma situação que ameace alguém agora, avise a liderança do setor na hora e use o canal de notificação da instituição. O caderno do curso não substitui o relato. A pontuação é um exercício de comparação criado para este curso.</p>`]},
{t:'O que ficou claro',tipo:'Checagem',min:10,b:[
 `<p class="lead">Seis situações novas. Leia com calma, escolha e veja a explicação. Você pode tentar de novo.</p>`,
 {k:'escolha',id:'m1q1',p:'1. Um serviço comprou equipamentos modernos e contratou bons profissionais. Meses depois, as falhas aumentaram. Qual hipótese combina melhor com este módulo?',op:[
  ['Os profissionais se acomodaram com a tecnologia','É uma suposição sobre as pessoas, sem nada no caso que a sustente.',0],
  ['A novidade trouxe etapas e conexões que o processo ainda não absorveu','Recursos novos aumentam a capacidade de tratar e também a complexidade. O processo precisa ser preparado para isso.',1],
  ['Os equipamentos vieram com defeito','Pode ocorrer, mas o caso não traz sinal disso. Vale investigar antes de concluir.',0]]},
 {k:'escolha',id:'m1q2',p:'2. A equipe percebeu, antes da cirurgia, que o lado marcado estava errado e corrigiu. O que fazer com essa informação?',op:[
  ['Relatar como quase falha e entender como a marcação errada chegou até ali','A proteção funcionou desta vez. O relato mostra onde a falha nasceu e o que a deteve.',1],
  ['Elogiar a equipe e seguir, porque o sistema funcionou','O elogio é merecido. Mas a origem da marcação errada continua desconhecida.',0],
  ['Relatar apenas se acontecer de novo','Na próxima vez, talvez ninguém perceba a tempo.',0]]},
 {k:'escolha',id:'m1q3',p:'3. Em dois setores com a mesma rotina, ocorreu a mesma troca de medicamento. Em um, a paciente não teve nada. No outro, precisou de cuidados intensivos. O que isso diz sobre os dois setores?',op:[
  ['O segundo setor é pior, porque o dano foi maior','A rotina e a falha foram iguais. O que mudou foi a reação de cada paciente.',0],
  ['Só o segundo precisa investigar','O primeiro caso traz a mesma informação e a mesma chance de prevenir.',0],
  ['Os dois tinham o mesmo risco, e os dois precisam investigar','O tamanho do dano não mede a qualidade do processo.',1]]},
 {k:'escolha',id:'m1q4',p:'4. Qual destas frases usa bem os números?',op:[
  ['“Hospital mata seis pessoas por hora.”','Faltam o ano, a fonte e a ideia de estimativa. A frase assusta e afasta quem precisa ouvir.',0],
  ['“Segundo uma estimativa para 2017, cerca de duas em cada três mortes por eventos adversos graves em hospitais brasileiros poderiam ser evitadas.”','A frase traz o ano, diz que é estimativa e aponta para o que pode ser feito. A proporção vem de 36.174 em 54.769. Ao usá-la, cite também o Anuário.',1],
  ['“Está provado que a maioria das mortes em hospitais é culpa da equipe.”','Os dados não dizem isso. Eles medem eventos adversos, e culpa é outra questão.',0]]},
 {k:'escolha',id:'m1q5',p:'5. Um setor passou o ano sem nenhum registro de incidente. O que verificar primeiro?',op:[
  ['Se as pessoas sabem como relatar e se sentem seguras para isso','Antes de comemorar, é preciso saber se o silêncio vem da segurança ou do medo.',1],
  ['Se o setor merece um prêmio de segurança','O prêmio pode acabar recompensando quem não conta.',0],
  ['Se os outros setores têm profissionais menos preparados','A comparação já começa por julgar pessoas. Falta saber o que o número realmente mede.',0]]},
 {k:'escolha',id:'m1q6',p:'6. “Risco zero não existe.” Que atitude decorre dessa frase?',op:[
  ['Aceitar as falhas como parte do trabalho','Isso é resignação. O risco pode ser reduzido.',0],
  ['Exigir atenção total de todos, o tempo todo','Ninguém consegue manter atenção total por um turno inteiro.',0],
  ['Reduzir o risco e preparar o serviço para perceber cedo as falhas que restarem','É o caminho entre prometer o impossível e desistir.',1]]}]},
{t:'O que o módulo ensinou',tipo:'Conclusão',min:2,b:[
 `<p>O módulo começou com um alívio: “não foi nada”. Você viu por que essa frase é perigosa. O cuidado de hoje faz muito mais pelas pessoas e depende de muito mais etapas. Mesmo com bons profissionais, alguma falha vai aparecer no caminho. Quando ela não machuca ninguém, o serviço ganha uma chance de aprender. Quando a chance é ignorada, o risco continua onde estava.</p>`,
 `<div class="quadro"><h3>Guarde isto</h3><ul><li>O dano que poderia ter ocorrido importa tanto quanto o que ocorreu.</li><li>Muitas etapas quase perfeitas produzem falhas sem que ninguém seja descuidado.</li><li>Pouco registro não prova pouca falha.</li><li>Todo número precisa de fonte, ano e limite.</li></ul></div>`,
 `<p>No seu caderno já estão os <b>três maiores riscos do seu setor</b>. É a primeira peça do seu plano.</p>`,
 `<div class="quadro forte"><h3>A pergunta que fica</h3><p>A complexidade não vai diminuir. Mesmo assim, há organizações que convivem com riscos enormes e conseguem evitar a maior parte dos acidentes graves. O que elas fazem de diferente? O módulo 2 procura a resposta longe do hospital e começa por uma usina nuclear.</p></div>`]}
];
