// ==========================
// ORGANIZADOR DE VIDA V4
// PARTE 1
// ==========================

// ==========================
// DADOS
// ==========================

let patrimonio = JSON.parse(
    localStorage.getItem("patrimonio")
) || {
    saldo: 0,
    investimentos: 0,
    dividas: 0,
    receber: 0
};

let movimentacoes = JSON.parse(
    localStorage.getItem("movimentacoes")
) || [];

let servicos = JSON.parse(
    localStorage.getItem("servicos")
) || [];

let indiceEdicao = -1;

// ==========================
// MENU
// ==========================

function toggleMenu() {

    const menu =
        document.getElementById("menu");

    menu.style.display =
        menu.style.display === "flex"
            ? "none"
            : "flex";
}

function abrirTela(idTela, botao) {

    document
        .querySelectorAll(".tela")
        .forEach(tela => {
            tela.style.display = "none";
        });

    document.getElementById(idTela)
        .style.display = "block";

    document
        .querySelectorAll(".menu button")
        .forEach(btn => {
            btn.classList.remove("ativo");
        });

    if (botao) {
        botao.classList.add("ativo");
    }

    document.getElementById("menu")
        .style.display = "none";
}

// ==========================
// SALVAR
// ==========================

function salvarTudo() {

    localStorage.setItem(
        "patrimonio",
        JSON.stringify(patrimonio)
    );

    localStorage.setItem(
        "movimentacoes",
        JSON.stringify(movimentacoes)
    );

    localStorage.setItem(
        "servicos",
        JSON.stringify(servicos)
    );
}

// ==========================
// VALORES
// ==========================

function converterValor(valor) {

    if (!valor) return 0;

    valor = valor
        .toString()
        .replace(/\s/g, "")
        .replace(",", ".");

    return Number(valor) || 0;
}

function moeda(valor) {

    return valor.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );
}

// ==========================
// AJUDA DASHBOARD
// ==========================

function toggleAjuda() {

    const ajudas =
        document.querySelectorAll(
            ".ajudaCard"
        );

    ajudas.forEach(item => {

        if (
            item.style.display === "none"
        ) {

            item.style.display =
                "block";

        } else {

            item.style.display =
                "none";

        }

    });

}

// ==========================
// PATRIMÔNIO INICIAL
// ==========================

function salvarPatrimonio() {

    patrimonio.saldo =
        converterValor(
            document.getElementById(
                "saldoInicial"
            ).value
        );

    patrimonio.investimentos =
        converterValor(
            document.getElementById(
                "investimentoInicial"
            ).value
        );

    patrimonio.dividas =
        converterValor(
            document.getElementById(
                "dividaInicial"
            ).value
        );

    patrimonio.receber =
        converterValor(
            document.getElementById(
                "receberInicial"
            ).value
        );

    salvarTudo();

    atualizarDashboard();

    alert(
        "Patrimônio salvo!"
    );

}

// ==========================
// TRADUZIR CATEGORIAS
// ==========================

function traduzirCategoria(categoria){

    switch(categoria){

        case "entrada":
            return "💵 Entrada";

        case "saida":
            return "📤 Saída";

        case "investimento":
            return "📈 Investimento";

        case "resgate":
            return "💰 Resgate";

        case "divida":
            return "📄 Dívida";

        case "receber":
            return "📥 A Receber";

        default:
            return categoria;
    }

}
// ==========================
// PARTE 2
// FINANCEIRO + DASHBOARD
// ==========================

// ==========================
// CALCULAR SALDO REAL
// ==========================

function calcularSaldoAtual() {

    let saldo =
        patrimonio.saldo;

    movimentacoes.forEach(item => {

        switch(item.categoria){

            case "entrada":
                saldo += item.valor;
                break;

            case "saida":
                saldo -= item.valor;
                break;

            case "investimento":
                saldo -= item.valor;
                break;

            case "resgate":
                saldo += item.valor;
                break;

        }

    });

    return saldo;
}

// ==========================
// MOVIMENTAÇÕES
// ==========================

function adicionarMovimentacao() {

    const categoria =
        document.getElementById(
            "categoria"
        ).value;

    const descricao =
        document.getElementById(
            "descricao"
        ).value.trim();

    const valor =
        converterValor(
            document.getElementById(
                "valor"
            ).value
        );

    if(!descricao){

        alert(
            "Digite uma descrição."
        );

        return;
    }

    if(valor <= 0){

        alert(
            "Digite um valor válido."
        );

        return;
    }

    const saldoAtual =
        calcularSaldoAtual();

    if(
        categoria === "investimento" &&
        valor > saldoAtual
    ){

        alert(
            "Saldo insuficiente para investir."
        );

        return;
    }

    const registro = {

        categoria,
        descricao,
        valor,

        data:
        new Date()
        .toLocaleDateString(
            "pt-BR"
        )

    };

    if(indiceEdicao >= 0){

        movimentacoes[
            indiceEdicao
        ] = registro;

        indiceEdicao = -1;

    }else{

        movimentacoes.push(
            registro
        );

    }

    document.getElementById(
        "descricao"
    ).value = "";

    document.getElementById(
        "valor"
    ).value = "";

    salvarTudo();

    renderizarHistorico();

    atualizarDashboard();

}

// ==========================
// DASHBOARD
// ==========================

function atualizarDashboard() {

    let saldo =
        patrimonio.saldo;

    let investimentos =
        patrimonio.investimentos;

    let dividas =
        patrimonio.dividas;

    let receber =
        patrimonio.receber;

    movimentacoes.forEach(item => {

        switch(item.categoria){

            case "entrada":
                saldo += item.valor;
                break;

            case "saida":
                saldo -= item.valor;
                break;

            case "investimento":
                saldo -= item.valor;
                investimentos += item.valor;
                break;

            case "resgate":
                saldo += item.valor;
                investimentos -= item.valor;
                break;

            case "divida":
                dividas += item.valor;
                break;

            case "receber":
                receber += item.valor;
                break;

        }

    });

    const patrimonioAcumulado =

        saldo +
        investimentos +
        receber -
        dividas;

    const saldoFinal =

    saldo +
    receber -
    dividas;

let mensagemFinanceira = "";
let tituloSobra = "";

if(saldoFinal > 0){

    tituloSobra =
        "💰 Sobra Final";

    mensagemFinanceira =
        "✅ Após receber tudo e pagar todas as dívidas sobrariam " +
        moeda(saldoFinal);

}else if(saldoFinal < 0){

    tituloSobra =
        "⚠️ Faltariam";

    mensagemFinanceira =
        "⚠️ Mesmo recebendo tudo ainda faltariam " +
        moeda(Math.abs(saldoFinal));

}else{

    tituloSobra =
        "💰 Sobra Final";

    mensagemFinanceira =
        "Você ficaria exatamente no zero.";

}

    document.getElementById(
        "saldoDisponivel"
    ).textContent =
        moeda(saldo);

    document.getElementById(
        "investimentos"
    ).textContent =
        moeda(investimentos);

    document.getElementById(
        "dividas"
    ).textContent =
        moeda(dividas);

    document.getElementById(
        "receber"
    ).textContent =
        moeda(receber);

    document.getElementById(
        "patrimonio"
    ).textContent =
        moeda(
            patrimonioAcumulado
        );

    document.getElementById(
        "projetado"
    ).textContent =
        moeda(
            saldoFinal
        );
const titulo =
    document.getElementById(
        "tituloSobraFinal"
    );

if(titulo){

    titulo.textContent =
        tituloSobra;

}

const mensagem =
    document.getElementById(
        "mensagemFinanceira"
    );

if(mensagem){

    mensagem.textContent =
        mensagemFinanceira;

}
}

// ==========================
// EDITAR
// ==========================

function editarMovimentacao(indice){

    const item =
        movimentacoes[indice];

    document.getElementById(
        "categoria"
    ).value =
        item.categoria;

    document.getElementById(
        "descricao"
    ).value =
        item.descricao;

    document.getElementById(
        "valor"
    ).value =
        item.valor;

    indiceEdicao =
        indice;

    abrirTela(
        "financeiro",
        document.querySelectorAll(
            ".menu button"
        )[1]
    );

}

// ==========================
// EXCLUIR
// ==========================

function excluirMovimentacao(indice){

    if(
        !confirm(
            "Excluir movimentação?"
        )
    ){
        return;
    }

    movimentacoes.splice(
        indice,
        1
    );

    salvarTudo();

    renderizarHistorico();

    atualizarDashboard();

}
// ==========================
// PARTE 3
// TRABALHO + HISTÓRICO
// ==========================

function adicionarServico(){

    const tipo =
        document.getElementById(
            "tipoServico"
        ).value;

    const descricao =
        document.getElementById(
            "descricaoServico"
        ).value.trim();

    const valor =
        converterValor(
            document.getElementById(
                "valorServico"
            ).value
        );

    const status =
        document.getElementById(
            "statusServico"
        ).value;

    if(!descricao){

        alert(
            "Digite uma descrição."
        );

        return;
    }

    if(valor <= 0){

        alert(
            "Digite um valor válido."
        );

        return;
    }

    const servico = {

        tipo,
        descricao,
        valor,
        status,

        data:
        new Date()
        .toLocaleDateString(
            "pt-BR"
        )

    };

    servicos.push(servico);

    if(status === "recebido"){

        movimentacoes.push({

            categoria:"entrada",

            descricao:
            "Serviço - " +
            descricao,

            valor,

            data:
            servico.data

        });

    }

    salvarTudo();

    renderizarServicos();

    renderizarHistorico();

    atualizarDashboard();

    document.getElementById(
        "descricaoServico"
    ).value = "";

    document.getElementById(
        "valorServico"
    ).value = "";

}

// ==========================
// MARCAR RECEBIDO
// ==========================

function marcarRecebido(indice){

    const servico =
        servicos[indice];

    if(
        servico.status ===
        "recebido"
    ){
        return;
    }

    servico.status =
        "recebido";

    movimentacoes.push({

        categoria:"entrada",

        descricao:
        "Recebimento - " +
        servico.descricao,

        valor:
        servico.valor,

        data:
        new Date()
        .toLocaleDateString(
            "pt-BR"
        )

    });

    salvarTudo();

    renderizarServicos();

    renderizarHistorico();

    atualizarDashboard();

}

// ==========================
// SERVIÇOS
// ==========================

function renderizarServicos(){

    const lista =
        document.getElementById(
            "listaServicos"
        );

    if(!lista){
        return;
    }

    lista.innerHTML = "";

    let recebido = 0;
    let receber = 0;

    servicos.forEach(
        (servico, indice) => {

        if(
            servico.status ===
            "recebido"
        ){
            recebido +=
                servico.valor;
        }else{
            receber +=
                servico.valor;
        }

        lista.innerHTML += `

        <div class="movimentacao">

            <h4>
                ${servico.tipo}
            </h4>

            <p>
                ${servico.descricao}
            </p>

            <p>
                ${moeda(servico.valor)}
            </p>

            <p>
                ${servico.data}
            </p>

            <p>
                ${
                    servico.status ===
                    "recebido"
                    ?
                    "💵 Recebido"
                    :
                    "📥 A Receber"
                }
            </p>

            ${
                servico.status ===
                "receber"
                ?

                `<button
                class="btnEditar"
                onclick="marcarRecebido(${indice})">
                ✅ Recebido
                </button>`

                :

                ""
            }

        </div>

        `;

    });

    document.getElementById(
        "totalRecebido"
    ).textContent =
        moeda(recebido);

    document.getElementById(
        "totalTrabalhoReceber"
    ).textContent =
        moeda(receber);

    document.getElementById(
        "totalServicos"
    ).textContent =
        moeda(
            recebido +
            receber
        );

}

// ==========================
// HISTÓRICO
// ==========================

function renderizarHistorico(){

    const lista =
        document.getElementById(
            "listaMovimentacoes"
        );

    lista.innerHTML = "";

    if(
        movimentacoes.length === 0
    ){

        lista.innerHTML = `
        <div class="vazio">
            Nenhuma movimentação cadastrada.
        </div>
        `;

        return;
    }

    movimentacoes.forEach(
        (item, indice) => {

        lista.innerHTML += `

        <div class="movimentacao">

            <h4>
                ${traduzirCategoria(
                    item.categoria
                )}
            </h4>

            <p>
                ${item.descricao}
            </p>

            <p>
                ${moeda(item.valor)}
            </p>

            <p>
                ${item.data}
            </p>

            <div class="acoes">

                <button
                    class="btnEditar"
                    onclick="editarMovimentacao(${indice})">
                    ✏ Editar
                </button>

                <button
                    class="btnExcluir"
                    onclick="excluirMovimentacao(${indice})">
                    🗑 Excluir
                </button>

            </div>

        </div>

        `;

    });

}

// ==========================
// LIMPAR
// ==========================

function limparMovimentacoes(){

    if(
        !confirm(
            "Apagar movimentações?"
        )
    ){
        return;
    }

    movimentacoes = [];

    salvarTudo();

    renderizarHistorico();

    atualizarDashboard();

}

// ==========================
// RESETAR
// ==========================

function resetarSistema(){

    if(
        !confirm(
            "ATENÇÃO!\n\nTodos os dados serão apagados."
        )
    ){
        return;
    }

    localStorage.clear();

    patrimonio = {
        saldo:0,
        investimentos:0,
        dividas:0,
        receber:0
    };

    movimentacoes = [];
    servicos = [];

    renderizarHistorico();
    renderizarServicos();
    atualizarDashboard();

    alert(
        "Sistema resetado."
    );

}

// ==========================
// ENTER
// ==========================

document.addEventListener(
    "keydown",
    function(e){

        if(
            e.key === "Enter"
        ){

            const financeiro =
                document.getElementById(
                    "financeiro"
                );

            const trabalho =
                document.getElementById(
                    "trabalho"
                );

            if(
                financeiro.style.display ===
                "block"
            ){
                adicionarMovimentacao();
            }

            if(
                trabalho.style.display ===
                "block"
            ){
                adicionarServico();
            }

        }

    }
);

// ==========================
// INICIAR
// ==========================

document
.querySelectorAll(".ajudaCard")
.forEach(item => {
    item.style.display = "none";
});

renderizarHistorico();

renderizarServicos();

atualizarDashboard();

abrirTela(
    "dashboard",
    document.querySelector(
        ".menu button"
    )
);