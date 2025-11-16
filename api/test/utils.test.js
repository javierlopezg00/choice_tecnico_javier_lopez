import { expect } from 'chai'

const convertToJSON = (content) => {
  const lines = content.split('\n')
  const headers = lines[0].split(',')
  const jsonData = lines.slice(1)
    .map(line => {
      const values = line.split(',')
      const obj = {}
      headers.forEach((header, index) => {
        if (header !== 'file') {
          obj[header.trim()] = values[index] ? values[index].trim() : undefined
        }
      })

      if (obj.text === undefined || obj.number === undefined || obj.hex === undefined) {
        return null
      }

      return obj
    })
    .filter(obj => obj !== null)

  return jsonData
}

describe('Utility Functions Tests', () => {
  describe('convertToJSON()', () => {
    it('debería convertir CSV a JSON correctamente', () => {
      const csv = 'text,number,hex\nvalue1,123,0xABC\nvalue2,456,0xDEF'
      const result = convertToJSON(csv)

      expect(result).to.be.an('array')
      expect(result).to.have.lengthOf(2)
      expect(result[0]).to.have.property('text', 'value1')
      expect(result[0]).to.have.property('number', '123')
      expect(result[0]).to.have.property('hex', '0xABC')
    })

    it('debería filtrar líneas sin campos requeridos', () => {
      const csv = 'text,number,hex\nvalue1,123,0xABC\nvalue2,,\nvalue3,789,0xGHI'
      const result = convertToJSON(csv)

      expect(result).to.have.lengthOf(2)
      const allHaveFields = result.every(obj => obj.text && obj.number && obj.hex)
      expect(allHaveFields).to.equal(true)
    })

    it('debería manejar CSV vacío', () => {
      const csv = 'text,number,hex\n'
      const result = convertToJSON(csv)

      expect(result).to.be.an('array')
      expect(result).to.have.lengthOf(0)
    })

    it('debería ignorar la columna "file"', () => {
      const csv = 'file,text,number,hex\ntest.csv,value1,123,0xABC'
      const result = convertToJSON(csv)

      expect(result[0]).to.not.have.property('file')
      expect(result[0]).to.have.property('text')
    })
  })
})
