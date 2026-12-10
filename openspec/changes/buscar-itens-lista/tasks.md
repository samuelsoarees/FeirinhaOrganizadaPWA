Cada tarefa segue o ciclo de TDD: escrever o teste com os valores da spec, ver o teste falhar, implementar o mínimo, ver o teste passar e fazer o commit. Os requisitos estão nos deltas `specs/itens` e `specs/tela-detalhe-lista`, e o como está em `design.md`.

## 1. Domínio

- [x] 1.1 `normalizarParaBusca` e `filtrarItens` em `src/dominio/itens.ts` (decisão 1 do design). Verificar: testes em `itens.test.ts`, um por cenário de "Filtrar itens pela descrição".
- [x] 1.2 Textos `buscarItem`, `fecharBusca` e `nenhumEncontrado` em `src/dominio/mensagens.ts` (decisão 6). Verificar: `npm run lint`, `npm test` e `npm run build` passam.

## 2. Tela de detalhe

- [x] 2.1 `useAnimacaoFlip` com `chaveSemAnimacao` (decisão 5). Verificar: teste em `useAnimacaoFlip.test.tsx`: trocar a chave não anima; trocar só a dependência continua animando.
- [x] 2.2 Lupa no cabeçalho, `BarraBusca` e lista filtrada (decisões 2, 3 e 4). Verificar: testes em `TelaDetalheLista.test.tsx`:
  - o cabeçalho mostra a lupa com a lista carregada, e a esconde enquanto carrega e com a lista vazia;
  - a lupa abre o campo "Buscar item" com o foco;
  - digitar "am" mostra só "Alface americana" e "Concluídos (1)", com o rodapé da lista inteira;
  - "pimentao" mostra só "Pimentão", sem o rótulo "Concluídos";
  - "alho " mostra "Nenhum item encontrado para “alho”.";
  - marcar "Pimentão" com a busca "pim" o leva para "Concluídos (1)" e soma no total;
  - "✕" e a lupa fecham a busca e mostram todos os itens;
  - salvar um item novo com a busca aberta fecha a busca;
  - o `popstate` fecha a busca; com o painel aberto sobre a busca, fecha só o painel;
  - o "‹" com a busca aberta volta para Listas.
- [x] 2.3 Conferir a tela no navegador em 390 px (busca fechada, aberta, filtrada e sem resultado). Verificar: `npm run lint`, `npm test` e `npm run build` passam.

## 3. Publicação e validação no celular

- [x] 3.1 Subir a versão com `npm version 26.12.1 --no-git-tag-version` e publicar na `main` com o OK do usuário. Verificar: o workflow fica verde e o rodapé de "Minhas Listas" mostra a nova versão.
- [ ] 3.2 **Validação no celular: ponto de parada.** Roteiro no iPhone e no Android (app instalado):
  1. Abrir uma lista com vários itens: a lupa aparece no cabeçalho.
  2. Tocar na lupa: o campo aparece e o teclado abre na hora.
  3. Digitar parte de um nome, sem acento: só os itens que combinam aparecem; o rodapé não muda.
  4. Marcar um item encontrado: ele vai para os concluídos e o total sobe.
  5. Tocar em "✕": todos os itens voltam.
  6. No Android, abrir a busca e usar o voltar: a busca fecha e o app continua na lista.
  7. Abrir uma lista vazia: a lupa não aparece.

  Aguardar o OK do usuário.

## Workflow follow-up

- Arquivar a change depois do OK da validação no celular (`/opsx:archive`).
