# Orbit Game Launcher

Launcher e biblioteca de jogos **original** para PC/web, feito com HTML, CSS e JavaScript puros.

> Sem emulação, sem ROMs, sem arquivos de console e sem conteúdo de terceiros. Os jogos de exemplo são projetos próprios ou demonstrações fictícias; o botão Jogar apenas abre o link cadastrado pelo usuário.

## Funcionalidades
- Biblioteca com capa gerada, gênero, plataforma, ano, nota e descrição
- Busca, filtro por gênero/favoritos/instalados e ordenação
- Favoritar, instalar/desinstalar (estado na biblioteca) e remover
- Lançar jogo instalado pelo link cadastrado e registrar último acesso
- Tempo jogado e estatísticas da biblioteca
- Adicionar jogos próprios
- Exportar/importar biblioteca em JSON
- Persistência local com `localStorage`
- Layout responsivo para desktop e celular

## Como rodar
Abra `index.html` no navegador, ou sirva a pasta:
```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Testes
```bash
npm test
npm run check
```

## Estrutura
- `src/launcher.js` — lógica da biblioteca (testável, sem DOM)
- `src/app.js` — interface
- `src/style.css` — visual
- `tests/` — testes com `node --test`
- `docs/guia-entrevista.md` — como explicar o projeto

## English
Original PC/web game launcher and library in vanilla HTML/CSS/JavaScript. No emulation, no ROMs, no console files. Search, filters, favorites, install state, playtime, stats, add your own games, JSON export/import and local persistence. Open `index.html` to run; `npm test` to test.

---
<!-- marca-iran-vilacas -->
### ✦ Marca do autor

<p align="center"><img src="https://raw.githubusercontent.com/IranVilacas/IranVilacas/main/assets/marca-iran.jpg" alt="Marca de Iran Vilacas" width="420"></p>

**Iran Vilacas** — Analista de Desenvolvimento Jr. | Sistemas de Informação  
[GitHub](https://github.com/IranVilacas) · [LinkedIn](https://www.linkedin.com/in/iran-vilacas-0ba99320a/) · Rio das Ostras/RJ, Brasil

> Construído com curiosidade, código e persistência. — **Iran Vilacas**
