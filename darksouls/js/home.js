var campoData = document.getElementById('nascimento');

if (campoData) {
  campoData.addEventListener('input', function () {
    var valor = campoData.value.replace(/\D/g, '').substring(0, 8);

    if (valor.length > 4) {
      valor = valor.substring(0, 2) + '/' + valor.substring(2, 4) + '/' + valor.substring(4);
    } else if (valor.length > 2) {
      valor = valor.substring(0, 2) + '/' + valor.substring(2);
    }

    campoData.value = valor;
  });
}

var formulario = document.getElementById('form-cadastro');

if (formulario) {
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    var valido = true;
    var nome = document.getElementById('nome').value.trim();
    var email = document.getElementById('email').value.trim();
    var nascimento = document.getElementById('nascimento').value.trim();

    document.getElementById('erro-nome').textContent = '';
    document.getElementById('erro-email').textContent = '';
    document.getElementById('erro-nascimento').textContent = '';
    document.getElementById('msg-sucesso').textContent = '';

    if (nome.length < 3) {
      document.getElementById('erro-nome').textContent = 'Digite um nome com pelo menos 3 letras.';
      valido = false;
    }

    var padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!padraoEmail.test(email)) {
      document.getElementById('erro-email').textContent = 'Digite um e-mail válido.';
      valido = false;
    }

    var partes = nascimento.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!partes) {
      document.getElementById('erro-nascimento').textContent = 'Digite a data no formato DD/MM/AAAA.';
      valido = false;
    } else {
      var dia = parseInt(partes[1], 10);
      var mes = parseInt(partes[2], 10);
      var ano = parseInt(partes[3], 10);
      if (dia < 1 || dia > 31 || mes < 1 || mes > 12 || ano < 1900 || ano > 2026) {
        document.getElementById('erro-nascimento').textContent = 'Digite uma data válida.';
        valido = false;
      }
    }

    if (valido) {
      document.getElementById('msg-sucesso').textContent =
        'Cadastro enviado com sucesso! Praised the sun, ' + nome + '!';
      formulario.reset();
    }
  });
}
