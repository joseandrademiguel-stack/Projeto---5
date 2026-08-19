/*
==================================================
    JAVASCRIPT DO MEU BLOG
    Projeto feito por Miguel Andrade
==================================================
*/


/* ================================================
   BOTÃO DE ALTERAÇÃO DO TEMA
================================================ */

const btnTemaEscuro =
    document.querySelector(".btn-tema-escuro");


/* ================================================
   EVENTO DE CLIQUE
================================================ */

btnTemaEscuro.addEventListener("click", mudaTema);


/* ================================================
   FUNÇÃO PARA ALTERAR O TEMA
================================================ */

function mudaTema() {

    const corpoPagina = document.body;


    /*
        Verifica se o body possui
        a classe "tema-escuro".
    */

    if (
        corpoPagina.classList.contains("tema-escuro")
    ) {

        /*
            Se já estiver no modo escuro,
            remove a classe.
        */

        corpoPagina.classList.remove("tema-escuro");

        /*
            Troca o ícone para lua.
        */

        btnTemaEscuro.textContent = "🌙";

        /*
            Atualiza a descrição do botão.
        */

        btnTemaEscuro.setAttribute(
            "aria-label",
            "Ativar modo escuro"
        );

        btnTemaEscuro.setAttribute(
            "title",
            "Ativar modo escuro"
        );

    } else {

        /*
            Se estiver no modo claro,
            adiciona a classe.
        */

        corpoPagina.classList.add("tema-escuro");

        /*
            Troca o ícone para sol.
        */

        btnTemaEscuro.textContent = "☀️";

        /*
            Atualiza a descrição do botão.
        */

        btnTemaEscuro.setAttribute(
            "aria-label",
            "Ativar modo claro"
        );

        btnTemaEscuro.setAttribute(
            "title",
            "Ativar modo claro"
        );
    }
}