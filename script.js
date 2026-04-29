const form = document.getElementById("formAluno");
const lista = document.getElementById("listaAlunos");
const botaoLimpar = document.getElementById("limpar");

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

function salvarLocalStorage() {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}

function renderizar() {
  lista.innerHTML = "";

  alunos.forEach(aluno => {
    const div = document.createElement("div");
    div.classList.add("aluno");

    div.innerHTML = `
      <img src="${aluno.foto}" alt="Foto">
      <p><strong>${aluno.nome}</strong></p>
      <p>${aluno.matricula}</p>
    `;

    lista.appendChild(div);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const matricula = document.getElementById("matricula").value;
  const fotoInput = document.getElementById("foto");

  const file = fotoInput.files[0];

  const reader = new FileReader();

  reader.onload = function () {
    const novoAluno = {
      nome,
      matricula,
      foto: reader.result
    };

    alunos.push(novoAluno);
    salvarLocalStorage();
    renderizar();

    form.reset();
  };

  reader.readAsDataURL(file);
});

botaoLimpar.addEventListener("click", () => {
  if (confirm("Deseja apagar todos os registros?")) {
    alunos = [];
    salvarLocalStorage();
    renderizar();
  }
});

// carregar ao abrir
renderizar();