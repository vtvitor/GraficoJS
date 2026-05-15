let listaAlunos = [];
let ID = 1;
let idAlunoEditando = null; 

document.getElementById("btnCriar").addEventListener("click", cadastrarAluno);
document.getElementById("btnLimparLista").addEventListener("click", limparTodaLista);
document.getElementById("btnEditar").addEventListener("click", editarAluno);

function cadastrarAluno() {
    let nome = document.getElementById("nome").value;
    let n1 = document.getElementById("nota1").value;
    let n2 = document.getElementById("nota2").value;
    let n3 = document.getElementById("nota3").value;
     let n4 = document.getElementById("nota4").value;

    if (nome === "" || n1 === "" || n2 === "" || n3 === ""|| n4 === "") {
        alert("Por favor, preencha o nome e as quatro notas!");
        return;
    }

    let nota1 = parseFloat(n1);
    let nota2 = parseFloat(n2);
    let nota3 = parseFloat(n3);
    let nota4 = parseFloat(n4);

    let media = (nota1 + nota2 + nota3 + nota4) / 4;
    let situacao = (media >= 7) ? "Aprovado" : (media >= 5 ? "Recuperação" : "Reprovado");

    let aluno = {
        ID: ID,
        nome: nome,
        media: parseFloat(media.toFixed(1)),
        situacao: situacao
    };

    ID++;
    listaAlunos.push(aluno);
    exibir();
    desenharGrafico();
    limpar();
}


function selecionarAluno(id) {
    idAlunoEditando = id;
    let aluno = listaAlunos.find(a => a.ID === id);
    document.getElementById("IDEditar").value = aluno.nome; 
}

function editarAluno() {
    let novoTexto = document.getElementById("IDEditar").value;

    if (idAlunoEditando === null) {
        alert("Clique em um aluno na lista primeiro para editar!");
        return;
    }

    let aluno = listaAlunos.find(aluno => aluno.ID === idAlunoEditando);

    if (aluno) {
        aluno.nome = novoTexto;
        idAlunoEditando = null; 
        document.getElementById("IDEditar").value = "";
    }

    exibir();
    desenharGrafico();
}

function exibir() {
    let mostrar = "";
    for (let i = 0; i < listaAlunos.length; i++) {
        let aluno = listaAlunos[i];
        let cor = aluno.situacao === "Aprovado" ? "green" : (aluno.situacao === "Recuperação" ? "orange" : "red");

        
        mostrar += `
            <div onclick="selecionarAluno(${aluno.ID})">
                ID: ${aluno.ID} Aluno:${aluno.nome} Média: ${aluno.media} | 
                <span style="color: ${cor}; font-weight: bold;">${aluno.situacao}</span>
            </div>
        `;
    }
    document.getElementById("resultado").innerHTML = mostrar;
}

function desenharGrafico() {
    const canvas = document.getElementById("grafico");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let larguraBarra = 50;
    let espacamento = 30;
    let baseGrafico = canvas.height - 40;

    for (let i = 0; i < listaAlunos.length; i++) {
        let aluno = listaAlunos[i];
        let corBarra = aluno.situacao === "Aprovado" ? "green" : (aluno.situacao === "Recuperação" ? "orange" : "red");
        let alturaBarra = aluno.media * 20;
        let x = 50 + (larguraBarra + espacamento) * i;
        let y = baseGrafico - alturaBarra;

        ctx.fillStyle = corBarra;
        ctx.fillRect(x, y, larguraBarra, alturaBarra);
        ctx.fillStyle = "black";
        ctx.fillText(aluno.nome, x + larguraBarra / 2, baseGrafico + 20);
        ctx.fillText(aluno.media, x + larguraBarra / 2, y - 5);
    }
}

function limpar() {
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
      document.getElementById("nota4").value = "";
}

function limparTodaLista() {
    listaAlunos = [];
    ID = 1;
    idAlunoEditando = null;
    document.getElementById("resultado").innerHTML = "";
    let canvas = document.getElementById("grafico");
    let ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
