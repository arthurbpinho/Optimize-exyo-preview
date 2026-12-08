import { useState } from 'react';
import { api } from '../api';
import { SeloExyo } from '../components/AssinaturaExyo';

// Login direto: sem cadastro, sem visitante. As contas são criadas pelo gestor.
export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await api.login(username, password);
      onLogin(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <section className="login-marca">
        <img src="/brand/optimize-negativo.png" alt="Grupo Optimize" />
        <div className="login-marca-texto">
          <div className="login-eyebrow">Simulações com IA · Grupo Optimize</div>
          <h1>Optimize Simulações</h1>
          <p className="login-slogan">Antes de tudo, vem diagnóstico. <b>Também na venda.</b></p>
          <p className="login-desc">
            O time comercial do Grupo Optimize conversa com clientes simulados por IA, por ligação,
            videochamada ou WhatsApp, e recebe uma avaliação da venda e um retorno escrito que aponta o
            momento, o porquê e o como. A primeira simulação é a de vendas; as próximas estão em produção.
          </p>
        </div>
        <div className="login-rodape">
          <span>Grupo Optimize · apresentação</span>
          <SeloExyo tom="escuro" />
        </div>
      </section>

      <div className="login-form-lado">
        <div className="login-card">
          <h2>Entrar</h2>
          <p className="subtitle">Use o acesso que o seu gestor criou.</p>

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username">Usuário</label>
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                autoCapitalize="none"
                required
              />
            </div>
            <div>
              <label htmlFor="password">Senha</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <div className="alert error">{error}</div>}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
          <div className="login-assinatura"><SeloExyo tom="claro" /></div>
        </div>
      </div>
    </div>
  );
}
