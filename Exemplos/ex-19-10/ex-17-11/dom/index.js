const elTitulo= document.getElementById("titulo-principal"); 
elTitulo.innerText = "PWEB 2 - ADS"; 

elTitulo.classList.add("titulo");
elTitulo.style.backgroundColor = "#000";

const div = document.querySelector("#div");
div.innerHTML = "<h3 style='color: red'>Tópicos Estudados:</h3>
              <p> DOM; Métodos de Seleção; Métodos de criação; etc</p>;
                
const titulo = document.createElement("h3");
titulo3.innerText = "Tópicos Estudados";
titulo3.style.color = "red";

const paragrafo = document.createElement("p");
paragrafo.innerText = "DOM; Métodos de Seleção; Métodos de criação; etc";

div.appendChild(titulo3);
div.appendChild(paragrafo);

const btnTopicos = document.getElementById("btn-topicos");
//btnTopicos.onclick = () => {
//    div.style.display = "none";
//};

btnTopicos.addEventListener("click", () => {
    div.style.display = "none";
});