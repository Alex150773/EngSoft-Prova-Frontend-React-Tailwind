import CrudPage from './CrudPage.jsx';

export default function Users() {
  return (
    <CrudPage
      title="Usuários"
      description="CRUD de usuários armazenados no banco relacional MySQL. Requer perfil administrador."
      endpoint="/users"
      idField="id"
      emptyForm={{
        name: '',
        email: '',
        password: '',
        role: 'user'
      }}
      columns={[
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Nome' },
        { key: 'email', label: 'E-mail' },
        { key: 'role', label: 'Perfil' }
      ]}
      fields={[
        { name: 'name', label: 'Nome' },
        { name: 'email', label: 'E-mail', type: 'email' },
        { name: 'password', label: 'Senha', type: 'password' },
        {
          name: 'role',
          label: 'Perfil',
          options: [
            { value: 'user', label: 'Usuário' },
            { value: 'admin', label: 'Administrador' }
          ]
        }
      ]}
    />
  );
}
