export type CriarAlunoDTO = {
  nome: string;
  email: string;
  matricula: string;
  dataNascimento: string;
}

export type AtualizarAlunoDTO = {
  nome?: string;
  email?: string;
  matricula?: string;
  dataNascimento?: string;
}