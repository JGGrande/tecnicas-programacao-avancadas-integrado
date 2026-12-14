import { AppError } from './AppError';

export class ValidationError extends AppError {
  public constructor(message = 'Dados inválidos') {
    super(message, 400);
  }
}
