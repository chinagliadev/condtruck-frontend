export const mascaraCPF = (valor) => {
  if (!valor) return '';
  return valor
    .replace(/\D/g, '') // Remove tudo que não é número
    .replace(/(\d{3})(\d)/, '$1.$2') // Coloca ponto após 3 dígitos
    .replace(/(\d{3})(\d)/, '$1.$2') // Coloca ponto após 6 dígitos
    .replace(/(\d{3})(\d{1,2})/, '$1-$2') // Coloca traço antes dos 2 últimos
    .replace(/(-\d{2})\d+?$/, '$1'); // Limita a 11 dígitos
};

export const mascaraTelefone = (valor) => {
  if (!valor) return '';
  return valor
    .replace(/\D/g, '') // Remove tudo que não é número
    .replace(/(\d{2})(\d)/, '($1) $2') // Coloca parênteses no DDD
    .replace(/(\d{5})(\d)/, '$1-$2') // Coloca traço no celular (9 dígitos)
    .replace(/(-\d{4})\d+?$/, '$1'); // Limita a 11 dígitos
};

export function mascaraCPFCensurado(cpf) {

  if(!cpf){
    return '';
  }

  const digits = (cpf ?? '').replace(/\D/g, '');
  if (digits.length !== 11) return cpf;
  return `${digits.slice(0, 3)}.xxx.xxx-${digits.slice(9)}`;
}

export function formatarDataHora(dataIso) {
  if (!dataIso) return '-';

  const data = new Date(dataIso);

  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}