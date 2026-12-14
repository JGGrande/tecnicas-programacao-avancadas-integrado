
import { AtualizarAlunoDTO, CriarAlunoDTO } from '../../dto/AlunoDTO';
import { Aluno } from '../../entities/Aluno';
import { AlunoModel, AlunoRegistro } from '../../sequelize/models/AlunoModel';
import { IAlunoRepository } from '../contract/IAlunoRepository';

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

  private paraEntidade(registro: AlunoRegistro): Aluno {
    const dados = registro.get();
    return new Aluno({
      id: dados.id,
      nome: dados.nome,
      email: dados.email,
      matricula: dados.matricula,
      dataNascimento: dados.dataNascimento,
    });
  }
}