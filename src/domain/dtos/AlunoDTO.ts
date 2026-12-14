export interface CriarAlunoDTO {
  nome: string;
  email: string;
  matricula: string;
  dataNascimento: string;
}

export interface AtualizarAlunoDTO {
  nome?: string;
  email?: string;
  matricula?: string;
  dataNascimento?: string;
}
