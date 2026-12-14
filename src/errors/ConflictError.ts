import { AppError } from './AppError';

export class ConflictError extends AppError {
  public constructor(message = 'Recurso em conflito') {
    super(message, 409);
  }
}
