import dotenv from 'dotenv';
import express from 'express';
import 'express-async-errors';
import { criarRotas } from './routes';
import { tratarErros } from './middlewares/tratarErros';
import { sequelize } from './config/database';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

const iniciar = async (): Promise<void> => {
  await sequelize.authenticate();
  await sequelize.sync();

  const app = express();

  app.use(express.json());
  app.use(criarRotas());
  app.use(tratarErros);

  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
};

iniciar().catch((erro) => {
  console.error('Falha ao iniciar o servidor:', erro);
  process.exit(1);
});
