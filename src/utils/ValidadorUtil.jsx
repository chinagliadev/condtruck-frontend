
/**
 * Função Util para validar se o CPF é valido ou não.
 * 
 * @param {string} cpf - CPF a ser validado 
 * @returns {boolean} true ou false 
 */
export function isCpfValido(cpf){
  
  if(!cpf) return false;

  cpf = String(cpf).replace(/\D/g, "");

  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false; 

  const calcDigito = (base, pesoInicial) => {
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (pesoInicial - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  const d1 = calcDigito(cpf.slice(0, 9), 10);
  const d2 = calcDigito(cpf.slice(0, 10), 11);

  return d1 === Number(cpf[9]) && d2 === Number(cpf[10]);

}

