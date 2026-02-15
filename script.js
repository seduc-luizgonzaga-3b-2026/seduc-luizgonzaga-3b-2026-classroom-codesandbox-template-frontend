const btn = document.querySelector("#btn");
const saida = document.querySelector("#saida");

btn.addEventListener("click", () => {
  saida.textContent = "Funcionou! JavaScript está conectado ✅";
});
