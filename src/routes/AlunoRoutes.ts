import { Router } from "express";
import { AlunoFactory } from "../factories/AlunoFactory";

const alunoRoutes = Router();

const alunoController = AlunoFactory.createController();

alunoRoutes.post('/', (req, res) => alunoController.criar(req, res));
alunoRoutes.get('/', (req, res) => alunoController.listarTodos(req, res));
alunoRoutes.get('/:id', (req, res) => alunoController.buscarPorId(req, res));
alunoRoutes.put('/:id', (req, res) => alunoController.atualizar(req, res));
alunoRoutes.delete('/:id', (req, res) => alunoController.remover(req, res));

export { alunoRoutes };