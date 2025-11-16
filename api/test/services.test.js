import { expect } from 'chai'
import { getAllFiles, downloadFile } from '../src/services/secret.js'

describe('Secret Service Tests', () => {
  describe('getAllFiles()', () => {
    it('debería retornar un array de archivos', async () => {
      const files = await getAllFiles()

      expect(files).to.be.an('array')
      expect(files.length).to.be.greaterThan(0)
    })

    it('cada archivo debería ser un string', async () => {
      const files = await getAllFiles()

      files.forEach(file => {
        expect(file).to.be.a('string')
      })
    })
  })

  describe('downloadFile()', () => {
    it('debería descargar un archivo correctamente', async () => {
      const files = await getAllFiles()
      const firstFile = files[0]

      const result = await downloadFile(firstFile)

      expect(result).to.be.an('object')
      expect(result).to.have.property('file')
      expect(result).to.have.property('lines')
      expect(result).to.have.property('size')
      expect(result).to.have.property('content')
    })

    it('el contenido debería ser un string', async () => {
      const files = await getAllFiles()
      const firstFile = files[0]

      const result = await downloadFile(firstFile)

      expect(result.content).to.be.a('string')
      expect(result.content.length).to.be.greaterThan(0)
    })
  })
})
