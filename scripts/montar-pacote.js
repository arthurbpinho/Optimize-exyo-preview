#!/usr/bin/env node
// Monta o pacote completo do treino (um arquivo só, com a documentação e todos
// os prompts entre marcas de início e fim), a partir de .prompts/.
//
//   node scripts/montar-pacote.js [pasta-dos-prompts]
//
// Lê os prompts da raiz da pasta, os compradores de compradores/ (separando
// ficha e Bloco 1) e as partes de leitura de docs/. Grava
// <pasta>/treino-vendas-optimize-v<versão>-completo.md, que sobe de uma vez em
// Gestão → Prompts → Pacote completo e alimenta a Documentação.

const fs = require('fs');
const path = require('path');
const vendas = require('../server/vendas');

const PASTA = path.resolve(process.argv[2] || path.join(__dirname, '..', '.prompts'));
const VERSAO = '1';
const DATA = '15 de dezembro de 2026';
const SAIDA = path.join(PASTA, `treino-vendas-optimize-v${VERSAO}-completo.md`);

// A ordem dos arquivos no pacote, como no pacote do Aura v9.
const ORDEM_SLOTS = ['metacomando', '__compradores__', 'portfolio', 'playbook', 'etapas', 'criterios', 'noEtapa', 'noCriterio', 'sintetizador', 'avatar'];
const PARTES = [
  ['leia-me', 'Leia-me'],
  ['decisoes', 'Decisões e porquês'],
  ['implementacao', 'Implementação'],
  ['testes', 'Testes'],
];

function ler(p) { return fs.readFileSync(p, 'utf-8').replace(/\r\n/g, '\n'); }

// Dentro de uma parte, os títulos descem um nível (# vira ##), como no v9.
function rebaixar(md) {
  let dentroDeCodigo = false;
  return md.split('\n').map((l) => {
    if (/^```/.test(l)) dentroDeCodigo = !dentroDeCodigo;
    return !dentroDeCodigo && /^#{1,5} /.test(l) ? `#${l}` : l;
  }).join('\n');
}

function bloco(nome, conteudo) {
  return `===== INÍCIO: ${nome} =====\n${conteudo.replace(/\s+$/, '')}\n===== FIM: ${nome} =====`;
}

const raiz = fs.readdirSync(PASTA).filter((f) => f.endsWith('.md') && !/-completo\.md$/.test(f));
const porSlot = {};
for (const f of raiz) {
  const slot = vendas.slotDoArquivo(f);
  if (!slot || slot === 'documentacao') continue;
  const texto = ler(path.join(PASTA, f));
  const problema = vendas.validarSlot(slot, texto);
  if (problema) throw new Error(`${f}: ${problema}`);
  if (porSlot[slot]) throw new Error(`Dois arquivos para ${slot}: ${porSlot[slot].nome} e ${f}`);
  porSlot[slot] = { nome: f, texto };
}

const compradores = fs.readdirSync(path.join(PASTA, 'compradores')).filter((f) => f.endsWith('.md')).sort()
  .map((f) => {
    const { comprador, erro } = vendas.parseArquivoComprador(ler(path.join(PASTA, 'compradores', f)));
    if (erro) throw new Error(`${f}: ${erro}`);
    return comprador;
  })
  .sort((a, b) => a.ordem - b.ordem);

const arquivos = [];
for (const s of ORDEM_SLOTS) {
  if (s === '__compradores__') {
    compradores.forEach((c) => arquivos.push(bloco(`bloco1-${c.id}-v${VERSAO}.md`, c.bloco1)));
    compradores.forEach((c) => arquivos.push(bloco(`ficha-${c.id}-v${VERSAO}.md`, c.ficha)));
    continue;
  }
  if (!porSlot[s]) throw new Error(`Falta o prompt ${s} em ${PASTA}`);
  arquivos.push(bloco(porSlot[s].nome, porSlot[s].texto));
}

const partes = [];
PARTES.forEach(([arq, titulo]) => {
  const p = path.join(PASTA, 'docs', `${arq}-v${VERSAO}.md`);
  if (!fs.existsSync(p)) return;
  partes.push(`# Parte ${partes.length + 1} · ${titulo}\n\n${rebaixar(ler(p)).trim()}`);
});
partes.push(`# Parte ${partes.length + 1} · Arquivos do pacote\n\nNormativos: o motor se adapta a eles.\n\n${arquivos.join('\n\n')}`);

const nomeSaida = path.basename(SAIDA);
const texto = `# Treino de vendas · Grupo Optimize · v${VERSAO}.0 · pacote completo

Desenvolvido pela Exyo, ${DATA}. Um arquivo só, com a documentação e todos os prompts do treino de vendas. As primeiras partes são para ler. A última traz os arquivos do pacote, um depois do outro, cada um entre uma linha \`===== INÍCIO: nome-do-arquivo =====\` e uma linha \`===== FIM: nome-do-arquivo =====\`. Para voltar a ter os arquivos separados, rode o trecho de Python que está no fim.


${partes.join('\n\n\n')}

# Para separar os arquivos

\`\`\`
import re, pathlib
texto = pathlib.Path("${nomeSaida}").read_text(encoding="utf-8")
for nome, conteudo in re.findall(r"===== INÍCIO: (.+?) =====\\n(.*?)\\n===== FIM: \\1 =====", texto, re.S):
    pathlib.Path(nome).write_text(conteudo + "\\n", encoding="utf-8")
\`\`\`
`;

// Confere o pacote com os mesmos leitores do servidor antes de gravar.
const lidos = vendas.parsePacote(texto);
const esperado = ORDEM_SLOTS.length - 1 + compradores.length * 2;
if (lidos.length !== esperado) throw new Error(`O pacote tem ${lidos.length} arquivos; esperava ${esperado}.`);
const pDoc = vendas.validarSlot('documentacao', texto);
if (pDoc) throw new Error(pDoc);

fs.writeFileSync(SAIDA, texto);
const docs = vendas.parseDocumentacao(texto).map((d) => d.titulo).join(', ');
console.log(`${nomeSaida}: ${lidos.length} arquivos, ${compradores.length} compradores, ${Math.round(texto.length / 1024)} KB. Documentação: ${docs}.`);
