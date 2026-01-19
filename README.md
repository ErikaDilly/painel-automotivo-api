# 🚗 Painel Automotivo API

API REST desenvolvida em **Node.js + Express** para simular um painel automotivo, permitindo controlar luzes de **alerta**, **farol** e **seta**, com documentação interativa via **Swagger (OpenAPI 3.0)**.

Este projeto tem foco **educacional e demonstrativo**, seguindo boas práticas de backend e documentação de APIs.

---

## 📌 Funcionalidades

* 🚨 Ligar/Desligar alerta
* 💡 Ligar/Desligar farol
* ↔️ Ligar/Desligar seta
* 🔍 Consultar status do painel em tempo real
* 📘 Documentação interativa com Swagger

---

## 🛠️ Tecnologias Utilizadas

* **Node.js**
* **Express**
* **Swagger UI Express**
* **Swagger JSDoc**
* **JavaScript (ES6)**

---

## 📂 Estrutura do Projeto

```
painel-automotivo-api/
│
├── index.js              # Inicialização do servidor
├── swagger.js            # Configuração do Swagger
├── painel/
│   ├── painel.js         # Regra de negócio do painel
│   └── painel.routes.js  # Rotas da API
│
├── package.json
└── README.md
```

---

## ▶️ Como Executar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/painel-automotivo-api.git
cd painel-automotivo-api
```

### 2️⃣ Instalar dependências

```bash
npm install
```

### 3️⃣ Iniciar o servidor

```bash
node index.js
```

O servidor será iniciado em:

```
http://localhost:3000
```

---

## 📘 Documentação da API (Swagger)

Após iniciar o projeto, acesse no navegador:

```
http://localhost:3000/api-docs
```

No Swagger é possível:

* Visualizar todos os endpoints
* Ver exemplos de respostas
* Testar a API diretamente pelo botão **Try it out**

---

## 🔗 Endpoints Disponíveis

### 🔍 Consultar status do painel

```
GET /painel/status
```

### 🚨 Alternar alerta

```
POST /painel/alerta
```

### 💡 Alternar farol

```
POST /painel/farol
```

### ↔️ Alternar seta

```
POST /painel/seta
```

---

## 🧪 Testes da API

Os endpoints podem ser testados de três formas:

* 📘 Swagger UI (`/api-docs`)
* 🧪 Postman
* 💻 Insomnia

---

## 📚 Conceitos Aplicados

* API REST
* Documentação OpenAPI (Swagger)
* Separação de responsabilidades
* Controle de estado em memória
* Boas práticas de versionamento com Git

---

## 🚀 Próximas Evoluções (Roadmap)

* 🔐 Autenticação JWT
* 💾 Persistência em banco de dados
* 🔄 WebSocket para tempo real
* 🧪 Testes automatizados (Jest)
* 🐳 Dockerização do projeto

---

## 👩‍💻 Autora

**Érika Dilliany Gaya Rabelo dos Santos**
Desenvolvedora em formação com foco em Backend, APIs e Engenharia de Software.

---

## 📄 Licença

Este projeto é de uso educacional e livre para estudos.
