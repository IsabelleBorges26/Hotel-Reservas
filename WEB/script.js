const API = 'http://localhost:3000';

let quartoAtual = null;
let idExcluir = null;
let tipoExcluir = null;

function mostrarTela(id) {
  document.querySelectorAll('.conteudo-principal > div').forEach(t => t.style.display = 'none');
  document.querySelectorAll('.link-menu').forEach(l => l.classList.remove('ativo'));

  document.getElementById(id).style.display = 'block';

  if (id === 'tela-reservas') document.querySelectorAll('.link-menu')[1].classList.add('ativo');
  else if (id === 'tela-sobre') document.querySelectorAll('.link-menu')[2].classList.add('ativo');
  else document.querySelectorAll('.link-menu')[0].classList.add('ativo');

  if (id === 'tela-quartos') carregarQuartos();

  if (id === 'tela-reservas-quarto') carregarReservasDoQuarto();

  if (id === 'tela-reservas') carregarTodasReservas();
}


async function carregarQuartos() {
  const tbody = document.getElementById('lista-quartos');
  tbody.innerHTML = '<tr><td>Carregando...</td></tr>';

  const res = await fetch(`${API}/quartos`);
  const quartos = await res.json();

  tbody.innerHTML = '';

  if (quartos.length === 0) {
    tbody.innerHTML = '<tr><td>Nenhum quarto cadastrado.</td></tr>';
    return;
  }

  quartos.forEach(q => {
    tbody.innerHTML += `
      <tr>
        <td>${q.numero}</td>
        <td>${q.tipo}</td>
        <td>
          <button class="botao-ver-reservas" onclick="abrirQuarto(${q.id}, '${q.numero}', '${q.tipo}')">Ver Reservas</button>
          <button class="botao-excluir-linha" onclick="confirmarExclusao('quarto', ${q.id}, '${q.numero}')">Excluir</button>
        </td>
      </tr>
    `;
  });
}

async function salvarQuarto() {
  const numero = document.getElementById('numero-quarto').value.trim();
  const tipo = document.getElementById('tipo-quarto').value;

  if (!numero || !tipo) {
    alert('Preencha todos os campos.');
    return;
  }

  await fetch(`${API}/quartos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numero, tipo })
  });

  alert('Quarto cadastrado!');
  mostrarTela('tela-quartos');
}


function abrirQuarto(id, numero, tipo) {
  quartoAtual = { id, numero, tipo };
  document.getElementById('titulo-quarto').textContent = `Reservas do Quarto ${numero}`;
  document.getElementById('tipo-quarto-atual').textContent = `Tipo: ${tipo}`;
  document.getElementById('subtitulo-quarto-reserva').textContent = `Quarto: ${numero} - ${tipo}`;
  mostrarTela('tela-reservas-quarto');
}

async function carregarReservasDoQuarto() {
  if (!quartoAtual) return;

  const tbody = document.getElementById('lista-reservas-quarto');
  tbody.innerHTML = '<tr><td>Carregando...</td></tr>';

  const res = await fetch(`${API}/reservas/quarto/${quartoAtual.id}`);
  const reservas = await res.json();

  tbody.innerHTML = '';

  if (reservas.length === 0) {
    tbody.innerHTML = '<tr><td>Nenhuma reserva encontrada.</td></tr>';
    return;
  }

  reservas.forEach(r => {
    tbody.innerHTML += `
      <tr>
        <td>${r.id}</td>
        <td>${r.hospede}</td>
        <td>${formatarData(r.data_entrada)}</td>
        <td>${formatarData(r.data_saida)}</td>
        <td>
          <button class="botao-excluir-linha" onclick="confirmarExclusao('reserva', ${r.id})">🗑 Excluir</button>
        </td>
      </tr>
    `;
  });
}

async function salvarReserva() {
  const hospede = document.getElementById('nome-hospede').value.trim();
  const data_entrada = document.getElementById('data-entrada').value;
  const data_saida = document.getElementById('data-saida').value;

  if (!hospede || !data_entrada || !data_saida) {
    alert('Preencha todos os campos.');
    return;
  }

  await fetch(`${API}/reservas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ hospede, data_entrada, data_saida, quarto_id: quartoAtual.id })
  });

  alert('Reserva cadastrada!');
  mostrarTela('tela-reservas-quarto');
}


async function carregarTodasReservas() {
  const tbody = document.getElementById('lista-todas-reservas');
  tbody.innerHTML = '<tr><td>Carregando...</td></tr>';

  const res = await fetch(`${API}/reservas`);
  const reservas = await res.json();

  tbody.innerHTML = '';

  if (reservas.length === 0) {
    tbody.innerHTML = '<tr><td>Nenhuma reserva encontrada.</td></tr>';
    return;
  }

  reservas.forEach(r => {
    tbody.innerHTML += `
      <tr>
        <td>${r.hospede}</td>
        <td>${r.quarto.numero}</td>
        <td>${formatarData(r.data_entrada)}</td>
        <td>${formatarData(r.data_saida)}</td>
      </tr>
    `;
  });
}


function confirmarExclusao(tipo, id, identificador = '') {
  idExcluir = id;
  tipoExcluir = tipo;

  if (tipo === 'quarto') {
    document.getElementById('modal-titulo').textContent = 'Excluir Quarto';
    document.getElementById('modal-mensagem').textContent = `Deseja excluir o quarto ${identificador}?`;
  } else {
    document.getElementById('modal-titulo').textContent = 'Excluir Reserva';
    document.getElementById('modal-mensagem').textContent = 'Deseja excluir esta reserva?';
  }

  document.getElementById('botao-confirmar').onclick = executarExclusao;
  document.getElementById('modal').style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}

async function executarExclusao() {
  const rota = tipoExcluir === 'quarto' ? `quartos/${idExcluir}` : `reservas/${idExcluir}`;

  await fetch(`${API}/${rota}`, { method: 'DELETE' });

  fecharModal();

  if (tipoExcluir === 'quarto') carregarQuartos();
  else carregarReservasDoQuarto();
}

function formatarData(data) {
  if (!data) return '';

  data = data.split('T')[0];
  let partes = data.split('-');

  return partes[2] + '/' + partes[1] + '/' + partes[0];
} 

window.onload = () => mostrarTela('tela-quartos');