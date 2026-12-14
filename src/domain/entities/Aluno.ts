import { ValidationError } from '../../errors/ValidationError';

interface AlunoProps {
  nome: string;
  email: string;
  matricula: string;
  dataNascimento: string;
  id: number;
}

interface AlunoDadosParciais {
  nome?: string;
  email?: string;
  matricula?: string;
  dataNascimento?: string;
}

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_DATA_NASCIMENTO = /^\d{4}-\d{2}-\d{2}$/;

// Entidade de domínio, independente do Sequelize (desacoplamento entre domínio e infraestrutura).
// Garante que um Aluno nunca exista em memória com dados inválidos.
export class Aluno {
  private nome: string;
  private email: string;
  private matricula: string;
  private dataNascimento: string;
  private readonly id: number;

  public constructor(props: AlunoProps) {
    this.setNome(props.nome);
    this.setEmail(props.email);
    this.setMatricula(props.matricula);
    this.setDataNascimento(props.dataNascimento);
    this.id = props.id;
  }

  public getNome(): string {
    return this.nome;
  }

  public setNome(valor: string): void {
    Aluno.validarNome(valor);
    this.nome = valor;
  }

  public getEmail(): string {
    return this.email;
  }

  public setEmail(valor: string): void {
    Aluno.validarEmail(valor);
    this.email = valor;
  }

  public getMatricula(): string {
    return this.matricula;
  }

  public setMatricula(valor: string): void {
    Aluno.validarMatricula(valor);
    this.matricula = valor;
  }

  public getDataNascimento(): string {
    return this.dataNascimento;
  }

  public setDataNascimento(valor: string): void {
    Aluno.validarDataNascimento(valor);
    this.dataNascimento = valor;
  }

  public getId(): number {
    return this.id;
  }

  // Calcula a idade atual do aluno a partir da data de nascimento (YYYY-MM-DD).
  public getIdade(): number {
    const hoje = new Date();
    const nascimento = new Date(this.dataNascimento);

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const aindaNaoFezAniversarioEsteAno =
      hoje.getMonth() < nascimento.getMonth() ||
      (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());

    if (aindaNaoFezAniversarioEsteAno) {
      idade -= 1;
    }

    return idade;
  }

  // Usado implicitamente por JSON.stringify (res.json) para expor os dados públicos do aluno.
  public toJSON(): Record<string, unknown> {
    return {
      id: this.id,
      nome: this.nome,
      email: this.email,
      matricula: this.matricula,
      dataNascimento: this.dataNascimento,
    };
  }

  // Valida apenas os campos informados; usado na criação e em atualizações parciais.
  public static validarDadosParciais(dados: AlunoDadosParciais): void {
    if (dados.nome !== undefined) {
      Aluno.validarNome(dados.nome);
    }
    if (dados.email !== undefined) {
      Aluno.validarEmail(dados.email);
    }
    if (dados.matricula !== undefined) {
      Aluno.validarMatricula(dados.matricula);
    }
    if (dados.dataNascimento !== undefined) {
      Aluno.validarDataNascimento(dados.dataNascimento);
    }
  }

  private static validarNome(nome: string): void {
    if (!nome || nome.trim().length < 3 || nome.length > 120) {
      throw new ValidationError('Nome deve ter entre 3 e 120 caracteres');
    }
  }

  private static validarEmail(email: string): void {
    if (!email || !REGEX_EMAIL.test(email)) {
      throw new ValidationError('E-mail inválido');
    }
  }

  private static validarMatricula(matricula: string): void {
    if (!matricula || matricula.length < 3 || matricula.length > 20) {
      throw new ValidationError('Matrícula deve ter entre 3 e 20 caracteres');
    }
  }

  private static validarDataNascimento(dataNascimento: string): void {
    if (!dataNascimento || !REGEX_DATA_NASCIMENTO.test(dataNascimento)) {
      throw new ValidationError('Data de nascimento deve estar no formato YYYY-MM-DD');
    }
  }
}
