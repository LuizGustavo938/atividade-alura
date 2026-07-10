const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach(botao => {
    botao.addEventListener("click", function () {
        document.querySelector(".ativo").classList.remove("ativo");

        const proximo = this.getAttribute("data-proximo");
        document.getElementById("passo-" + proximo).classList.add("ativo");
    });
});