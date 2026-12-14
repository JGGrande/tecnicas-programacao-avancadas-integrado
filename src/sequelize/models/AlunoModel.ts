import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../connection';

export interface AlunoAttributes {
  id: number;
  nome: string;
  email: string;
  matricula: string;
  dataNascimento: string;
  tipo: string;
}

export type AlunoCreationAttributes = Optional<AlunoAttributes, 'id' | 'tipo'>;

export type AlunoRegistro = Model<AlunoAttributes, AlunoCreationAttributes>;

export const AlunoModel = sequelize.define<AlunoRegistro>(
  'Aluno',
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    matricula: { type: DataTypes.STRING, allowNull: false, unique: true },
    dataNascimento: { type: DataTypes.DATEONLY, allowNull: false, field: 'data_nascimento' },
    tipo: { type: DataTypes.STRING, allowNull: false, defaultValue: 'NORMAL' },
  },
  { tableName: 'alunos', timestamps: true }
);
