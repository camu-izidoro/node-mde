'use strict'

const assert = require('assert')
const ChaveValidator = require('../src/validators/chave-validator')

describe('ChaveValidator', function () {
  describe('#isValid()', function () {
    it('Deve falhar quando chave não for informada', function () {
      const validator = new ChaveValidator('')
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'Chave da NF-e não informada.')
    })

    it('Deve falhar quando chave tiver tamanho diferente de 44', function () {
      const validator = new ChaveValidator('12345')
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'Chave da NF-e com tamanho incorreto.')
    })

    it('Deve validar chave numérica de 44 posições', function () {
      const chave = '35260112345678000195550010000000011000000018'
      const validator = new ChaveValidator(chave)
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues(), chave)
    })

    it('Deve validar chave com CNPJ alfanumérico nas posições 7 a 20', function () {
      const chave = '35260712ABC34501DE35550010000000011000000018'
      const validator = new ChaveValidator(chave)
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues(), chave)
    })

    it('Deve normalizar chave alfanumérica com caracteres em minúsculo', function () {
      const chaveMinuscula = '35260712abc34501de35550010000000011000000018'
      const chaveEsperada = '35260712ABC34501DE35550010000000011000000018'
      const validator = new ChaveValidator(chaveMinuscula)
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues(), chaveEsperada)
    })

    it('Deve rejeitar chave com caracteres alfanuméricos fora das posições permitidas', function () {
      const chaveInvalida = 'A5260712ABC34501DE35550010000000011000000018'
      const validator = new ChaveValidator(chaveInvalida)
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'Chave da NF-e com formato incorreto.')
    })
  })
})
