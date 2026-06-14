import PageHeader from '../components/PageHeader.jsx';

const cards = [
  {
    title: 'Autenticação JWT',
    text: 'O login salva o token no navegador e envia o Bearer Token nas rotas protegidas.'
  },
  {
    title: 'CRUD Integrado',
    text: 'Usuários, carros, motos e marcas de roupa são consumidos diretamente da API backend.'
  },
  {
    title: 'React + Tailwind',
    text: 'Interface responsiva, organizada por componentes, páginas, contexto e serviços.'
  },
  {
    title: 'Docker',
    text: 'O frontend possui Dockerfile e docker-compose para execução em container.'
  }
];

export default function Dashboard() {
  return (
    <>
      <PageHeader
        title="Painel Principal"
        description="Frontend React integrado ao backend da atividade anterior."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">{card.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Como apresentar</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>Abra a tela de login e faça autenticação.</li>
          <li>Mostre que o token JWT fica salvo e permite acessar páginas protegidas.</li>
          <li>Cadastre, liste, edite e remova registros em cada tela.</li>
          <li>Mostre o frontend rodando pelo Docker na porta 5173.</li>
        </ol>
      </div>
    </>
  );
}
