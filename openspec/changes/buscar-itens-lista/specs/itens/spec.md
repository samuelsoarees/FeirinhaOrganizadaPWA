## ADDED Requirements

### Requirement: Filtrar itens pela descrição
O sistema SHALL filtrar os itens de uma lista por um texto de busca, devolvendo só os itens cuja descrição contém esse texto em qualquer parte. A comparação MUST ignorar maiúsculas, minúsculas e acentos, e os espaços das pontas do texto de busca. Texto de busca vazio ou só com espaços MUST devolver todos os itens. Os itens filtrados MUST manter a ordem definida em "Ordenar itens da lista".

#### Scenario: Parte da descrição
- **WHEN** a lista tem "Tomate", "Abacaxi pérola" e "Alface americana", e o texto de busca é "ame"
- **THEN** o resultado é "Alface americana"

#### Scenario: Maiúsculas, minúsculas e acentos
- **WHEN** a lista tem "Pimentão", "Açaí" e "Tomate", e o texto de busca é "PIMENTAO"
- **THEN** o resultado é "Pimentão"

#### Scenario: Acento no texto de busca
- **WHEN** a lista tem "Acai em polpa" e "Tomate", e o texto de busca é "açaí"
- **THEN** o resultado é "Acai em polpa"

#### Scenario: Espaços nas pontas
- **WHEN** a lista tem "Tomate" e "Pimentão", e o texto de busca é "  tom  "
- **THEN** o resultado é "Tomate"

#### Scenario: Texto de busca vazio
- **WHEN** a lista tem "Tomate" e "Pimentão", e o texto de busca tem só espaços
- **THEN** o resultado tem "Pimentão" e "Tomate"

#### Scenario: Ordem mantida
- **WHEN** a lista tem "Manga palmer" (concluído), "Mamão" (pendente) e "Maçã" (pendente), e o texto de busca é "ma"
- **THEN** o resultado vem na ordem "Maçã", "Mamão", "Manga palmer"

#### Scenario: Nada encontrado
- **WHEN** a lista tem "Tomate" e "Pimentão", e o texto de busca é "alho"
- **THEN** o resultado é vazio
