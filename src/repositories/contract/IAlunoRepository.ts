import { AtualizarAlunoDTO, CriarAlunoDTO } from "../../dto/AlunoDTO";
import { Aluno } from "../../entities/Aluno";

// Abstração do repositório (DIP): a camada de serviço depende desta interface,
// não de uma implementação concreta. ISP: contém apenas as operações de acesso a dados.
export interface IAlunoRepository {
  criar(dados: CriarAlunoDTO): Promise<Aluno>;
  listarTodos(): Promise<Aluno[]>;
  buscarPorId(id: number): Promise<Aluno | null>;
  buscarPorEmail(email: string): Promise<Aluno | null>;
  buscarPorMatricula(matricula: string): Promise<Aluno | null>;
  atualizar(id: number, dados: AtualizarAlunoDTO): Promise<Aluno | null>;
  remover(id: number): Promise<boolean>;
}