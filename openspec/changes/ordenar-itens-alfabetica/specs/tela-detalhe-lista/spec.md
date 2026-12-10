## MODIFIED Requirements

### Requirement: Cadastrar item pelo painel
O botão "+ Adicionar item" SHALL abrir um painel que sobe da parte de baixo da tela com:
- o título "Novo item";
- o campo "Descrição", vazio, com o teclado aberto e no máximo 80 caracteres;
- o seletor "Quantidade (UN)", com os botões "–" e "+", começando em 1 e limitado a 1 e 999;
- o campo "Valor unitário", com teclado numérico e máscara `R$ 0,00`, começando em R$ 0,00;
- a prévia "Subtotal", atualizada enquanto o usuário digita;
- os botões "Salvar item" e "Cancelar".

"Salvar item" grava, fecha o painel e mostra o item entre os pendentes, na sua posição alfabética. "Cancelar" fecha sem gravar. Tocar fora do painel MUST NOT fechá-lo.

#### Scenario: Cadastrar item
- **WHEN** o usuário toca em "+ Adicionar item", digita "Banana prata", ajusta a quantidade para 5, digita o valor 0,75 e toca em "Salvar item"
- **THEN** o painel fecha, "Banana prata · 5 UN × R$ 0,75 · R$ 3,75" aparece entre os pendentes na sua posição alfabética e o previsto soma R$ 3,75

#### Scenario: Prévia do subtotal
- **WHEN** no painel a quantidade é 5 e o usuário digita o valor unitário 0,75
- **THEN** a prévia mostra "Subtotal R$ 3,75"

#### Scenario: Limite da quantidade
- **WHEN** a quantidade está em 1 e o usuário toca em "–"
- **THEN** a quantidade continua 1

#### Scenario: Cancelar
- **WHEN** o usuário abre o painel, digita "Alho" e toca em "Cancelar"
- **THEN** o painel fecha e nenhum item é criado

### Requirement: Marcar e desmarcar item pela tela
Tocar no marcador de um item SHALL inverter a sua marcação de concluído, gravando na hora, sem abrir o painel de edição. Ao marcar, o item MUST ir com animação para o grupo de concluídos. Ao desmarcar, MUST voltar com animação para a sua posição alfabética entre os pendentes. O rodapé e o rótulo "Concluídos (N)" se atualizam em seguida.

#### Scenario: Marcar item
- **WHEN** o usuário toca no marcador do item pendente "Pimentão", de R$ 6,00, numa lista com total concluído R$ 37,40
- **THEN** "Pimentão" desce para o grupo de concluídos com o marcador verde, o rótulo passa a "Concluídos (5)" e o total concluído passa a R$ 43,40

#### Scenario: Desmarcar item
- **WHEN** o usuário toca no marcador do item concluído "Tomate"
- **THEN** "Tomate" volta para os pendentes na sua posição alfabética, com o subtotal em cinza, e o total concluído diminui o subtotal dele

#### Scenario: Toques rápidos no mesmo marcador
- **WHEN** o usuário toca duas vezes rápido no marcador de um item pendente
- **THEN** o item termina com a mesma marcação gravada no banco que aparece na tela

### Requirement: Desmarcar todos os itens pela tela
"Desmarcar todos" SHALL mostrar o dialog de alerta "Desmarcar todos os itens?" com os botões "Desmarcar" e "Cancelar". A mensagem é "Os N itens concluídos voltarão para os pendentes.", ou "O 1 item concluído voltará para os pendentes." quando há um só. Ao confirmar, os itens MUST voltar com animação para as suas posições alfabéticas entre os pendentes. O rótulo "Concluídos (N)" some e o rodapé se atualiza.

#### Scenario: Confirmar desmarcar todos
- **WHEN** a lista tem 6 itens, 4 concluídos somando R$ 37,40 e previsto R$ 51,40, e o usuário toca em "⋯", "Desmarcar todos" e "Desmarcar"
- **THEN** os 6 itens aparecem como pendentes em ordem alfabética, o rótulo "Concluídos" some, o total concluído mostra "R$ 0,00" e o resumo mostra "0 de 6 itens concluídos · previsto R$ 51,40"

#### Scenario: Mensagem com um item concluído
- **WHEN** a lista tem 1 item concluído e o usuário escolhe "Desmarcar todos"
- **THEN** o dialog mostra "O 1 item concluído voltará para os pendentes."

#### Scenario: Cancelar desmarcar todos
- **WHEN** o usuário toca em "Cancelar" no dialog "Desmarcar todos os itens?"
- **THEN** o dialog fecha e os itens concluídos continuam concluídos

#### Scenario: Nenhum item concluído para desmarcar
- **WHEN** nenhum item da lista está concluído e o usuário escolhe "Desmarcar todos"
- **THEN** aparece o dialog "Atenção" com "Nenhum item concluído para desmarcar." e o botão "OK", e nada é gravado
