## MODIFIED Requirements

### Requirement: Ordenar itens da lista
O sistema SHALL devolver os itens de uma lista com os pendentes primeiro e os concluídos no fim. Dentro de cada grupo, os itens vêm em ordem alfabética pela descrição, comparada em português do Brasil sem diferenciar maiúsculas, minúsculas e acentos, e com os números comparados pelo valor. Descrições iguais nessa comparação MUST manter a ordem de inclusão entre si. Um item desmarcado MUST voltar à sua posição alfabética entre os pendentes.

#### Scenario: Pendentes antes dos concluídos
- **WHEN** a lista tem, na ordem de inclusão, "Tomate" (concluído), "Abacaxi" (pendente) e "Alface" (concluído)
- **THEN** os itens vêm na ordem "Abacaxi", "Alface", "Tomate"

#### Scenario: Ordem alfabética dentro de cada grupo
- **WHEN** a lista tem, na ordem de inclusão, "Tomate", "Pimentão", "Abacaxi" e "Cebola", todos pendentes
- **THEN** os itens vêm na ordem "Abacaxi", "Cebola", "Pimentão", "Tomate"

#### Scenario: Maiúsculas, minúsculas e acentos
- **WHEN** a lista tem, na ordem de inclusão, "batata", "Abóbora", "Ameixa" e "Açaí", todos pendentes
- **THEN** os itens vêm na ordem "Abóbora", "Açaí", "Ameixa", "batata"

#### Scenario: Números pelo valor
- **WHEN** a lista tem, na ordem de inclusão, "Ovos 12" e "Ovos 6", os dois pendentes
- **THEN** os itens vêm na ordem "Ovos 6", "Ovos 12"

#### Scenario: Descrições iguais
- **WHEN** a lista tem, na ordem de inclusão, "Tomate" de 2 UN e "tomate" de 5 UN, os dois pendentes
- **THEN** o de 2 UN vem antes do de 5 UN

#### Scenario: Desmarcar volta à posição alfabética
- **WHEN** a lista tem "Abacaxi", "Pimentão" e "Tomate", todos pendentes, e o usuário marca e depois desmarca "Pimentão"
- **THEN** os itens vêm na ordem "Abacaxi", "Pimentão", "Tomate"

### Requirement: Desmarcar todos os itens da lista
O sistema SHALL gravar como **não concluído** todos os itens concluídos da lista informada, numa única gravação, e informar quantos itens foram desmarcados. Descrição, quantidade, valor unitário e posição de inclusão MUST continuar como estão. Os itens de outras listas MUST NOT mudar. A lista MUST existir no momento da gravação.

#### Scenario: Desmarcar com itens concluídos
- **WHEN** a lista "Feira do sábado" tem, na ordem de inclusão, "Abacaxi" (pendente), "Tomate" (concluído), "Pimentão" (pendente) e "Alface" (concluído), e o usuário desmarca todos
- **THEN** o banco passa a registrar os quatro itens como não concluídos, com os mesmos dados de antes, e o sistema informa 2 itens desmarcados

#### Scenario: Ordem depois de desmarcar todos
- **WHEN** o usuário desmarca todos os itens da lista do cenário anterior
- **THEN** os itens vêm na ordem "Abacaxi", "Alface", "Pimentão", "Tomate"

#### Scenario: Nenhum item concluído
- **WHEN** o usuário desmarca todos numa lista em que todos os itens estão pendentes
- **THEN** nenhum item muda no banco e o sistema informa 0 itens desmarcados

#### Scenario: Outras listas não mudam
- **WHEN** as listas "Feira do sábado" e "Feira do mês" têm itens concluídos e o usuário desmarca todos em "Feira do sábado"
- **THEN** os itens concluídos de "Feira do mês" continuam concluídos

#### Scenario: Lista que não existe mais
- **WHEN** o usuário desmarca todos numa lista que já foi excluída
- **THEN** nada é gravado e o erro tem a mensagem "Esta lista não existe mais. Atualizamos a tela para você."
