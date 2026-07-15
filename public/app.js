const COLUNAS = ['A Fazer','Em Progresso','Concluído'];
let tarefas = JSON.parse(localStorage.getItem('taskflow-tarefas') || '[]');
const board = document.querySelector('#board');
const modal = document.querySelector('#modal');
const form = document.querySelector('#form');

function salvar(){ localStorage.setItem('taskflow-tarefas', JSON.stringify(tarefas)); renderizar(); }
function escapar(texto=''){ return texto.replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
function renderizar(){
  const busca = document.querySelector('#busca').value.toLowerCase();
  const prioridade = document.querySelector('#filtroPrioridade').value;
  board.innerHTML = COLUNAS.map(status => {
    const cards = tarefas.filter(t => t.status===status && (!prioridade || t.prioridade===prioridade) && (t.titulo+t.descricao).toLowerCase().includes(busca));
    return `<div class="column"><h2>${status} (${cards.length})</h2>${cards.map(t => `<article class="card"><h3>${escapar(t.titulo)}</h3><p>${escapar(t.descricao || 'Sem descrição')}</p><span class="badge">Prioridade: ${t.prioridade}</span><div class="card-actions"><button onclick="editar('${t.id}')">Editar</button><button class="danger" onclick="excluir('${t.id}')">Excluir</button></div></article>`).join('') || '<p>Nenhuma tarefa.</p>'}</div>`;
  }).join('');
}
function abrir(t={}){ form.reset(); document.querySelector('#id').value=t.id||''; document.querySelector('#titulo').value=t.titulo||''; document.querySelector('#descricao').value=t.descricao||''; document.querySelector('#prioridade').value=t.prioridade||'Média'; document.querySelector('#status').value=t.status||'A Fazer'; document.querySelector('#tituloModal').textContent=t.id?'Editar tarefa':'Nova tarefa'; modal.showModal(); }
window.editar=id=>abrir(tarefas.find(t=>t.id===id));
window.excluir=id=>{ if(confirm('Excluir esta tarefa?')){ tarefas=tarefas.filter(t=>t.id!==id); salvar(); }};
document.querySelector('#novaTarefa').onclick=()=>abrir();
document.querySelector('#cancelar').onclick=()=>modal.close();
document.querySelector('#busca').oninput=renderizar;
document.querySelector('#filtroPrioridade').onchange=renderizar;
form.onsubmit=e=>{ e.preventDefault(); const id=document.querySelector('#id').value; const dados={id:id||crypto.randomUUID(),titulo:document.querySelector('#titulo').value.trim(),descricao:document.querySelector('#descricao').value.trim(),prioridade:document.querySelector('#prioridade').value,status:document.querySelector('#status').value}; tarefas=id?tarefas.map(t=>t.id===id?dados:t):[...tarefas,dados]; salvar(); modal.close(); };
if(!tarefas.length){ tarefas=[{id:'1',titulo:'Criar quadro Kanban',descricao:'Organizar as tarefas do projeto.',prioridade:'Alta',status:'Concluído'},{id:'2',titulo:'Configurar GitHub Actions',descricao:'Executar testes automaticamente.',prioridade:'Alta',status:'Em Progresso'},{id:'3',titulo:'Revisar documentação',descricao:'Conferir README e diagramas.',prioridade:'Média',status:'A Fazer'}]; salvar(); } else renderizar();
