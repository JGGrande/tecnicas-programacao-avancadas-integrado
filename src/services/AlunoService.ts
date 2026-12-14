import { AtualizarAlunoDTO, CriarAlunoDTO } from "../dto/AlunoDTO";
import { Aluno } from "../entities/Aluno";
import { IAlunoRepository } from "../repositories/contract/IAlunoRepository";

// IAlunoRepository (DIP), recebida via injeção de dependência no construtor.
export class AlunoService {
  public constructor(private readonly alunoRepository: IAlunoRepository) {}

  public async criar(dados: CriarAlunoDTO): Promise<Aluno> {
    const novoAluno = new Aluno(dados);

    const emailExistente = await this.alunoRepository.buscarPorEmail(novoAluno.getEmail());
    if (emailExistente) {
      throw new Error("Já existe um aluno cadastrado com este e-mail"); // TODO: Trocar por classe de erro
      // throw new ConflictError('Já existe um aluno cadastrado com este e-mail');
    }

    const matriculaExistente = await this.alunoRepository.buscarPorMatricula(novoAluno.getMatricula());
    if (matriculaExistente) {
      throw new Error("Já existe um aluno cadastrado com esta matrícula"); // TODO: Trocar por classe de erro
      // throw new ConflictError('Já existe um aluno cadastrado com esta matrícula');
    }

    return this.alunoRepository.criar(dados);
  }

  public async listarTodos(): Promise<Aluno[]> {
    return this.alunoRepository.listarTodos();
  }

  public async buscarPorId(id: number): Promise<Aluno> {
    const aluno = await this.alunoRepository.buscarPorId(id);
    if (!aluno) {
      throw new Error("Aluno não encontrado"); // TODO: Trocar por classe de erro
      // throw new NotFoundError('Aluno não encontrado');
    }
    return aluno;
  }

  public async atualizar(id: number, dados: AtualizarAlunoDTO): Promise<Aluno> {
    await this.buscarPorId(id); //verificar se existe aluno para atualizar

    if (dados.email) {
      Aluno.validarEmail(dados.email);

      const emailExistente = await this.alunoRepository.buscarPorEmail(dados.email);
      if (emailExistente && emailExistente.getId() !== id) {
        throw new Error("Já existe um aluno cadastrado com este e-mail"); // TODO: Trocar por classe de erro
        // throw new ConflictError('Já existe um aluno cadastrado com este e-mail');
      }
    }

    if (dados.matricula) {
      Aluno.validarMatricula(dados.matricula);

      const matriculaExistente = await this.alunoRepository.buscarPorMatricula(dados.matricula);
      if (matriculaExistente && matriculaExistente.getId() !== id) {
        throw new Error("Já existe um aluno cadastrado com esta matrícula"); // TODO: Trocar por classe de erro
        // throw new ConflictError('Já existe um aluno cadastrado com esta matrícula');
      }
    }

    const alunoAtualizado = await this.alunoRepository.atualizar(id, dados);
    if (!alunoAtualizado) {
      throw new Error("Aluno não encontrado"); // TODO: Trocar por classe de erro
      // throw new NotFoundError('Aluno não encontrado');
    }
    return alunoAtualizado;
  }

  public async remover(id: number): Promise<void> {
    await this.buscarPorId(id);
    await this.alunoRepository.remover(id);
  }
}