document.addEventListener("DOMContentLoaded", function () {

    const indicadores = [

        {
            codigo: "ISAPN1",
            descricao: "Índice de ligações telefônicas atendidas",
            meta: ">= 97%",
            resultado: 100.00,
            gid: 20,
            dentro: true
        },

        {
            codigo: "ISAPN2",
            descricao: "Tempo médio na fila de espera",
            meta: "<= 39s",
            resultado: 100.00,
            gid: 10,
            dentro: true
        },

        {
            codigo: "ISAPN3",
            descricao: "Índice de ligações telefônicas atendidas em até 39 segundos",
            meta: ">= 80%",
            resultado: 100.00,
            gid: 10,
            dentro: true
        },

        {
            codigo: "ISAPN4",
            descricao: "Índice de chamados atendidos em até 10 minutos do registro inicial",
            meta: ">= 70%",
            resultado: 100.00,
            gid: 20,
            dentro: true
        },

        {
            codigo: "ISAPN5",
            descricao: "Índice de chamados tratados em até 40 minutos",
            meta: ">= 95%",
            resultado: 82.63,
            gid: 30,
            dentro: false
        },

        {
            codigo: "ISAPN6",
            descricao: "Índice de chamados tratados em até 12 horas úteis",
            meta: "= 100%",
            resultado: 99.27,
            gid: 10,
            dentro: false
        },

        {
            codigo: "ISMQA1",
            descricao: "Índice de chamados resolvidos e não devolvidos após encerramento",
            meta: ">= 98%",
            resultado: 100.00,
            gid: 30,
            dentro: true
        },

        {
            codigo: "ISMQA2",
            descricao: "Índice de chamados resolvidos diretamente no N1, sem redirecionamento",
            meta: ">= 50%",
            resultado: 88.66,
            gid: 10,
            dentro: true
        },

        {
            codigo: "ISMQA3",
            descricao: "Índice de conformidade técnica",
            meta: ">= 98%",
            resultado: 97.62,
            gid: 60,
            dentro: false
        }

    ];

    const container = document.getElementById("lista-indicadores");

    container.innerHTML = indicadores.map(item => {

        const classe = item.dentro ? "dentro-meta" : "fora-meta";

        const status = item.dentro
            ? "Dentro da Meta"
            : "Fora da Meta";

        const progresso = Math.min(item.resultado, 100);

        return `

            <div class="indicador-card ${classe}">

                <div class="indicador-topo">
                    <span class="indicador-codigo">
                        ${item.codigo}
                    </span>

                    <span class="indicador-gid">
                        GID: ${item.gid}
                    </span>
                </div>

                <div class="indicador-descricao">
                    ${item.descricao}
                </div>

                <div class="indicador-resultado">
                    ${item.resultado.toFixed(2).replace(".", ",")}%
                </div>

                <div class="indicador-barra">
                    <div class="indicador-progresso"
                         style="width: ${progresso}%">
                    </div>
                </div>

                <div class="indicador-rodape">

                    <span class="indicador-meta">
                        Meta: ${item.meta}
                    </span>

                    <span class="indicador-status">
                        ${status}
                    </span>

                </div>

            </div>

        `;

    }).join("");

    // Data da última atualização
    document.getElementById("data-atualizacao").textContent =
        new Date().toLocaleDateString("pt-BR");

});

/* =========================================
   EXPANDIR E RECOLHER INDICADORES
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const painel = document.getElementById("painel-indicadores");
    const botao = document.getElementById("toggleIndicadores");
    const texto = document.getElementById("textoToggleIndicadores");

    if (!painel || !botao || !texto) return;

    // Inicia sempre recolhido
    painel.classList.add("indicadores-recolhidos");

    botao.addEventListener("click", function () {

        const recolhido = painel.classList.toggle(
            "indicadores-recolhidos"
        );

        texto.textContent = recolhido
            ? "Exibir indicadores"
            : "Ocultar indicadores";

        botao.setAttribute(
            "aria-expanded",
            String(!recolhido)
        );

    });

});