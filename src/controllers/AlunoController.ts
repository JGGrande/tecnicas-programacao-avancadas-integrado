import { Request, Response } from 'express';
import { AlunoService } from '../services/AlunoService';
import { ValidationError } from '../errors/ValidationError';

// Converte e valida o :id da rota, usado em todas as operações que buscam um aluno específico.
const extrairId = (valor: string): number => {
  const id = Number(valor);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('Id deve ser um número inteiro positivo');
  }
  return id;
};

// Camada responsável apenas por traduzir requisições/respostas HTTP (SRP),
// delegando toda a regra de negócio ao serviço injetado.
// Erros lançados aqui são capturados automaticamente pelo express-async-errors.
export class AlunoController {
  public constructor(private readonly alunoService: AlunoService) {}

  public async criar(req: Request, res: Response): Promise<void> {
    const aluno = await this.alunoService.criar(req.body);
    res.status(201).json(aluno);
  }

  public async listarTodos(_req: Request, res: Response): Promise<void> {
    const alunos = await this.alunoService.listarTodos();
    res.status(200).json(alunos);
  }

  public async buscarPorId(req: Request, res: Response): Promise<void> {
    const id = extrairId(req.params.id);
    const aluno = await this.alunoService.buscarPorId(id);
    res.status(200).json(aluno);
  }

  public async atualizar(req: Request, res: Response): Promise<void> {
    const id = extrairId(req.params.id);
    const aluno = await this.alunoService.atualizar(id, req.body);
    res.status(200).json(aluno);
  }

  public async remover(req: Request, res: Response): Promise<void> {
    const id = extrairId(req.params.id);
    await this.alunoService.remover(id);
    res.status(204).send();
  }
}
