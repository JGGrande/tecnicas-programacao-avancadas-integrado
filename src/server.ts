import dotenv from 'dotenv';
import express from 'express';
import 'express-async-errors';
import { sequelize, Aluno } from './aluno.model';
import { REGEX_EMAIL, REGEX_DATA_NASCIMENTO } from './regex';

dotenv.config();

const app = express();
app.use(express.json());

function formatarAluno(aluno: any) {
  return {
    id: aluno.id,
    nome: aluno.nome,
    email: aluno.email,
    matricula: aluno.matricula,
    dataNascimento: aluno.dataNascimento,
    tipo: aluno.tipo,
  };
}

app.post('/alunos', async (req, res) => {
  const corpo = req.body;
  try {
    if (!corpo.nome || corpo.nome.trim().length < 3 || corpo.nome.length > 120) {
      res.status(400).json({ mensagem: 'Nome deve ter entre 3 e 120 caracteres' });
      return;
    }
    if (!corpo.email || !REGEX_EMAIL.test(corpo.email)) {
      res.status(400).json({ mensagem: 'E-mail inválido' });
      return;
    }
    if (!corpo.matricula || corpo.matricula.length < 3 || corpo.matricula.length > 20) {
      res.status(400).json({ mensagem: 'Matrícula deve ter entre 3 e 20 caracteres' });
      return;
    }
    if (!corpo.dataNascimento || !REGEX_DATA_NASCIMENTO.test(corpo.dataNascimento)) {
      res.status(400).json({ mensagem: 'Data de nascimento deve estar no formato YYYY-MM-DD' });
      return;
    }
    if (corpo.tipo !== undefined && corpo.tipo !== 'NORMAL' && corpo.tipo !== 'BOLSISTA') {
      res.status(400).json({ mensagem: 'Tipo deve ser NORMAL ou BOLSISTA' });
      return;
    }

    const alunoComEmail = await Aluno.findOne({ where: { email: corpo.email } });
    if (alunoComEmail) {
      res.status(409).json({ mensagem: 'Já existe um aluno cadastrado com este e-mail' });
      return;
    } else {
      const alunoComMatricula = await Aluno.findOne({ where: { matricula: corpo.matricula } });
      if (alunoComMatricula) {
        res.status(409).json({ mensagem: 'Já existe um aluno cadastrado com esta matrícula' });
        return;
      } else {
        const aluno = await Aluno.create({
          nome: corpo.nome,
          email: corpo.email,
          matricula: corpo.matricula,
          dataNascimento: corpo.dataNascimento,
          tipo: corpo.tipo || 'NORMAL',
        });
        console.log('criou aluno ' + aluno.id);
        res.status(201).json(formatarAluno(aluno));
      }
    }
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
});

app.get('/alunos', async (req, res) => {
  try {
    const alunos = await Aluno.findAll({ order: [['id', 'ASC']] });
    const alunosFormatados = [];
    for (const aluno of alunos) {
      alunosFormatados.push(formatarAluno(aluno));
    }
    res.status(200).json(alunosFormatados);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
});

app.get('/alunos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: 'Id deve ser um número inteiro positivo' });
      return;
    }
    const aluno = await Aluno.findByPk(id);
    if (!aluno) {
      res.status(404).json({ mensagem: 'Aluno não encontrado' });
      return;
    }
    res.status(200).json(formatarAluno(aluno));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
});

app.put('/alunos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: 'Id deve ser um número inteiro positivo' });
      return;
    }
    const corpo = req.body;
    if (corpo.nome !== undefined) {
      if (!corpo.nome || corpo.nome.trim().length < 3 || corpo.nome.length > 120) {
        res.status(400).json({ mensagem: 'Nome deve ter entre 3 e 120 caracteres' });
        return;
      }
    }
    if (corpo.email !== undefined) {
      if (!corpo.email || !REGEX_EMAIL.test(corpo.email)) {
        res.status(400).json({ mensagem: 'E-mail inválido' });
        return;
      }
    }
    if (corpo.matricula !== undefined) {
      if (!corpo.matricula || corpo.matricula.length < 3 || corpo.matricula.length > 20) {
        res.status(400).json({ mensagem: 'Matrícula deve ter entre 3 e 20 caracteres' });
        return;
      }
    }
    if (corpo.dataNascimento !== undefined) {
      if (!corpo.dataNascimento || !REGEX_DATA_NASCIMENTO.test(corpo.dataNascimento)) {
        res.status(400).json({ mensagem: 'Data de nascimento deve estar no formato YYYY-MM-DD' });
        return;
      }
    }
    if (corpo.tipo !== undefined) {
      if (corpo.tipo !== 'NORMAL' && corpo.tipo !== 'BOLSISTA') {
        res.status(400).json({ mensagem: 'Tipo deve ser NORMAL ou BOLSISTA' });
        return;
      }
    }

    const aluno = await Aluno.findByPk(id);
    if (!aluno) {
      res.status(404).json({ mensagem: 'Aluno não encontrado' });
      return;
    }

    if (corpo.email) {
      const alunoComEmail = await Aluno.findOne({ where: { email: corpo.email } });
      if (alunoComEmail && alunoComEmail.id !== id) {
        res.status(409).json({ mensagem: 'Já existe um aluno cadastrado com este e-mail' });
        return;
      }
    }
    if (corpo.matricula) {
      const alunoComMatricula = await Aluno.findOne({ where: { matricula: corpo.matricula } });
      if (alunoComMatricula && alunoComMatricula.id !== id) {
        res.status(409).json({ mensagem: 'Já existe um aluno cadastrado com esta matrícula' });
        return;
      }
    }

    const camposAtualizados: any = {};
    if (corpo.nome !== undefined) camposAtualizados.nome = corpo.nome;
    if (corpo.email !== undefined) camposAtualizados.email = corpo.email;
    if (corpo.matricula !== undefined) camposAtualizados.matricula = corpo.matricula;
    if (corpo.dataNascimento !== undefined) camposAtualizados.dataNascimento = corpo.dataNascimento;
    if (corpo.tipo !== undefined) camposAtualizados.tipo = corpo.tipo;
    aluno.set(camposAtualizados);
    await aluno.save();
    console.log('atualizou aluno ' + id);
    res.status(200).json(formatarAluno(aluno));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
});

app.delete('/alunos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: 'Id deve ser um número inteiro positivo' });
      return;
    }
    const aluno = await Aluno.findByPk(id);
    if (!aluno) {
      res.status(404).json({ mensagem: 'Aluno não encontrado' });
      return;
    }
    await Aluno.destroy({ where: { id: id } });
    console.log('removeu aluno ' + id);
    res.status(204).send();
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
});

app.post('/alunos/:id/mensalidade', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ mensagem: 'Id deve ser um número inteiro positivo' });
      return;
    }
    const aluno = await Aluno.findByPk(id);
    if (!aluno) {
      res.status(404).json({ mensagem: 'Aluno não encontrado' });
      return;
    }

    let valor = 0;
    if (aluno.tipo === 'NORMAL') {
      valor = 800;
    } else if (aluno.tipo === 'BOLSISTA') {
      valor = 400;
    } else {
      res.status(400).json({ mensagem: 'Tipo de aluno desconhecido' });
      return;
    }

    const hoje = new Date();
    const mes = hoje.getMonth() + 1;
    const competencia = hoje.getFullYear() + '-' + (mes < 10 ? '0' + mes : mes);

    console.log('gerou mensalidade do aluno ' + id + ' valor ' + valor);
    res.status(201).json({
      alunoId: aluno.id,
      nome: aluno.nome,
      tipo: aluno.tipo,
      competencia: competencia,
      valor: valor,
      status: 'GERADA',
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
});

const PORT = Number(process.env.PORT) || 3000;

sequelize
  .authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((erro) => {
    console.error('Falha ao iniciar o servidor:', erro);
    process.exit(1);
  });
