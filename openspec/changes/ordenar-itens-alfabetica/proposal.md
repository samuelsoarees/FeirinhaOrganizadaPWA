## Why

Na feira, o usuário procura um item na lista para marcar ou ver o preço. Na ordem de inclusão, uma lista longa obriga a varrer tudo com os olhos. Em ordem alfabética o item é achado na hora, como numa lista de compras impressa.

## What Changes

- Os itens da lista passam a vir em **ordem alfabética** pela descrição, em vez da ordem de inclusão.
- Continua a separação por situação: pendentes em cima e concluídos embaixo, abaixo do rótulo "Concluídos (N)". A ordem alfabética vale dentro de cada grupo.
- A comparação segue o português do Brasil: ignora maiúsculas e minúsculas e acentos ("abóbora" fica junto de "Abacaxi") e compara números pelo valor ("Ovos 6" antes de "Ovos 12").
- Duas descrições iguais nessa comparação ficam na ordem de inclusão, para a ordem não variar entre uma abertura e outra.
- Ao desmarcar um item, ele volta para a sua posição alfabética entre os pendentes. Ao editar a descrição, o item muda de lugar se precisar.

### Premissas assumidas (ajustáveis na revisão)

- Os concluídos continuam no fim. Ordenar tudo junto, sem grupos, tiraria o rótulo "Concluídos (N)" e misturaria o que falta comprar com o que já foi comprado.
- Não há opção para voltar à ordem de inclusão.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `itens`: a ordem de exibição dentro de cada grupo passa a ser alfabética, e o cenário de ordem depois de "Desmarcar todos" muda junto.
- `tela-detalhe-lista`: o item cadastrado entra na posição alfabética entre os pendentes, e não mais no fim. O item desmarcado e os itens de "Desmarcar todos" voltam para a posição alfabética.

## Impact

- **Código:** `compararItens` em `src/dominio/itens.ts`, e o comentário de `listar` em `src/dados/repositorioItens.ts`. A tela já usa `ordenarItens` e recarrega do banco depois de incluir, editar e das ações em lote, então não muda.
- **Banco:** o schema não muda. Não há nova `db.version`.
- **Backup:** o formato não muda. A importação continua gravando os ids, e a ordem alfabética é calculada na leitura.
- **Dependências:** nenhuma nova. Usa o `Intl.Collator` do navegador.
- **Versão:** sobe para `26.12.0`.
