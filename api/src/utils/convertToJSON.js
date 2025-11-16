export const convertToJSON = (content) => {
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
