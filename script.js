const produtos = [
    {
        nome: "Escova de Dente de Bambu",
        descricao: "Feita 100% de bambu biodegradável, não agride o meio ambiente.",
        preco: 10.40,
        imagem: "escova.png"
    },
    {
        nome: "Sacola Reutilizável",
        descricao: "Sacola feita de algodão orgânico, substitui sacolas plásticas.",
        preco: 17.90,
        imagem: "sacola.png"
    },
    {
        nome: "Canudo de Inox",
        descricao: "Canudo reutilizável, fácil de limpar e amigo dos animais.",
        preco: 14.90,
        imagem: "canudo.png"
    },
    {
        nome: "Sabonete Vegano",
        descricao: "Sabonete artesanal, sem testes em animais e sem ingredientes de origem animal.",
        preco: 10.50,
        imagem: "sabonete.png"
    }
];

let carrinho = [];
let cadastroPreenchido = false;

function renderProdutos() {
    const container = document.getElementById('produtos-lista');
    container.innerHTML = '';
    produtos.forEach((produto, idx) => {
        const div = document.createElement('div');
        div.className = 'produto';
        div.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <p><strong>R$ ${produto.preco.toFixed(2)}</strong></p>
            <button class="btn-arredondado" onclick="adicionarAoCarrinho(${idx})">Adicionar ao Carrinho</button>
        `;
        container.appendChild(div);
    });
}

function renderCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    lista.innerHTML = '';
    let total = 0;
    carrinho.forEach((item, idx) => {
        lista.innerHTML += `
            <li style="display:flex;align-items:center;gap:10px;">
                <img src="${item.imagem}" alt="${item.nome}" style="width:40px;height:40px;object-fit:cover;border-radius:6px;border:1px solid #16a34a;">
                <span style="flex:1;">${item.nome} - R$ ${item.preco.toFixed(2)}</span>
                <button class="remover" onclick="removerDoCarrinho(${idx})">Remover</button>
            </li>
        `;
        total += item.preco;
    });
    document.getElementById('total').textContent = total.toFixed(2);
}

window.adicionarAoCarrinho = function(idx) {
    carrinho.push(produtos[idx]);
    renderCarrinho();
}

window.removerDoCarrinho = function(idx) {
    carrinho.splice(idx, 1);
    renderCarrinho();
}

window.finalizarCompra = function() {
    const mensagem = document.getElementById('mensagem-finalizacao');
    const pagamentoDivId = "formas-pagamento";
    let pagamentoDiv = document.getElementById(pagamentoDivId);

    // Remove opções de pagamento antigas, se existirem
    if (pagamentoDiv) {
        pagamentoDiv.remove();
    }

    if (!cadastroPreenchido) {
        mensagem.textContent = "";
        const msgCadastro = document.getElementById('mensagem-cadastro');
        msgCadastro.textContent = "Preencha as informações para poder finalizar as compras.";
        msgCadastro.style.color = "#e53935";
        document.getElementById('cadastro').scrollIntoView({ behavior: "smooth" });
        return;
    }
    if (carrinho.length === 0) {
        mensagem.textContent = "Adicione produtos ao carrinho antes de finalizar a compra!";
        document.getElementById('btn-pix').style.display = "none";
        return;
    }

    mensagem.textContent = "";

    // Cria opções de pagamento
    pagamentoDiv = document.createElement("div");
    pagamentoDiv.id = pagamentoDivId;
    pagamentoDiv.style.marginTop = "18px";
    pagamentoDiv.innerHTML = `
        <h3 style="color:#16a34a;margin-bottom:10px;">Forma de pagamento</h3>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button class="btn-arredondado" onclick="pagarPix()" style="min-width:100px;">PIX</button>
            <button class="btn-arredondado" onclick="pagarBoleto()" style="min-width:100px;">Boleto</button>
            <button class="btn-arredondado" onclick="pagarCartao()" style="min-width:100px;">Cartão</button>
            <button class="btn-arredondado" onclick="pagarQrCode()" style="min-width:100px;">QR Code</button>
            <button class="btn-arredondado" onclick="pagarOutros()" style="min-width:100px;">Outros</button>
        </div>
        <div id="mensagem-pagamento" style="margin-top:14px;font-weight:bold;"></div>
    `;
    mensagem.parentElement.appendChild(pagamentoDiv);
}

window.pagarPix = function() {
    const msg = document.getElementById('mensagem-pagamento');
    msg.innerHTML = `Chave PIX: <b>(11) 94661-3016</b><br><span style="color:#16a34a;">Copiada para área de transferência!</span>`;
    navigator.clipboard.writeText("(11) 94661-3016");
}

window.pagarBoleto = function() {
    const msg = document.getElementById('mensagem-pagamento');
    msg.innerHTML = "Boleto gerado! (Simulação)<br><span style='color:#16a34a;'>Em breve você receberá o boleto no seu e-mail cadastrado.</span>";
}

window.pagarCartao = function() {
    const msg = document.getElementById('mensagem-pagamento');
    msg.innerHTML = "Pagamento com cartão disponível em breve.<br><span style='color:#16a34a;'>Aguarde novidades!</span>";
}

window.pagarQrCode = function() {
    const msg = document.getElementById('mensagem-pagamento');
    // Exemplo de QR Code do PIX (pode ser substituído por um gerado real)
    msg.innerHTML = `
        <div style="margin:10px 0;">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=PIX%20(11)%2094661-3016" alt="QR Code PIX" style="background:#fff;padding:8px;border-radius:12px;">
        </div>
        <span style="color:#16a34a;">Escaneie o QR Code para pagar via PIX!</span>
    `;
}

window.pagarOutros = function() {
    const msg = document.getElementById('mensagem-pagamento');
    msg.innerHTML = "Outras formas de pagamento disponíveis em breve.<br><span style='color:#16a34a;'>Aguarde novidades!</span>";
}

window.copiarPix = function() {
    const chavePix = "(11) 94661-3016";
    navigator.clipboard.writeText(chavePix);
    const mensagem = document.getElementById('mensagem-finalizacao');
    mensagem.textContent = `Chave PIX copiada: ${chavePix}`;
}

window.enviarCadastro = function(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const numero = document.getElementById('numero').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem-cadastro');

    // Validação do nome: não pode conter números e deve ter pelo menos 3 caracteres
    if (!nome || nome.length < 3 || /\d/.test(nome)) {
        mensagem.textContent = "O nome deve ter pelo menos 3 letras e não pode conter números.";
        mensagem.style.color = "#e53935";
        cadastroPreenchido = false;
        return;
    }

    // Validação do email: deve terminar com @gmail.com
    if (!email.endsWith("@gmail.com")) {
        mensagem.textContent = "O Gmail deve terminar com '@gmail.com'.";
        mensagem.style.color = "#e53935";
        cadastroPreenchido = false;
        return;
    }

    if (!numero || !cpf) {
        mensagem.textContent = "Por favor, preencha todos os campos corretamente.";
        mensagem.style.color = "#e53935";
        cadastroPreenchido = false;
        return;
    }

    mensagem.textContent = `Obrigado, ${nome}! Seus dados foram cadastrados com sucesso.`;
    mensagem.style.color = "#16a34a";
    cadastroPreenchido = true;

    // Limpa os campos do formulário
    document.getElementById('nome').value = '';
    document.getElementById('numero').value = '';
    document.getElementById('cpf').value = '';
    document.getElementById('email').value = '';
}

// Máscara automática para número de telefone
document.addEventListener('DOMContentLoaded', function() {
    const numeroInput = document.getElementById('numero');
    if (numeroInput) {
        numeroInput.addEventListener('input', function(e) {
            let v = e.target.value.replace(/\D/g, "");
            if (v.length > 11) v = v.slice(0, 11);
            if (v.length > 0) v = "(" + v;
            if (v.length > 3) v = v.slice(0, 3) + ") " + v.slice(3);
            if (v.length > 10) v = v.slice(0, 10) + "-" + v.slice(10);
            else if (v.length > 9) v = v.slice(0, 9) + "-" + v.slice(9);
            e.target.value = v;
        });
    }

    // Máscara automática para CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let v = e.target.value.replace(/\D/g, "");
            if (v.length > 11) v = v.slice(0, 11);
            if (v.length > 9) v = v.slice(0, 3) + "." + v.slice(3, 6) + "." + v.slice(6, 9) + "-" + v.slice(9, 11);
            else if (v.length > 6) v = v.slice(0, 3) + "." + v.slice(3, 6) + "." + v.slice(6);
            else if (v.length > 3) v = v.slice(0, 3) + "." + v.slice(3);
            e.target.value = v;
        });
    }
});

// Inicialização
renderProdutos();
renderCarrinho();