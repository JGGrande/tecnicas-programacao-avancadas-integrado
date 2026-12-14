import { AppError } from './AppError';

export class NotFoundError extends AppError {
  public constructor(message = 'Aluno não encontrado') {
    super(message, 404);
  }
}
