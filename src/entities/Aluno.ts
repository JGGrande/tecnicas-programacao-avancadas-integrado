import { REGEX_DATA_NASCIMENTO, REGEX_EMAIL } from '../regex';

type AlunoProps = {
  nome: string;
  email: string;
  matricula: string;
  dataNascimento: string;
  id?: number;
}

// Entidade de domínio, independente do Sequelize (desacoplamento entre domínio e infraestrutura).
// Garante que um Aluno nunca exista em memória com dados inválidos.
export class Aluno {
  private nome: string;
  private email: string;
  private matricula: string;
  private dataNascimento: string;
  private readonly id: number;

  constructor(props: AlunoProps) {
    this.setNome(props.nome);
    this.setEmail(props.email);
    this.setMatricula(props.matricula);
    this.setDataNascimento(props.dataNascimento);

    if (props.id) {
      this.id = props.id;
    }
  }

  public getPrimeiroNome(): string {
    return this.nome.split(" ")[0];
  }

  public getUltimoNome(): string {
    const nomeParts = this.nome.split(" ")
    const totalParts = nomeParts.length;
    return nomeParts[totalParts - 1];
  }

  public getNomeCompleto(): string {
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

  public static validarNome(nome: string): void {
    if (!nome || nome.trim().length < 3 || nome.length > 120) {
        throw new Error("Nome deve ter entre 3 e 120 caracteres") //TODO: Trocar para erro customizado
    //   throw new ValidationError('Nome deve ter entre 3 e 120 caracteres');
    }
  }

  public static validarEmail(email: string): void {
    if (!email || !REGEX_EMAIL.test(email)) {
      throw new Error("E-mail inválido") //TODO: Trocar para erro customizado
    //   throw new ValidationError('E-mail inválido');
    }
  }

  public static validarMatricula(matricula: string): void {
    if (!matricula || matricula.length < 3 || matricula.length > 20) {
      throw new Error("Matrícula deve ter entre 3 e 20 caracteres") //TODO: Trocar para erro customizado
      // throw new ValidationError('Matrícula deve ter entre 3 e 20 caracteres');
    }
  }

  public static validarDataNascimento(dataNascimento: string): void {
    if (!dataNascimento || !REGEX_DATA_NASCIMENTO.test(dataNascimento)) {
      throw new Error("Data de nascimento deve estar no formato YYYY-MM-DD") //TODO: Trocar para erro customizado
      // throw new ValidationError('Data de nascimento deve estar no formato YYYY-MM-DD');
    }
  }
}