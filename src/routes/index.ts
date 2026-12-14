import { Router } from 'express';
import { AlunoController } from '../controllers/AlunoController';
import { SequelizeAlunoRepository } from '../repositories/SequelizeAlunoRepository';
import { AlunoService } from '../services/AlunoService';
import { criarRotasDeAluno } from './aluno.routes';

// Composition root: aqui as dependências concretas são montadas e injetadas (DIP).
export const criarRotas = (): Router => {
  const router = Router();

  const alunoRepository = new SequelizeAlunoRepository();
  const alunoService = new AlunoService(alunoRepository);
  const alunoController = new AlunoController(alunoService);

  router.use('/alunos', criarRotasDeAluno(alunoController));

  return router;
};
