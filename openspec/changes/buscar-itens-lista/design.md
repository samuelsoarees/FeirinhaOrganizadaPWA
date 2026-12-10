## Context

- O motivo está em `proposal.md` (Why), e os requisitos nos deltas de `itens` e `tela-detalhe-lista` desta change.
- A tela de detalhe (`TelaDetalheLista`) já tem as peças necessárias:
  - `ordenarItens` e o `Intl.Collator('pt-BR', { sensitivity: 'base' })` em `src/dominio/itens.ts`, que já ignoram maiúsculas e acentos na ordem;
  - `useCamada`, que liga cada camada ao voltar do Android;
  - `useAnimacaoFlip`, que anima a troca de posição das linhas;
  - o padrão de abrir com `flushSync` dentro do toque, para o iPhone abrir o teclado (painel "Novo item", renomear).
- O cabeçalho tem "‹", nome, "✎" e "⋯", com botões de 44 px. Em 390 px de largura, mais um botão ainda deixa cerca de 180 px para o nome.

## Goals / Non-Goals

**Goals:**
- Achar um item digitando parte do nome, com o mesmo critério de acentos e maiúsculas da ordem alfabética.
- Regra de filtro no `dominio/`, coberta por Vitest, como o resto do app.
- Nenhuma mudança no banco, no backup ou nos totais.

**Non-Goals:**
- Buscar em todas as listas de uma vez, na tela de Listas.
- Guardar a última busca entre aberturas da lista.
- Buscar por valor, quantidade ou situação.
- Sugerir criar o item buscado quando nada é encontrado.

## Decisions

### 1. Filtro no domínio: `filtrarItens(itens, textoBusca)`
- `normalizarParaBusca(texto)`: `normalize('NFD')`, remove as marcas combinantes (`\p{M}`), `toLocaleLowerCase('pt-BR')` e tira os espaços das pontas. "Açaí" vira "acai".
- `filtrarItens` devolve a mesma lista quando o texto normalizado é vazio; senão, os itens cuja descrição normalizada contém o texto (`includes`). Como só filtra, a ordem que veio de `ordenarItens` se mantém.

Alternativa descartada: comparar com o `Intl.Collator` de `sensitivity: 'base'`. O Collator compara strings inteiras e não tem "contém"; montar a busca por partes com ele seria lento e complicado. A normalização NFD dá o mesmo resultado para o português.

### 2. Onde fica o campo: uma faixa abaixo do cabeçalho
A lupa entra no cabeçalho, entre o nome e o "✎". Ao tocar, aparece abaixo do cabeçalho a faixa de busca (`BarraBusca`): o campo com o ícone de lupa, `type="search"`, `enterKeyHint="search"`, sem corretor, e o botão "✕". O nome da lista continua visível.

Alternativa descartada: trocar o nome da lista pelo campo dentro do próprio cabeçalho. Some o contexto de qual lista está aberta e o campo fica espremido entre os botões.

O ícone da lupa é um SVG simples com `currentColor`, igual em todos os aparelhos. O emoji "🔍" sai colorido e diferente em cada sistema.

### 3. Estado da busca na tela e camada do voltar
- `busca: string | null` em `TelaDetalheLista`. `null` é a busca fechada; `''` é a busca aberta sem texto.
- A lupa abre com `flushSync(() => setBusca(''))`, e o campo recebe o foco num `useLayoutEffect` ao montar: o teclado do iPhone abre no mesmo toque. Tocar na lupa com a busca aberta fecha a busca.
- A busca aberta é uma camada (`useCamada`): o voltar do Android a fecha. Como é aberta antes do painel e do menu, ela fica embaixo deles na pilha e só fecha depois.
- O "‹" com a busca aberta fecha a busca, espera `pilha.aguardarSemCamadas()` e então chama `voltarParaListas()`. Sem isso, o `history.back()` do "‹" seria lido como o voltar que fecha a camada da busca. O mesmo vale para `sairListaInexistente`, que passa a fechar a busca junto com o painel e o modal.
- Enter no campo tira o foco (fecha o teclado) e mantém o filtro. Esc fecha a busca.
- Ao salvar um item novo, `salvarItem` fecha a busca antes de recarregar. Se a lista ficar sem itens depois de recarregar (exclusão do último item), a busca também fecha, já que a lupa some.

### 4. Lista exibida e totais
- `itensVisiveis = busca === null ? itens : filtrarItens(itens, busca)`, com `useMemo`. Pendentes, concluídos e o rótulo "Concluídos (N)" saem de `itensVisiveis`.
- `resumirItens(itens)` continua sobre a lista inteira: o rodapé não muda com a busca.
- Sem itens visíveis e com a lista não vazia, a tela mostra `Mensagens.detalhe.nenhumEncontrado(texto)` no lugar da lista, com o mesmo estilo do aviso de lista vazia.

### 5. Animação: filtrar não anima
`useAnimacaoFlip` ganha um terceiro parâmetro, `chaveSemAnimacao`. Quando essa chave muda (o texto da busca), o hook só mede as novas posições, sem animar. Assim, as linhas não deslizam a cada letra digitada, e marcar um item com a busca aberta continua animando a ida para os concluídos.

### 6. Textos
Em `Mensagens.detalhe`:
- `buscarItem`: "Buscar item" (rótulo da lupa e do campo, e placeholder);
- `fecharBusca`: "Fechar busca" (rótulo do "✕");
- `nenhumEncontrado(texto)`: "Nenhum item encontrado para “texto”.".

## Risks / Trade-offs

- [Item editado deixa de combinar com a busca e some da tela] → Comportamento esperado de um filtro; fechar a busca mostra tudo de novo.
- [Mais um botão no cabeçalho aperta o nome da lista] → O nome já termina em reticências; com 390 px sobram cerca de 180 px.
- [`type="search"` mostra um "x" próprio no Safari e no Chrome] → Escondido por CSS (`::-webkit-search-cancel-button`), para ficar só o "✕" do app.
