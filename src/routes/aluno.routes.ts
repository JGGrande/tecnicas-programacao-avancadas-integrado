import { Router } from 'express';
import { AlunoController } from '../controllers/AlunoController';

export const criarRotasDeAluno = (alunoController: AlunoController): Router => {
  const router = Router();

  router.post('/', (req, res) => alunoController.criar(req, res));

  router.get('/', (req, res) => alunoController.listarTodos(req, res));

  router.get('/:id', (req, res) => alunoController.buscarPorId(req, res));

  router.put('/:id', (req, res) => alunoController.atualizar(req, res));

  router.delete('/:id', (req, res) => alunoController.remover(req, res));

  return router;
};

