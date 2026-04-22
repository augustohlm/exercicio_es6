const alunos = [
    {nome:"Olivia", nota: 10},
    {nome: "Jose Augusto", nota: 10},
    {nome: "Antonio Gabriel", nota: 5},
    {nome: "Maria Olivia", nota: 5},
    {nome: "Joao", nota: 3},
    {nome: "Alice", nota: 8}
]

const alunosAprovados = (listaAlunos) => {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
};

const aprovados = alunosAprovados(alunos);

console.log(aprovados);