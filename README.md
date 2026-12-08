# Optimize Simulações

Simulações com IA para o time comercial do **Grupo Optimize**, desenvolvido pela
[Exyo](https://exyo.com.br/) como apresentação. A **simulação de vendas** é a primeira e a única
aberta; kickoff e onboarding, gestão de conta e gestão de dados e equipe aparecem no início e no
menu como **em produção**, sem link, assim como **Avaliar atendimento real** (a mesma avaliação
sobre uma conversa de verdade). A lista fica em `client/src/simulacoes.js`.

Na simulação de vendas, o consultor comercial conversa com decisores simulados por IA, por
ligação, videochamada ou WhatsApp, e recebe uma avaliação da venda e um retorno escrito que aponta
o momento, o porquê e o como.

É o motor do Aura Vendas (brief de implementação v9) com outro pacote: **treino de vendas
Optimize v1**. Os prompts são normativos: o motor se adapta a eles, e não o contrário.

## O que tem

- **Três casos**, um por momento do cliente e um por frente do Grupo:
  - Renato Galvão, da Galvão Embalagens: prospecção por ligação fria, sobre gestão e margem.
  - Marina Azevedo, da Vértice Casa & Design: primeira reunião por videochamada, sobre Marketing
    por Assinatura.
  - Fernanda Lacerda, da Lumière Odontologia: renovação de uma cliente pensando em reduzir o plano,
    pelo WhatsApp, com a mensagem da noite anterior no topo.
- **Duas avaliações:** geral (oito critérios, cinco qualidades cada; Agressividade é uma posição de
  1 a 5) e pelo playbook (mais as quatro etapas: Intro, Disco, Pitch e Close; 70% estrutura, 30%
  venda). Na avaliação geral, “Ver como fica com o playbook” confere a mesma conversa contra o
  playbook, sem novo retorno.
- **Aviso de credibilidade:** afirmações que o portfólio não sustenta (promessa de resultado,
  números do Grupo trocados ou exagerados, marca parceira apresentada como cliente, caso inventado)
  aparecem no topo do resultado, sem mudar a nota. Preço, valor de crédito e regra de contrato não
  são públicos: o treino não os inventa nem os pune como aviso.
- **Vendedor-IA** com seis perfis, para assistir uma conversa sem digitar.
- **Como jogar:** os cinco passos, o que conta na nota e uma demonstração com o vendedor-IA
  Exemplar.
- **Dados da equipe de vendas** (gestor): médias, critérios e um cartão por pessoa, calculados em
  `server/equipe.js` sem chamar a IA. Sem dados, “Ver um exemplo” mostra uma equipe fictícia.
- **Bancada de testes** (gestor): conversas inteiras do vendedor-IA, avaliadas e resumidas, com
  relatório em .md e .json.
- **Material:** playbook e portfólio do Grupo Optimize sempre à mão. **Documentação** (gestor):
  leia-me, decisões, implementação e testes, lidos do pacote completo, e o download dele.
- **Bastidores** (gestor): a linha de estado do comprador, para teste.

## Prompts

Nenhum prompt está neste repositório: eles têm o gabarito dos casos. Ficam em `.prompts/` (fora
do git) e no volume do servidor, e chegam por **Gestão → Prompts**:

- **Pacote completo** (`treino-vendas-optimize-v1-completo.md`): atualiza de uma vez os nove
  prompts, a ficha e o Bloco 1 dos compradores que já existem, e a Documentação. Tudo ou nada.
- **Compradores:** um .md por comprador, com cabeçalho e as seções `=== FICHA ===` e
  `=== BLOCO 1 ===`. O cabeçalho traz `id`, `ordem`, `nome`, `curto`, `vozes` (nomes separados por
  vírgula, quando há mais de uma pessoa), `empresa`, `tipo` (prospecção, descoberta, proposta ou
  renovação), `situacao`, `dificuldade`, `canal` (whatsapp, telefone ou video), `duracao`,
  `maxTrocas`, `data`, `resumo`, `inicio` e, quando houver, `previaDia`, `previaHora` e
  `previaTexto` (a mensagem que o comprador mandou antes da conversa).
- **Um a um:** cada prompt também pode ser trocado sozinho.

Em `.prompts/`:

```
metacomando-vendas-optimize-v1.md   no-criterio-optimize-v1.md   no-etapa-optimize-v1.md
criterios-vendas-optimize-v1.md     etapas-vendas-optimize-v1.md sintetizador-optimize-v1.md
portfolio-optimize-v1.md            playbook-vendas-optimize-v1.md
vendedor-avatar-optimize-v1.md
compradores/comprador-{renato,marina,fernanda}-v1.md
docs/{leia-me,decisoes,implementacao,testes}-v1.md
treino-vendas-optimize-v1-completo.md   (gerado)
```

Depois de mudar qualquer um deles, remonte o pacote completo:

```bash
node scripts/montar-pacote.js
```

O script valida cada prompt e cada comprador com as mesmas regras do servidor, separa ficha e
Bloco 1 e junta a documentação. Em desenvolvimento, o servidor semeia o volume a partir de
`.prompts/`; o que o gestor subiu pelo painel nunca é sobrescrito.

Os briefings originais da Optimize (os .md na raiz) também ficam fora do git.

## Identidade visual

Duas identidades, com papéis separados:

- **Grupo Optimize** (o produto): azul-marinho `#00051f`, azul elétrico `#0000ff`, Montserrat,
  e o símbolo da seta. Tokens no topo de `client/src/index.css` (claro e escuro); as telas do
  treino, em `client/src/vendas.css`, usam só esses tokens.
- **Exyo** (quem desenvolveu): preto `#0A0A0B`, ciano `#70CED3`, Sora. Aparece como assinatura
  (`client/src/components/AssinaturaExyo.jsx`): o selo “Desenvolvido por” na entrada e na barra
  lateral, e o rodapé “Optimize × Exyo” em todas as páginas.

Logos em `client/public/brand/`: `optimize.png` e `optimize-negativo.png` (fundo claro e escuro),
`optimize-simbolo.png`, `exyo.png` e `exyo-negativo.png`. Os ícones do app saem do símbolo.

## Rodar localmente

```bash
cp .env.example .env   # preencha JWT_SECRET, ADMIN_INITIAL_PASSWORD e OPENAI_API_KEY
npm install
npm run dev            # API na 3001 + Vite na 5173
npm test               # os testes ficam fora do git (tests/), junto com .prompts/
```

Entre com `admin` e a senha de `ADMIN_INITIAL_PASSWORD`. Sem `OPENAI_API_KEY`, o app roda em
**modo demonstração**, com respostas fixas no formato certo, para navegar sem custo.

## Deploy (preview.exyo.com.br)

O destino é `preview.exyo.com.br`. No Railway:

1. Crie um projeto novo no Railway a partir deste repositório. O `railway.json` já define o build
   (`npm install && npm run build`) e o start (`npm start`).
2. Em *Settings → Volumes*, monte um volume em `/data`. Sem ele, contas e conversas somem a cada
   deploy.
3. Em *Variables*:

   | Variável | Valor |
   |---|---|
   | `DATA_DIR` | `/data` |
   | `NODE_ENV` | `production` |
   | `JWT_SECRET` | 48 bytes aleatórios em hex (mínimo 32 caracteres) |
   | `ADMIN_INITIAL_PASSWORD` | senha do gestor (mínimo 12 caracteres; vale só no primeiro boot) |
   | `OPENAI_API_KEY` | chave da OpenAI |
   | `OPENAI_MODEL` | `gpt-6-luna` |
   | `OPENAI_MODEL_RAPIDO` | modelo de “Respostas rápidas” (vazio: o mesmo, com esforço baixo) |
   | `SIMULADOR_EFFORT` / `AVATAR_EFFORT` / `AVALIADOR_EFFORT` / `SINTETIZADOR_EFFORT` | `high` / `medium` / `high` / `medium` |
   | `RAPIDO_EFFORT` | `low` |
   | `AVALIACAO_PARALELO` | avaliadores ao mesmo tempo, depois do primeiro (padrão 4) |

4. Entre como `admin` e suba o pacote completo e os três compradores em *Gestão → Prompts*.
5. Em *Settings → Networking*, adicione o domínio `preview.exyo.com.br` e aponte o DNS (CNAME)
   para o endereço que o Railway mostrar.

**Uma instância só.** O controle de concorrência dos arquivos JSON é em memória, como no all_OS.
Não aumente as réplicas.

## Como o motor segue o brief

- **Simulador:** prompt de sistema = metacomando + `---` + Bloco 1; vendedor como `user`,
  comprador como `assistant` com a resposta inteira. A linha de estado é cortada antes de mostrar;
  se faltar, a anterior é reaproveitada e gravada na frente da resposta (turno “recuperado”).
  `fim: sim` encerra; o sistema encerra também em `maxTrocas + 2`.
- **Avaliação:** um avaliador por critério (8) e, pelo playbook, um por etapa (4). Saída fora do
  formato é refeita uma vez; na segunda tentativa de etapa, n/a fora das condicionais vira não. Os
  avaliadores rodam em segundo plano; a tela acompanha o progresso e “avaliar de novo” roda só o
  que falta.
- **Notas:** critério A = soma das qualidades (0 a 10); Agressividade 3 = 10, 2/4 = 6, 1/5 = 2;
  geral = arredondar(10 × média); pelo playbook = arredondar(10 × (0,7 × etapas + 0,3 × critérios));
  0,5 arredonda para cima.
- **Quem vê o quê:** o vendedor vê ficha, portfólio, playbook, as análises e o retorno; a linha de
  estado, a documentação e a bancada são só do gestor.

## Estrutura

```
server/index.js        rotas, auth, prompts no volume, sessões, avaliação, bancada
server/vendas.js       regras do treino (funções puras)
server/motor.js        chamadas à IA de cada papel
server/equipe.js       dados da equipe de vendas (agregação e comentários, funções puras)
client/src/pages/      Login, Simulacoes, Inicio, ComoJogar, Preparacao, Conversa, Resultado,
                       Conversas, Equipe, Material, Bancada, Documentacao, AdminPrompts, AdminContas
client/src/treino.jsx  peças da conversa por canal (WhatsApp, ligação, vídeo, vozes)
scripts/montar-pacote.js  monta e valida o pacote completo a partir de .prompts/
tests/                 vitest (fora do git)
```

Dados em `DATA_DIR` (volume persistente): `users.json`, `sessoes.json`, `bancada.json`,
`prompts/`.
