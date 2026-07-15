const test = require('node:test');
const assert = require('node:assert/strict');
const { validarTarefa } = require('../src/taskService');

test('aceita uma tarefa válida', () => {
  assert.equal(validarTarefa({titulo:'Criar relatório', prioridade:'Alta', status:'A Fazer'}), true);
});

test('rejeita tarefa sem título', () => {
  assert.equal(validarTarefa({titulo:'', prioridade:'Média', status:'A Fazer'}), false);
});

test('rejeita prioridade inválida', () => {
  assert.equal(validarTarefa({titulo:'Teste', prioridade:'Urgente', status:'A Fazer'}), false);
});
