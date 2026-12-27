# Plano do portfólio

Documento de referência para os agentes `recrutador-tech` e `dev-senior` (`.claude/agents/`).
Atualize-o a cada decisão nova ou tarefa concluída.

## Objetivo

Fazer com que recrutadores, principalmente do Canadá, conheçam o Max como desenvolvedor e entrem em contato,
sem perder oportunidades no Brasil, em Portugal e em vagas remotas de outros países.

## Decisões de posicionamento

- **Dois idiomas, um só site:** `/` em PT-BR e `/en/` em inglês, na mesma base de código.
- **Canadá só na versão EN**, como preferência ("Canada preferred"), sem excluir outros países.
  A versão PT não menciona emigração (recrutador brasileiro lê como risco de saída).
- **Inglês:** nunca omitir e nunca usar o rótulo "A1".
  - PT: "Inglês: básico, em estudo ativo".
  - EN: "English: actively improving", com nível de teste real (ex.: EF SET) e meta, quando houver.
- **Contato público:** LinkedIn, GitHub e formulário (Netlify Forms). WhatsApp só no currículo privado.
- **Currículos:** público PT e EN (sem telefone e sem e-mail) no site; versões com WhatsApp ficam fora do repositório.

## Dados confirmados do candidato

- Localização: Paço do Lumiar – MA (Grande São Luís), Brasil. Fuso UTC−3.
  No inglês: "São Luís Metropolitan Area, Brazil".
- Empresa atual (VIP Leilões):
  - Desenvolvedor Full Stack: Ago/2025 – Presente. Em tempo integral como dev desde Ago/2026.
  - Analista de TI / Suporte Sistêmico: Fev/2019 – Ago/2026 (de Ago/2025 a Ago/2026 em paralelo com o desenvolvimento).
- Pipoca Ágil (voluntário), Desenvolvedor Frontend: Abr/2025 – Fev/2026. Plataforma da ONG Gabriel.
- Dr. SuporTI, Analista de Suporte Técnico: Out/2017 – Fev/2019.
- Formação: Pós-Graduação em Desenvolvimento Full Stack (Descomplica, 2023–2024);
  Tecnólogo (CST) em Redes de Computadores (Faculdade Pitágoras, 2016–2019).
- CI/CD: só em projetos pessoais, com deploy contínuo na Netlify e na Vercel.

## Roadmap (uma branch por tarefa, sempre a partir da `main`)

| # | Branch | Escopo | Status |
|---|---|---|---|
| 1 | `fix/curriculo-publico-sem-telefone` | Currículo público PT sem dados pessoais | Concluído (PR #2) |
| 2 | — | Limpeza do histórico (dados pessoais removidos de todos os commits) | Concluído |
| 3 | `chore/claude-agents` | Agentes recrutador-tech e dev-senior + este plano | Concluído (PR #3) |
| 4 | `refactor/i18n-estrutura` | Textos em `src/i18n/`, Vite multipágina (`/` e `/en/`), metatags e hreflang, seletor de idioma | Concluído (PR #4) |
| 5 | `feat/conteudo-posicionamento` | Headline, disponibilidade, "Sobre mim", skills com texto, soft skills | Pendente |
| 6 | `feat/secao-experiencia` | Linha do tempo profissional nos dois idiomas | Em andamento |
| 7 | `feat/projetos-curadoria` | Ordem, cortes, descrições com papel e stack, demo só quando existir | Pendente |
| 8 | `feat/contato-netlify-forms` | Formulário de contato com honeypot e botão de contato na primeira tela | Pendente |
| 9 | `feat/site-en` | Revisão final do inglês e currículo público EN | Pendente |
| 10 | `chore/seo-meta` | sitemap.xml, robots.txt, og:image própria | Pendente |
| 11 | `docs/readme-bilingue` | README em PT e EN | Pendente |
| 12 | `chore/ci-github-actions` | Workflow de lint e build a cada PR (CI real para citar no currículo) | Proposta |

Fora deste repositório: um projeto .NET "vitrine" (ASP.NET Core Web API + EF Core + testes + Docker +
GitHub Actions + Swagger + README em inglês).

## Perguntas em aberto

1. Números do trabalho atual (funcionalidades/endpoints entregues, usuários ou unidades atendidas, melhorias mensuráveis).
2. Testes automatizados ou cloud (Azure/AWS) no trabalho?
3. Autorização de trabalho fora do Brasil (outra cidadania)? Pretende fazer ECA (WES) do diploma?
4. Modalidades aceitas: CLT, PJ, contractor em USD/CAD; prazo para realocação.
5. ScreenSound e Atmos são projetos de curso ou gerados por ferramenta? Duo Rico Pro tem deploy?
6. Contribuição específica na ONG Gabriel; o site está no ar?
7. Teste de inglês (EF SET/IELTS/CELPIP): nível atual, meta e prazo.
8. Título atual do LinkedIn e uso do "Open to Work".
