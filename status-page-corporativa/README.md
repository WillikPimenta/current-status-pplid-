# Status Page Corporativa

Aplicacao fullstack para acompanhamento de disponibilidade operacional em ambiente corporativo interno. A solucao foi inspirada em paginas publicas de status, mas organizada para monitorar aplicativos, bots, automacoes, indicadores, relatorios, integracoes, APIs, incidentes ativos, manutencoes programadas e historico operacional.

## Objetivo

Permitir que times operacionais e liderancas visualizem rapidamente:

- Status geral do ambiente.
- Servicos monitorados agrupados por categoria.
- Incidentes ativos com resumo executivo em destaque.
- Detalhamento tecnico de impacto, contorno e atualizacoes.
- Manutencoes programadas.
- Historico recente de incidentes resolvidos e manutencoes concluidas.
- Percentual de disponibilidade por servico.

Os dados de exemplo sao ficticios e genericos. Nenhum dado sensivel deve ser cadastrado no projeto.

## Arquitetura

O projeto e dividido em duas aplicacoes:

- `backend/`: API REST com Django, Django REST Framework, SQLite e Django Admin.
- `frontend/`: interface React com Vite, Tailwind CSS e Axios.

O frontend tenta consultar a API Django em `http://localhost:8000/api`. Se a API estiver indisponivel, a tela usa automaticamente dados locais de demonstracao e exibe um banner discreto de fallback.

## Tecnologias usadas

### Backend

- Python
- Django
- Django REST Framework
- django-cors-headers
- SQLite
- Django Admin

### Frontend

- React
- Vite
- Tailwind CSS
- JavaScript
- Axios

## Estrutura de pastas

```text
status-page-corporativa/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/
│   ├── apps/
│   │   ├── services/
│   │   ├── incidents/
│   │   └── maintenances/
│   └── seed_data.py
├── frontend/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public/
│   └── src/
│       ├── api/
│       ├── data/
│       ├── components/
│       └── utils/
├── README.md
└── .gitignore
```

## Como rodar o backend

```bash
cd backend
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```

Instale as dependencias e prepare o banco:

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

A API ficara disponivel em:

```text
http://localhost:8000/api/
```

## Como popular dados iniciais

Depois de executar as migrations:

```bash
cd backend
python seed_data.py
```

O script e idempotente: pode ser executado novamente para recriar ou atualizar os exemplos sem duplicar registros principais.

## Como acessar o Django Admin

Crie um superusuario:

```bash
cd backend
python manage.py createsuperuser
```

Inicie o servidor:

```bash
python manage.py runserver
```

Acesse:

```text
http://localhost:8000/admin/
```

## Como rodar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Acesse:

```text
http://localhost:5173
```

## Endpoints principais

```text
GET    /api/services/
POST   /api/services/
GET    /api/services/{id}/
PUT    /api/services/{id}/
DELETE /api/services/{id}/

GET    /api/incidents/
POST   /api/incidents/
GET    /api/incidents/{id}/
PUT    /api/incidents/{id}/
DELETE /api/incidents/{id}/
GET    /api/incidents/active/

GET    /api/maintenances/
POST   /api/maintenances/
GET    /api/maintenances/{id}/
PUT    /api/maintenances/{id}/
DELETE /api/maintenances/{id}/

GET    /api/status/summary/
```

## Como editar servicos

1. Acesse o Django Admin.
2. Abra `Servicos`.
3. Cadastre ou edite nome, grupo, descricao, status, uptime, responsavel e criticidade.
4. Salve.

O frontend renderiza automaticamente qualquer servico novo. Para criar uma nova categoria, basta preencher um novo valor no campo `group`; a interface agrupa dinamicamente pelo valor vindo da API.

## Como abrir incidente

1. Acesse o Django Admin.
2. Abra `Incidentes`.
3. Escolha o servico afetado.
4. Preencha `summary`, severidade, status, descricao, impacto e contorno.
5. Salve.

Incidentes com status diferente de `resolvido` aparecem automaticamente em `Incidentes ativos`.

## Como resolver incidente

1. Acesse o incidente no Django Admin.
2. Altere o status para `resolvido`.
3. Preencha `resolved_at`.
4. Preencha `root_cause` se a causa raiz ja estiver confirmada.
5. Salve.

Depois disso, o incidente deixa a lista ativa e passa a compor o historico recente.

## Como cadastrar manutencao

1. Acesse o Django Admin.
2. Abra `Manutencoes`.
3. Escolha o servico, informe titulo, descricao, impacto, janela, responsavel e status.
4. Salve.

Manutencoes com status `scheduled` ou `in_progress` aparecem na secao de manutencoes programadas. Manutencoes `completed` aparecem no historico recente.

## Campo `summary` do incidente

O campo `summary` e obrigatorio e deve ser usado como resumo executivo do incidente. Ele e exibido com destaque no frontend e tambem usado no texto copiado pelo botao `Copiar resumo`.

Exemplo:

```text
Falha na atualizacao do indicador de falhas criticas impactando o acompanhamento diario.
```

Use `description` para o detalhamento tecnico, evidencias, analise e atualizacoes de acompanhamento.

## Botao "Copiar resumo"

Cada incidente ativo exibe um botao `Copiar resumo`. O texto copiado segue o formato:

```text
[STATUS OPERACIONAL]
Incidente: {summary}
Servico afetado: {service}
Severidade: {severity}
Status: {status}
Impacto: {impact}
Ultima atualizacao: {updated_at}
```

Esse texto pode ser colado em canais internos, reunioes de acompanhamento ou comunicados operacionais.

## Fallback para mocks

O frontend usa `src/api/statusApi.js` para buscar dados em:

```js
const API_BASE_URL = "http://localhost:8000/api";
```

Se qualquer chamada falhar, o frontend carrega automaticamente:

- `src/data/mockServices.js`
- `src/data/mockIncidents.js`
- `src/data/mockMaintenances.js`

Quando isso acontece, a pagina mostra:

```text
API indisponivel no momento. Exibindo dados locais de demonstracao.
```

## Manutencao futura

O sistema foi preparado para ser facil de manter:

- Renomear servicos exige alterar apenas o cadastro no Django Admin.
- Adicionar servicos exige apenas novo cadastro no Django Admin.
- Criar grupos/categorias exige apenas preencher um novo valor no campo `group`.
- Adicionar incidentes exige apenas cadastro no Django Admin.
- Adicionar manutencoes exige apenas cadastro no Django Admin.
- Labels, cores e traducoes de status ficam centralizadas em `frontend/src/utils/statusUtils.js`.
- Componentes React nao possuem nomes fixos de servicos, categorias ou grupos.
- O frontend renderiza automaticamente qualquer novo grupo vindo da API.

## Como publicar o frontend futuramente

Para gerar os arquivos estaticos:

```bash
cd frontend
npm run build
```

O resultado sera criado em `frontend/dist/`. Em uma publicacao corporativa, esse diretorio pode ser servido por um servidor web interno, pipeline de CI/CD, plataforma de hospedagem estatica ou integrado a uma estrategia futura com autenticao corporativa.

Antes de publicar, ajuste a URL da API em `src/api/statusApi.js` para o endereco do backend corporativo.

## Proximas melhorias

- Login corporativo.
- Integracao com Microsoft Teams.
- Integracao com Power Automate.
- Abertura de incidente via Forms.
- Health checks automaticos.
- Monitoramento real de bots.
- Metricas de MTTR e MTBF.
- Historico de disponibilidade por servico.
- Dashboard administrativo.
- Filtros por area responsavel.
- Notificacoes automaticas.
- Exportacao de historico em CSV.
