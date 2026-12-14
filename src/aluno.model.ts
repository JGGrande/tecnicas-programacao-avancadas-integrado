import dotenv from 'dotenv';
import { Sequelize, DataTypes } from 'sequelize';

dotenv.config();

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE || './database.sqlite',
  logging: false,
});

export const Aluno: any = sequelize.define(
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
