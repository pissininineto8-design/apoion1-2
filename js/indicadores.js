document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       DADOS DOS INDICADORES
    ========================================= */

    const indicadores = [

        {
            codigo: "ISAPN1",
            descricao: "Índice de ligações telefônicas atendidas",
            meta: 97,
            operador: ">=",
            unidade: "%",
            gid: 20
        },

        {
            codigo: "ISAPN2",
            descricao: "Tempo médio na fila de espera",
            meta: 39,
            operador: "<=",
            unidade: "s",
            gid: 10
        },

        {
            codigo: "ISAPN3",
            descricao: "Índice de ligações telefônicas atendidas em até 39 segundos",
            meta: 80,
            operador: ">=",
            unidade: "%",
            gid: 10
        },

        {
            codigo: "ISAPN4",
            descricao: "Índice de chamados atendidos em até 10 minutos do registro inicial",
            meta: 70,
            operador: ">=",
            unidade: "%",
            gid: 20
        },

        {
            codigo: "ISAPN5",
            descricao: "Índice de chamados tratados em até 40 minutos",
            meta: 95,
            operador: ">=",
            unidade: "%",
            gid: 30
        },

        {
            codigo: "ISAPN6",
            descricao: "Índice de chamados tratados em até 12 horas úteis",
            meta: 100,
            operador: "=",
            unidade: "%",
            gid: 10
        },

        {
            codigo: "ISMQA1",
            descricao: "Índice de chamados resolvidos e não devolvidos após encerramento",
            meta: 98,
            operador: ">=",
            unidade: "%",
            gid: 30
        },

        {
            codigo: "ISMQA2",
            descricao: "Índice de chamados resolvidos diretamente no N1, sem redirecionamento",
            meta: 50,
            operador: ">=",
            unidade: "%",
            gid: 10
        },

        {
            codigo: "ISMQA3",
            descricao: "Índice de conformidade técnica",
            meta: 98,
            operador: ">=",
            unidade: "%",
            gid: 60
        }

    ];


    /* =========================================
       VERIFICAR CUMPRIMENTO DA META
    ========================================= */

    function verificarMeta(item) {

        switch (item.operador) {

            case ">=":
                return item.resultado >= item.meta;

            case "<=":
                return item.resultado <= item.meta;

            case "=":
                return item.resultado === item.meta;

            default:
                return false;

        }

    }


    /* =========================================
       CALCULAR BARRA DE PROGRESSO
    ========================================= */

    function calcularProgresso(item) {

        // Meta atingida: barra completamente preenchida
        if (verificarMeta(item)) {
            return 100;
        }

        let progresso = 0;

        // Indicadores em que menor é melhor
        if (item.operador === "<=") {

            progresso = (item.meta / item.resultado) * 100;

        }

        // Indicadores em que maior é melhor
        else {

            progresso = (item.resultado / item.meta) * 100;

        }

        return Math.max(0, Math.min(progresso, 100));

    }


    /* =========================================
       FORMATAR RESULTADO
    ========================================= */

    function formatarResultado(item) {

        // Indicadores medidos em segundos
        if (item.unidade === "s") {

            return item.resultado.toLocaleString("pt-BR", {
                maximumFractionDigits: 2
            }) + "s";

        }

        // Indicadores medidos em porcentagem
        return item.resultado.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + "%";

    }


    /* =========================================
       FORMATAR TEXTO DA META
    ========================================= */

    function formatarMeta(item) {

        const operadores = {
            ">=": "≥",
            "<=": "≤",
            "=": "="
        };

        return `${operadores[item.operador]} ${item.meta}${item.unidade}`;

    }


    /* =========================================
       RENDERIZAR INDICADORES
    ========================================= */

    function renderizarIndicadores(dados, referencia) {

        const container = document.getElementById(
            "lista-indicadores"
        );

        if (!container) return;

        container.innerHTML = dados.map(item => {

            const dentro = verificarMeta(item);

            const classe = dentro
                ? "dentro-meta"
                : "fora-meta";

            const status = dentro
                ? "Dentro da Meta"
                : "Fora da Meta";

            const progresso = calcularProgresso(item);

            const resultado = formatarResultado(item);

            const meta = formatarMeta(item);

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
                        ${resultado}
                    </div>

                    <div class="indicador-barra">

                        <div class="indicador-progresso"
                             style="width: ${progresso}%">
                        </div>

                    </div>

                    <div class="indicador-rodape">

                        <span class="indicador-meta">
                            Meta: ${meta}
                        </span>

                        <span class="indicador-status">
                            ${status}
                        </span>

                    </div>

                </div>

            `;

        }).join("");

        // Data de referência dos resultados
        const elementoData = document.getElementById(
            "data-atualizacao"
        );

        if (elementoData) {
            elementoData.textContent = referencia;
        }

    }


/* =========================================
   CARREGAR INDICADORES DO ARQUIVO JSON
========================================= */

let carregandoIndicadores = false;
let indicadoresCarregados = false;

async function carregarIndicadores() {

    // Evita consultas simultâneas
    if (carregandoIndicadores) return;

    carregandoIndicadores = true;

    const container = document.getElementById(
        "lista-indicadores"
    );

    const elementoData = document.getElementById(
        "data-atualizacao"
    );

    try {

        // Consulta o JSON evitando o cache do navegador
        const resposta = await fetch(
            "dados/indicadores.json?v=" + Date.now(),
            {
                cache: "no-store"
            }
        );

        if (!resposta.ok) {

            throw new Error(
                "Erro HTTP: " + resposta.status
            );

        }

        const dados = await resposta.json();


        /* VALIDAR O ARQUIVO JSON */

        if (
            !dados.dataReferencia ||
            !dados.resultados
        ) {

            throw new Error(
                "Estrutura do JSON inválida."
            );

        }


        /* ASSOCIAR RESULTADOS AOS INDICADORES */

        const indicadoresAtualizados = indicadores.map(item => {

            const resultado = dados.resultados[item.codigo];

            if (
                typeof resultado !== "number" ||
                !Number.isFinite(resultado) ||
                resultado < 0 ||
                (item.unidade === "%" && resultado > 100)
            ) {

                throw new Error(
                    "Resultado inválido: " + item.codigo
                );

            }

            return {

                ...item,

                resultado: resultado

            };

        });


        /* ATUALIZAR OS CARDS */

        renderizarIndicadores(
            indicadoresAtualizados,
            dados.dataReferencia
        );

        indicadoresCarregados = true;

        if (elementoData) {
            elementoData.title = "";
        }

        console.log(
            "Indicadores atualizados com sucesso."
        );

    } catch (erro) {

        console.error(
            "Erro ao carregar indicadores:",
            erro
        );

        // Exibe uma mensagem caso seja o primeiro acesso
        if (!indicadoresCarregados && container) {

            container.textContent =
                "Não foi possível carregar os indicadores.";

        }

        // Preserva os últimos resultados válidos
        if (elementoData) {

            if (indicadoresCarregados) {

                elementoData.textContent =
                    elementoData.textContent
                        .replace(" (sem conexão)", "")
                    + " (sem conexão)";

            } else {

                elementoData.textContent =
                    "Indisponível";

            }

            elementoData.title =
                "Não foi possível consultar o arquivo JSON.";

        }

    } finally {

        carregandoIndicadores = false;

    }

}


/* =========================================
   CARREGAMENTO INICIAL
========================================= */

carregarIndicadores();


/* =========================================
   ATUALIZAÇÃO AUTOMÁTICA A CADA 5 MINUTOS
========================================= */

setInterval(
    carregarIndicadores,
    5 * 60 * 1000
);


    /* =========================================
       EXPANDIR E RECOLHER INDICADORES
    ========================================= */

    const painel = document.getElementById(
        "painel-indicadores"
    );

    const botao = document.getElementById(
        "toggleIndicadores"
    );

    const texto = document.getElementById(
        "textoToggleIndicadores"
    );

    if (!painel || !botao || !texto) return;

    // Inicia sempre recolhido
    painel.classList.add("indicadores-recolhidos");

    texto.textContent = "Exibir indicadores";

    botao.setAttribute("aria-expanded", "false");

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