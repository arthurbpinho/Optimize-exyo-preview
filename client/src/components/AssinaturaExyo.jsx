// A assinatura da Exyo, que desenvolveu o app: o selo (“Desenvolvido por exyo”)
// e a faixa do rodapé. Usa a identidade da Exyo (ciano, Sora, fundo preto) só
// aqui; o resto do app é Grupo Optimize.
const SITE_EXYO = 'https://exyo.com.br/';

export function SeloExyo({ tom = 'escuro', className = '' }) {
  return (
    <a
      className={`exyo-selo exyo-selo-${tom} ${className}`}
      href={SITE_EXYO}
      target="_blank"
      rel="noopener noreferrer"
      title="Exyo · exyo.com.br"
    >
      <span className="exyo-fio" aria-hidden="true" />
      <span className="exyo-selo-txt">Desenvolvido por</span>
      <img src={tom === 'escuro' ? '/brand/exyo-negativo.png' : '/brand/exyo.png'} alt="Exyo" />
    </a>
  );
}

export function RodapeExyo() {
  return (
    <footer className="rodape-exyo">
      <div className="rodape-exyo-marcas">
        <img src="/brand/optimize-negativo.png" alt="Grupo Optimize" className="rodape-optimize" />
        <span className="rodape-x" aria-hidden="true">×</span>
        <img src="/brand/exyo-negativo.png" alt="Exyo" className="rodape-exyo-logo" />
      </div>
      <p>
        Optimize Simulações é uma apresentação da <a href={SITE_EXYO} target="_blank" rel="noopener noreferrer">Exyo</a> para
        o <a href="https://grupooptimize.com.br/" target="_blank" rel="noopener noreferrer">Grupo Optimize</a>: pessoas
        simuladas por IA, avaliação por critérios de venda e um retorno escrito que aponta o momento, o porquê e o como.
      </p>
    </footer>
  );
}
