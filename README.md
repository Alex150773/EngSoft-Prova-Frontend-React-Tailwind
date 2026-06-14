# EngSoft Prova Frontend React Tailwind

Frontend desenvolvido em **React + Vite + Tailwind CSS** para consumir a API backend da atividade anterior.

## Backend utilizado:
https://github.com/Alex150773/EngSoft-P2-API-Express-SQL-NoSQL


## Funcionalidades

- Tela de login integrada com o backend.
- Armazenamento do token JWT no navegador.
- Rotas protegidas para usuário autenticado.
- Navegação entre telas.
- CRUD de usuários.
- CRUD de carros.
- CRUD de motos.
- CRUD de marcas de roupa.
- Mensagens de sucesso e erro.
- Layout responsivo para desktop e mobile.
- Execução via Docker.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Docker
- Docker Compose

## Como executar

Primeiro, suba o backend da atividade anterior:

```bash
docker compose up -d --build
```

Depois, na pasta deste frontend, execute:

```bash
docker compose up -d --build
```

Acesse:

```text
http://localhost:5173
```

## Variável de ambiente

Arquivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## Login

Na tela inicial, clique em **Criar administrador padrão** ou cadastre o administrador pelo Swagger do backend.

Dados sugeridos:

```json
{
  "name": "Administrador",
  "email": "admin@email.com",
  "password": "123456",
  "role": "admin"
}
```

Depois faça login com:

```text
admin@email.com
123456
```

## Observação

Este projeto foi criado separado do backend porque representa a prova de frontend, enquanto o backend representa o trabalho anterior.
