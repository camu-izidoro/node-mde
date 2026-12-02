'use strict'

const assert = require('assert')
const CnpjCpfValidator = require('../src/validators/cnpjCpf-validator')

describe('CnpjCpfValidator', function () {
  describe('#isValid()', function () {
    it('Deve falhar quando CNPJ/CPF não for informado', function () {
      const validator = new CnpjCpfValidator({})
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'CNPJ/CPF não informado.')
    })

    it('Deve validar CNPJ numérico válido', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12345678000195' })
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues().cnpj, '12345678000195')
    })

    it('Deve normalizar CNPJ numérico com máscara', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12.345.678/0001-95' })
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues().cnpj, '12345678000195')
    })

    it('Deve validar CNPJ alfanumérico válido', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12ABC34501DE35' })
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues().cnpj, '12ABC34501DE35')
    })

    it('Deve normalizar CNPJ alfanumérico com máscara e minúsculas', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12.abc.345/01de-35' })
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues().cnpj, '12ABC34501DE35')
    })

    it('Deve rejeitar CNPJ alfanumérico com DV incorreto', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12ABC34501DE36' })
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'CNPJ inválido.')
    })

    it('Deve rejeitar CNPJ numérico com DV incorreto', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12345678000190' })
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'CNPJ inválido.')
    })

    it('Deve rejeitar CNPJ com formato inválido', function () {
      const validator = new CnpjCpfValidator({ cnpj: '12ABC345' })
      assert.strictEqual(validator.isValid(), false)
      assert.strictEqual(validator.getError(), 'CNPJ inválido.')
    })

    it('Deve aceitar quando CPF for informado', function () {
      const validator = new CnpjCpfValidator({ cpf: '12345678901' })
      assert.strictEqual(validator.isValid(), true)
      assert.strictEqual(validator.getValues().cpf, '12345678901')
    })
  })
})
