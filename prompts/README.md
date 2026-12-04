# Prompt Ops — AI Governance Hub (GrowUp)

Repositório documental de exemplos de prompts para a entrega final da Residência em Software & IA (item 1.4).

## Contexto e origem

A equipe informou ter utilizado OpenAI Codex no Visual Studio Code (plano pago) durante o desenvolvimento. O histórico original não está disponível. Os oito exemplos deste diretório foram reconstruídos para a documentação final com base nas funcionalidades discutidas e na descrição técnica do projeto. Não são registros originais de execução nem prompts de sistema executados pelo MVP. O motor determinístico não depende de chamadas externas a LLM, conforme a descrição adotada na documentação.

- Projeto: https://github.com/LuiiFC/BB-BETA-main
- Pasta de prompts no repositório: https://github.com/LuiiFC/BB-BETA-main/tree/main/prompts
- Instruções de assistência à programação: [AGENTS.md](../AGENTS.md) (no repositório do projeto).
- Histórico deste conjunto: [CHANGELOG.md](CHANGELOG.md).

## Catálogo

| ID | Arquivo | Objetivo |
|---|---|---|
| P01 | [01-arquitetura.md](01-arquitetura.md) | Estruturação da arquitetura |
| P02 | [02-interface.md](02-interface.md) | Desenvolvimento da interface |
| P03 | [03-inspetor-ia.md](03-inspetor-ia.md) | Desenvolvimento do Inspetor IA |
| P04 | [04-trust-score.md](04-trust-score.md) | Implementação do Trust Score |
| P05 | [05-privacidade-lgpd.md](05-privacidade-lgpd.md) | Privacidade e proteção de dados |
| P06 | [06-sistema-multiagente.md](06-sistema-multiagente.md) | Desenvolvimento do sistema multiagente |
| P07 | [07-auditoria.md](07-auditoria.md) | Trilha de auditoria |
| P08 | [08-testes-qualidade.md](08-testes-qualidade.md) | Testes e qualidade do software |

## Rastreabilidade

1. Adicionar este diretório à raiz do repositório GitHub e realizar um commit identificado.
2. Em futuras revisões, alterar o arquivo do prompt, incrementar a versão e registrar data, descrição, motivo e evidência de validação no histórico do próprio arquivo e no CHANGELOG.
3. Fazer um commit para cada alteração relevante, preservando as versões anteriores no Git.
4. Associar, quando disponíveis, os arquivos de implementação, commits e resultados de testes correspondentes. Não incluir dados pessoais reais, chaves ou credenciais.

## Pendências para a entrega

- Link da pasta no GitHub: https://github.com/LuiiFC/BB-BETA-main/tree/main/prompts (repositório: https://github.com/LuiiFC/BB-BETA-main).
- **AQUI ESTÁ EM FALTA:** complementar com evidências reais de validação e alterações anteriores, caso sejam recuperadas.
- O item 1.5 exige dois casos reais de falhas de prompts e seus ajustes, em documento de até uma página. Este catálogo não comprova esses casos.
