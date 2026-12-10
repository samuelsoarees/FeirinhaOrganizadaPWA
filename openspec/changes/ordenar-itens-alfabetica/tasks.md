Cada tarefa segue o ciclo de TDD: escrever o teste com os valores da spec, ver o teste falhar, implementar o mínimo, ver o teste passar e fazer o commit. Os requisitos estão nos deltas `specs/itens` e `specs/tela-detalhe-lista`, e o como está em `design.md`.

## 1. Domínio

- [x] 1.1 `compararItens` em `src/dominio/itens.ts`: pendentes antes dos concluídos, depois a descrição pelo `Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true })` e o `id` como desempate (decisões 1 e 2 do design). Verificar: testes em `itens.test.ts`, um por cenário de "Ordenar itens da lista".
- [x] 1.2 Ajustar os testes de ordem do repositório e da tela para a ordem alfabética (`repositorioItens.test.ts` e `TelaDetalheLista.test.tsx`) e o comentário de `RepositorioItens.listar`. Verificar: `npm run lint`, `npm test` e `npm run build` passam.

## 2. Publicação e validação no celular

- [ ] 2.1 Subir a versão com `npm version 26.12.0 --no-git-tag-version` e publicar na `main` com o OK do usuário. Verificar: o workflow fica verde e o rodapé de "Minhas Listas" mostra a nova versão.
- [ ] 2.2 **Validação no celular: ponto de parada.** Roteiro no iPhone e no Android (app instalado):
  1. Abrir uma lista já existente: os pendentes e os concluídos aparecem em ordem alfabética.
  2. Incluir um item novo: ele entra na posição alfabética, não no fim.
  3. Editar a descrição de um item: ele muda para a nova posição.
  4. Marcar e desmarcar um item: ele vai para os concluídos e volta para a sua posição alfabética.
  5. "⋯" e "Desmarcar todos": todos voltam aos pendentes em ordem alfabética.

  Aguardar o OK do usuário.

## Workflow follow-up

- Arquivar a change depois do OK da validação no celular (`/opsx:archive`).
