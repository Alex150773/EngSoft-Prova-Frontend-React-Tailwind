import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Car, Home, LogOut, Menu, Shirt, UserRound, Users, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

const links = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/usuarios', label: 'Usuários', icon: Users },
  { to: '/carros', label: 'Carros', icon: Car },
  { to: '/motos', label: 'Motos', icon: UserRound },
  { to: '/marcas-roupa', label: 'Marcas de Roupa', icon: Shirt }
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const navContent = (
    <>
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
              isActive
                ? 'bg-blue-600 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-bold text-slate-900">
            Prova Frontend
          </Link>

          <button
            className="rounded-lg border p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="hidden items-center gap-3 md:flex">
            <span className="text-sm text-slate-600">
              {user?.name || user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              <LogOut size={16} />
              Sair
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="border-b bg-white px-4 py-3 md:hidden">
          <nav className="grid gap-2">{navContent}</nav>
          <button
            onClick={handleLogout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-sm font-medium text-white"
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[240px_1fr]">
        <aside className="hidden rounded-2xl border bg-white p-4 shadow-sm md:block">
          <nav className="grid gap-2">{navContent}</nav>
        </aside>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
