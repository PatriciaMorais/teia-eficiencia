{
const SEQ='12 21 12 12 21 12 12 12 21 12 12 21 12 12 12 12 21 12 12 21 12 12 12 21'.split(' ');
const etiquetas=marca=>`<span class="etq" role="img" aria-label="Vinte e quatro etiquetas com os números 12 e 21 misturados">${SEQ.map(n=>`<span class="${marca&&n==='21'?'acha':''}">${n}</span>`).join('')}</span>`;
MODULOS[3].aulas=[
{t:'A conversa com a Marina',tipo:'O caso',min:14,noite:1,h:'Quinta-feira, 14h',b:[
 {k:'escolha',id:'m3retoma',p:'Para retomar: o que mais ensina a uma equipe o que é seguro fazer?',op:[
  ['O que está escrito no protocolo','O protocolo orienta. Mas as pessoas seguem o que veem acontecer.',0],
  ['O que acontece com quem conta a verdade','É dessa experiência que cada pessoa conclui se vale a pena falar. A Marina vai viver isso agora.',1],
  ['O que a direção diz nas reuniões','O discurso perde força quando a prática mostra outra coisa.',0]]},
 `<p class="lead">Desde terça-feira, todos falaram sobre a Marina. Ninguém falou com ela.</p><div class="falas"><p>“Quem foi?”</p><p>“Foi a Marina.”</p><p>“A Marina? Mas ela é tão cuidadosa…”</p><p>“Melhor não comentar por enquanto.”</p></div><p>Hoje ela voltou ao trabalho e está na sala ao lado. Você vai conversar com ela. A cada passo, escolha a frase mais parecida com o que <b>você realmente diria</b>. O que ela contar depende disso.</p>`,
 {k:'dialogo',id:'m3marina',cad:'Minha primeira conversa com a Marina',nome:'Marina',turnos:[
  {q:'Você entra e fecha a porta. Qual é a sua primeira frase?',op:[
   ['“Marina, como você foi fazer uma coisa dessas?”','Ela baixa os olhos. “Foi falta de atenção minha. Não vai acontecer de novo.”'],
   ['“Vamos resolver isso entre nós. Não comente com ninguém.”','Ela concorda, aliviada e confusa. “Está bem. Não falo mais nisso.”'],
   ['“Seu Antônio está bem. Eu queria entender com você o que aconteceu.”','Ela respira fundo. “Os dois pacotes vieram na mesma bandeja. São quase iguais. E não foi a primeira vez que isso me confundiu.”','Os pacotes parecidos já tinham causado confusão antes.']]},
  {q:'Ela esfrega as mãos e olha para o chão. O que você diz?',op:[
   ['“Como você está desde terça-feira?”','“Não dormi direito. Fico repassando a cena. Quase não vim hoje.” Depois de um silêncio, a voz dela fica mais firme.','Marina está abalada e continua aplicando medicamentos sem nenhum apoio.'],
   ['“Fique calma, isso acontece com todo mundo.”','Ela sorri sem vontade. “É.” A frase tentou consolar, mas encerrou o assunto.'],
   ['“Preciso que você seja objetiva, tenho outra reunião.”','“Claro. Desculpe.” Ela passa a responder com frases curtas.']]},
  {q:'Você quer entender o momento da aplicação. O que pergunta?',op:[
   ['“Por que você não conferiu direito?”','“Eu conferi. Acho que conferi.” Ela começa a duvidar da própria memória.'],
   ['“Você seguiu o protocolo, sim ou não?”','“Segui… quase todo.” Ela não explica o que faltou, e você percebe que a pergunta não deixou espaço.'],
   ['“Me conte como estava o corredor naquela hora, desde que a bandeja chegou.”','“Eu estava sozinha. Li o número, a campainha do 15 tocou, fui atender e voltei. A segunda assinatura a gente pega no fim do turno, porque não tem outra pessoa.”','Houve uma interrupção, e a dupla conferência não acontece à tarde.']]},
  {q:'Falta entender se o problema é maior do que este caso. O que você diz?',op:[
   ['“Isso já aconteceu com mais alguém? Não preciso de nomes.”','Ela hesita. “Já. Eu não sou a única. Só que ninguém fala.”','Outras pessoas já passaram por isso e ficaram em silêncio.'],
   ['“Quem mais está cometendo esse erro?”','“Não sei.” Ela sabe. E não vai entregar ninguém.'],
   ['“Então foi um caso isolado, certo?”','“É… deve ter sido.” A sua pergunta já trazia a resposta que você queria ouvir.']]},
  {q:'Hora de encerrar. Como você se despede?',op:[
   ['“Pode ficar tranquila, prometo que não vai dar em nada.”','Ela quer acreditar. Mas você prometeu algo que não depende só de você.'],
   ['“Obrigado por me contar, foi importante. Hoje mesmo vamos separar os pacotes. Na segunda-feira conto a você o que descobrimos.”','“Obrigada por perguntar.” Na porta, ela se vira: “Se quiser, mostro como a bandeja sai da farmácia.”','Marina quer ajudar a mudar o processo.'],
   ['“Era só isso. Qualquer coisa, eu chamo.”','Ela sai sem saber o que vai acontecer. No corredor, perguntam como foi. “Não sei”, ela responde.']]}],
  fim:n=>n>=4?'Você abriu espaço para que a Marina contasse o que sabia. Repare que nenhuma pista veio de uma acusação ou de uma pergunta de sim ou não.':n>=2?'Você descobriu uma parte. Algumas frases abriram a conversa, e outras a fecharam sem que você percebesse. Vale experimentar de novo.':'A conversa terminou, e a Marina ainda sabe de coisas que não contou. Isso é comum quando se fala com pressa ou com medo. Experimente outras frases.'},
 `<p>Você pode refazer a conversa quantas vezes quiser. O caderno guarda o resultado da primeira, para você comparar.</p>`]},
{t:'Errar é da condição humana',tipo:'Aula',min:12,b:[
 `<p class="lead">“Bons profissionais não erram. Basta ter atenção.” Você já respondeu o que pensa dessa frase. Agora, um teste rápido.</p>`,
 {k:'escolha',id:'m3conta',livre:1,p:`Sem apontar com o dedo, conte: quantas etiquetas do leito 21 há neste conjunto?${etiquetas(0)}`,op:[
  ['Seis',`São sete. ${etiquetas(1)} Você estava lendo com calma, avisado de que era um teste e sem ninguém chamando.`],
  ['Sete',`São sete. ${etiquetas(1)} Você acertou. Perceba o esforço que precisou fazer. Agora imagine a mesma tarefa em pé, no corredor, com a campainha tocando.`],
  ['Oito',`São sete. ${etiquetas(1)} Você estava lendo com calma, avisado de que era um teste e sem ninguém chamando.`]]},
 `<p>Nosso cérebro economiza esforço. Ele reconhece padrões, completa o que falta e enxerga o que espera ver. Isso nos permite trabalhar depressa, e também nos engana quando duas coisas são quase iguais.</p><h3>Limites que todos temos</h3>`,
 {k:'abre',id:'m3limites',todos:1,itens:[
  ['Atenção','<p>Ela oscila. Ninguém a mantém no máximo por um turno inteiro. Quanto mais repetida a tarefa, mais ela passa para o automático.</p>'],
  ['Memória','<p>Guardamos poucas informações ao mesmo tempo. Uma interrupção pode apagar em que ponto da tarefa estávamos. Foi o que ocorreu quando a campainha do leito 15 tocou.</p>'],
  ['Expectativa','<p>Lemos o que esperamos ler. Quem procura o 12 pode enxergar 12 em um pacote do 21, sem nenhuma sensação de dúvida. Marina disse ter certeza, e era verdade.</p>'],
  ['Emoção e cansaço','<p>Medo, pressa, sono e preocupação diminuem a capacidade de perceber e decidir. Depois de uma falha, isso piora: a pessoa trabalha tentando não errar de novo.</p>']]},
 `<p>Esses limites atingem qualquer profissional, em qualquer nível, por mais competente e dedicado que seja. Experiência ajuda, e às vezes também atrapalha, porque aumenta a parte automática do trabalho.</p><div class="quadro forte"><h3>O que muda na prática</h3><p>Se errar é possível para todos, contar com a perfeição das pessoas é um plano fraco. Um bom processo supõe que alguém vai se confundir e deixa um meio de perceber isso a tempo.</p></div><h3>Humano, mas não indiferente</h3><p>Dizer que errar é humano explica a falha. Não autoriza ninguém a dar de ombros. A indignação com o que aconteceu ao paciente é legítima e necessária. A questão é para onde ela vai: para cima de uma pessoa ou para a mudança do que permitiu a falha.</p>`,
 {k:'escolha',id:'m3c1',p:'Uma enfermeira com vinte anos de experiência aplicou a dose errada em um dia comum. Qual conclusão é mais útil para o setor?',op:[
  ['Com tanta experiência, só pode ter sido descuido','A experiência não elimina os limites de atenção e memória. A conclusão veio antes da investigação.',0],
  ['Se aconteceu com ela, pode acontecer com qualquer pessoa. O que na tarefa facilitou?','A experiência dela é uma pista: o problema provavelmente não está na falta de conhecimento.',1],
  ['Ela precisa refazer o treinamento básico','Ela já sabe fazer. Repetir o que ela sabe não muda o que a confundiu.',0]]},
 `<p class="fonte">Conteúdo sobre fator humano a partir dos slides de Thais Yoshida (Reis, 2014). O teste das etiquetas foi criado para este curso e serve só como demonstração.</p>`]},
{t:'Como o silêncio se instala',tipo:'Aula',min:10,b:[
 `<p class="lead">Ninguém manda a equipe se calar. O silêncio se aprende aos poucos, observando o que acontece com quem fala.</p><p>Um dos maiores obstáculos à segurança é <b>tratar a falha como sinal de incompetência</b>. Se errar significa ser um mau profissional, quem erra tem todos os motivos para esconder. O ciclo funciona assim:</p>`,
 {k:'abre',id:'m3ciclo',todos:1,itens:[
  ['1. A falha acontece','<p>Alguém troca um pacote, esquece uma etapa ou entende mal uma orientação.</p>'],
  ['2. A pessoa é marcada','<p>Vem a bronca, o comentário no corredor, a fama. Às vezes, só um olhar.</p>'],
  ['3. Os outros aprendem','<p>Quem assistiu conclui que é melhor não contar. Não é preciso que aconteça com cada um. Basta ver acontecer uma vez.</p>'],
  ['4. A informação some','<p>As próximas falhas são resolvidas em segredo. Os registros ficam limpos, e a liderança acredita que está tudo bem.</p>'],
  ['5. O risco cresce','<p>Sem informação, nada é corrigido. Um dia a falha atinge alguém com gravidade, e o ciclo recomeça, com uma bronca ainda maior.</p>']]},
 `<h3>O caminho inverso</h3><p>Uma organização com cultura de segurança é <b>aberta e justa com os seus profissionais quando algo dá errado</b>. Três sinais mostram isso:</p>`,
 {k:'tabela',cab:['Sinal','O que se vê','No caso da Marina'],lin:[
  ['As pessoas se sentem motivadas a contar','Relatam sem medo de represália ou julgamento','Ela diz que não foi a primeira vez'],
  ['Aprende-se com a falha','A conversa procura causas, e não culpados','A pergunta é sobre o corredor e a bandeja'],
  ['Olha-se para o sistema','Investiga-se o que deu errado no processo','Aparecem os pacotes, a interrupção e a falta de uma segunda pessoa']]},
 {k:'escolha',id:'m3c2',p:'Na passagem de plantão, alguém conta que quase aplicou um medicamento no paciente errado. Qual reação quebra o ciclo do silêncio?',op:[
  ['“Ainda bem que não aconteceu nada. Da próxima vez, mais atenção.”','A intenção é boa, mas a conversa termina ali. A causa continua no mesmo lugar.',0],
  ['“Vou anotar o seu nome para acompanhar de perto.”','Quem ouve isso entende que contar tem um preço.',0],
  ['“Que bom que você contou. O que facilitou essa confusão?”','O relato é valorizado diante de todos, e a conversa vai para a causa.',1]]},
 `<p class="fonte">Obstáculos culturais e características de uma cultura aberta e justa conforme Reis, 2014, citado nos slides de Thais Yoshida.</p>`]},
{t:'O que é ser transparente',tipo:'Aula',min:8,b:[
 `<p class="lead">O médico Lucian Leape, pioneiro da segurança do paciente, e seus colegas consideram a transparência talvez a característica mais importante de uma cultura de segurança. Para eles, é uma questão moral, antes de ser técnica.</p><p>Transparência quer dizer que a informação sobre o que deu errado circula, com honestidade, até quem precisa dela. Isso é diferente de expor alguém.</p>`,
 {k:'tabela',cab:['Transparência','Exposição','Segredo'],lin:[
  ['Conta o que aconteceu e o que vai mudar','Conta quem foi','Não conta, ou conta pela metade'],
  ['Protege a identidade das pessoas','Transforma a pessoa em exemplo','Protege a imagem do setor'],
  ['A equipe aprende','A equipe se cala','A equipe descobre no corredor']]},
 `<h3>Para quem a informação precisa ir</h3><ul><li><b>Paciente e família:</b> têm direito de saber o que aconteceu com o cuidado que receberam.</li><li><b>Equipe:</b> precisa conhecer o risco para não repetir a falha, inclusive quem não estava no plantão.</li><li><b>Outros setores:</b> podem ter a mesma bandeja no corredor.</li><li><b>Liderança:</b> só consegue mudar o que conhece.</li></ul>`,
 {k:'classifica',id:'m3tr',p:'O que cada situação mostra?',cat:['Transparência','Exposição','Segredo'],dica:'Pergunte se a informação ajuda a prevenir e se alguém foi identificado sem necessidade.',itens:[
  ['No mural: “Trocas de medicamento do mês”, com o nome de quem trocou.',1,'O nome não previne nada. Ele ensina os outros a não contar.'],
  ['Na passagem de plantão: “Tivemos uma troca por pacotes parecidos. A partir de hoje, eles ficam separados.”',0,'A equipe soube do risco e da mudança. Ninguém foi exposto.'],
  ['“Se a família perguntar, diga que foi uma mudança de medicação.”',2,'É uma informação falsa. Se a família descobrir, a confiança se perde inteira.'],
  ['Outro andar recebe um aviso sobre os pacotes parecidos, com uma foto da nova organização.',0,'A informação chegou a quem corre o mesmo risco.'],
  ['“Resolvemos aqui mesmo, não precisa espalhar.”',2,'O próximo turno e os outros setores continuam sem saber.']]},
 `<p class="fonte">LEAPE, L. et al. Transforming healthcare: a safety imperative. Quality and Safety in Health Care, v. 18, n. 6, p. 424-428, 2009, conforme texto de membros do Lucian Leape Institute. Ideia presente nos slides de Thais Yoshida. Exemplos elaborados para este curso.</p>`]},
{t:'Um roteiro para a conversa',tipo:'Aula',min:15,b:[
 `<p class="lead">Boas conversas depois de uma falha têm uma ordem. Ela ajuda principalmente quando você também está sob pressão.</p>`,
 {k:'abre',id:'m3rot',todos:1,itens:[
  ['1. Preparar','<p>Confirme que o paciente está sendo cuidado. Escolha um lugar reservado e um momento sem pressa. Reúna os fatos que já existem e deixe as conclusões do lado de fora.</p><p><b>Diga a você:</b> “Eu ainda não sei o que aconteceu.”</p>'],
  ['2. Acolher','<p>Comece pela pessoa. Informe como o paciente está e pergunte como ela está. Quem está com medo não consegue lembrar bem nem explicar.</p><p><b>Exemplo:</b> “Como você está desde que isso aconteceu?”</p>'],
  ['3. Ouvir','<p>Peça que ela conte do começo, no próprio ritmo. Não interrompa para corrigir. O silêncio também faz parte.</p><p><b>Exemplo:</b> “Me conte como foi, desde o início do turno.”</p>'],
  ['4. Explorar','<p>Pergunte sobre as condições do trabalho: ambiente, materiais, informação, equipe, tempo. Prefira perguntas que comecem com “como” e “o que”.</p><p><b>Exemplo:</b> “O que estava diferente naquele dia? O que facilitou a confusão?”</p>'],
  ['5. Combinar','<p>Agradeça. Diga o que será feito já, quem vai participar da análise e quando você volta com uma resposta. Cumpra o prazo, mesmo que seja para dizer que ainda não terminou.</p><p><b>Exemplo:</b> “Na segunda-feira eu conto a você o que descobrimos.”</p>']]},
 `<h3>Pequenas trocas, grandes diferenças</h3>`,
 {k:'tabela',cab:['Em vez de','Experimente','Por quê'],lin:[
  ['“Por que você fez isso?”','“O que aconteceu?”','“Por que” soa como acusação e pede defesa'],
  ['“Você seguiu o protocolo?”','“Como essa etapa costuma acontecer?”','Mostra a distância entre o papel e a prática'],
  ['“Quem mais faz isso?”','“Isso já ocorreu antes? Não preciso de nomes.”','Busca o padrão sem pedir delação'],
  ['“Fique calma.”','“Imagino que esteja difícil.”','Reconhece o que a pessoa sente'],
  ['“Não vai dar em nada.”','“Vou explicar os próximos passos.”','Troca uma promessa incerta por informação']]},
 `<h3>O que você não pode prometer</h3><p>É tentador dizer “ninguém vai ficar sabendo” ou “não vai acontecer nada com você”. Se uma dessas promessas for quebrada, você perde a confiança daquela pessoa e de todas as que ouvirem a história. Diga o que sabe, o que ainda não sabe e quem vai decidir.</p><p>Esta conversa também não é a investigação completa nem uma decisão sobre conduta. Ela abre o caminho para as duas. O módulo 5 trata da investigação e o módulo 6, da resposta à conduta.</p>`,
 {k:'classifica',id:'m3ab',p:'Esta frase abre ou fecha a conversa?',cat:['Abre','Fecha'],dica:'Imagine que você acabou de cometer uma falha. Depois de ouvir a frase, você contaria mais ou menos?',itens:[
  ['“Me ajude a entender como estava o setor naquela hora.”',0,'Pede ajuda e olha para o contexto.'],
  ['“Eu já sei o que aconteceu, só quero confirmar.”',1,'A conclusão já está pronta. Não resta nada a contar.'],
  ['“O que tornaria essa tarefa mais segura?”',0,'Quem viveu a falha costuma ter boas ideias para evitá-la.'],
  ['“Você sempre foi tão responsável, que decepção.”',1,'O elogio vira acusação e transforma a falha em defeito de caráter.'],
  ['“Se lembrar de mais alguma coisa, me procure. Qualquer detalhe ajuda.”',0,'Muita gente só se lembra de pontos importantes depois que o susto passa.'],
  ['“Escreva um relatório e entregue até as 17h.”',1,'O registro pode ser necessário, mas não substitui a conversa.']]},
 `<div class="quadro lider"><h3>O papel da liderança</h3><ul><li><b>Converse antes do corredor.</b> Cada hora de silêncio é preenchida por boatos.</li><li><b>Proteja quem contou.</b> Interrompa comentários e apelidos na hora, na frente de todos.</li><li><b>Ofereça apoio.</b> Quem se envolve em uma falha grave também sofre. Pergunte se a pessoa tem condições de continuar o turno e indique a ajuda que a instituição oferece.</li><li><b>Conte uma falha sua.</b> Quando a liderança admite que errou, os outros entendem que podem falar.</li></ul></div>`,
 `<p class="fonte">Roteiro e exemplos elaborados para este curso, a partir dos princípios de comunicação aberta apresentados nos slides de Thais Yoshida.</p>`]},
{t:'A filha está esperando',tipo:'O caso',min:8,noite:1,h:'Quinta-feira, 16h',b:[
 `<p class="lead">Helena, filha do seu Antônio, está na porta do quarto. “Desde terça vocês falam baixo quando eu chego. O que fizeram com o meu pai?”</p><p>Seu Antônio, que está lúcido, já disse que quer a filha presente em todas as conversas. Você ainda não tem todas as respostas. A análise mal começou.</p>`,
 {k:'escolha',id:'m3helena',p:'O que você diz a ela?',op:[
  ['“Está tudo bem com ele, pode ficar tranquila. É só rotina.”','Ela percebeu que algo aconteceu. A resposta confirma que estão escondendo.',0],
  ['“Uma técnica nova se confundiu, mas já foi afastada.”','A informação é falsa, expõe uma profissional e não explica nada. E ainda sugere que o problema acabou.',0],
  ['“A senhora tem razão em perguntar. Seu pai recebeu um medicamento que era de outro paciente. Sinto muito. Podemos nos sentar os três?”','Ela ouve um fato, um pedido de desculpas e um convite. A raiva continua, mas agora há com quem conversar.',1]]},
 `<p>Sentada ao lado do pai, Helena respira. Depois faz a pergunta que quase todas as famílias fazem: <b>“E o que vocês vão fazer para isso não acontecer com outra pessoa?”</b></p><p>É a mesma pergunta que guia este curso.</p>`,
 {k:'escolha',id:'m3helena2',p:'Qual resposta é honesta neste momento?',op:[
  ['“Garanto que nunca mais vai acontecer.”','Ninguém pode garantir isso. Você viu no módulo 1 que risco zero não existe.',0],
  ['“Já separamos os medicamentos parecidos. Estamos analisando o resto e voltamos a falar com vocês na próxima semana.”','Você contou o que já mudou, admitiu o que falta e marcou um retorno. Agora é preciso cumprir.',1],
  ['“Isso é um assunto interno do hospital.”','O que aconteceu foi com o pai dela. Fechar a porta aqui desfaz tudo o que a conversa construiu.',0]]}]},
{t:'Falar com o paciente e a família',tipo:'Aula',min:12,b:[
 `<p class="lead">Contar a verdade a quem sofreu uma falha dá medo. Medo de processo, de raiva, de não saber o que dizer. Por isso é preciso preparo.</p><p>Essa conversa é estudada em vários países com o nome de <i>disclosure</i>, que significa revelação. Ela é um diálogo, e não um comunicado. Uma pesquisa brasileira sobre os direitos do paciente reúne cinco elementos:</p>`,
 {k:'abre',id:'m3disc',todos:1,itens:[
  ['1. Pedir desculpas','<p>“Sinto muito pelo que aconteceu com o senhor.” O pedido expressa pesar verdadeiro e reconhece que aquilo não deveria ter ocorrido. Não serve para apontar um culpado.</p>'],
  ['2. Explicar os fatos','<p>Diga o que se sabe até agora, em palavras simples. Separe o que está confirmado do que ainda está em análise. Não especule.</p>'],
  ['3. Ouvir a experiência da pessoa','<p>Pergunte como foi para ela. O paciente e a família viram coisas que a equipe não viu. Lembre-se da dona Lúcia, que avisou que o remédio não tinha chegado.</p>'],
  ['4. Falar das consequências','<p>O que pode acontecer com a saúde dele, o que será observado e por quem. Esta parte cabe a quem conduz o tratamento.</p>'],
  ['5. Contar o que está sendo feito','<p>O cuidado de agora e as medidas para que não se repita. Muitas famílias querem que a dor delas sirva para proteger outras pessoas.</p>']]},
 `<h3>Dois momentos</h3><p><b>O primeiro</b> acontece logo, quando o paciente já está sendo cuidado. É curto, humano e honesto sobre o que ainda não se sabe. <b>O segundo</b> vem depois da análise, com as causas mais claras e as mudanças decididas. Nele, a presença da liderança é recomendada.</p><h3>Antes de entrar no quarto</h3><ul><li>Reúna a equipe, ouça quem esteve envolvido e combine quais fatos estão confirmados.</li><li>Siga a orientação da sua instituição sobre quem conduz a conversa.</li><li>Pergunte ao paciente quem ele quer que participe. As informações de saúde são dele.</li><li>Defina uma pessoa de contato para as próximas dúvidas.</li><li>Registre o que foi conversado e combinado.</li></ul><h3>O que diz a lei</h3><p>Desde abril de 2026, o Brasil tem o <b>Estatuto dos Direitos do Paciente</b>. Entre outros pontos, ele assegura informação clara, ajustada à compreensão da pessoa, cuidados seguros e o direito do acompanhante de fazer perguntas e conferir se os protocolos de segurança são seguidos. A pergunta da Helena, portanto, também é um direito.</p>`,
 {k:'escolha',id:'m3c3',p:'A análise ainda não terminou, e a família pergunta a causa exata da falha. O que fazer?',op:[
  ['Esperar a análise acabar para só então falar com a família','Dias de silêncio alimentam a desconfiança. A primeira conversa não precisa ter todas as respostas.',0],
  ['Dar a explicação mais provável, para não parecer despreparo','Se a hipótese mudar, a família vai achar que mentiram.',0],
  ['Contar o que está confirmado, dizer o que ainda se investiga e marcar a próxima conversa','A família sabe em que pé está e quando terá mais respostas.',1]]},
 `<p class="fonte">ALBUQUERQUE, A. Disclosure de incidentes de segurança do paciente sob a ótica do Direito do Paciente. Cadernos Ibero-Americanos de Direito Sanitário, v. 11, n. 3, 2022. BRASIL. Lei nº 15.378, de 6 de abril de 2026, conforme síntese do Tribunal de Justiça de São Paulo. Este conteúdo é de gestão e não substitui a orientação jurídica nem a política da sua instituição.</p>`]},
{t:'O meu roteiro',tipo:'Prática',min:35,h:'O meu roteiro para a conversa',b:[
 `<p class="lead">Você vai preparar, com as suas palavras, o roteiro que usará quando algo der errado no seu setor. É a terceira peça do seu plano.</p><h3>1. Parta de uma situação possível</h3><p>Volte ao caderno e escolha um dos três riscos que você descreveu no módulo 1. Imagine que ele aconteceu hoje, sem dano, com alguém da sua equipe.</p>`,
 {k:'html',h:()=>{const v=R('m1riscos')||{},l=[0,1,2].map(i=>v['t'+i]).filter(x=>(x||'').trim());if(!l.length)return '<p class="fonte">Os seus riscos do módulo 1 vão aparecer aqui quando estiverem preenchidos.</p>';const e=document.createElement('div');return `<div class="quadro"><p class="fonte">Os riscos que você registrou</p><ul>${l.map(x=>{e.textContent=x;return `<li>${e.innerHTML}</li>`}).join('')}</ul></div>`}},
 {k:'campo',id:'m3sit',cad:'Situação do meu roteiro',linhas:2,p:'Que situação você vai usar?',dica:'Descreva em uma frase, sem nomes.'},
 `<h3>2. Escreva as suas frases</h3>`,
 {k:'campo',id:'m3abre',cad:'Como abro a conversa',linhas:2,p:'Qual será a sua primeira frase?',dica:'Ela deve acolher e mostrar que você quer entender.'},
 {k:'campo',id:'m3perg',cad:'As perguntas que vou fazer',linhas:4,p:'Escreva três perguntas sobre as condições do trabalho.',dica:'Comece com “como” ou “o que”. Pense em ambiente, materiais, informação, equipe e tempo.'},
 {k:'campo',id:'m3fecha',cad:'Como encerro e o que combino',linhas:3,p:'Como você vai encerrar?',dica:'Agradeça, diga o próximo passo e o dia do retorno. Prometa só o que depende de você.'},
 `<h3>3. Ensaie em voz alta</h3><p>Convide uma pessoa de confiança para fazer o papel de quem errou. Conversem por alguns minutos. Depois, pergunte a ela: “em que momento você teve vontade de contar mais? E em que momento quis se calar?”</p><p>Se não houver com quem ensaiar, leia as frases em voz alta e imagine que elas são ditas a você.</p>`,
 {k:'campo',id:'m3ensaio',cad:'O que mudei depois do ensaio',linhas:3,p:'O que você mudou no roteiro depois de ouvir as frases em voz alta?'},
 `<h3>4. E com o paciente?</h3>`,
 {k:'campo',id:'m3quem',cad:'Quem conversa com o paciente e a família na minha instituição',linhas:3,p:'Na sua instituição, quem deve conversar com o paciente e a família depois de uma falha? Existe orientação escrita?',dica:'Se você não sabe, descubra a quem perguntar. Se ninguém souber, isso já é um achado para o seu plano.'}]},
{t:'O que ficou claro',tipo:'Checagem',min:12,b:[
 `<p class="lead">Seis situações para checar o que ficou.</p>`,
 {k:'escolha',id:'m3q1',p:'1. Você soube que um colega trocou dois exames. Qual é o melhor começo de conversa?',op:[
  ['“Me disseram que você trocou os exames. É verdade?”','A pessoa já começa se defendendo e pensando em quem contou.',0],
  ['“Queria entender com você o que aconteceu com os exames de hoje. Como você está?”','Acolhe, informa o assunto e convida a pessoa a explicar.',1],
  ['“Preciso falar com você no fim do dia.”','A pessoa passa o turno inteiro com medo, e isso aumenta o risco de uma nova falha.',0]]},
 {k:'escolha',id:'m3q2',p:'2. Depois de uma falha, a pessoa diz: “foi desatenção minha”. O que fazer com essa resposta?',op:[
  ['Aceitar, porque ela mesma reconheceu','Muita gente assume a culpa para encerrar logo a conversa. A causa continua sem nome.',0],
  ['Discordar e dizer que a culpa é do sistema','Você ainda não sabe. Trocar uma conclusão apressada por outra não ajuda.',0],
  ['Agradecer e perguntar o que estava acontecendo em volta naquele momento','A desatenção tem contexto. É nele que está o que pode ser mudado.',1]]},
 {k:'escolha',id:'m3q3',p:'3. Um setor decidiu divulgar as falhas do mês. Qual formato é transparente sem expor ninguém?',op:[
  ['O que aconteceu, o que facilitou e o que mudou, sem identificar pacientes nem profissionais','A equipe recebe tudo de que precisa para prevenir. Ninguém aprende a se esconder.',1],
  ['O número de falhas de cada pessoa','Vira uma lista de culpados e ensina a não relatar.',0],
  ['Só o total de falhas, sem detalhes, para evitar constrangimento','Ninguém é exposto, mas também não há nada a aprender com um número solto.',0]]},
 {k:'escolha',id:'m3q4',p:'4. A coordenadora prometeu retorno na segunda-feira. Chegou o dia, e a análise não terminou. O que ela deve fazer?',op:[
  ['Esperar até ter a resposta completa','Do outro lado, o silêncio parece esquecimento ou má notícia.',0],
  ['Procurar a pessoa, contar o que já se sabe e marcar outra data','O combinado foi cumprido. A confiança se mantém, mesmo sem a resposta final.',1],
  ['Mandar um recado por outro colega','A informação passa por mais gente do que deveria e perde a chance da conversa.',0]]},
 {k:'escolha',id:'m3q5',p:'5. Qual frase cabe em um pedido de desculpas ao paciente?',op:[
  ['“Desculpe, mas o setor estava muito cheio.”','O “mas” transforma o pedido em justificativa.',0],
  ['“Desculpe se o senhor se sentiu prejudicado.”','O “se” coloca em dúvida o que ele viveu.',0],
  ['“Sinto muito. Isso não deveria ter acontecido com o senhor.”','Reconhece o ocorrido, sem desculpas e sem culpados.',1]]},
 {k:'escolha',id:'m3q6',p:'6. Por que a comunicação aberta vem antes dos outros fios da teia?',op:[
  ['Porque é a mais fácil de implantar','Ela costuma ser uma das mais difíceis, porque mexe com medo e hierarquia.',0],
  ['Porque sem ela ninguém conta, e sem relatos não há o que analisar, julgar com justiça ou melhorar','A informação é a matéria-prima de todos os outros fios.',1],
  ['Porque ela dispensa os registros formais','A conversa abre caminho para os registros, e eles continuam necessários.',0]]}]},
{t:'O que o módulo ensinou',tipo:'Conclusão',min:2,b:[
 `<p>Antes desta conversa, o setor tinha um nome e uma explicação pronta: desatenção. Agora tem pistas. Os pacotes já haviam confundido outras pessoas. A dupla conferência não acontece à tarde. Uma campainha interrompeu a tarefa. Nada disso apareceria se a primeira frase tivesse sido “como você foi fazer uma coisa dessas?”.</p><p>Comunicação aberta é falar do que deu errado com honestidade e respeito, com a equipe e com o paciente. Ela acolhe sem prometer o que não pode cumprir e informa sem expor.</p>`,
 `<div class="quadro"><h3>Guarde isto</h3><ul><li>Quem tem medo se defende. Quem se sente seguro explica.</li><li>Errar é humano, e por isso o processo precisa ajudar a perceber a falha.</li><li>Transparência conta o que aconteceu, e não expõe quem errou.</li><li>O paciente e a família têm direito à verdade e a um retorno.</li></ul></div>`,
 `<p>O seu <b>roteiro de conversa</b> já está no caderno. É a terceira peça do plano.</p>`,
 `<div class="quadro forte"><h3>A pergunta que fica</h3><p>Marina disse: “Eu não sou a única. Só que ninguém fala.” Você vai procurar os registros de incidentes do setor. Nos últimos três meses, a ficha está em branco. Se outras pessoas já viram o risco, por que nada foi escrito? O módulo 4 entra nesse silêncio.</p></div>`]}
];
}
