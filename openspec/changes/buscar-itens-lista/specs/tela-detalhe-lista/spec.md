## ADDED Requirements

### Requirement: Buscar itens pela tela
O botão de lupa do cabeçalho SHALL abrir, logo abaixo do cabeçalho, o campo "Buscar item" com o teclado aberto, no máximo 80 caracteres, e o botão "✕". Enquanto o usuário digita, a lista MUST mostrar só os itens encontrados pelas regras de itens, separados em pendentes e concluídos como na lista completa. O rótulo "Concluídos (N)" conta só os concluídos encontrados e só aparece quando há ao menos um. Sem nenhum item encontrado, a tela MUST mostrar "Nenhum item encontrado para “texto”.", com o texto sem os espaços das pontas. O rodapé MUST continuar com os totais da lista inteira.

Tocar em "✕", tocar de novo na lupa ou usar o voltar do Android MUST fechar a busca: o campo some, o texto é descartado e todos os itens voltam a aparecer. A tecla de confirmar do teclado fecha só o teclado e mantém o filtro.

Com a busca aberta, marcar, editar e excluir um item funcionam como na lista completa, e o filtro continua aplicado. Ao salvar um item novo com a busca aberta, a busca MUST fechar e o item novo aparece na lista completa, na sua posição alfabética. A busca não é guardada: ao abrir a lista de novo, todos os itens aparecem.

#### Scenario: Abrir a busca
- **WHEN** o usuário toca na lupa da lista "Feira do sábado"
- **THEN** aparece o campo "Buscar item" vazio, com o teclado aberto, e todos os itens continuam na tela

#### Scenario: Filtrar enquanto digita
- **WHEN** a lista tem "Abacaxi pérola", "Pimentão" (pendentes), "Alface americana", "Manga palmer", "Ovos caipira" e "Tomate" (concluídos), e o usuário digita "a" e depois "am"
- **THEN** com "am" a tela mostra só "Alface americana" abaixo de "Concluídos (1)", e o rodapé continua com "4 de 6 itens concluídos · previsto R$ 51,40"

#### Scenario: Só pendentes encontrados
- **WHEN** o usuário digita "pimentao" na lista do cenário anterior
- **THEN** a tela mostra só "Pimentão" e o rótulo "Concluídos" não aparece

#### Scenario: Nenhum item encontrado
- **WHEN** o usuário digita "alho " numa lista sem esse item
- **THEN** a tela mostra "Nenhum item encontrado para “alho”." e o rodapé continua com os totais da lista

#### Scenario: Marcar item encontrado
- **WHEN** o usuário busca "pim" e toca no marcador de "Pimentão", de R$ 6,00, numa lista com total concluído R$ 37,40
- **THEN** "Pimentão" continua na tela, agora abaixo de "Concluídos (1)", e o total concluído passa a R$ 43,40

#### Scenario: Fechar pelo "✕"
- **WHEN** a busca está aberta com "tom" e o usuário toca em "✕"
- **THEN** o campo some e todos os itens da lista voltam a aparecer

#### Scenario: Fechar pela lupa
- **WHEN** a busca está aberta com "tom" e o usuário toca de novo na lupa
- **THEN** o campo some e todos os itens da lista voltam a aparecer

#### Scenario: Salvar item novo com a busca aberta
- **WHEN** a busca está aberta com "tom" e o usuário cadastra o item "Alho"
- **THEN** a busca fecha e a lista completa aparece com "Alho" entre os pendentes

#### Scenario: Abrir a lista de novo
- **WHEN** o usuário busca "tom", volta para a tela de Listas e abre a mesma lista
- **THEN** a busca está fechada e todos os itens aparecem

## MODIFIED Requirements

### Requirement: Exibir o cabeçalho da lista
A tela SHALL mostrar no topo o botão voltar "‹", o nome da lista, o botão de lupa para buscar itens, o botão "✎" para renomear e o botão "⋯" para as opções da lista. Nomes que não couberem em uma linha MUST terminar em reticências. Enquanto a lista não foi carregada, os botões de lupa, "✎" e "⋯" MUST ficar escondidos. Com a lista sem itens, a lupa MUST ficar escondida.

#### Scenario: Abrir a lista
- **WHEN** o usuário abre a lista "Feira do sábado"
- **THEN** o cabeçalho mostra "‹", "Feira do sábado", a lupa, "✎" e "⋯"

#### Scenario: Lista ainda carregando
- **WHEN** os itens da lista ainda estão sendo lidos
- **THEN** o cabeçalho mostra "‹" sem a lupa, "✎" e "⋯"

#### Scenario: Lista sem itens
- **WHEN** o usuário abre uma lista sem itens
- **THEN** o cabeçalho mostra "‹", o nome, "✎" e "⋯", sem a lupa

### Requirement: Voltar para a tela de Listas
O botão "‹" SHALL voltar para a tela de Listas, também com a busca aberta. O botão ou gesto voltar do Android SHALL fechar uma camada por toque, nesta ordem: o dialog aberto, o menu "Opções da lista", o painel do item, o modal de renomear, a busca. Sem nada aberto, MUST voltar para a tela de Listas. Com o carregamento em andamento, o voltar MUST ser ignorado.

#### Scenario: Voltar pelo "‹"
- **WHEN** o usuário toca em "‹"
- **THEN** a tela de Listas aparece com os cards atualizados

#### Scenario: Voltar pelo "‹" com a busca aberta
- **WHEN** a busca está aberta com "tom" e o usuário toca em "‹"
- **THEN** a tela de Listas aparece

#### Scenario: Voltar do Android com o painel aberto
- **WHEN** o painel "Novo item" está aberto e o usuário toca em voltar
- **THEN** o painel fecha sem gravar e o app continua no detalhe da lista

#### Scenario: Voltar do Android com o menu de opções aberto
- **WHEN** o menu "Opções da lista" está aberto e o usuário toca em voltar
- **THEN** o menu fecha sem alterar nada e o app continua no detalhe da lista

#### Scenario: Voltar do Android com a busca aberta
- **WHEN** a busca está aberta com "tom" e o usuário toca em voltar
- **THEN** a busca fecha, todos os itens voltam a aparecer e o app continua no detalhe da lista

#### Scenario: Voltar do Android com o painel aberto sobre a busca
- **WHEN** o usuário busca "tom", toca em "Tomate" para editar e depois toca em voltar
- **THEN** o painel fecha e a busca continua aberta com "tom"
