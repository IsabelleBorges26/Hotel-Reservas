const URL_API = 'http://localhost:3000';

let quartoAtual = null;
let idParaExcluir = null;
let acaoExcluir = '';

function mostrarTela(nomeTela) {
  document.querySelectorAll('main section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.link-menu').forEach(l => l.classList.remove('ativo'));

  const telaAlvo = document.getElementById(nomeTela);
  if (telaAlvo) telaAlvo.style.display = 'block';

  if (nomeTela === 'tela-reservas-info') {
    document.getElementById('menu-reservas').classList.add('ativo');
  } else {
    document.getElementById('menu-quartos').classList.add('ativo');
  }

  if (nomeTela === 'tela-lista-quartos') carregarQuartos();
  if (nomeTela === 'tela-reservas-quarto') carregarReservas();

  if (nomeTela === 'tela-reservas-info') {
    carregarTodasReservas();
  }
  if (nomeTela === 'tela-cadastro-quarto') {
    document.getElementById('campo-numero-quarto').value = '';
    document.getElementById('campo-tipo-quarto').value = '';
  }
  if (nomeTela === 'tela-cadastro-reserva') {
    document.getElementById('campo-nome-hospede').value = '';
    document.getElementById('campo-data-entrada').value = '';
    document.getElementById('campo-data-saida').value = '';
    if (quartoAtual) {
      document.getElementById('subtitulo-reserva-quarto').textContent = `Quarto: ${quartoAtual.numero} - ${quartoAtual.tipo}`;
    }
  }
}

async function carregarQuartos() {
  const tabela = document.getElementById('lista-quartos-linhas');
  tabela.innerHTML = '<tr><td colspan="3">Carregando quartos...</td></tr>';

  try {
    const res = await fetch(`${URL_API}/quartos`);
    const quartos = await res.json();

    if (quartos.length === 0) {
      tabela.innerHTML = '<tr><td colspan="3">Nenhum quarto cadastrado.</td></tr>';
      return;
    }

    tabela.innerHTML = quartos.map(q => `
      <tr>
        <td>${q.numero}</td>
        <td>${q.tipo}</td>
        <td>
          <button class="botao-ver-reservas" onclick="abrirReservasDoQuarto(${q.id}, '${q.numero}', '${q.tipo}')">👁 Ver Reservas</button>
          <button class="botao-excluir-linha" onclick="abrirModalExcluir('quarto', ${q.id}, '${q.numero}')">🗑 Excluir</button>
        </td>
      </tr>
    `).join('');
  } catch {
    tabela.innerHTML = '<tr><td colspan="3">Erro ao carregar os dados.</td></tr>';
  }
}

async function salvarNovoQuarto() {
  const numero = document.getElementById('campo-numero-quarto').value.trim();
  const tipo = document.getElementById('campo-tipo-quarto').value;

  if (!numero || !tipo) return alert('Preencha todos os campos.');

  try {
    const res = await fetch(`${URL_API}/quartos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ numero, tipo })
    });

    if (!res.ok) throw new Error();
    alert('Quarto cadastrado com sucesso!');
    mostrarTela('tela-lista-quartos');
  } catch {
    alert('Erro ao cadastrar quarto.');
  }
}

function abrirReservasDoQuarto(id, numero, tipo) {
  quartoAtual = { id, numero, tipo };
  document.getElementById('titulo-quarto-atual').textContent = `Reservas do Quarto ${numero}`;
  document.getElementById('subtitulo-tipo-quarto').textContent = `Tipo: ${tipo}`;
  mostrarTela('tela-reservas-quarto');
}

async function carregarReservas() {
  if (!quartoAtual) return;
  const tabela = document.getElementById('lista-reservas-linhas');
  tabela.innerHTML = '<tr><td colspan="5">Carregando reservas...</td></tr>';

  try {
    const res = await fetch(`${URL_API}/reservas/quarto/${quartoAtual.id}`);
    const reservas = await res.json();

    if (reservas.length === 0) {
      tabela.innerHTML = '<tr><td colspan="5">Nenhuma reserva encontrada.</td></tr>';
      return;
    }

    tabela.innerHTML = reservas.map(r => `
      <tr>
        <td>${r.id}</td>
        <td>${r.hospede}</td>
        <td>${ajustarData(r.data_entrada)}</td>
        <td>${ajustarData(r.data_saida)}</td>
        <td>
          <button class="botao-excluir-linha" onclick="abrirModalExcluir('reserva', ${r.id})">🗑 Excluir</button>
        </td>
      </tr>
    `).join('');
  } catch {
    tabela.innerHTML = '<tr><td colspan="5">Erro ao carregar reservas.</td></tr>';
  }
}

async function salvarNovaReserva() {
  const hospede = document.getElementById('campo-nome-hospede').value.trim();
  const data_entrada = document.getElementById('campo-data-entrada').value;
  const data_saida = document.getElementById('campo-data-saida').value;

  if (!hospede || !data_entrada || !data_saida) return alert('Preencha todos os campos.');

  try {
    const res = await fetch(`${URL_API}/reservas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hospede, data_entrada, data_saida, quarto_id: quartoAtual.id })
    });

    if (!res.ok) throw new Error();
    alert('Reserva cadastrada com sucesso!');
    mostrarTela('tela-reservas-quarto');
  } catch {
    alert('Erro ao cadastrar reserva.');
  }
}

function abrirModalExcluir(tipo, id, identificador = '') {
  idParaExcluir = id;
  acaoExcluir = tipo;

  document.getElementById('modal-titulo').textContent = tipo === 'quarto' ? 'Excluir Quarto' : 'Excluir Reserva';
  document.getElementById('modal-mensagem').textContent = tipo === 'quarto'
    ? `Deseja realmente excluir o quarto ${identificador}?`
    : 'Deseja realmente excluir esta reserva?';

  document.getElementById('botao-modal-confirmar').onclick = executarExclusao;
  document.getElementById('modal-confirmacao').style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modal-confirmacao').style.display = 'none';
}

async function executarExclusao() {
  const rota = acaoExcluir === 'quarto' ? `quartos/${idParaExcluir}` : `reservas/${idParaExcluir}`;

  try {
    const res = await fetch(`${URL_API}/${rota}`, { method: 'DELETE' });
    if (!res.ok) throw new Error();

    fecharModal();
    acaoExcluir === 'quarto' ? carregarQuartos() : carregarReservas();
  } catch {
    alert('Erro ao excluir.');
  }
}

function ajustarData(data) {
  if (!data) return '';
  const dataLimpa = data.includes('T') ? data.split('T')[0] : data;
  return dataLimpa.split('-').reverse().join('/');
}

window.onload = () => mostrarTela('tela-lista-quartos');

async function carregarTodasReservas() {
  const tabela = document.getElementById('lista-todas-reservas');

  tabela.innerHTML = '<tr><td colspan="4">Carregando...</td></tr>';

  try {
    const res = await fetch(`${URL_API}/reservas`);
    const reservas = await res.json();

    if (reservas.length === 0) {
      tabela.innerHTML = '<tr><td colspan="4">Nenhuma reserva encontrada.</td></tr>';
      return;
    }

    tabela.innerHTML = reservas.map(r => `
      <tr>
        <td>${r.hospede}</td>
        <td>${r.quarto.numero}</td>
        <td>${ajustarData(r.data_entrada)}</td>
        <td>${ajustarData(r.data_saida)}</td>
      </tr>
    `).join('');
  } catch {
    tabela.innerHTML = '<tr><td colspan="4">Erro ao carregar reservas.</td></tr>';
  }
}