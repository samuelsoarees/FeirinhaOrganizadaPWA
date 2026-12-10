## Context

- A ordem dos itens é definida num ponto só: `compararItens` / `ordenarItens` em `src/dominio/itens.ts`.
- `RepositorioItens.listar` ordena o que lê do banco, e a tela reordena localmente só ao marcar ou desmarcar um item. Depois de incluir, editar, excluir e das ações em lote, a tela recarrega do banco.
- A animação de troca de posição (`useAnimacaoFlip`) já cuida de qualquer mudança de ordem.

## Goals / Non-Goals

**Goals:**
- Ordem alfabética previsível, igual em todos os aparelhos e sem depender do idioma do celular.
- Mudança só no domínio, coberta por Vitest.

**Non-Goals:**
- Escolher a ordem (alfabética ou de inclusão) pela tela.
- Gravar uma ordem no banco ou mudar o schema.

## Decisions

### 1. Comparador fixo em pt-BR
`new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true })`, criado uma vez no módulo:
- `sensitivity: 'base'` ignora maiúsculas e minúsculas e acentos, para "abóbora" e "Abacaxi" ficarem juntos;
- `numeric: true` compara números pelo valor ("Ovos 6" antes de "Ovos 12");
- o idioma fica fixo em `pt-BR`, como a formatação de dinheiro, para a ordem não mudar com o idioma do aparelho.

Alternativa descartada: `a.descricao.localeCompare(b.descricao)` sem opções. Depende do idioma do aparelho e põe maiúsculas e minúsculas em ordens diferentes conforme o motor.

### 2. Critérios em sequência
1. Pendentes antes dos concluídos.
2. Descrição pelo comparador da decisão 1.
3. Desempate pelo `id`, que é a ordem de inclusão.

## Risks / Trade-offs

- [Quem montou a lista na ordem das bancas da feira perde essa ordem] → Premissa registrada na proposta; uma opção de ordem pode vir numa change futura.
