import dotenv from 'dotenv';
import express from 'express';
import 'express-async-errors';
import { alunoRoutes } from './routes/AlunoRoutes';
import { sequelize } from './sequelize/connection';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

const iniciar = async (): Promise<void> => {
  await sequelize.authenticate();
  await sequelize.sync();

  const app = express();

  app.use(express.json());

  app.use('/alunos', alunoRoutes)

  app.use("/alunos", alunoRoutes);

  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
};

iniciar().catch((erro) => {
  console.error('Falha ao iniciar o servidor:', erro);
  process.exit(1);
});