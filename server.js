import express from 'express';

const app = express();

const alunos = [
  { id: 1, nome: 'Ana', mediaMatematica: 8.5 },
  { id: 2, nome: 'Bruno', mediaMatematica: 7.2 },
  { id: 3, nome: 'Carlos', mediaMatematica: 9.0 },
  { id: 4, nome: 'Daniela', mediaMatematica: 6.8 },
  { id: 5, nome: 'Eduardo', mediaMatematica: 8.0 }
];


app.get('/', (req, res) => {
  res.send('alunos');
});

app.get('/alunos', (req, res) => {
  res.json(alunos);
});

app.get('/alunos/:id', (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({ mensagem: 'Aluno não encontrado' });
  }

  res.json(aluno);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:3000`);
});