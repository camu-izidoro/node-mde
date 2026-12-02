'use strict'

function validarCnpj(cnpj) {
  if (typeof cnpj !== 'string') {
    return false
  }

  if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(cnpj)) {
    return false
  }

  if (/^([0-9A-Z])\1{13}$/.test(cnpj)) {
    return false
  }

  const pesos1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  let soma1 = 0
  for (let i = 0; i < 12; i++) {
    soma1 += (cnpj.charCodeAt(i) - 48) * pesos1[i]
  }
  const resto1 = soma1 % 11
  const dv1 = resto1 < 2 ? 0 : 11 - resto1

  if (Number(cnpj[12]) !== dv1) {
    return false
  }

  const pesos2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  let soma2 = 0
  for (let i = 0; i < 12; i++) {
    soma2 += (cnpj.charCodeAt(i) - 48) * pesos2[i]
  }
  soma2 += dv1 * pesos2[12]
  const resto2 = soma2 % 11
  const dv2 = resto2 < 2 ? 0 : 11 - resto2

  if (Number(cnpj[13]) !== dv2) {
    return false
  }

  return true
}

class CnpjCpfValidator {
  /**
   *
   * @param {Object} config
   * @param {string} [config.cnpj]
   * @param {string} [config.cpf]
   */
  constructor(config = {}) {
    const { cnpj, cpf } = config || {}

    this.cnpj =
      cnpj !== undefined && cnpj !== null
        ? String(cnpj).replace(/[.\-/\s]/g, '').toUpperCase()
        : cnpj
    this.cpf =
      cpf !== undefined && cpf !== null
        ? String(cpf).replace(/[.\-/\s]/g, '')
        : cpf
    this.error = ''
  }

  isValid() {
    if (!this.cnpj && !this.cpf) {
      this.error = 'CNPJ/CPF não informado.'
      return false
    }

    if (this.cnpj && !validarCnpj(this.cnpj)) {
      this.error = 'CNPJ inválido.'
      return false
    }

    return true
  }

  getValues() {
    return { cnpj: this.cnpj, cpf: this.cpf }
  }

  getError() {
    return this.error
  }
}

module.exports = Object.freeze(CnpjCpfValidator)
