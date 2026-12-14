# Princípios SOLID aplicados no projeto

Resumo de como cada letra do SOLID foi aplicada no CRUD de Alunos.

## S — Single Responsibility Principle (Responsabilidade Única)

Cada classe tem um único motivo para mudar:

- [AlunoController](src/controllers/AlunoController.ts): só traduz requisição/resposta HTTP.
- [AlunoService](src/services/AlunoService.ts): só contém regras de negócio (validações de duplicidade, orquestração).
- [SequelizeAlunoRepository](src/repositories/SequelizeAlunoRepository.ts): só sabe acessar o banco de dados via Sequelize.
- [Aluno](src/domain/entities/Aluno.ts): só garante que seus próprios dados sejam válidos (regras de formato/tamanho).

## O — Open/Closed Principle (Aberto/Fechado)

O código é aberto para extensão, mas fechado para modificação:

- [AppError](src/errors/AppError.ts) é a base para novos erros (`NotFoundError`, `ConflictError`, `ValidationError`). O middleware [tratarErros](src/middlewares/tratarErros.ts) trata qualquer erro que estenda `AppError` sem precisar ser alterado quando um novo erro é criado.

## L — Liskov Substitution Principle (Substituição de Liskov)

Implementações concretas podem substituir suas abstrações sem quebrar o comportamento esperado:

- [SequelizeAlunoRepository](src/repositories/SequelizeAlunoRepository.ts) implementa [IAlunoRepository](src/domain/repositories/IAlunoRepository.ts). Qualquer outra implementação (ex.: um repositório em memória para testes) pode ser usada no lugar sem alterar o [AlunoService](src/services/AlunoService.ts), desde que cumpra o mesmo contrato.

## I — Interface Segregation Principle (Segregação de Interfaces)

As interfaces expõem apenas os métodos que seus consumidores realmente precisam:

- [IAlunoRepository](src/domain/repositories/IAlunoRepository.ts) contém somente operações de acesso a dados (criar, buscar, atualizar, remover).

## D — Dependency Inversion Principle (Inversão de Dependência)

Módulos de alto nível dependem de abstrações, não de implementações concretas:

- [AlunoService](src/services/AlunoService.ts) depende da interface `IAlunoRepository`, não da classe `SequelizeAlunoRepository`.
- As dependências concretas só são instanciadas e conectadas em um único lugar, o composition root ([routes/index.ts](src/routes/index.ts)), via injeção de dependência pelo construtor.
