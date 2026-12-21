{
const pacote=(x,n)=>`<g transform="translate(${x} 0)"><rect y="20" width="150" height="196" rx="14" fill="#F6F8F9"/><path d="M0 34a14 14 0 0 1 14-14h122a14 14 0 0 1 14 14v22H0z" fill="#3FA69C"/><text x="75" y="112" text-anchor="middle" font-family="Fraunces,serif" font-size="54" fill="#12304A">${n}</text><text x="75" y="138" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" fill="#3A5468">leito</text><path d="M30 164h90M30 182h62" stroke="#C6D3DA" stroke-width="6" stroke-linecap="round"/></g>`;
window.BANDEJA=`<svg class="arte" viewBox="0 0 400 268" role="img" aria-label="Dois pacotes de medicamento quase iguais na mesma bandeja, um do leito 12 e outro do leito 21">${pacote(38,'12')}${pacote(212,'21')}<path d="M10 228h380l-16 26a14 14 0 0 1-12 6H38a14 14 0 0 1-12-6z" fill="#2C5A72"/></svg>`;
MODULOS[0].aulas=[
{t:'A notícia',tipo:'O caso',min:5,noite:1,h:'Terça-feira, 14h20',b:[
 `<p class="lead">Seu Antônio, do leito 12, recebeu o medicamento de outro paciente.</p>`,
 BANDEJA,
 `<p>O pacote era do leito 21. A equipe percebeu a troca, está cuidando dele, e ele está estável. A família foi chamada para conversar.</p><p>Quem aplicou o medicamento foi Marina, técnica de enfermagem com oito anos de profissão. Ela está sentada na sala ao lado, sem saber o que vai acontecer.</p><p>Você acaba de chegar ao setor. Ninguém explicou nada ainda. No corredor, cada pessoa tem uma versão.</p>`,
 {k:'escolha',id:'m0pergunta',livre:1,cad:'A primeira pergunta que me veio à cabeça',p:'Qual destas perguntas veio primeiro à sua cabeça? Responda com sinceridade. Não vale nota.',op:[
  ['Quem fez isso?','É a pergunta mais comum. Ela costuma ter resposta rápida, e a resposta quase sempre é um nome. Ao longo do curso, você vai descobrir o que esse nome deixa sem explicar.'],
  ['Como está o seu Antônio?','O cuidado vem primeiro, e a equipe já está com ele. Guarde esta pergunta: o módulo 1 vai mostrar que há mais de um paciente nesta história.'],
  ['Como dois pacotes tão parecidos foram parar na mesma bandeja?','Você olhou para o processo. É um bom começo. Ainda falta saber por que ninguém avisou antes.'],
  ['O que eu digo para a família?','É uma preocupação legítima, e a resposta depende do que a equipe conseguir descobrir. O módulo 3 trata das conversas difíceis.']]}]},
{t:'As mãos do caminho',tipo:'O caso',min:5,noite:1,h:'O medicamento passou por muitas mãos',b:[
 `<p class="lead">Antes de chegar ao leito 12, o pacote percorreu um caminho. Abra cada etapa e veja o que a pessoa lembra daquele dia.</p>`,
 {k:'abre',id:'m0maos',todos:1,itens:[
  ['Prescrever','<p>“Prescrevi os dois tratamentos pela manhã. Um era para o 12, outro para o 21. Conferi na tela e assinei.”</p>'],
  ['Separar','<p>“Os pacotes desses dois medicamentos são quase iguais. Separei com cuidado e coloquei na bandeja do corredor. É a bandeja que temos.”</p>'],
  ['Transportar','<p>“Levei a bandeja inteira de uma vez. A entrega estava atrasada, e o setor já tinha ligado duas vezes.”</p>'],
  ['Aplicar','<p>“Li o número no pacote. A campainha de outro leito tocou, fui atender e voltei. Eu tinha certeza de que estava com o pacote certo.”</p>']]},
 `<p>Leia de novo o que cada pessoa contou. Ninguém agiu com má intenção. Cada uma fez o que parecia certo com as condições que tinha naquele momento. Mesmo assim, o resultado foi a troca.</p><p>O nome da Marina aparece no fim do caminho porque foi ali que a falha apareceu. <b>O ponto em que a falha aparece raramente é o único em que ela começou.</b></p>`,
 {k:'campo',id:'m0pista',cad:'O que já me chamou a atenção no caso',linhas:3,p:'Nos quatro relatos, o que pode ter facilitado a troca dos medicamentos?',dica:'Escreva uma ou duas frases. Pense nos pacotes, na bandeja, na pressa e nas interrupções. No módulo 5, você volta a essa resposta.'}]},
{t:'A pergunta que guia o curso',tipo:'Aula',min:5,b:[
 `<p class="lead">Quando algo dá errado, a primeira pergunta define tudo o que vem depois.</p>`,
 `<p>Se a pergunta é “quem errou?”, a busca termina quando aparece um nome. A pessoa é advertida, o assunto se encerra e o setor segue como estava. A bandeja continua no corredor. Os pacotes continuam iguais. A próxima troca pode acontecer com outra pessoa, em outro turno.</p><p>Este curso usa outra pergunta, que você vai encontrar em todos os módulos:</p>`,
 `<div class="quadro forte"><h3>O que precisa mudar para que o próximo paciente não passe por isso?</h3></div>`,
 `<p>Essa pergunta não apaga a responsabilidade de ninguém. Há condutas que exigem resposta firme, e o módulo 6 é dedicado a elas. Mas ela obriga a continuar investigando depois que o nome aparece.</p>`,
 `<h3>Segurança é trabalho de todos</h3><p>Muitas instituições têm um setor de qualidade ou um núcleo de segurança do paciente. Eles orientam, acompanham e ajudam a organizar o trabalho. Mas a segurança acontece, ou deixa de acontecer, em cada etapa do cuidado: na recepção que confirma o nome, na higiene que sinaliza o piso molhado, na farmácia, no transporte, na beira do leito e na sala da direção.</p><p>Por isso o curso serve tanto para quem cuida quanto para quem lidera. Quem está na assistência enxerga o risco de perto. Quem está na gestão pode mudar as condições que produzem o risco. Uma parte depende da outra.</p>`]},
{t:'Como estudar',tipo:'Aula',min:5,h:'Como este curso funciona',b:[
 `<p class="lead">Três linhas avançam juntas, do começo ao fim.</p>`,
 {k:'tabela',cab:['Linha','O que você faz'],lin:[['O caso','Acompanha a investigação da troca de medicamento. Cada módulo revela uma parte.'],['O conceito','Estuda as ideias que explicam o que aconteceu e o que pode ser feito.'],['O meu setor','Aplica o que aprendeu no seu local de trabalho e registra no caderno.']]},
 `<h3>O que você constrói</h3><p>Cada módulo pede uma pequena entrega sobre o seu setor: os maiores riscos, os canais de relato, os pontos frágeis de um processo. As respostas ficam no botão <b>Meu caderno</b>, no alto da página. No módulo 9, elas se juntam no <b>Plano de Segurança do Meu Setor</b>, que você poderá apresentar à sua liderança.</p>`,
 `<h3>As atividades</h3><p>Nas checagens, você pode errar e tentar de novo quantas vezes quiser. Leia a explicação, porque é nela que está boa parte do aprendizado. As práticas pedem que você observe o trabalho de verdade. Reserve um momento para isso, sem atrapalhar o atendimento.</p>`,
 `<div class="quadro"><h3>Um combinado sobre sigilo</h3><ul><li>Nunca escreva nome, prontuário, leito ou outro dado que identifique um paciente.</li><li>Também não identifique colegas. Escreva “uma pessoa da equipe”.</li><li>Descreva a situação e o processo. É disso que o plano precisa.</li></ul></div>`]},
{t:'O que eu penso hoje',tipo:'Checagem inicial',min:7,b:[
 `<p class="lead">Leia as oito frases. Todas são comuns em serviços de saúde. O que você pensa sobre cada uma hoje?</p><p>Esta etapa não tem certo ou errado, e ninguém vai corrigir. No fim do curso, você responde de novo e compara.</p>`,
 {k:'classifica',id:'m0crencas',livre:1,cad:'O que eu pensava no começo do curso',cat:['Concordo','Em parte','Discordo'],itens:[
  ['“Bons profissionais não erram. Basta ter atenção.”'],
  ['“Se nada aconteceu com o paciente, não há o que relatar.”'],
  ['“Setor com poucos registros de falha é setor seguro.”'],
  ['“Quem erra precisa ser advertido, para servir de exemplo.”'],
  ['“Quando uma falha se repete, é porque faltou treinamento.”'],
  ['“Segurança do paciente é assunto do setor de qualidade.”'],
  ['“Quanto maior o dano, maior deve ser a punição.”'],
  ['“Quem lidera precisa ter a solução pronta.”']]},
 `<p class="fonte">Você vai reencontrar essas ideias ao longo dos módulos. As primeiras aparecem já no módulo 1.</p>`]},
{t:'Meu ponto de partida',tipo:'Conclusão',min:3,b:[
 `<p>Você conheceu o caso, a pergunta que guia o curso e a sua própria visão inicial. Antes de seguir, registre de onde você parte.</p>`,
 {k:'campo',id:'m0setor',cad:'Meu setor e meu papel',linhas:1,p:'Em que tipo de setor você trabalha, e qual é o seu papel nele?',dica:'Por exemplo: “farmácia, assistente”. Não escreva o nome da instituição.'},
 {k:'campo',id:'m0quero',cad:'O que eu quero mudar',linhas:3,p:'O que você gostaria que fosse diferente no seu setor quando algo dá errado?'},
 `<div class="quadro"><h3>Guarde isto</h3><ul><li>A primeira pergunta define até onde a investigação vai.</li><li>O ponto em que a falha aparece raramente é o único em que ela começou.</li><li>Segurança acontece em cada etapa do cuidado, e todos participam dela.</li></ul></div>`,
 `<div class="quadro forte"><h3>A seguir</h3><p>Seu Antônio passou a tarde bem. No corredor, alguém diz: “Não foi nada. Vida que segue.” Será que não foi nada? O módulo 1 começa por essa frase.</p></div>`]}
];
}
