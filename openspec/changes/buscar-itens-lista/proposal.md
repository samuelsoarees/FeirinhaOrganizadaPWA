## Why

Na feira, com uma lista longa, o usuário precisa achar um item para marcar ou conferir o preço. A ordem alfabética ajuda, mas ainda obriga a rolar a tela. Uma busca pelo nome leva direto ao item: digitar "tom" mostra só "Tomate".

## What Changes

- O cabeçalho do detalhe da lista ganha um botão de **lupa**, entre o nome da lista e o "✎".
- Tocar na lupa abre, logo abaixo do cabeçalho, o campo "Buscar item" com o teclado aberto e um botão "✕" para fechar a busca.
- Enquanto o usuário digita, a lista mostra só os itens cuja descrição contém o texto digitado, em qualquer parte, sem diferenciar maiúsculas, minúsculas e acentos ("pimentao" acha "Pimentão", "americana" acha "Alface americana").
- Os itens encontrados continuam separados em pendentes e concluídos, na ordem alfabética. O rótulo "Concluídos (N)" conta só os concluídos encontrados.
- Sem nenhum item encontrado, a tela mostra "Nenhum item encontrado para “texto”."
- O rodapé continua com os totais da lista inteira: a busca só muda o que aparece, não as contas.
- Fechar a busca ("✕", a lupa de novo ou o voltar do Android) limpa o texto e mostra todos os itens.
- Com a busca aberta, marcar, editar e excluir funcionam como sempre.

### Premissas assumidas (ajustáveis na revisão)

- Ao salvar um **item novo** com a busca aberta, a busca fecha, para o item novo aparecer na lista mesmo que não combine com o texto buscado.
- A busca não é guardada: sair da lista ou recarregar o app volta a mostrar todos os itens.
- A lupa fica escondida enquanto a lista carrega e quando a lista não tem itens.
- A busca é só pela descrição. Valor e quantidade não entram.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `itens`: nova regra de filtrar os itens pela descrição.
- `tela-detalhe-lista`: a lupa no cabeçalho, o campo de busca, a lista filtrada, o aviso de nenhum item encontrado e o voltar do Android fechando a busca.

## Impact

- **Código:** filtro no domínio (`src/dominio/itens.ts`), textos em `src/dominio/mensagens.ts`, a barra de busca e a lupa na tela de detalhe (`src/telas/`). A animação das linhas passa a não animar a troca de posição causada pelo filtro.
- **Banco:** o schema não muda. Não há nova `db.version`.
- **Backup:** o formato não muda.
- **Dependências:** nenhuma nova.
- **Versão:** sobe para `26.12.1`.
