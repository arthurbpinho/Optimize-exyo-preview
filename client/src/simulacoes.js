// Avaliar um atendimento real: a mesma avaliação das simulações, sobre uma
// conversa de verdade. Em produção: aparece no início e no menu, sem link.
export const ATENDIMENTO_REAL = {
  nome: 'Avaliar atendimento real',
  resumo:
    'Suba a transcrição de uma ligação ou a conversa de WhatsApp de um atendimento de verdade e receba a mesma avaliação e o mesmo retorno escrito das simulações: o momento, o porquê e o como.',
};

// As simulações do Optimize Simulações. Vendas é a primeira e a única aberta; as
// outras aparecem como "em produção", sem link, no início e no menu.
export const SIMULACOES = [
  {
    id: 'vendas',
    nome: 'Simulação de vendas',
    curto: 'Vendas',
    status: 'disponivel',
    para: '/inicio',
    resumo:
      'Conversas com decisores de empresas médias em três momentos do cliente: a ligação que ninguém pediu, a primeira reunião de quem procurou a Optimize e a renovação de quem já é cliente. Por ligação, videochamada ou WhatsApp.',
  },
  {
    id: 'kickoff',
    nome: 'Simulação de kickoff e onboarding',
    curto: 'Kickoff e onboarding',
    status: 'em_producao',
    resumo:
      'A primeira reunião com o cliente que acabou de assinar: escopo, acessos, ritos, quem aprova o quê e o que se entrega no primeiro mês.',
  },
  {
    id: 'conta',
    nome: 'Simulação de gestão de conta',
    curto: 'Gestão de conta',
    status: 'em_producao',
    resumo:
      'A reunião mensal com o cliente: o relatório de entregas e de créditos, a cobrança por resultado, a expectativa que desalinhou e a próxima frente do Grupo.',
  },
  {
    id: 'gestao',
    nome: 'Simulação de gestão de dados e equipe',
    curto: 'Gestão de dados e equipe',
    status: 'em_producao',
    resumo:
      'A liderança no dia a dia: ler os números do time, dar um retorno que mude o comportamento e conduzir a conversa difícil.',
  },
];
