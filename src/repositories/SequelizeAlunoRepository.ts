import { Aluno } from '../domain/entities/Aluno';
import { AtualizarAlunoDTO, CriarAlunoDTO } from '../domain/dtos/AlunoDTO';
import { IAlunoRepository } from '../domain/repositories/IAlunoRepository';
import { AlunoModel } from '../models/Aluno.model';

// Implementação concreta do repositório usando Sequelize (LSP: pode substituir
// qualquer outra implementação de IAlunoRepository sem quebrar o contrato).
export class SequelizeAlunoRepository implements IAlunoRepository {
  public async criar(dados: CriarAlunoDTO): Promise<Aluno> {
    const registro = await AlunoModel.create(dados);
    return this.paraEntidade(registro);
  }

  public async listarTodos(): Promise<Aluno[]> {
    const registros = await AlunoModel.findAll({ order: [['id', 'ASC']] });
    return registros.map(this.paraEntidade);
  }

  public async buscarPorId(id: number): Promise<Aluno | null> {
    const registro = await AlunoModel.findByPk(id);
    return registro ? this.paraEntidade(registro) : null;
  }

  public async buscarPorEmail(email: string): Promise<Aluno | null> {
    const registro = await AlunoModel.findOne({ where: { email } });
    return registro ? this.paraEntidade(registro) : null;
  }

  public async buscarPorMatricula(matricula: string): Promise<Aluno | null> {
    const registro = await AlunoModel.findOne({ where: { matricula } });
    return registro ? this.paraEntidade(registro) : null;
  }

  public async atualizar(id: number, dados: AtualizarAlunoDTO): Promise<Aluno | null> {
    const registro = await AlunoModel.findByPk(id);
    if (!registro) {
      return null;
    }
    registro.set(dados);
    await registro.save();
    return this.paraEntidade(registro);
  }

  public async remover(id: number): Promise<boolean> {
    const linhasRemovidas = await AlunoModel.destroy({ where: { id } });
    return linhasRemovidas > 0;
  }

  private paraEntidade(registro: AlunoModel): Aluno {
    return new Aluno({
      nome: registro.nome,
      email: registro.email,
      matricula: registro.matricula,
      dataNascimento: registro.dataNascimento,
      id: registro.id,
    });
  }
}
