// Escreve UMA matéria nova do blog do BeepDo a partir do banco de pautas (gerador/pautas.json).
// Cada pauta = uma ideia de um livro conhecido (rotina, trabalho, resiliência) + um tipo de leitor.
// Não repete: a combinação usada vai para gerador/pautas-usadas.json, e o texto é checado
// contra os títulos já publicados. Salva em gerador/noticias.json (matérias automáticas).
// Depois o workflow gera a capa, refaz as páginas e publica.
//
// Variáveis de ambiente:
//   OPENAI_API_KEY  (obrigatória)
//   MODELO_TEXTO    força um modelo (senão tenta a lista MODELOS abaixo, em ordem)

const fs = require('fs');
const path = require('path');
const todos = require('./todos.js');

const CHAVE = process.env.OPENAI_API_KEY;
if (!CHAVE) { console.error('Falta OPENAI_API_KEY.'); process.exit(1); }
const MODELOS = process.env.MODELO_TEXTO ? [process.env.MODELO_TEXTO] : ['gpt-6.1-sol', 'gpt-6-astra', 'gpt-5', 'gpt-6-luna'];

const PAUTAS = require('./pautas.json');
const ARQ_USADAS = path.join(__dirname, 'pautas-usadas.json');
const usadas = fs.existsSync(ARQ_USADAS) ? JSON.parse(fs.readFileSync(ARQ_USADAS, 'utf8')) : [];

const CATEGORIAS = ['Rotina', 'Trabalho', 'Resiliência'];
const CORES = { Rotina: ['#6D4AE0', '#3B6FE0'], Trabalho: ['#0E7490', '#14A3C2'], 'Resiliência': ['#2E8B57', '#6D4AE0'] };

// Horário de Brasília
const agora = new Date(Date.now() - 3 * 3600e3);
const data = agora.toISOString().slice(0, 10);
const hora = agora.toISOString().slice(11, 16);

// ---------- escolher a pauta ----------
// Todas as combinações ideia x leitor, numa ordem embaralhada fixa (pra não seguir livro por livro).
// Primeiro usa cada ideia uma vez; só depois volta à mesma ideia com outro tipo de leitor.
const chave = (l, i, c) => `${l}|${i}|${c}`;
const hash = t => [...t].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const ideias = PAUTAS.livros.flatMap((l, li) => l.ideias.map((id, ii) => ({ livro: l.titulo, autor: l.autor, ideia: id[0], categoria: id[1], li, ii })));
const ja = new Set(usadas.map(u => u.chave));
const usosDaIdeia = id => usadas.filter(u => u.livro === id.livro && u.ideia === id.ideia).length;
const ultimosLivros = usadas.slice(-6).map(u => u.livro);
const ultimasCats = usadas.slice(-2).map(u => u.categoria);

const candidatos = [];
for (const id of ideias) {
  PAUTAS.contextos.forEach((ctx, ci) => {
    const k = chave(id.livro, id.ideia, ctx);
    if (ja.has(k)) return;
    candidatos.push({ ...id, contexto: ctx, chave: k, peso: usosDaIdeia(id) * 1e6 + (hash(k) % 1e6) });
  });
}
if (!candidatos.length) { console.error('Todas as pautas já foram usadas. Acrescente livros ou contextos em gerador/pautas.json.'); process.exit(1); }
candidatos.sort((a, b) => a.peso - b.peso);
// Evita o mesmo livro em sequência e a mesma editoria três vezes seguidas.
const pauta = candidatos.find(c => !ultimosLivros.includes(c.livro) && !(ultimasCats.length === 2 && ultimasCats.every(x => x === c.categoria)))
  || candidatos.find(c => !ultimosLivros.includes(c.livro)) || candidatos[0];

const publicados = todos().slice().sort((a, b) => (b.data + (b.hora || '')).localeCompare(a.data + (a.hora || '')));

const RECURSOS_BEEPDO = `Recursos REAIS do BeepDo (cite só estes, sem inventar nada):
- Tarefas com data, hora, prioridade, notas e fotos.
- Alarme de verdade (modo alarme, Premium): toca em tela cheia, mesmo com o celular bloqueado, com Concluir e Adiar.
- Lembretes comuns por notificação, com aviso antecipado.
- Tarefas recorrentes (todo dia, dias da semana, todo mês...).
- Rotinas: água (registro por copo) e remédio (horários e lembrete).
- Meu dia: o dia numa linha do tempo por horário.
- Mural de Pendências: atrasadas, de hoje e próximas num lugar só; mudar a data de várias de uma vez.
- Projetos e Espaços (ex.: Trabalho e Casa) com progresso.
- Matriz de prioridades (urgente x importante).
- Quadro (a fazer, fazendo, feito).
- Modo Foco (blocos de concentração com pausa).
- Criar tarefa escrevendo em linguagem natural (ex.: "pagar luz dia 10 às 9h").
- Widgets na tela inicial do Android.
- Área do Gestor (Premium): escala da equipe, banco de horas e reuniões.`;

const PEDIDO = `Você é redator do blog do BeepDo (beepdo.app/blog), um app brasileiro de tarefas com alarme. O blog fala de rotina, trabalho e resiliência, de um jeito prático, para brasileiros comuns.

PAUTA DESTA MATÉRIA
- Ideia central: "${pauta.ideia}"
- Inspirada no livro "${pauta.livro}", de ${pauta.autor}.
- Leitor principal: ${pauta.contexto}.
- Editoria: ${pauta.categoria}.

A matéria NÃO pode repetir o assunto nem o ângulo destes títulos já publicados:
${publicados.slice(0, 150).map(p => '- ' + p.titulo).join('\n')}

ESTILO (a pegada de um bom livro de reflexão e propósito, sem religião)
- Abra com uma cena ou uma pergunta em que o leitor se reconheça na hora (ex.: "Você chega em casa cansado e sente que correu o dia todo sem sair do lugar?"). Nada de introdução genérica.
- Fale direto com o leitor, usando "você", como uma conversa sincera e acolhedora. Frases curtas, ritmo de leitura fácil.
- Uma ideia só, bem desenvolvida: o leitor tem que terminar sabendo exatamente qual é a mensagem.
- Diga verdades com carinho: mostre o piloto automático, o que está por trás do problema e por que vale mudar, sem culpa e sem sermão.
- Ligue a ideia a sentido e propósito: por que aquilo importa na vida da pessoa, não só como fazer.
- Use pequenas frases de virada entre as partes (ex.: "E aqui está o ponto." / "Mas existe outro caminho.") pra prender a leitura.
- Sem religião: não cite Deus, Bíblia, versículos nem igreja. A pegada é humana e universal.
- GANCHO PRO BEEPDO no meio do texto (não só no fim): na parte do "como fazer", cite o BeepDo de forma natural uma ou duas vezes, como ferramenta que ajuda a pessoa a não depender da memória (ex.: "Anote isso como uma tarefa no BeepDo com alarme pro fim do turno, e a ideia não morre no meio da correria."). Tom de dica de amigo, nunca de propaganda.
- O item "Pra fazer hoje" deve, sempre que fizer sentido, terminar com uma ação no BeepDo (ex.: "...e crie essa tarefa no BeepDo agora.").

- Texto original, escrito do zero com as suas palavras. NUNCA copie nem cite trechos do livro, nem frases entre aspas atribuídas ao autor. Use só a ideia, explicada do seu jeito.
- Não invente dados, números, pesquisas ou citações. Se não tiver certeza de um número, não use.
- Traga a ideia para o dia a dia do leitor principal, com situações concretas da vida no Brasil (trabalho, casa, ônibus, fábrica, loja, plantão, escala...).
- Explique a ideia, por que ela funciona e como aplicar em passos simples.
- Sem conselho médico, psicológico ou financeiro específico. Em temas de saúde ou emoção, fale de rotina e organização e, se fizer sentido, sugira procurar um profissional.
- Linguagem simples, direta, calorosa, sem jargão. Entre 600 e 900 palavras.
- OBRIGATÓRIO: antes do BeepDo, uma seção <h2>Pra levar pro seu dia</h2> seguida de <ul class="levar"> com exatamente 3 itens: <li><strong>Pra lembrar:</strong> uma frase curta que resume a ideia.</li> <li><strong>Pra pensar:</strong> uma pergunta pessoal pro leitor responder pra si mesmo.</li> <li><strong>Pra fazer hoje:</strong> um passo pequeno e concreto, que caiba em 5 minutos.</li>
- OBRIGATÓRIO: depois, uma seção final com <h2>No BeepDo</h2> e uma lista com 2 ou 3 jeitos práticos de aplicar a ideia no app, usando só os recursos abaixo.
- OBRIGATÓRIO: logo depois da lista do BeepDo, um parágrafo curto de referência no formato: <p class="ref">Ideia inspirada no livro <em>${pauta.livro}</em>, de ${pauta.autor}.</p>
- Feche com uma frase de impacto em <blockquote>, escrita por você (não é citação do livro).
- Nunca use travessão (— ou –). Use hífen, vírgula ou ponto.

${RECURSOS_BEEPDO}

SEO (Google)
- Escolha uma palavra-chave principal: o termo que as pessoas digitariam no Google sobre esse assunto.
- Título com até 70 caracteres, com a palavra-chave perto do começo, claro e sem sensacionalismo. Não coloque o nome do livro no título.
- Resumo entre 130 e 155 caracteres, com a palavra-chave, convidando a ler.
- Slug com 3 a 7 palavras, com a palavra-chave, sem datas e sem palavras vazias (de, da, o, a).
- A palavra-chave aparece no primeiro parágrafo.
- 3 a 5 subtítulos <h2> descritivos (pode usar <h3> dentro deles). Parágrafos curtos (2 a 4 frases). Listas quando ajudar.
- O corpo é HTML simples: só <p>, <h2>, <h3>, <ul>, <ol>, <li>, <strong>, <em>, <blockquote>. Sem links. Não repita o título no corpo.

FOTO DE CAPA
- imagemPrompt: descreva em português UMA cena fotográfica realista que combine com o assunto e com o leitor principal: quem é a pessoa (idade aproximada, profissão), onde está, o que está fazendo e a expressão. Pessoas brasileiras comuns, lugares reais e genéricos.
- Proibido na foto: pessoas famosas ou reais, capas de livro, texto, letras, logotipos, marcas, telas com conteúdo legível, cenas tristes demais ou de tragédia.

Responda SOMENTE com um JSON válido, sem nada antes ou depois, neste formato:
{"palavraChave":"termo principal","tags":["3 a 5 termos relacionados"],"titulo":"...","resumo":"...","slug":"so-letras-minusculas-e-hifens","corpo":"<p>...</p>","imagemPrompt":"...","emoji":"um emoji"}`;

async function pedir(modelo, aviso = '') {
  const r = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${CHAVE}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: modelo, input: aviso ? `${PEDIDO}\n\nATENÇÃO, a tentativa anterior foi recusada: ${aviso}` : PEDIDO }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`OpenAI ${r.status}: ${j.error?.message || JSON.stringify(j).slice(0, 300)}`);
  const texto = j.output_text ?? (j.output || []).filter(o => o.type === 'message').flatMap(o => o.content || []).map(c => c.text || '').join('\n');
  return { texto, uso: j.usage };
}

const slugar = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70).replace(/-$/, '');
const semTravessao = s => String(s).replace(/\s*[—–]\s*/g, ' - ');
const limparHtml = h => semTravessao(h)
  .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '$1')
  .replace(/<\s*(script|style|iframe|object|embed|form)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
  .replace(/<(?!\/?(p|h2|h3|ul|ol|li|strong|em|b|i|blockquote|br)\b)[^>]*>/gi, '')
  .replace(/<(?!p class="ref"|ul class="levar")(\w+)\s[^>]*>/g, '<$1>')
  .replace(/^\s*<h1>[\s\S]*?<\/h1>/i, '')
  .trim();

// Títulos parecidos demais com algum já publicado (palavras em comum).
const palavrasDe = t => new Set(String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3));
function parecidoCom(titulo) {
  const a = palavrasDe(titulo);
  for (const p of publicados) {
    const b = palavrasDe(p.titulo);
    const comuns = [...a].filter(w => b.has(w)).length;
    if (a.size && comuns / Math.min(a.size, b.size || 1) >= 0.6) return p.titulo;
  }
  return null;
}

(async () => {
  console.log(`Pauta: "${pauta.ideia}" (${pauta.livro}, ${pauta.autor}) para ${pauta.contexto} [${pauta.categoria}]. Restam ${candidatos.length - 1} combinações.`);
  let aviso = '';
  for (let tentativa = 1; tentativa <= 2; tentativa++) {
    const ok = await tentar(aviso);
    if (ok === true) return;
    aviso = ok;
    console.log(`Tentativa ${tentativa} recusada: ${aviso.slice(0, 300)}`);
  }
  console.error('Nenhuma matéria passou nas checagens. Nada publicado neste horário.');
  process.exit(1);
})();

async function tentar(aviso) {
  let res, modelo;
  for (const m of MODELOS) {
    try { res = await pedir(m, aviso); modelo = m; break; }
    catch (e) {
      console.log(`modelo ${m}: ${e.message.slice(0, 160)}`);
      if (/billing|quota|insufficient/i.test(e.message)) { console.error('Parando: sem crédito na OpenAI.'); process.exit(1); }
      if (!/model|does not exist|not found|deprecated|shut down|not supported|access/i.test(e.message)) process.exit(1);
    }
  }
  if (!res) { console.error('Nenhum modelo funcionou.'); process.exit(1); }

  const bruto = res.texto.slice(res.texto.indexOf('{'), res.texto.lastIndexOf('}') + 1);
  let m;
  try { m = JSON.parse(bruto); } catch { return 'A resposta não veio em JSON válido. Responda só com o JSON.'; }
  if (!m.titulo) return 'Faltou o título.';

  const igual = parecidoCom(m.titulo);
  if (igual) return `O título ficou parecido demais com uma matéria já publicada ("${igual}"). Escolha outro ângulo e outro título.`;

  const existentes = new Set(todos().map(p => p.slug));
  let slug = slugar(m.slug || m.titulo);
  if (existentes.has(slug)) slug = `${slug}-${data}`;
  const corpo = limparHtml(m.corpo || '');
  const palavras = corpo.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (palavras < 450) return `A matéria ficou curta (${palavras} palavras). Escreva entre 600 e 900 palavras.`;
  const antesDoFim = corpo.split(/<h2>\s*Pra levar pro seu dia/i)[0] || '';
  if (!/BeepDo/.test(antesDoFim)) return 'Faltou o gancho pro BeepDo no meio do texto: cite o app de forma natural na parte do "como fazer", antes de "Pra levar pro seu dia".';
  if (!/<h2>\s*Pra levar pro seu dia/i.test(corpo) || !corpo.includes('class="levar"')) return 'Faltou a seção <h2>Pra levar pro seu dia</h2> com a lista <ul class="levar"> (Pra lembrar, Pra pensar, Pra fazer hoje).';
  if (!/<h2>\s*No BeepDo/i.test(corpo)) return 'Faltou a seção <h2>No BeepDo</h2> com a lista de dicas no app.';
  if (!corpo.includes('class="ref"')) return 'Faltou o parágrafo de referência <p class="ref"> com o livro e o autor.';
  if (/[“"][^”"]{60,}[”"]/.test(corpo.replace(/<[^>]+>/g, ''))) return 'Tem citação longa entre aspas. Não cite trechos; explique com suas palavras.';

  const [de, para] = CORES[pauta.categoria] || CORES.Rotina;
  const chaveSeo = semTravessao(m.palavraChave || '').trim();
  const nova = {
    slug, data, hora, categoria: pauta.categoria,
    titulo: semTravessao(m.titulo).slice(0, 110),
    resumo: semTravessao(m.resumo || '').slice(0, 170),
    leitura: Math.max(2, Math.round(palavras / 200)),
    capa: { emoji: m.emoji || '📘', de, para },
    imagemPrompt: semTravessao(m.imagemPrompt || `Cena do dia a dia sobre: ${m.titulo}`),
    imagemAlt: `Imagem ilustrativa: ${semTravessao(m.titulo)}`,
    palavrasChave: [chaveSeo, ...(Array.isArray(m.tags) ? m.tags.map(semTravessao) : [])].filter(Boolean).slice(0, 6),
    livro: { titulo: pauta.livro, autor: pauta.autor },
    automatico: true,
    corpo,
  };
  fs.writeFileSync(todos.ARQ, JSON.stringify([nova, ...todos.noticias()], null, 1) + '\n');
  usadas.push({ chave: pauta.chave, livro: pauta.livro, ideia: pauta.ideia, contexto: pauta.contexto, categoria: pauta.categoria, slug, data });
  fs.writeFileSync(ARQ_USADAS, JSON.stringify(usadas, null, 1) + '\n');
  console.log(`Matéria nova (${modelo}, ${palavras} palavras, ${pauta.categoria}): ${nova.titulo}`);
  console.log(`https://beepdo.app/blog/${slug}`);
  if (res.uso) console.log('Tokens:', JSON.stringify(res.uso));
  return true;
}
