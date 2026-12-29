// Posts do blog do BeepDo (beepdo.app/blog).
// Para publicar um post novo: adicione um objeto no topo da lista e rode o gerar.js.
// Campos: slug (endereço), titulo, resumo (até ~160 caracteres, vira a descrição
// no Google), data (AAAA-MM-DD), categoria, leitura (minutos), capa (emoji + 2 cores)
// e corpo (HTML simples: <p>, <h2>, <ul>, <ol>, <blockquote>, <a>).
module.exports = [
  {
    slug: 'escala-6x2-como-funciona-como-montar',
    titulo: 'Escala 6x2: como funciona e como montar sem se perder nas folgas',
    resumo: 'Entenda como funciona a escala 6x2, por que a folga muda de dia toda semana e como montar a sua, ou a da equipe, em poucos minutos.',
    data: '2026-12-29', hora: '08:10', categoria: 'Dicas do app', leitura: 4,
    capa: { emoji: '📅', de: '#6D4AE0', para: '#3B6FE0' },
    palavrasChave: ['escala 6x2', 'como montar escala 6x2', 'folga escala 6x2', 'escala de trabalho'],
    imagemPrompt: 'Uma supervisora de produção brasileira de uns 40 anos, de uniforme azul simples sem marca, em pé ao lado de um quadro branco com quadradinhos coloridos sem nenhum texto, conversando com dois colegas numa sala de fábrica, expressão tranquila. Luz natural, ambiente real.',
    corpo: `
<p>Alguém te chama pra um churrasco daqui a três sábados. Quem trabalha de segunda a sexta responde na hora. Você, que está na <strong>escala 6x2</strong>, precisa abrir o calendário, contar nos dedos e torcer pra não errar a conta.</p>
<p>A boa notícia é que a 6x2 segue um padrão simples. Quando você entende o ciclo, a dúvida acaba.</p>

<h2>Como funciona a escala 6x2</h2>
<p>São seis dias seguidos de trabalho e dois de folga. O ciclo completo tem <strong>8 dias</strong>, e é aí que mora a confusão: a semana tem 7. Como sobra um dia, a folga anda um dia pra frente a cada ciclo.</p>
<p>Se neste ciclo você folga na segunda e na terça, no próximo folga na terça e na quarta. Depois, na quarta e na quinta. Depois de 7 ciclos, ou 56 dias, tudo volta ao começo.</p>

<h2>Como saber sua folga em qualquer data</h2>
<ol>
  <li>Anote o primeiro dia de uma folga sua que você já conhece.</li>
  <li>Conte quantos dias faltam até a data que você quer.</li>
  <li>Divida por 8 e olhe o resto. Se sobrar 0 ou 1, você está de folga. De 2 a 7, trabalha.</li>
</ol>
<p>Exemplo: sua folga começou no dia 1 e o churrasco é no dia 18. São 17 dias de distância. 17 dividido por 8 dá 2, com resto 1. Você está no segundo dia de folga. Pode confirmar presença.</p>

<h2>Como montar a escala 6x2 de uma equipe</h2>
<p>O segredo é não deixar todo mundo começar o ciclo no mesmo dia. Com quatro pessoas, comece cada uma com 2 dias de diferença. Assim, todo dia três trabalham e uma folga, sem buraco.</p>
<ul>
  <li><strong>Defina o mínimo por turno</strong> antes de distribuir as folgas.</li>
  <li><strong>Confira o descanso</strong> entre o fim de um turno e o começo do outro quando alguém troca de horário.</li>
  <li><strong>Registre as trocas.</strong> Troca combinada só de boca é a que dá problema.</li>
</ul>
<p>As regras de descanso, feriado e domingo dependem da lei e do acordo da sua categoria. Na dúvida, confirme com o RH ou com o sindicato.</p>

<h2>No BeepDo</h2>
<ul>
  <li><strong>Pra você:</strong> abra <strong>Minha escala</strong>, escolha o modelo 6x2 e diga em que dia do ciclo está hoje. O app mostra a próxima folga e o mês inteiro, e você registra trocas e férias em cima. Se ela não aparecer no menu, ligue em Configurações, Aparência e uso.</li>
  <li><strong>Pra quem lidera:</strong> a <strong>Área do Gestor</strong> (Premium) monta a escala da equipe, avisa quando um posto fica descoberto ou o descanso fica curto e exporta em planilha.</li>
</ul>
<p>Trabalha dia sim, dia não? Veja também <a href="/blog/escala-12x36-como-saber-folgas">como saber suas folgas na 12x36</a>.</p>
<blockquote>Quem sabe a folga com antecedência para de pedir licença pra ter vida.</blockquote>
`,
  },
  {
    slug: 'escala-12x36-como-saber-folgas',
    titulo: 'Escala 12x36: como saber seus dias de folga no mês inteiro',
    resumo: 'Na escala 12x36 as folgas trocam de dia toda semana. Veja um jeito fácil de saber quando você trabalha e de planejar o mês sem errar.',
    data: '2026-12-29', hora: '08:20', categoria: 'Dicas do app', leitura: 3,
    capa: { emoji: '🏥', de: '#2E9E8F', para: '#3B6FE0' },
    palavrasChave: ['escala 12x36', 'folga 12x36', 'calendário 12x36', 'plantão 12x36'],
    imagemPrompt: 'Um técnico de enfermagem brasileiro de uns 30 anos, de uniforme verde claro liso, saindo de um hospital ao amanhecer com mochila nas costas e olhando para o celular com um leve sorriso. Luz suave da manhã, rua comum de cidade brasileira.',
    corpo: `
<p>"Você trabalha no dia 23?" Se você faz <strong>escala 12x36</strong>, já conhece essa pergunta e já conhece a pausa antes de responder. Um dia sim, um dia não parece fácil, até alguém pedir uma data três semanas à frente.</p>

<h2>Como funciona a 12x36</h2>
<p>São 12 horas de trabalho seguidas de 36 horas de descanso. Na prática, você trabalha um dia e folga no outro, num ciclo de 2 dias. Dá uns 15 plantões por mês.</p>
<p>Como a semana tem 7 dias, um número ímpar, os dias se invertem toda semana. Se nesta você trabalha segunda, quarta, sexta e domingo, na próxima trabalha terça, quinta e sábado.</p>

<h2>O truque do par e ímpar</h2>
<p>Dentro do mesmo mês, seus plantões caem sempre em dias pares ou sempre em dias ímpares. Trabalhou no dia 3? Então trabalha no 5, no 7, no 23. Pronto, é só isso.</p>
<p>O cuidado é na virada do mês:</p>
<ul>
  <li><strong>Mês com 31 dias:</strong> inverte. Quem trabalhava nos ímpares passa pros pares.</li>
  <li><strong>Mês com 30 dias:</strong> continua igual.</li>
  <li><strong>Fevereiro:</strong> com 28 dias continua igual, com 29 inverte.</li>
</ul>

<h2>Como planejar a vida em cima disso</h2>
<ol>
  <li><strong>Marque o mês todo de uma vez.</strong> Conferir dia por dia cansa e dá erro.</li>
  <li><strong>Separe a folga de descanso da folga de resolver.</strong> Depois de um plantão pesado, deixe o banco e o mercado pra próxima.</li>
  <li><strong>Mande suas folgas pra família.</strong> Evita convite no dia errado e cobrança injusta.</li>
</ol>

<h2>No BeepDo</h2>
<ul>
  <li>Em <strong>Minha escala</strong>, escolha 12x36 e diga se hoje é plantão ou folga. O mês inteiro aparece pronto, sem conta.</li>
  <li>Trocou plantão com um colega? Mude só aquele dia e anote com quem foi. O resto da escala não mexe.</li>
  <li>Use <strong>Mandar minhas folgas</strong> pra copiar a lista e colar no WhatsApp da família.</li>
  <li>Tem dois empregos? Dá pra cadastrar outra escala e olhar as duas.</li>
</ul>
<p>Faz plantão noturno? Leia <a href="/blog/trabalhar-a-noite-organizar-rotina">como organizar a rotina de quem trabalha à noite</a>.</p>
<blockquote>Folga que você descobre na véspera vira descanso pela metade.</blockquote>
`,
  },
  {
    slug: 'alarme-que-toca-no-silencioso',
    titulo: 'Alarme que toca no silencioso: como não perder um lembrete importante',
    resumo: 'O lembrete chegou, mas o celular estava no silencioso. Entenda por que a notificação não toca e como ter um alarme que toca mesmo assim.',
    data: '2026-12-29', hora: '08:30', categoria: 'Dicas do app', leitura: 3,
    capa: { emoji: '⏰', de: '#5E3FF2', para: '#8E5CF7' },
    palavrasChave: ['alarme que toca no silencioso', 'lembrete com alarme', 'celular no silencioso', 'alarme de tarefas'],
    imagemPrompt: 'Uma mulher brasileira de uns 30 anos numa mesa de escritório simples, olhando surpresa e aliviada para o celular que está sobre a mesa com a tela virada para ela, sem conteúdo visível na tela. Colegas desfocados ao fundo, luz natural.',
    corpo: `
<p>Você fez tudo certo. Anotou, colocou o horário, confiou no celular. Horas depois, encontra a notificação ali, quietinha, avisando de algo que já passou. O aparelho estava no silencioso.</p>
<p>Não foi falta de atenção. Você só usou o tipo de aviso errado pra algo que não podia passar. O que resolve é um <strong>alarme que toca no silencioso</strong>.</p>

<h2>Por que a notificação não toca</h2>
<p>No Android, cada tipo de som tem o próprio volume. A notificação obedece ao modo do celular: com som ela toca, no vibrar ela vibra, no silencioso ela só aparece. Já o alarme usa um volume separado, o mesmo do despertador. Por isso o despertador te acorda mesmo com o celular mudo.</p>

<h2>Notificação ou alarme: qual usar?</h2>
<ul>
  <li><strong>Notificação</strong> serve pro que pode esperar: comprar pão, responder um e-mail, separar um documento.</li>
  <li><strong>Alarme</strong> serve pro que tem hora: consulta, remédio, buscar o filho, entrar numa reunião, tirar a panela do fogo.</li>
</ul>
<p>Se tudo tocar como alarme, em uma semana você desliga sem ler. Guarde o barulho pro que importa.</p>

<h2>Três coisas pra conferir no celular</h2>
<ol>
  <li><strong>Volume do alarme.</strong> Ele é separado do volume de toque. Se estiver no zero, nenhum alarme faz som.</li>
  <li><strong>Não perturbe.</strong> O padrão é deixar alarmes passarem. Se você mudou isso, libere "Alarmes".</li>
  <li><strong>Economia de bateria.</strong> Ela pode atrasar avisos. Deixe o app de tarefas sem restrição.</li>
</ol>

<h2>No BeepDo</h2>
<ul>
  <li>O <strong>modo alarme</strong> (Premium) toca como despertador e abre em tela cheia, mesmo no silencioso, com botões de Adiar e Concluir.</li>
  <li>No plano grátis, o lembrete chega como notificação e segue o som ou a vibração do celular.</li>
  <li>Em Configurações, Alarmes e notificações, ligue <strong>Escolher ao criar a tarefa</strong> pra decidir caso a caso entre notificação e alarme.</li>
  <li>Toque em <strong>Testar alarme</strong> antes de confiar nele pra algo importante.</li>
</ul>
<p>Se o problema é esquecer mesmo com aviso, veja <a href="/blog/nunca-mais-esquecer-tarefas">o método dos 3 avisos</a>.</p>
<blockquote>Lembrete bom não é o que aparece. É o que chega até você.</blockquote>
`,
  },
  {
    slug: 'trabalhar-a-noite-organizar-rotina',
    titulo: 'Trabalhar à noite: como organizar a rotina, o sono e os compromissos',
    resumo: 'Quem trabalha à noite vive na contramão do relógio. Veja como proteger o sono, encaixar compromissos e manter a rotina de pé.',
    data: '2026-12-29', hora: '08:40', categoria: 'Dicas do app', leitura: 4,
    capa: { emoji: '🌙', de: '#2B2F77', para: '#6D4AE0' },
    palavrasChave: ['trabalhar à noite', 'rotina de quem trabalha à noite', 'turno da noite', 'trabalho noturno'],
    imagemPrompt: 'Um homem brasileiro de uns 35 anos chegando em casa de manhã cedo depois do turno da noite, de roupa de trabalho simples sem marca, fechando a cortina do quarto para dormir, expressão cansada mas serena. Luz da manhã entrando pela fresta, quarto simples.',
    corpo: `
<p>São sete da manhã. A rua está acordando, o vizinho liga o carro, e você só quer fechar a cortina. Aí o celular toca: é a entrega, é o banco, é alguém que "achou que você já estava de pé".</p>
<p><strong>Trabalhar à noite</strong> não é só trocar o horário. É viver num mundo que marca tudo pro seu horário de dormir. E é por isso que improvisar custa tão caro.</p>

<h2>Trate o sono como compromisso</h2>
<p>Quem dorme à noite não precisa defender o sono, porque ninguém liga às três da manhã. Você precisa. Dê ao seu descanso uma hora de começar e uma de terminar, e conte isso pra quem mora com você.</p>
<p>Deixe o quarto escuro, avise a família e silencie as notificações. Se mesmo assim o sono ruim virar regra, converse com um médico. Não é frescura.</p>

<h2>Monte o dia a partir da saída do turno</h2>
<p>"Vou resolver de manhã" não funciona quando a manhã é o seu fim de noite. Pense em blocos:</p>
<ol>
  <li><strong>Ao sair:</strong> só o que é rápido e fica no caminho, como padaria ou farmácia.</li>
  <li><strong>Ao acordar:</strong> uma coisa importante, antes de o resto do mundo te puxar.</li>
  <li><strong>Antes do turno:</strong> refeição, bolsa, uniforme. Sem decidir nada na pressa.</li>
</ol>

<h2>Cuidado com a data que muda no meio do turno</h2>
<p>Uma tarefa pra "terça à 1h da manhã" acontece no turno que começou na segunda. Muita gente perde compromisso por causa disso. Ao anotar, pense no dia do calendário, não no dia do plantão.</p>

<h2>Guarde uma folga pra você</h2>
<p>É tentador usar toda folga pra compensar o que ficou pra trás. Mas quem só trabalha, dorme e resolve pendência perde o motivo de estar fazendo tudo isso. Escolha um horário da semana que seja seu e não negocie.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Cadastre o seu turno em <strong>Minha escala</strong> e veja as próximas folgas antes de marcar qualquer compromisso.</li>
  <li>Crie uma tarefa que se repete pra preparar a bolsa e a comida, com aviso uma hora antes de sair.</li>
  <li>Use o <strong>Meu dia</strong> pra ver num só lugar o que cabe entre acordar e o próximo turno.</li>
</ul>
<p>Seu horário muda toda semana? Leia também <a href="/blog/rotina-de-quem-trabalha-por-turno">a rotina de quem trabalha por turno</a>.</p>
<blockquote>Seu dia começa em outra hora. Isso não faz dele um dia menor.</blockquote>
`,
  },
  {
    slug: 'lembrete-para-tomar-remedio-na-hora',
    titulo: 'Lembrete para tomar remédio: como não esquecer nem tomar duas vezes',
    resumo: 'Tomei ou não tomei? Veja como criar um lembrete para tomar remédio na hora certa, marcar cada dose e perceber antes de a caixa acabar.',
    data: '2026-12-29', hora: '08:50', categoria: 'Dicas do app', leitura: 3,
    capa: { emoji: '💊', de: '#2E9E8F', para: '#5BBF8A' },
    palavrasChave: ['lembrete para tomar remédio', 'horário de remédio', 'app para lembrar remédio', 'esquecer remédio'],
    imagemPrompt: 'Uma senhora brasileira de uns 65 anos na cozinha de casa pela manhã, segurando um copo de água ao lado de um porta-comprimidos simples sem texto, com a filha adulta sorrindo ao lado. Luz natural, cozinha aconchegante e comum.',
    corpo: `
<p>Você para em frente à caixa e trava: "eu já tomei hoje?". Você lembra do copo de água, mas não sabe se foi agora há pouco ou ontem. Essa dúvida é mais comum do que parece, principalmente quando o remédio já virou hábito.</p>
<p>Um bom <strong>lembrete para tomar remédio</strong> resolve duas coisas: avisar na hora e registrar que você tomou.</p>

<h2>Por que a memória falha justo aqui</h2>
<p>Quando um gesto se repete todo dia, o cérebro para de guardar cada vez. Os dias se misturam. Por isso confiar na lembrança funciona mal até pra quem é organizado. O que funciona é marcar na hora.</p>

<h2>Como montar um lembrete que dá certo</h2>
<ol>
  <li><strong>Copie os horários da receita.</strong> Não tente ajustar de cabeça.</li>
  <li><strong>Cole a dose em algo que você já faz,</strong> como o café ou escovar os dentes, se a receita permitir.</li>
  <li><strong>Marque logo depois de tomar.</strong> Nunca antes, nem "daqui a pouco".</li>
  <li><strong>Olhe quantos comprimidos restam</strong> e compre antes do último dia.</li>
</ol>

<h2>E se eu esquecer uma dose?</h2>
<p>Não tome em dobro pra compensar por conta própria. A orientação muda de um remédio pra outro. Veja a bula e fale com o médico ou o farmacêutico.</p>

<h2>Cuidando do remédio de outra pessoa</h2>
<p>Se você cuida de pai, mãe ou filho, crie um lembrete pra cada remédio, com o nome da pessoa no título. Parece detalhe, mas evita confusão num dia corrido.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Em <strong>Rotinas</strong>, crie um remédio com a dose, de quanto em quanto tempo e por quantos dias. O app calcula os horários e avisa. O plano grátis inclui até 3 rotinas.</li>
  <li>Marque a dose pelo próprio lembrete. Depois, é só abrir pra saber se já tomou.</li>
  <li>Informe quantos comprimidos tem. Cada dose marcada desconta do estoque, e o app avisa quando estiver acabando.</li>
</ul>
<p>O BeepDo ajuda a lembrar, mas não substitui a orientação do seu médico.</p>
<p>Seu celular vive no mudo? Veja <a href="/blog/alarme-que-toca-no-silencioso">como ter um alarme que toca no silencioso</a>.</p>
<blockquote>Cuidar de si também é parar de depender da memória.</blockquote>
`,
  },
  {
    slug: 'quando-o-dia-desanda-como-recomecar',
    titulo: 'Quando o dia desanda: como recomeçar às 3 da tarde sem jogar a semana fora',
    resumo: 'Imprevisto de manhã, plano todo atrasado e a vontade de desistir do dia. Veja como recomeçar no meio da tarde e salvar o que ainda dá.',
    data: '2026-12-20',
    hora: '14:10',
    categoria: 'Resiliência',
    leitura: 4,
    capa: { emoji: '🔄', de: '#6D4AE0', para: '#3B6FE0' },
    imagemPrompt: 'Uma mulher de uns 35 anos sentada à mesa da cozinha no meio da tarde, com uma caneca de café e um caderno aberto, respirando fundo e olhando para o caderno com expressão calma de quem decide recomeçar. Luz de tarde entrando pela janela, cozinha simples brasileira, um pouco de bagunça ao fundo.',
    corpo: `
<p>O dia começou com o ônibus atrasado. Depois veio uma reunião que não estava na agenda, um problema que ninguém previu e, quando você olhou o relógio, já eram três da tarde. A lista do dia está intacta. A tentação é clara: "hoje já era, amanhã eu começo direito".</p>
<p>O problema é que "amanhã eu começo direito" empurra tudo para um dia que já tinha as próprias tarefas. Um dia perdido vira uma semana apertada.</p>

<h2>Recomeçar não é recuperar tudo</h2>
<p>O erro mais comum é tentar fazer em três horas o que estava planejado para oito. Não cabe, e a frustração de não caber faz a pessoa largar de vez. Recomeçar no meio da tarde é outra coisa: é escolher o que ainda vale a pena salvar.</p>

<h2>O recomeço em 10 minutos</h2>
<h3>1. Pare e respire (1 minuto)</h3>
<p>Parece bobagem, mas decidir no meio da correria quase sempre dá errado. Um minuto parado já muda a qualidade da escolha.</p>
<h3>2. Olhe a lista e marque só uma coisa (4 minutos)</h3>
<p>Qual tarefa, se ficar pronta hoje, faz o resto da semana andar? Essa é a única obrigatória da tarde. O resto é bônus.</p>
<h3>3. Mude a data do que não cabe (3 minutos)</h3>
<p>Em vez de deixar as outras tarefas "atrasadas" encarando você, dê a cada uma uma data nova e realista. Tarefa com data não pesa igual tarefa atrasada.</p>
<h3>4. Comece pela parte mais fácil da tarefa escolhida (2 minutos)</h3>
<p>Abrir o arquivo, mandar a primeira mensagem, separar o material. O movimento puxa o resto.</p>

<h2>O dia ruim não define a semana</h2>
<p>Resiliência na rotina não é ter dias perfeitos. É conseguir voltar para o trilho sem precisar esperar a segunda-feira. Quem aprende a recomeçar às três da tarde perde menos dias inteiros.</p>

<h2>No BeepDo</h2>
<ul>
  <li>No <strong>Mural de Pendências</strong>, veja em um lugar só o que atrasou e mude a data de várias tarefas de uma vez.</li>
  <li>Use o <strong>Meu dia</strong> para ver o que ainda cabe no horário que sobrou.</li>
  <li>Coloque um alarme na tarefa escolhida para não deixar ela escapar no fim do dia.</li>
</ul>
<blockquote>O dia não precisa ser salvo inteiro. Basta salvar a parte que importa.</blockquote>
`,
  },
  {
    slug: 'cansaco-de-fim-de-ano-fechar-dezembro',
    titulo: 'Cansaço de fim de ano: como fechar dezembro sem chegar se arrastando',
    resumo: 'Entregas acumuladas, confraternizações, compras e o corpo pedindo férias. Um jeito simples de organizar dezembro e chegar inteiro em janeiro.',
    data: '2026-12-20',
    hora: '14:00',
    categoria: 'Rotina',
    leitura: 5,
    capa: { emoji: '🎄', de: '#2E8B57', para: '#3B6FE0' },
    imagemPrompt: 'Um homem de uns 40 anos no fim do dia de trabalho, sentado no sofá da sala ainda de roupa de trabalho, com a cabeça encostada e os olhos fechados por um instante, uma pequena árvore de Natal acesa ao fundo e sacolas de compras no chão. Luz quente de abajur, sala simples brasileira à noite.',
    corpo: `
<p>Dezembro tem um jeito próprio de apertar. O trabalho quer fechar tudo antes do recesso, a família quer marcar encontros, as compras de fim de ano se acumulam e, no meio disso, o cansaço do ano inteiro resolve aparecer de uma vez.</p>
<p>Não dá para tirar tudo isso do mês. Mas dá para parar de carregar tudo na cabeça ao mesmo tempo.</p>

<h2>1. Separe o que fecha agora do que pode virar janeiro</h2>
<p>Nem tudo precisa estar pronto até o dia 31. Faça uma lista do que está pendente e divida em duas: o que realmente precisa fechar em dezembro e o que pode começar o ano. A segunda lista costuma ser maior do que parece, e isso alivia muito.</p>

<h2>2. Coloque os compromissos sociais na agenda, não só na memória</h2>
<p>Amigo secreto, confraternização da empresa, ceia na casa de alguém, presente que precisa ser comprado. Quando isso fica só na cabeça, vira aquela sensação de que você está esquecendo alguma coisa o tempo todo.</p>

<h2>3. Proteja pelo menos um momento sem compromisso por semana</h2>
<p>Parece contraditório no mês mais cheio do ano, mas é justamente por isso. Uma noite livre por semana segura mais o ritmo do que tentar dar conta de tudo sem pausa.</p>

<h2>4. Não deixe as rotinas básicas caírem</h2>
<p>Beber água, tomar o remédio na hora certa, dormir um pouco melhor. São as primeiras coisas que somem quando a agenda aperta, e são as que mais fazem falta quando somem.</p>

<h2>5. Faça uma lista de "começar em janeiro"</h2>
<p>Ideias, projetos e mudanças que você quer fazer no ano novo merecem um lugar só delas. Assim elas param de disputar espaço com as entregas de dezembro.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Crie um projeto <strong>"Fechar 2026"</strong> com o que precisa ficar pronto este mês e outro <strong>"Começar em janeiro"</strong> para o resto.</li>
  <li>Coloque alarme nas confraternizações e nas compras com data certa.</li>
  <li>Use as <strong>Rotinas</strong> para lembrar de água e remédio mesmo nos dias mais corridos.</li>
</ul>
<blockquote>Dezembro não precisa ser leve. Só precisa caber.</blockquote>
`,
  },
  {
    slug: 'resiliencia-no-trabalho-nao-e-aguentar-tudo',
    titulo: 'Resiliência no trabalho não é aguentar tudo calado',
    resumo: 'Ser resiliente não é engolir sobrecarga até explodir. É saber se recuperar, ajustar o ritmo e pedir ajuda na hora certa. Entenda a diferença.',
    data: '2026-12-20',
    hora: '13:50',
    categoria: 'Resiliência',
    leitura: 5,
    capa: { emoji: '🌱', de: '#2E8B57', para: '#6D4AE0' },
    imagemPrompt: 'Uma supervisora de uns 40 anos numa sala de reunião simples de uma empresa brasileira, sentada com postura tranquila, olhando a pauta impressa com atenção enquanto dois colegas conversam ao fundo, desfocados. Expressão serena e firme. Luz natural de janela, ambiente de trabalho real.',
    corpo: `
<p>"Fulano é resiliente, aguenta qualquer pressão." Parece elogio, mas muitas vezes descreve alguém que está segurando mais do que devia, sem falar nada, até o dia em que não segura mais.</p>
<p>Resiliência de verdade é outra coisa. Não é a capacidade de aguentar tudo. É a capacidade de voltar ao normal depois de um período difícil, e de perceber a tempo quando o difícil está virando permanente.</p>

<h2>O que resiliência não é</h2>
<ul>
  <li><strong>Não é dizer sim para tudo.</strong> Quem aceita qualquer demanda não está sendo forte, está adiando um problema.</li>
  <li><strong>Não é esconder o cansaço.</strong> Fingir que está tudo bem impede que alguém ajude enquanto ainda dá tempo.</li>
  <li><strong>Não é nunca errar.</strong> Errar e corrigir rápido é muito mais resiliente do que travar com medo de errar.</li>
</ul>

<h2>O que resiliência é</h2>
<h3>Saber o próprio limite</h3>
<p>Perceber quando a semana está pesada demais e reorganizar antes de chegar no esgotamento. Isso inclui renegociar prazos com antecedência, e não no dia da entrega.</p>
<h3>Ter rotinas que seguram o básico</h3>
<p>Nos períodos difíceis, quem tem uma rotina mínima (dormir, comer, pausas, lista do dia) se recupera mais rápido. A rotina funciona como um chão firme quando o resto balança.</p>
<h3>Separar o urgente do importante</h3>
<p>Sob pressão, tudo parece urgente. Resiliência também é parar um minuto para separar o que precisa ser feito agora do que só está fazendo barulho.</p>
<h3>Pedir ajuda sem culpa</h3>
<p>Dividir uma demanda com o colega ou avisar o gestor de que não vai dar conta não é fraqueza. É o que evita que um problema pequeno vire um problema grande.</p>

<h2>Para quem lidera</h2>
<p>Se você coordena uma equipe, vale olhar com cuidado para quem "aguenta tudo". Muitas vezes é a pessoa mais perto do limite. Conversar antes evita perder alguém bom por cansaço.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Use a <strong>Matriz de prioridades</strong> para separar o urgente do importante quando tudo parece pegar fogo.</li>
  <li>Monte uma rotina mínima de pausas e água nas <strong>Rotinas</strong>.</li>
  <li>Quando precisar renegociar um prazo, mude a data da tarefa na hora e coloque um lembrete para avisar quem precisa saber.</li>
</ul>
<blockquote>Ser resiliente é dobrar sem quebrar, e não carregar o peso sozinho até quebrar.</blockquote>
`,
  },
  {
    slug: 'volta-das-ferias-primeira-semana',
    titulo: 'Volta das férias: como não se afogar na primeira semana',
    resumo: 'E-mails acumulados, pendências esquecidas e a cabeça ainda no descanso. Um roteiro simples para voltar ao trabalho sem perder o que as férias trouxeram.',
    data: '2026-12-20',
    hora: '13:40',
    categoria: 'Trabalho',
    leitura: 4,
    capa: { emoji: '🧳', de: '#2E86E0', para: '#6D4AE0' },
    imagemPrompt: 'Um homem de uns 35 anos chegando de manhã cedo a um escritório simples, pendurando a mochila na cadeira e olhando a mesa com um leve sorriso tranquilo, com uma caneca de café na mão. Luz da manhã entrando pela janela, poucas pessoas ao fundo, ambiente de trabalho brasileiro real.',
    corpo: `
<p>As férias acabaram, e a volta costuma ser em alta velocidade: centenas de mensagens, pendências que ficaram pela metade e todo mundo querendo falar com você no primeiro dia. Em dois dias, parece que o descanso nem aconteceu.</p>
<p>Dá para voltar de outro jeito. O segredo é não tentar resolver tudo no primeiro dia.</p>

<h2>Antes de sair (se ainda der tempo)</h2>
<p>Se você ainda vai tirar férias, reserve meia hora no último dia para anotar onde parou cada coisa e o que precisa ser feito na volta. É um presente para você mesmo daqui a algumas semanas.</p>

<h2>O primeiro dia: só reconhecimento</h2>
<p>Não marque entregas para o primeiro dia. Use a manhã para entender o que mudou: leia os resumos, converse com quem ficou, veja o que está pegando fogo de verdade. Responder tudo de uma vez só aumenta a sensação de afogamento.</p>

<h2>Faça a triagem das mensagens</h2>
<ul>
  <li><strong>Já resolvido:</strong> muita coisa se resolveu sem você. Arquive sem culpa.</li>
  <li><strong>Precisa de ação:</strong> vire tarefa com data, em vez de deixar na caixa de entrada.</li>
  <li><strong>Só para saber:</strong> leia rápido e siga em frente.</li>
</ul>

<h2>Monte a semana com folga</h2>
<p>Distribua as pendências ao longo da semana, deixando espaço para o que ainda vai aparecer. A primeira semana sempre traz surpresas, e é melhor ter espaço para elas do que estourar a agenda na quarta-feira.</p>

<h2>Guarde uma coisa das férias</h2>
<p>Pode ser dormir um pouco mais cedo, caminhar no fim do dia ou almoçar longe da mesa. Levar um hábito do descanso para a rotina ajuda a não perder tudo o que as férias trouxeram.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Antes de sair, crie um projeto <strong>"Volta das férias"</strong> com tudo o que ficou pendente.</li>
  <li>Na volta, transforme as mensagens que pedem ação em tarefas com data, sem deixar nada só na memória.</li>
  <li>Use o <strong>Meu dia</strong> para ver quanto ainda cabe em cada dia da semana.</li>
</ul>
<blockquote>A volta das férias não precisa ser uma corrida. Pode ser uma retomada.</blockquote>
`,
  },
  {
    slug: 'quando-tudo-parece-urgente',
    titulo: 'Quando tudo parece urgente: como decidir o que fazer primeiro',
    resumo: 'Cinco pessoas pedindo coisas "para ontem" e uma lista que não para de crescer. Um método simples para escolher a ordem sem travar.',
    data: '2026-12-20',
    hora: '13:30',
    categoria: 'Trabalho',
    leitura: 5,
    capa: { emoji: '🚦', de: '#E0662E', para: '#3B6FE0' },
    imagemPrompt: 'Um supervisor de uns 45 anos numa fábrica de bebidas brasileira, usando uniforme e óculos de proteção, em pé ao lado de uma bancada, anotando prioridades numa prancheta com expressão concentrada enquanto um colega se aproxima ao fundo. Ambiente industrial real com tubulações e tanques desfocados, luz natural.',
    corpo: `
<p>O telefone toca, chega mensagem no grupo, alguém passa na sua mesa e o e-mail tem três pedidos marcados como "urgente". Tudo é para agora. Quando tudo é urgente, a tendência é fazer o que grita mais alto, e não o que importa mais.</p>

<h2>Urgente não é o mesmo que importante</h2>
<p><strong>Urgente</strong> é o que tem prazo curto ou alguém cobrando. <strong>Importante</strong> é o que tem impacto de verdade no resultado, na segurança, na equipe ou no cliente. Uma coisa pode ser as duas, só uma ou nenhuma.</p>

<h2>O método das quatro caixas</h2>
<ol>
  <li><strong>Urgente e importante:</strong> faça agora. Problema que para a produção, cliente esperando, risco de segurança.</li>
  <li><strong>Importante, mas não urgente:</strong> agende. Planejamento, treinamento, melhoria de processo. É aqui que se evita o urgente de amanhã.</li>
  <li><strong>Urgente, mas não importante:</strong> delegue ou resolva rápido. Muita coisa que chega com pressa pode ser feita por outra pessoa.</li>
  <li><strong>Nem urgente, nem importante:</strong> corte ou deixe para depois, sem culpa.</li>
</ol>

<h2>Na prática, em 5 minutos</h2>
<p>Quando a pressão subir, pare e escreva tudo o que está pendente. Coloque cada item em uma das quatro caixas. Comece pela primeira e só passe para a próxima quando ela estiver vazia ou encaminhada.</p>

<h2>Responda quem está esperando</h2>
<p>Parte da ansiedade de quem pede vem de não saber quando vai ser atendido. Um retorno simples, como "vejo isso às 15h", tira a pressão da conversa e te dá tempo para fazer na ordem certa.</p>

<h2>Proteja a caixa 2</h2>
<p>O segredo de quem tem menos urgência é cuidar bem do importante que ainda não é urgente. Reserve um horário fixo na semana para isso, como se fosse uma reunião.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Use a <strong>Matriz de prioridades</strong> para arrastar as tarefas para as quatro caixas.</li>
  <li>Defina prioridade alta só no que é realmente da caixa 1.</li>
  <li>Crie uma tarefa recorrente semanal para o trabalho importante que não pode ficar sempre para depois.</li>
</ul>
<blockquote>Quem só apaga incêndio nunca tem tempo de tirar o que pega fogo do caminho.</blockquote>
`,
  },
  {
    slug: 'pequenas-rotinas-que-seguram-o-dia',
    titulo: 'Pequenas rotinas que seguram o dia: água, remédio e pausas',
    resumo: 'Os hábitos mais simples são os primeiros a sumir quando a agenda aperta. Veja como manter o básico funcionando sem depender da memória.',
    data: '2026-12-20',
    hora: '13:20',
    categoria: 'Rotina',
    leitura: 4,
    capa: { emoji: '💧', de: '#2E86E0', para: '#2E8B57' },
    imagemPrompt: 'Uma senhora de uns 60 anos em casa de manhã, em pé na cozinha, segurando um copo de água e uma pequena caixa organizadora de comprimidos, com expressão tranquila. Luz da manhã entrando pela janela, cozinha brasileira simples e arrumada, uma planta no parapeito.',
    corpo: `
<p>Ninguém esquece de propósito de beber água ou de tomar o remédio. Acontece porque o dia enche, a cabeça vai para outras coisas e o básico fica para depois. No fim do dia, a garrafa está cheia e o comprimido continua na caixinha.</p>
<p>Essas pequenas rotinas parecem detalhe, mas são elas que seguram o resto. Com sono ruim, sem água e sem pausa, qualquer tarefa fica mais pesada.</p>

<h2>Por que o básico some primeiro</h2>
<p>Tarefas grandes têm prazo, cobrança e alguém esperando. Beber água não tem ninguém cobrando. Por isso, quando a agenda aperta, é a primeira coisa que perde espaço. A solução não é força de vontade, é tirar isso da memória.</p>

<h2>Três rotinas que fazem diferença</h2>
<h3>Água</h3>
<p>Em vez de uma meta vaga, divida o dia em momentos: ao acordar, no meio da manhã, no almoço, no meio da tarde e à noite. Um lembrete em cada um resolve mais do que uma garrafa enorme esquecida na mesa.</p>
<h3>Remédio</h3>
<p>Remédio com horário não pode depender de "quando eu lembrar". Lembrete na hora certa, com opção de adiar alguns minutos se estiver ocupado, evita tanto o esquecimento quanto a dose dobrada por dúvida.</p>
<h3>Pausas</h3>
<p>Uma pausa de cinco minutos a cada uma ou duas horas para levantar, esticar o corpo e olhar para longe da tela. Parece perda de tempo, mas a cabeça volta mais descansada.</p>

<h2>Comece pequeno</h2>
<p>Não tente criar cinco hábitos de uma vez. Escolha um, deixe ele funcionar por duas semanas e só então acrescente outro. Rotina que dura é rotina que cabe no seu dia real.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Nas <strong>Rotinas</strong>, crie a de água com os horários que fazem sentido para você e registre cada copo com um toque.</li>
  <li>A rotina de <strong>remédio</strong> lembra na hora certa e permite adiar alguns minutos sem perder o controle.</li>
  <li>Para pausas no trabalho, use uma tarefa recorrente com lembrete durante o expediente.</li>
</ul>
<blockquote>O básico bem feito todos os dias vale mais do que a grande mudança que dura uma semana.</blockquote>
`,
  },
  {
    slug: 'organizar-a-semana-no-domingo',
    titulo: 'Domingo à noite: 15 minutos para organizar a semana inteira',
    resumo: 'Uma revisão rápida no domingo evita a sensação de começar a segunda correndo atrás. Veja o roteiro de 15 minutos para planejar a semana.',
    data: '2026-09-26',
    categoria: 'Rotina',
    leitura: 4,
    capa: { emoji: '🗓️', de: '#6D4AE0', para: '#3B6FE0' },
    corpo: `
<p>Tem gente que chega na segunda-feira já sentindo que está atrasada. Não porque a semana começou mal, mas porque ela começou sem mapa. Quinze minutos no domingo à noite resolvem boa parte disso.</p>

<h2>O roteiro dos 15 minutos</h2>
<h3>1. Olhe para trás (3 minutos)</h3>
<p>O que ficou pendente da semana passada? Conclua o que já foi feito e não foi marcado, e decida o destino do resto: nova data, outra pessoa ou lixeira.</p>
<h3>2. Veja os compromissos fixos (3 minutos)</h3>
<p>Reuniões, consultas, aulas, aniversários, contas que vencem. Tudo o que tem dia e hora marcados entra primeiro, com alarme quando precisar.</p>
<h3>3. Escolha as 3 metas da semana (4 minutos)</h3>
<p>Se a semana só permitisse três entregas, quais seriam? Distribua essas três ao longo dos dias, em vez de deixar todas para sexta.</p>
<h3>4. Prepare a segunda-feira (5 minutos)</h3>
<p>Defina as primeiras tarefas de segunda, de manhã. Começar a semana sabendo exatamente o que fazer primeiro tira muito da ansiedade de domingo à noite.</p>

<h2>Por que funciona</h2>
<p>Planejar a semana transforma uma pilha de preocupações soltas em um calendário. Você para de pensar "tenho muita coisa" e passa a pensar "terça eu faço isso, quinta aquilo". A cabeça descansa melhor quando sabe que tudo tem lugar.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Crie uma tarefa recorrente <strong>"Planejar a semana"</strong> todo domingo, às 20h, com alarme. O hábito vira automático.</li>
  <li>No <strong>Mural de Pendências</strong>, veja em um lugar só o que atrasou, o que é de hoje e o que vem depois.</li>
  <li>Arraste o que não coube para outro dia, em um toque.</li>
</ul>
<blockquote>Uma semana planejada não fica menos cheia. Fica menos confusa.</blockquote>
`,
  },
  {
    slug: 'trabalho-e-vida-pessoal-na-mesma-lista',
    titulo: 'Trabalho e vida pessoal na mesma lista: como separar sem se perder',
    resumo: 'Relatório, mercado, reunião e consulta do filho disputam o mesmo espaço na cabeça. Veja como organizar tudo junto, mas sem misturar.',
    data: '2026-09-26',
    categoria: 'Rotina',
    leitura: 4,
    capa: { emoji: '⚖️', de: '#1F9D63', para: '#6D4AE0' },
    corpo: `
<p>A vida não se divide em dois celulares. As tarefas do trabalho e as de casa chegam ao mesmo tempo: você está fechando uma planilha e lembra que o gás está acabando; está no mercado e chega uma mensagem do chefe. Ter duas listas separadas parece organizado, mas costuma virar duas listas esquecidas.</p>

<h2>Uma lista, várias áreas</h2>
<p>O que funciona melhor para a maioria das pessoas é ter <strong>um lugar só</strong>, dividido por áreas. Assim você vê o dia inteiro de uma vez, mas sabe de onde cada coisa vem.</p>
<ul>
  <li><strong>Trabalho:</strong> entregas, reuniões, retornos.</li>
  <li><strong>Casa:</strong> contas, compras, manutenção.</li>
  <li><strong>Família:</strong> escola, consultas, aniversários.</li>
  <li><strong>Pessoal:</strong> estudo, treino, projetos seus.</li>
</ul>

<h2>Três regras que evitam a bagunça</h2>
<ol>
  <li><strong>Horário realista para cada área.</strong> Tarefa de casa com horário no meio do expediente tende a ficar para depois. Coloque onde você realmente consegue fazer.</li>
  <li><strong>Fim do expediente é fim da lista do trabalho.</strong> O que sobrou vai para amanhã, com data. Não fica "rodando" na cabeça à noite.</li>
  <li><strong>Revise tudo junto, uma vez por dia.</strong> Dois minutos de manhã para ver o dia inteiro, trabalho e casa.</li>
</ol>

<h2>No BeepDo</h2>
<ul>
  <li>Crie um <strong>projeto para cada área</strong>, com ícone e cor próprios. As tarefas mostram de qual projeto vieram.</li>
  <li>O <strong>Dashboard</strong> mostra o dia completo; o projeto mostra só aquela área quando você quer foco.</li>
  <li>Use o <strong>widget</strong> na tela inicial para ver o que vem a seguir, seja do trabalho ou de casa.</li>
</ul>
<blockquote>Separar por áreas não é dividir a vida em duas. É saber onde cada coisa mora.</blockquote>
`,
  },
  {
    slug: 'whatsapp-do-trabalho-fora-do-horario',
    titulo: 'WhatsApp do trabalho fora do horário: como não perder pedidos (nem a sua noite)',
    resumo: 'O pedido chega às 22h pelo WhatsApp e some no meio das conversas. Veja como registrar sem virar refém da mensagem e sem deixar nada escapar.',
    data: '2026-09-26',
    categoria: 'Trabalho',
    leitura: 5,
    capa: { emoji: '💬', de: '#1F9D63', para: '#3DB8A8' },
    corpo: `
<p>O WhatsApp virou canal oficial de trabalho em muitas empresas. É rápido e prático, mas tem dois efeitos colaterais: os pedidos chegam a qualquer hora e se perdem facilmente no meio de grupos, áudios e figurinhas. Quantas vezes um "me manda aquilo amanhã" ficou enterrado na conversa?</p>

<h2>O problema não é a mensagem, é onde ela fica</h2>
<p>Conversa não é lista de tarefas. Ela rola, some para baixo e mistura assuntos. Se o pedido ficar só no WhatsApp, você depende de lembrar de voltar lá, no momento certo, e achar a mensagem.</p>

<h2>Um jeito simples de lidar</h2>
<ol>
  <li><strong>Transforme em tarefa na hora.</strong> Leu um pedido? Anote em segundos, com a data em que vai fazer. Não precisa resolver agora, só registrar.</li>
  <li><strong>Responda com prazo.</strong> "Anotado, te retorno amanhã às 10h" é melhor do que um "ok" solto. Você alinha a expectativa e se compromete com uma data possível.</li>
  <li><strong>Fora do horário, registre e desligue.</strong> Chegou às 22h? Anote para o dia seguinte e deixe o celular de lado. A tarefa já está segura, não precisa ficar pensando nela.</li>
  <li><strong>Revise antes de começar o dia.</strong> O que foi anotado na noite anterior aparece na sua lista de manhã, junto com o resto.</li>
</ol>

<h2>No BeepDo</h2>
<ul>
  <li>Toque no <strong>+</strong> e anote o pedido com data e horário em poucos segundos.</li>
  <li>Coloque um <strong>alarme</strong> para o horário do retorno que você prometeu.</li>
  <li>De manhã, o <strong>Dashboard</strong> mostra tudo o que chegou fora do horário, pronto para ser feito.</li>
</ul>
<blockquote>Registrar é o que permite desligar. O que está anotado não precisa ficar na cabeça.</blockquote>
<p>Se as mensagens fora do horário forem frequentes, vale conversar com a equipe sobre combinados de horário. Organização pessoal ajuda, mas limites claros ajudam todo mundo.</p>
`,
  },
  {
    slug: 'como-dizer-nao-sem-culpa-no-trabalho',
    titulo: 'Como dizer "não" (ou "agora não") sem culpa no trabalho',
    resumo: 'Aceitar tudo parece colaborativo, até os prazos começarem a estourar. Veja como negociar prioridades com respeito e proteger o que já foi prometido.',
    data: '2026-09-26',
    categoria: 'Trabalho',
    leitura: 5,
    capa: { emoji: '✋', de: '#E0564A', para: '#E05AA8' },
    corpo: `
<p>"Consegue ver isso pra mim rapidinho?" A resposta automática de muita gente é sim. O problema é que cada sim é um pedaço do seu tempo que sai de outro lugar, e esse outro lugar costuma ser um prazo que você já tinha assumido.</p>

<h2>Dizer não é proteger um sim</h2>
<p>Quando você aceita algo novo sem olhar a lista, está, sem perceber, dizendo "não" para alguma coisa que já estava lá. A diferença é que esse "não" aparece depois, em forma de atraso. Ser claro na hora é mais honesto com todo mundo.</p>

<h2>Frases que ajudam</h2>
<ul>
  <li><strong>"Consigo sim, mas só na quinta. Serve?"</strong>: você aceita, mas com uma data que cabe.</li>
  <li><strong>"Hoje estou com X e Y. Qual desses pode esperar para eu pegar o seu?"</strong>: você devolve a decisão de prioridade para quem pediu.</li>
  <li><strong>"Não consigo agora, mas posso te indicar quem sabe."</strong>: você ajuda sem assumir.</li>
  <li><strong>"Me manda por escrito que eu te dou um prazo."</strong>: você ganha tempo para olhar a lista antes de responder.</li>
</ul>

<h2>Olhe a lista antes de responder</h2>
<p>Fica muito mais fácil negociar quando você sabe exatamente o que já tem na semana. "Estou cheio" é vago. "Tenho três entregas até quinta" é concreto e costuma ser bem recebido.</p>

<h2>No BeepDo</h2>
<ul>
  <li>Abra o <strong>Mural de Pendências</strong> antes de aceitar algo novo e veja quanto já tem para hoje e para os próximos dias.</li>
  <li>Se aceitar, anote na hora com a data combinada e, se precisar, um <strong>aviso antecipado</strong>.</li>
  <li>Se algo precisar sair da frente, <strong>arraste para outro dia</strong> e avise quem estiver esperando.</li>
</ul>
<blockquote>Um "agora não" bem explicado vale mais do que um "sim" que atrasa.</blockquote>
`,
  },
  {
    slug: 'rotina-de-quem-trabalha-por-turno',
    titulo: 'Rotina de quem trabalha por turno: como se organizar quando cada semana é diferente',
    resumo: 'Folga no meio da semana, turno da noite, escala que muda. Veja como organizar contas, compromissos e descanso quando a rotina não é de segunda a sexta.',
    data: '2026-09-26',
    categoria: 'Rotina',
    leitura: 5,
    capa: { emoji: '🌙', de: '#3B3F8F', para: '#6D4AE0' },
    corpo: `
<p>Indústria, saúde, segurança, comércio, transporte: muita gente trabalha em escala, turno ou revezamento. Nessa rotina, "segunda-feira" nem sempre é dia de trabalho, e o sábado pode ser o dia mais cheio. Os métodos de organização pensados para o horário comercial nem sempre encaixam.</p>

<h2>O desafio</h2>
<ul>
  <li>O horário de acordar e dormir muda de semana para semana.</li>
  <li>Compromissos pessoais (banco, médico, escola) funcionam no horário comercial, que às vezes é o seu horário de descanso.</li>
  <li>É fácil perder a noção do dia da semana, e com ela, os prazos.</li>
</ul>

<h2>O que ajuda</h2>
<ol>
  <li><strong>Organize pela sua escala, não pelo calendário comum.</strong> Anote as tarefas pessoais nos dias de folga e nos intervalos reais, não em "segunda de manhã".</li>
  <li><strong>Use recorrências por intervalo.</strong> Se a sua escala se repete a cada N dias, as tarefas ligadas a ela também podem se repetir assim.</li>
  <li><strong>Alarme para o que depende de horário comercial.</strong> Ligar para o banco, marcar consulta, resolver documento: coloque alarme no horário em que você estará acordado e disponível.</li>
  <li><strong>Proteja o descanso.</strong> Evite agendar tarefas logo depois de um turno da noite. Descansar também é compromisso.</li>
</ol>

<h2>No BeepDo</h2>
<ul>
  <li>Crie tarefas que se repetem <strong>a cada N dias</strong>, acompanhando o ritmo da sua escala.</li>
  <li>Os <strong>alarmes</strong> tocam no horário certo mesmo sem internet, inclusive de madrugada, se você precisar.</li>
  <li>O <strong>widget Hoje</strong> mostra o que é para hoje assim que você pega o celular, qualquer que seja o seu "hoje".</li>
</ul>
<blockquote>Rotina diferente não significa rotina desorganizada. Significa um sistema que se adapta a você.</blockquote>
`,
  },
  {
    slug: 'muita-tarefa-pouco-tempo-prazos-perdidos',
    titulo: 'Muita tarefa, pouco tempo: por que estamos perdendo prazos (e não é preguiça)',
    resumo: 'O trabalho pede cada vez mais, as demandas chegam por todos os lados e os prazos escapam. Entenda o que está acontecendo e o que dá pra mudar já.',
    data: '2026-09-26',
    categoria: 'Trabalho',
    leitura: 6,
    capa: { emoji: '🗂️', de: '#E0564A', para: '#E08A2E' },
    corpo: `
<p>Segunda-feira, 9h. Você abre o computador com três coisas em mente para fazer. Às 9h15 já chegaram duas mensagens no WhatsApp do trabalho, um e-mail "urgente", um convite para reunião e um pedido do colega que "leva só cinco minutinhos". No fim do dia, as três coisas que você tinha planejado continuam lá. E o prazo de uma delas era hoje.</p>
<p>Se isso soa familiar, você não está sozinho. E, quase sempre, <strong>não é falta de esforço</strong>.</p>

<h2>O trabalho mudou, a cabeça não</h2>
<p>Há alguns anos, as demandas chegavam por poucos canais e em horários mais previsíveis. Hoje elas chegam por mensagem, e-mail, sistema, grupo, ligação e corredor, a qualquer hora. Cada pessoa acumula funções que antes eram de duas ou três. E a expectativa de resposta rápida virou regra.</p>
<p>O resultado é uma lista de tarefas que cresce mais rápido do que a gente consegue executar, e que fica espalhada em vários lugares: um pouco no caderno, um pouco no WhatsApp, um pouco "na cabeça". É justamente aí que os prazos se perdem.</p>

<h2>Por que os prazos escapam</h2>
<ul>
  <li><strong>A memória não foi feita para ser agenda.</strong> Guardar dezenas de pendências de cabeça cansa e falha, principalmente nos dias mais cheios.</li>
  <li><strong>O urgente atropela o importante.</strong> Quem grita mais alto ganha a vez; o prazo que não "grita" só aparece quando já venceu.</li>
  <li><strong>Interrupções custam caro.</strong> Cada vez que você para uma tarefa para atender outra, a retomada leva tempo e energia.</li>
  <li><strong>Tudo parece ter o mesmo tamanho.</strong> Sem prioridade clara, o dia vai embora nas pequenas coisas.</li>
</ul>

<h2>O que dá para mudar já</h2>
<p>Não existe fórmula mágica, mas alguns hábitos simples fazem uma diferença enorme:</p>
<ol>
  <li><strong>Um lugar só para as tarefas.</strong> Chegou um pedido? Anote no mesmo lugar, na hora, com data. Se ficar na conversa do WhatsApp, vai se perder.</li>
  <li><strong>Prazo com aviso antes.</strong> Um lembrete no dia da entrega é tarde demais para quem precisa de tempo para fazer. Coloque um aviso dias ou horas antes.</li>
  <li><strong>Três prioridades por dia.</strong> Escolha logo cedo as três coisas que, se feitas, fazem o dia valer a pena. O resto encaixa em volta.</li>
  <li><strong>Blocos sem interrupção.</strong> Reserve pelo menos um período do dia para trabalhar com as notificações em silêncio.</li>
  <li><strong>Diga quando, não só sim.</strong> Em vez de "pode deixar", responda "consigo entregar na quinta". Isso protege a sua agenda e alinha expectativas.</li>
</ol>

<h2>Onde o BeepDo entra</h2>
<p>O BeepDo nasceu exatamente dessa rotina corrida. A ideia é simples: <strong>tirar as tarefas da cabeça e fazer o celular lembrar por você, na hora certa</strong>.</p>
<ul>
  <li>Anote em segundos, com data e horário, pelo botão "+" ou pelo widget na tela inicial.</li>
  <li>Configure um <strong>aviso antecipado</strong> para os prazos: dias ou horas antes, para dar tempo de fazer.</li>
  <li>Use o <strong>alarme</strong> para o que não pode passar. Ele toca mesmo sem internet.</li>
  <li>Abra o Dashboard de manhã e veja, em um só lugar, o que é pra hoje e o que atrasou.</li>
</ul>
<blockquote>Você não precisa dar conta de lembrar de tudo. Precisa de um sistema que lembre por você.</blockquote>
<p>Comece hoje com uma coisa só: anote o próximo prazo importante, coloque um aviso dois dias antes e deixe o celular cuidar do resto.</p>
`,
  },
  {
    slug: 'carga-mental-o-peso-invisivel',
    titulo: 'Carga mental: o peso invisível de ter que lembrar de tudo',
    resumo: 'Conta pra pagar, reunião, mercado, consulta do filho, aniversário da mãe. Lembrar de tudo cansa tanto quanto fazer. Veja como aliviar esse peso.',
    data: '2026-09-26',
    categoria: 'Resiliência',
    leitura: 5,
    capa: { emoji: '🧠', de: '#8B5CF6', para: '#E05AA8' },
    corpo: `
<p>Tem um tipo de cansaço que não aparece na agenda. É o de <strong>ficar lembrando</strong>: que a conta de luz vence dia 10, que precisa comprar o presente da sobrinha, que o relatório é pra sexta, que falta gás, que a vacina do cachorro está atrasada. Esse "fica na cabeça" tem nome: carga mental.</p>

<h2>Por que ela pesa tanto</h2>
<p>O problema não é só a quantidade de coisas. É que cada uma delas fica "aberta" na sua mente, disputando atenção com o que você está fazendo agora. Você está numa reunião e lembra do boleto. Está jantando e lembra do e-mail que não respondeu. Está deitando para dormir e lembra de tudo ao mesmo tempo.</p>
<p>Quem mistura trabalho, casa e família sente isso em dobro, porque as listas se somam e não existe hora de "desligar".</p>

<h2>Três passos para aliviar</h2>
<h3>1. Esvazie a cabeça</h3>
<p>Separe dez minutos e escreva <em>tudo</em> o que está pendente, grande ou pequeno, de trabalho ou de casa. Não organize ainda, só tire da cabeça. Muita gente sente alívio só com esse passo.</p>
<h3>2. Dê um "quando" para cada coisa</h3>
<p>Uma tarefa sem data volta para a cabeça toda hora, pedindo para ser lembrada. Quando ela tem dia e, se precisar, horário, a sua mente pode soltar: ela sabe que vai ser avisada.</p>
<h3>3. Automatize o que se repete</h3>
<p>Boa parte da carga mental é repetição: contas todo mês, remédio todo dia, lixo toda quinta. Isso não precisa ser lembrado por uma pessoa. Precisa ser lembrado por um sistema.</p>

<h2>Como o BeepDo ajuda</h2>
<ul>
  <li><strong>Tudo num lugar só:</strong> trabalho, casa e família, separados por projetos se você quiser.</li>
  <li><strong>Tarefas recorrentes:</strong> cadastre uma vez e a próxima aparece sozinha quando você concluir.</li>
  <li><strong>Alarme e aviso antecipado:</strong> o celular lembra na hora certa, então você não precisa ficar lembrando.</li>
  <li><strong>Widget na tela inicial:</strong> uma olhada ao desbloquear o celular e você sabe o que é pra hoje.</li>
</ul>
<blockquote>Anotar não é sinal de memória fraca. É liberar a cabeça para o que realmente importa.</blockquote>
<p>Carga mental não some de uma vez, mas diminui muito quando você para de usar a própria memória como agenda. Comece esvaziando a cabeça hoje à noite: dez minutos, uma lista, e datas para o que importa.</p>
`,
  },
  {
    slug: 'tudo-atrasado-como-recuperar-o-controle',
    titulo: 'Tudo atrasado? Um plano de 5 passos para recuperar o controle',
    resumo: 'Quando as pendências se acumulam, dá vontade de fugir da lista. Veja um plano prático para sair do atraso sem se afogar, passo a passo.',
    data: '2026-09-25',
    categoria: 'Resiliência',
    leitura: 6,
    capa: { emoji: '🧭', de: '#1F9D63', para: '#3B6FE0' },
    corpo: `
<p>Tem semana que foge do controle. Um imprevisto, um projeto que cresceu, alguns dias doente, e de repente a lista tem mais atrasos do que tarefas em dia. Nessa hora, a tendência é evitar olhar para ela. E quanto menos a gente olha, maior ela fica.</p>
<p>A boa notícia: dá para sair do atraso com método. Aqui vai um plano em cinco passos.</p>

<h2>1. Encare a lista inteira (uma vez)</h2>
<p>Reúna tudo o que está pendente num lugar só: e-mails sem resposta, pedidos no WhatsApp, anotações soltas. Não tente resolver nada ainda. O objetivo é enxergar o tamanho real do problema, que costuma ser menor do que a ansiedade diz.</p>

<h2>2. Faça a triagem</h2>
<p>Para cada item, escolha um destino:</p>
<ul>
  <li><strong>Fazer:</strong> importante e com prazo próximo.</li>
  <li><strong>Agendar:</strong> importante, mas pode ter uma nova data realista.</li>
  <li><strong>Delegar ou pedir ajuda:</strong> outra pessoa pode fazer.</li>
  <li><strong>Descartar:</strong> perdeu o sentido. Apagar também é decidir.</li>
</ul>

<h2>3. Renegocie prazos com antecedência</h2>
<p>Se não vai dar tempo, avise <em>antes</em> de vencer, com uma nova data que você consiga cumprir. Na maioria dos ambientes de trabalho, um aviso honesto é muito melhor recebido do que um silêncio seguido de atraso.</p>

<h2>4. Três por dia, sem heroísmo</h2>
<p>Não tente zerar tudo num dia. Escolha as três tarefas mais importantes de cada dia e proteja o tempo para elas. Constância vence maratona.</p>

<h2>5. Revise todo dia, por dois minutos</h2>
<p>O atraso volta quando a lista fica esquecida. Dois minutos pela manhã, olhando o que é para hoje e o que atrasou, evitam que a bola de neve se forme de novo.</p>

<h2>Fazendo isso no BeepDo</h2>
<ul>
  <li>O <strong>Mural de Pendências</strong> separa o que está <em>atrasado</em>, o que é de <em>hoje</em> e o que vem depois. Toque em "Atrasadas" para ver só o que precisa de atenção.</li>
  <li>Arraste uma tarefa para o lado para jogar para amanhã ou escolher outro dia, em um toque.</li>
  <li>O card <strong>Hoje</strong> do Dashboard mostra quantas faltam e só comemora quando não sobrar nada atrasado.</li>
  <li>Coloque alarme nas três prioridades do dia. O resto fica na lista, sem barulho.</li>
</ul>
<blockquote>Sair do atraso não é fazer tudo de uma vez. É voltar a decidir o que vem primeiro.</blockquote>
<p>E se a sobrecarga estiver constante, semana após semana, vale conversar com quem distribui as demandas. Organização ajuda muito, mas não resolve sozinha um volume de trabalho maior do que cabe no dia.</p>
`,
  },
  {
    slug: 'prazo-nao-e-o-dia-da-entrega',
    titulo: 'O prazo não é o dia da entrega: planeje de trás para frente',
    resumo: 'Lembrar do prazo no dia em que ele vence é o jeito mais comum de perdê-lo. Aprenda a planejar de trás para frente e a usar avisos antecipados.',
    data: '2026-09-24',
    categoria: 'Trabalho',
    leitura: 5,
    capa: { emoji: '📅', de: '#3B6FE0', para: '#6D4AE0' },
    corpo: `
<p>"O relatório é pra sexta." Muita gente anota exatamente isso: sexta-feira, relatório. E na sexta de manhã descobre que precisava de dados que dependem de outra pessoa, que ainda não mandou. O prazo estava certo; o lembrete é que chegou tarde.</p>

<h2>O erro mais comum</h2>
<p>Tratar o prazo como o dia de <em>fazer</em>, quando ele é o dia de <em>entregar</em>. Quase toda entrega tem etapas antes: juntar informações, esperar alguém, revisar, corrigir. Se o único lembrete é no dia final, não sobra tempo para nenhuma delas.</p>

<h2>Planeje de trás para frente</h2>
<p>Parta da data de entrega e vá voltando no calendário:</p>
<ol>
  <li><strong>Entrega:</strong> sexta, 17h.</li>
  <li><strong>Revisão final:</strong> quinta à tarde.</li>
  <li><strong>Versão completa pronta:</strong> quarta.</li>
  <li><strong>Informações de outras pessoas:</strong> pedir na segunda, cobrar na terça.</li>
</ol>
<p>Pronto: uma tarefa grande virou quatro pequenas, cada uma com a sua data. E você descobre logo na segunda se algo vai travar, com tempo para reagir.</p>

<h2>Dê folga para o imprevisto</h2>
<p>Sempre acontece alguma coisa: uma reunião extra, um problema urgente, um dia ruim. Planeje para terminar um pouco antes do prazo real. Se tudo correr bem, você entrega com calma. Se não correr, ainda dá tempo.</p>

<h2>Como fazer isso no BeepDo</h2>
<ul>
  <li>Crie um <strong>projeto</strong> para a entrega e coloque as etapas como tarefas, cada uma com a sua data.</li>
  <li>Na tarefa da entrega, ative um <strong>aviso antecipado</strong>: um ou dois dias antes, para não ser pego de surpresa.</li>
  <li>Segure o dedo sobre o projeto para ver o resumo: quantas etapas faltam e qual é o prazo.</li>
  <li>Use o <strong>alarme</strong> na etapa que depende de outra pessoa, para lembrar de cobrar na hora certa.</li>
</ul>
<blockquote>Quem cumpre prazo não é quem trabalha mais na véspera. É quem começa a lembrar antes.</blockquote>
<p>Pegue o próximo prazo importante da sua semana e faça o exercício agora: quais são as etapas, e quando cada uma precisa estar pronta? Anote, coloque os avisos e deixe o celular trabalhar por você.</p>
`,
  },
  {
    slug: 'nunca-mais-esquecer-tarefas',
    titulo: 'Como parar de esquecer tarefas: o método dos 3 avisos',
    resumo: 'Anotar não basta: o que faz uma tarefa acontecer é ser lembrado na hora certa. Veja como combinar aviso antecipado, alarme e revisão do dia.',
    data: '2026-09-26',
    categoria: 'Rotina',
    leitura: 5,
    capa: { emoji: '⏰', de: '#6D4AE0', para: '#B25AE0' },
    corpo: `
<p>Quase todo mundo já passou por isso: a tarefa estava anotada, mas ninguém lembrou dela na hora. A conta venceu, o remédio do cachorro ficou pra depois, o e-mail importante não saiu. O problema raramente é falta de lista. É falta de <strong>aviso no momento certo</strong>.</p>
<p>Um jeito simples de resolver é pensar em três avisos para cada coisa que realmente importa.</p>

<h2>1. O aviso antecipado: pra se preparar</h2>
<p>Algumas tarefas precisam de preparo: separar documentos, sair mais cedo, comprar algo antes. Para essas, um aviso <em>antes</em> do horário vale ouro. Pode ser 30 minutos, algumas horas ou até um dia antes.</p>
<p>No BeepDo você escolhe quando o aviso antecipado toca. A tarefa continua marcada para o horário original; o aviso só te dá tempo de se organizar.</p>

<h2>2. O alarme na hora: pra fazer</h2>
<p>Notificação comum é fácil de ignorar. Quando a tarefa não pode passar, ela merece um alarme de verdade. No BeepDo, cada tarefa com horário pode tocar na hora certa, mesmo sem internet, porque tudo fica salvo no celular.</p>
<p>E se você ainda não puder fazer naquele momento? Use o <strong>Adiar</strong>: o aviso toca de novo mais tarde, mas o horário da tarefa não muda. Assim a sua agenda não vira uma bagunça de horários remarcados.</p>

<h2>3. A revisão do dia: pra não acumular</h2>
<p>O terceiro aviso é seu com você mesmo: uma olhada rápida no começo do dia. Dois minutos bastam para ver o que é pra hoje, o que atrasou e o que vem nos próximos dias.</p>
<ul>
  <li>Abra o <strong>Dashboard</strong> e veja o card <em>Hoje</em>: quantas tarefas faltam e se tem algo atrasado.</li>
  <li>O que atrasou, resolva ou arraste para outro dia. Deixar atrasada "pra ver depois" é o que faz a lista perder a credibilidade.</li>
  <li>Se preferir nem abrir o app, deixe o <strong>widget Hoje</strong> na tela inicial.</li>
</ul>

<h2>Quando usar cada um</h2>
<p>Nem toda tarefa precisa dos três. Uma regra prática:</p>
<ul>
  <li><strong>Coisas com hora marcada</strong> (consulta, reunião, buscar alguém): aviso antecipado + alarme.</li>
  <li><strong>Coisas com prazo</strong> (pagar conta, entregar algo): alarme no dia, de manhã.</li>
  <li><strong>Coisas sem pressa</strong>: sem alarme, só na lista. Elas aparecem na revisão do dia.</li>
</ul>
<blockquote>Lembrete bom é aquele que aparece quando dá pra agir, e não um minuto depois.</blockquote>
<p>Comece pelas três tarefas que mais te fazem falta quando esquecidas. Coloque horário e alarme nelas hoje. Em uma semana você sente a diferença.</p>
`,
  },
  {
    slug: 'tarefas-recorrentes-rotina-no-automatico',
    titulo: 'Tarefas recorrentes: coloque a rotina no automático',
    resumo: 'Contas, remédios, faxina, relatórios: o que se repete não precisa ser anotado toda semana. Aprenda a criar tarefas recorrentes que se renovam sozinhas.',
    data: '2026-09-24',
    categoria: 'Rotina',
    leitura: 4,
    capa: { emoji: '🔁', de: '#1F9D63', para: '#3DB8A8' },
    corpo: `
<p>Boa parte do que a gente precisa lembrar não é novidade: é repetição. A conta de luz todo mês, o lixo reciclável toda quinta, a planilha toda sexta, a água das plantas a cada três dias. Anotar tudo isso de novo, toda vez, cansa. E o cansaço é o que faz a gente parar de anotar.</p>

<h2>Anote uma vez, receba sempre</h2>
<p>Uma tarefa recorrente é criada uma vez só. Quando você conclui, a próxima já nasce com a nova data, no mesmo horário e com o mesmo alarme. Nada de recriar, nada de esquecer.</p>
<p>No BeepDo, ao criar ou editar uma tarefa, ative <strong>Repetir</strong> e escolha como:</p>
<ul>
  <li><strong>Em dias da semana</strong>: segunda, quarta e sexta, por exemplo.</li>
  <li><strong>A cada N dias</strong>: a cada 2, 3, 15 dias.</li>
  <li><strong>Por regras</strong> (Premium): combinações mais específicas para rotinas mais elaboradas.</li>
</ul>

<h2>Ideias de recorrências que salvam o dia</h2>
<ul>
  <li><strong>Casa:</strong> trocar a roupa de cama (a cada 7 dias), limpar o filtro do ar (a cada 30 dias), regar as plantas (a cada 3 dias).</li>
  <li><strong>Dinheiro:</strong> conferir a fatura do cartão, pagar o aluguel, separar a reserva do mês.</li>
  <li><strong>Trabalho:</strong> relatório semanal, reunião de alinhamento, backup dos arquivos.</li>
  <li><strong>Cuidados:</strong> vacina e vermífugo do pet, revisão do carro, troca da escova de dentes.</li>
</ul>

<h2>Três cuidados para não virar ruído</h2>
<ol>
  <li><strong>Horário realista.</strong> Coloque a recorrência no momento em que você de fato consegue fazer, não no ideal.</li>
  <li><strong>Pule sem culpa.</strong> Não deu hoje? Conclua quando fizer ou arraste para amanhã. A próxima ocorrência continua no ritmo certo.</li>
  <li><strong>Revise de vez em quando.</strong> Se uma recorrência vive atrasada, talvez o intervalo esteja errado. Ajuste.</li>
</ol>
<p>Rotina no automático não é rigidez: é tirar da cabeça o que o celular pode lembrar por você. Sobra espaço para o que precisa mesmo de atenção.</p>
`,
  },
  {
    slug: 'widgets-na-tela-inicial',
    titulo: 'Widgets na tela inicial: veja o seu dia sem abrir o app',
    resumo: 'O lugar mais visto do celular é a tela inicial. Veja como usar os widgets do BeepDo para acompanhar e concluir tarefas em um toque.',
    data: '2026-09-22',
    categoria: 'Dicas do app',
    leitura: 3,
    capa: { emoji: '📱', de: '#E08A2E', para: '#E0B84A' },
    corpo: `
<p>Você desbloqueia o celular dezenas de vezes por dia. Cada uma dessas vezes pode ser um lembrete gratuito do que precisa ser feito, sem abrir app nenhum. É pra isso que servem os widgets.</p>

<h2>Widget Hoje</h2>
<p>Mostra a <strong>próxima tarefa em destaque</strong> e o resto do seu dia logo abaixo. Dá pra concluir direto do widget: toque no círculo e pronto. É gratuito e funciona para todo mundo.</p>

<h2>Widget de Projeto (Premium)</h2>
<p>Para quem organiza as coisas por projeto: mostra o progresso e as tarefas de um projeto específico, como uma reforma, uma viagem ou um trabalho da faculdade. Você escolhe qual projeto aparece e ainda pode ajustar a opacidade para combinar com o papel de parede.</p>

<h2>Como adicionar</h2>
<ol>
  <li>Toque e segure num espaço vazio da tela inicial.</li>
  <li>Escolha <strong>Widgets</strong> e procure por <strong>BeepDo</strong>.</li>
  <li>Arraste o widget para onde quiser e ajuste o tamanho.</li>
</ol>
<p>Em alguns celulares o caminho muda um pouco (por exemplo, "Adicionar à tela inicial"), mas a ideia é a mesma.</p>

<h2>Dica de ouro</h2>
<p>Coloque o widget na <strong>primeira página</strong> da tela inicial, perto dos apps que você mais usa. Um widget escondido na terceira tela vira decoração.</p>
<blockquote>O melhor sistema de tarefas é aquele que você vê sem precisar procurar.</blockquote>
`,
  },
  {
    slug: 'projetos-metas-grandes-em-passos-pequenos',
    titulo: 'Projetos: transforme metas grandes em passos pequenos',
    resumo: 'Reforma, viagem, mudança, TCC: metas grandes travam porque parecem uma tarefa só. Veja como quebrar em passos pequenos e acompanhar o progresso.',
    data: '2026-09-20',
    categoria: 'Trabalho',
    leitura: 5,
    capa: { emoji: '🎯', de: '#3B6FE0', para: '#6D4AE0' },
    corpo: `
<p>"Organizar a mudança" não é uma tarefa. É um projeto com dezenas de tarefas dentro. Quando a gente anota a meta inteira como se fosse uma coisa só, ela fica grande demais para começar, e aí vai sendo empurrada.</p>

<h2>Passo 1: dê um nome e um prazo</h2>
<p>Crie um projeto com um nome claro ("Mudança de apartamento"), escolha um ícone e uma cor, e, se houver, coloque o prazo final. Só isso já tira a meta da cabeça e coloca num lugar visível.</p>

<h2>Passo 2: quebre até ficar óbvio</h2>
<p>Uma boa tarefa é aquela que você sabe exatamente como começar. Se ao ler você pensa "tá, mas o que eu faço primeiro?", ela ainda está grande.</p>
<ul>
  <li>❌ "Resolver a internet da casa nova"</li>
  <li>✅ "Ligar para a operadora e agendar a instalação"</li>
  <li>✅ "Conferir se o roteador antigo funciona com o novo plano"</li>
</ul>

<h2>Passo 3: só algumas tarefas com data</h2>
<p>Não precisa datar tudo. Coloque data e horário nas próximas 2 ou 3 tarefas e deixe o resto sem data. Conforme você avança, vai puxando as próximas. Assim o projeto não enche seu dia de atrasos falsos.</p>

<h2>Passo 4: acompanhe o progresso</h2>
<p>No BeepDo, cada projeto mostra quantas tarefas estão abertas e concluídas, e as abertas ficam organizadas por data e hora. Segurando o dedo sobre o projeto, você vê a descrição e o resumo sem precisar abrir.</p>
<p>Ver a barra de progresso andar é um dos melhores motivadores que existem. Vale até concluir tarefas bem pequenas só pra sentir o avanço.</p>

<h2>Exemplos de projetos</h2>
<ul>
  <li><strong>Viagem:</strong> passagens, hospedagem, documentos, roteiro, malas.</li>
  <li><strong>Reforma:</strong> orçamentos, compra de material, agenda do pedreiro, limpeza.</li>
  <li><strong>Estudos:</strong> capítulos, exercícios, revisão, entrega.</li>
  <li><strong>Saúde e bem-estar:</strong> consultas, exames, rotina de treinos.</li>
</ul>
<p>No plano grátis você tem até 3 projetos ativos; no Premium, projetos ilimitados. Comece pelo que mais está te tirando o sono.</p>
`,
  },
];
