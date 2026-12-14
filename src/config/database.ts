import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Instância única de conexão, centralizando a configuração do Sequelize (SRP).
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE || './database.sqlite',
  logging: false,
});
