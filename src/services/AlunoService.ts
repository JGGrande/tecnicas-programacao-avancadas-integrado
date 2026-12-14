import { Aluno } from '../domain/entities/Aluno';
import { AtualizarAlunoDTO, CriarAlunoDTO } from '../domain/dtos/AlunoDTO';
import { IAlunoRepository } from '../domain/repositories/IAlunoRepository';
import { ConflictError } from '../errors/ConflictError';
import { NotFoundError } from '../errors/NotFoundError';

// Regras de negócio do CRUD de alunos (SRP). Depende apenas da abstração
// IAlunoRepository (DIP), recebida via injeção de dependência no construtor.
export class AlunoService {
  public constructor(private readonly alunoRepository: IAlunoRepository) {}

  public async criar(dados: CriarAlunoDTO): Promise<Aluno> {
    Aluno.validarDadosParciais(dados);

    const emailExistente = await this.alunoRepository.buscarPorEmail(dados.email);
    if (emailExistente) {
      throw new ConflictError('Já existe um aluno cadastrado com este e-mail');
    }

    const matriculaExistente = await this.alunoRepository.buscarPorMatricula(dados.matricula);
    if (matriculaExistente) {
      throw new ConflictError('Já existe um aluno cadastrado com esta matrícula');
    }

    return this.alunoRepository.criar(dados);
  }

  public async listarTodos(): Promise<Aluno[]> {
    return this.alunoRepository.listarTodos();
  }

  public async buscarPorId(id: number): Promise<Aluno> {
    const aluno = await this.alunoRepository.buscarPorId(id);
    if (!aluno) {
      throw new NotFoundError('Aluno não encontrado');
    }
    return aluno;
  }

  public async atualizar(id: number, dados: AtualizarAlunoDTO): Promise<Aluno> {
    Aluno.validarDadosParciais(dados);
    await this.buscarPorId(id);

    if (dados.email) {
      const emailExistente = await this.alunoRepository.buscarPorEmail(dados.email);
      if (emailExistente && emailExistente.getId() !== id) {
        throw new ConflictError('Já existe um aluno cadastrado com este e-mail');
      }
    }

    if (dados.matricula) {
      const matriculaExistente = await this.alunoRepository.buscarPorMatricula(dados.matricula);
      if (matriculaExistente && matriculaExistente.getId() !== id) {
        throw new ConflictError('Já existe um aluno cadastrado com esta matrícula');
      }
    }

    const alunoAtualizado = await this.alunoRepository.atualizar(id, dados);
    if (!alunoAtualizado) {
      throw new NotFoundError('Aluno não encontrado');
    }
    return alunoAtualizado;
  }

  public async remover(id: number): Promise<void> {
    await this.buscarPorId(id);
    await this.alunoRepository.remover(id);
  }
}
