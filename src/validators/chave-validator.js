'use strict'

class ChaveValidator {
  /**
   *
   * @param {string} chave
   */
  constructor(chave) {
    this.chave = chave
    this.error = ''
  }

  isValid() {
    if (!this.chave) {
      this.error = 'Chave da NF-e não informada.'
      return false
    }

    this.chave = String(this.chave).trim().toUpperCase()

    if (this.chave.length !== 44) {
      this.error = 'Chave da NF-e com tamanho incorreto.'
      return false
    }

    if (!/^[0-9]{6}[0-9A-Z]{12}[0-9]{26}$/.test(this.chave)) {
      this.error = 'Chave da NF-e com formato incorreto.'
      return false
    }

    return true
  }

  getValues() {
    return this.chave
  }

  getError() {
    return this.error
  }
}

module.exports = Object.freeze(ChaveValidator)
