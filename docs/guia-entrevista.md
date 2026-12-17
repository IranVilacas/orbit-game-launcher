# Guia de entrevista — Orbit Game Launcher
- **Problema:** organizar jogos de PC/web num só lugar, como launchers comerciais, mas com código próprio.
- **Decisão:** separar lógica (`launcher.js`, pura e testável) da interface (`app.js`, DOM).
- **Segurança:** validação de ID/título/URL (bloqueia `javascript:`), escape de HTML ao renderizar, `noopener` ao abrir links.
- **Persistência:** `localStorage` + export/import JSON validado (sem IDs duplicados).
- **Testes:** 10 testes cobrindo CRUD, busca, filtros, ordenação, lançamento, tempo e importação.
- **Limites honestos:** "instalar" é estado da biblioteca, não baixa arquivos; lançar abre o link cadastrado. Sem emulação nem arquivos de console.
- **Próximos passos:** PWA, capas por upload, sincronização com backend e perfis.
