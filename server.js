import express from 'express';

const app = express();

const alunos = [
    {id: 1, nome: 'joao', media: 7.5},
    {id: 2, nome: 'maria', media: 8.0},
    {id: 3, nome: 'pedro', media: 6.0},
    {id: 4, nome: 'ana', media: 9.0},
    {id: 5, nome: 'carlos', media: 5.5},
]

app.get('/alunos', (req, res) => {
    res.json(alunos);
})

app.get('/alunos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const aluno = alunos.find(a => a.id === id);

    if (!aluno) 
        return res.status(404).json({error: 'Aluno não encontrado'});

    res.json(aluno);
})



app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
})
