import { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError';

// Middleware central de tratamento de erros (OCP): qualquer novo erro que
// estenda AppError é tratado automaticamente, sem alterar este arquivo.
export const tratarErros = (
  erro: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (erro instanceof AppError) {
    res.status(erro.statusCode).json({ mensagem: erro.message });
    return;
  }

  console.error(erro);
  res.status(500).json({ mensagem: 'Erro interno do servidor' });
};
