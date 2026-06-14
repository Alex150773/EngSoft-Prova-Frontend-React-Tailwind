import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { formatError } from '../utils/formatError.js';

export default function Login() {
  const [form, setForm] = useState({ email: 'admin@email.com', password: '123456' });
  const [message, setMessage] = useState('');
  const [type, setType] = useState('info');
  const [loading, setLoading] = useState(false);
  const { login, registerAdmin } = useAuth();
  const navigate = useNavigate();

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (error) {
      setType('error');
      setMessage(formatError(error) || 'Falha ao realizar login.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateAdmin() {
    setLoading(true);
    setMessage('');

    try {
      await registerAdmin();
      setType('success');
      setMessage('Administrador criado. Agora faça login.');
    } catch (error) {
      setType('error');
      setMessage(formatError(error) || 'Não foi possível criar administrador.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-blue-900 px-4 py-8">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Prova Fullstack</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Acesso ao Sistema</h1>
          <p className="mt-2 text-sm text-slate-600">
            Login integrado com JWT da API backend.
          </p>
        </div>

        <Alert type={type} message={message} onClose={() => setMessage('')} />

        <form onSubmit={handleSubmit} className="grid gap-4">
          <label>
            <span className="mb-1 block text-sm font-medium text-slate-700">E-mail</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          <label>
            <span className="mb-1 block text-sm font-medium text-slate-700">Senha</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          <button
            disabled={loading}
            className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? 'Processando...' : 'Entrar'}
          </button>
        </form>

        <button
          onClick={handleCreateAdmin}
          disabled={loading}
          className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          Criar administrador padrão
        </button>

        <p className="mt-5 rounded-xl bg-slate-100 p-3 text-xs text-slate-600">
          Usuário de teste: admin@email.com / 123456
        </p>
      </div>
    </div>
  );
}
