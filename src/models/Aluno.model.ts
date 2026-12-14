import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

export interface AlunoAttributes {
  id: number;
  nome: string;
  email: string;
  matricula: string;
  dataNascimento: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type AlunoCreationAttributes = Optional<AlunoAttributes, 'id'>;

// Entidade Aluno: encapsula os dados e o mapeamento com a tabela "alunos".
export class AlunoModel
  extends Model<AlunoAttributes, AlunoCreationAttributes>
  implements AlunoAttributes
{
  public id!: number;
  public nome!: string;
  public email!: string;
  public matricula!: string;
  public dataNascimento!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AlunoModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    matricula: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    dataNascimento: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'data_nascimento',
    },
  },
  {
    sequelize,
    tableName: 'alunos',
    modelName: 'Aluno',
    timestamps: true,
  }
);
