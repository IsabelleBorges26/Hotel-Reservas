# 🏨 Hotel Reservas

Sistema web full-stack para gerenciamento de quartos e reservas de hotel, desenvolvido como atividade prática da disciplina de Desenvolvimento Web.

---

# 📖 Sobre o Projeto

O sistema foi desenvolvido com o objetivo de permitir o gerenciamento de quartos e reservas de um hotel, realizando a integração entre front-end, back-end e banco de dados.

A aplicação possibilita:

- Cadastro de quartos;
- Visualização dos quartos cadastrados;
- Exclusão de quartos;
- Cadastro de reservas;
- Visualização das reservas associadas aos quartos;
- Exclusão de reservas.

---

# 🎯 Objetivo da Atividade

Desenvolver um sistema web completo para gerenciamento de quartos e reservas de hotel, aplicando conceitos de:

- Front-End;
- Back-End;
- APIs REST;
- Banco de Dados Relacional;
- Integração entre sistemas.

---

# 🛠 Tecnologias Utilizadas

## IDE Utilizada

- Visual Studio Code

## Linguagens Utilizadas

- HTML5
- CSS3
- JavaScript
- SQL

## Back-End

- Node.js
- Express.js

## ORM

- Prisma ORM

---

# 🔧 Infraestrutura Utilizada

## SGBD

- MySQL 8.0

## Servidor de Aplicação

- Node.js v22.17.1

## Framework

- Express.js v5.2.1

## ORM

- Prisma ORM v6.19.3

---

# 📂 Estrutura do Projeto

```text
hotelreservas
│
├── api
│   ├── prisma
│   ├── src
│   │   ├── controllers
│   │   ├── routes
│   │   └── ...
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── web
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── docs
│   ├── banco.sql
│   └── insomnia.json
│
├── wireframes
│   ├── tela-principal.png
│   ├── cadastro-quarto.png
│   ├── reservas.png
│   └── cadastro-reserva.png
│
└── README.md
```

---

# 🗄 Modelo de Banco de Dados

## Tabela: quartos

| Campo | Tipo |
|---------|---------|
| id | INT |
| numero | VARCHAR(10) |
| tipo | VARCHAR(50) |

## Tabela: reservas

| Campo | Tipo |
|---------|---------|
| id | INT |
| hospede | VARCHAR(100) |
| data_entrada | DATE |
| data_saida | DATE |
| quarto_id | INT |

## Relacionamento

- Um quarto pode possuir várias reservas.
- Uma reserva pertence a apenas um quarto.

---

# ⚙ Funcionalidades Implementadas

## Gerenciamento de Quartos

### Cadastro de Quarto

Permite informar:

- Número do quarto;
- Tipo do quarto.

### Listagem de Quartos

Exibe:

- Número do quarto;
- Tipo do quarto;
- Botão para visualizar reservas;
- Botão para excluir.

### Exclusão de Quarto

Ao clicar no botão de exclusão, uma confirmação é exibida antes da remoção.

---

## Gerenciamento de Reservas

### Cadastro de Reserva

Permite informar:

- Nome do hóspede;
- Data de entrada;
- Data de saída.

A reserva é automaticamente associada ao quarto selecionado.

### Listagem de Reservas

Exibe:

- Código da reserva;
- Nome do hóspede;
- Data de entrada;
- Data de saída;
- Botão para excluir reserva.

### Exclusão de Reserva

Ao clicar no botão de exclusão, uma confirmação é exibida antes da remoção.

---

# 🚀 Passo a Passo para Execução do Projeto

## 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/hotelreservas.git
```

## 2. Acessar a Pasta da API

```bash
cd api
```

## 3. Instalar as Dependências

```bash
npm install
```

## 4. Criar o Banco de Dados

No MySQL execute:

```sql
CREATE DATABASE hotelreserva;
```

## 5. Configurar o Arquivo .env

Criar o arquivo `.env` na pasta `api`:

```env
PORT=3000
DATABASE_URL="mysql://root@localhost:3306/hotelreserva"
```

Caso utilize senha:

```env
PORT=3000
DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/hotelreserva"
```

## 6. Gerar o Prisma Client

```bash
npx prisma generate
```

## 7. Criar as Tabelas no Banco

```bash
npx prisma db push
```

## 8. Executar o Back-End

```bash
npm run dev
```

Servidor disponível em:

```text
http://localhost:3000
```

## 9. Executar o Front-End

Abrir o arquivo:

```text
web/index.html
```

em qualquer navegador.

---

# 📌 Endpoints da API

## Quartos

### Listar Quartos

```http
GET /quartos
```

### Cadastrar Quarto

```http
POST /quartos
```

Exemplo:

```json
{
  "numero": "101",
  "tipo": "Standard"
}
```

### Excluir Quarto

```http
DELETE /quartos/:id
```

---

## Reservas

### Listar Todas as Reservas

```http
GET /reservas
```

### Listar Reservas por Quarto

```http
GET /reservas/quarto/:quarto_id
```

### Cadastrar Reserva

```http
POST /reservas
```

Exemplo:

```json
{
  "hospede": "João Silva",
  "data_entrada": "2026-06-12",
  "data_saida": "2026-06-15",
  "quarto_id": 1
}
```

### Excluir Reserva

```http
DELETE /reservas/:id
```

---

# 📷 Prints das Telas

## Tela de referência

![Tela de referência](wireframes/1.png)

## Tela de Inicial

![Tela de Inicial](wireframes/2.png)

## Cadastro de Quarto

![Cadastro de Quarto](wireframes/3.png)

## Reservas por quarto

![Tela de Reservas por quarto](wireframes/4.png)

## Lista de reservas

![Tela de Reservas por quarto](5.png)

## Cadastro de Reserva

![Cadastro de Reserva](wireframes/6.png)

---

# 📄 Documentação Complementar

A pasta `docs` contém:

- Script SQL do banco de dados;
- Exportação das requisições utilizadas para testes da API no Insomnia.

---

# 👩‍💻 Desenvolvedora

**Isabelle Borges**

Projeto desenvolvido para fins acadêmicos como atividade prática da disciplina de Desenvolvimento Web.

---

# 📚 Licença

Projeto desenvolvido exclusivamente para fins educacionais.