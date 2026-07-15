function validarTarefa(tarefa) {
  if (!tarefa || typeof tarefa !== 'object') return false;
  return Boolean(
    typeof tarefa.titulo === 'string' && tarefa.titulo.trim() &&
    ['Baixa', 'Média', 'Alta'].includes(tarefa.prioridade) &&
    ['A Fazer', 'Em Progresso', 'Concluído'].includes(tarefa.status)
  );
}

module.exports = { validarTarefa };
