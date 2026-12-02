# Raiz · protótipo das telas (FIAP · PBL Fase 4)

Versão web das telas do Raiz, caderno de campo digital para a agricultura familiar (ODS 2, meta 2.3). Feito com HTML, Tailwind CSS e JavaScript, do jeito que as apostilas das Fases 3 e 4 ensinam.

- **Pitch Vídeo (Fase 4):** https://youtu.be/IAQuZjM8VLc
- **Protótipo online (deploy):** https://bug-hunters-fiap.github.io/Raiz-Fase4/
- **Repositório:** https://github.com/BUG-HUNTERS-FIAP/Raiz-Fase4
- **Versão da Fase 3:** https://richardalmeida-dev.github.io/Raiz-Fase3/ (Pitch Vídeo da Fase 3: https://youtu.be/I5J52yaLe0c)

## Integrantes · Grupo Bug Hunters

| Nome completo | RM |
|---|---|
| Alexandre Oliveira Machado | RM575671 |
| Francisco Wellington da Silva Rodrigues | RM566700 |
| Luiza Eduarda Luza Neckel | RM576827 |
| Paulo Henrique Oliveira Freitas | RM574796 |
| Richard Henrique Godoy de Almeida | RM574660 |

## Como abrir

Abra o arquivo `dist/index.html` no navegador (ou o `index.html` da raiz, que leva até ele). Ele abre a página de boas-vindas, e o botão "Acessar plataforma" leva ao painel (`dist/painel.html`). O CSS já está gerado em `dist/css/styles.css`, então não precisa instalar nada só para ver.

O Pitch Vídeo das boas-vindas e do Início é do YouTube. Aberto direto do computador (endereço `file://`), o YouTube pode recusar o player. Nesse caso, use o link logo abaixo do vídeo ou a versão online.

Para editar as classes do Tailwind, gere o CSS de novo (igual à aula de Tailwind):

```
npm install
npm run build
```

O `npm run build` fica rodando com `--watch` e atualiza o CSS sempre que uma classe muda no HTML ou no JS.

## Página de boas-vindas (nova na Fase 4)

Primeira página do site, feita a partir do feedback do professor: explica o que é o Raiz antes de mostrar os números. Tem a apresentação do projeto, os 6 cards do que dá para fazer em cada tela, o Pitch Vídeo com o link e o rodapé sobre a norma de rastreabilidade (INC 02/2018, MAPA e Anvisa).

## As 5 seções do painel

1. **Início (home):** saudação, atalhos, resumo (aplicações, lotes e talhões em carência), talhões, últimos registros e o Pitch Vídeo com o link.
2. **Registrar aplicação:** registro por voz (simulado) ou pelo formulário. Ao salvar, mostra a data em que o talhão vai poder ser colhido.
3. **Talhões e lotes:** prazo de carência e histórico de cada talhão. Na colheita, gera o lote com etiqueta e QR Code, e mostra o relatório com todos os registros. Talhão em carência fica bloqueado na colheita.
   - **Nova na Fase 4: pesquisa e filtro de talhões.**
     - busca por nome ou cultura enquanto digita, com ou sem acento, e a parte encontrada fica marcada no nome;
     - sugestões da busca (`datalist`);
     - botões de situação (Todos, Liberados, Em carência) com a quantidade de talhões em cada um;
     - ordenação por número, menos dias para colher, maior área ou cultura;
     - contador de resultados, aviso quando nada é encontrado e botão Limpar filtros;
     - faixa com a próxima liberação e barra com os dias de carência que já passaram;
     - botão "Colher" nos talhões liberados, que já escolhe o talhão no formulário de colheita;
     - os cartões de talhão do Início abrem a tela Talhões já filtrada no talhão clicado.
4. **Procedência:** o que o comprador vê ao escanear o QR do lote.
5. **Fale Conosco:** formulário com validação em JavaScript (nova na Fase 4) e a equipe do projeto.
   - **Nome completo:** obrigatório, com nome e sobrenome, e pelo menos 2 letras em cada um.
   - **E-mail:** obrigatório e em formato válido.
   - **Mensagem:** obrigatória, de 20 a 500 caracteres, com contador.
   - Também valida o perfil, o assunto e o aceite. Cada erro aparece embaixo do campo, e o envio mostra uma confirmação. O envio é simulado: nenhum dado sai do navegador.

O app funciona de verdade dentro da página: o que você registra aparece no Início, nos Talhões, no relatório e na Procedência. Os dados ficam em arrays na memória, então ao recarregar a página tudo volta ao exemplo inicial (nesta fase não há banco de dados).

## Usabilidade (Fase 4)

- Menu igual em todas as telas, com a tela atual marcada e a seção no endereço (dá para voltar e compartilhar o link).
- Layout para celular, tablet e computador, com menu fixo embaixo no celular.
- Foco visível e navegação pelo teclado, textos alternativos e avisos lidos pelo leitor de tela.
- Modo escuro lembrado para a próxima visita e respeito à preferência de menos movimento.
- Mensagens de erro claras nos formulários e confirmação depois de cada ação.
- Imagens em WebP e CSS minificado no deploy.

## Recursos usados (das aulas)

- **HTML5 semântico:** `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `fieldset`/`legend`, `table`, `iframe`.
- **Validação em JavaScript no Fale Conosco (Fase 4):** funções de validação por campo, `trim`, `split`, expressão regular para o formato do e-mail, contador de caracteres com o evento `input` e mensagens de erro no DOM.
- **Validação do HTML5 nos outros formulários:** `required`, `type="email"`, `type="tel"`, `type="number"` com `min`/`max`, `type="date"` com `max`, `pattern`, `minlength` e `maxlength`.
- **Tailwind CSS (aula 02):**
  - instalação pela CLI;
  - `src/input.css` com `@import "tailwindcss"`;
  - cores da marca no `@theme` (namespace `--color-`) e fonte Inter importada do Google Fonts (`--font-inter`);
  - box model, flexbox, grid e breakpoints `sm`/`md`/`lg` (mobile first);
  - `hover:` com `duration-`, valor arbitrário com `bg-[url(...)]`;
  - modo escuro com `@custom-variant dark` e `classList.toggle('dark')`.
- **JavaScript (aulas 03 e 06):**
  - `const`/`let`, objetos e arrays (`push`, `filter`, `sort`, `slice`), funções e arrow functions;
  - `if`/`else` e `for`, template strings;
  - objeto `Date` (cálculo da carência) e métodos de String (`split`, `trim`, `replace`, `includes`, `indexOf`, `slice`, `toLowerCase`, `localeCompare`);
  - `alert`;
  - DOM com `getElementById`, `querySelector`, `querySelectorAll`, `createElement`, `append`, `innerText`, `innerHTML`, `value`, `classList` e `addEventListener`;
  - eventos `input`, `change` e `click`, `setAttribute` (atributos de acessibilidade `aria-pressed`, `aria-live` e `role="progressbar"`), `focus`, `scrollIntoView` e `setTimeout`.

## Onde editar

- **Pitch Vídeo:** em `dist/index.html` (boas-vindas), procure `PITCH VÍDEO`, e também em `dist/painel.html`. O ID do vídeo aparece no `src` do iframe e no `href` do link.
- **Equipe:** em `dist/painel.html`, procure `Equipe do projeto`.
- **Cores:** em `src/input.css`, bloco `@theme`. Depois rode `npm run build`.

## Deploy (GitHub Pages)

O site é publicado pelo GitHub Actions (arquivo `.github/workflows/deploy.yml`). Configuração feita uma vez no repositório: **Settings > Pages > Build and deployment > Source: GitHub Actions**. Depois disso, a cada push na branch `main`, o GitHub:

1. instala as dependências (`npm ci`);
2. gera o CSS minificado (`npm run build:site`);
3. publica a pasta `dist/` em https://bug-hunters-fiap.github.io/Raiz-Fase4/.

O andamento aparece na aba **Actions** do repositório. Endereço que não existe mostra a página `dist/404.html`, com um botão para voltar ao site.

## Estrutura

```
Raiz-Fase4-BugHunters.pdf  (nomes completos do grupo, link do Pitch Vídeo e do deploy)
README.md
.github/workflows/deploy.yml  (deploy automático no GitHub Pages)
index.html               (atalho para dist/index.html)
package.json
package-lock.json
src/input.css            (entrada do Tailwind, não vai para o navegador)
dist/
  index.html             (boas-vindas, primeira página do site)
  painel.html            (painel com as telas do Raiz)
  404.html               (página de endereço não encontrado)
  css/styles.css         (CSS gerado pelo Tailwind)
  js/app.js
  images/
```

Nomes, lugares e números das telas são dados de demonstração.
