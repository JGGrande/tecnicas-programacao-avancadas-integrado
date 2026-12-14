// Classe base de erros da aplicação (OCP): novos tipos de erro podem ser criados
// estendendo esta classe, sem precisar modificar o middleware de tratamento de erros.
export abstract class AppError extends Error {
  public constructor(
    message: string,
    public readonly statusCode: number
  ) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
