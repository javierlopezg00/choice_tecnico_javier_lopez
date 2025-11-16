import axios from 'axios'

const baseURL = 'https://echo-serv.tbxnet.com/v1/secret'
const token = 'aSuperSecretKey'

export const getAllFiles = async () => {
  try {
    const response = await axios.get(`${baseURL}/files`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    return response.data.files
  } catch (error) {
    console.error('Error fetching files:', error)
    throw error
  }
}

export const downloadFile = async (path) => {
  const response = await axios.get(`${baseURL}/file/${path}`, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    responseType: 'text',
    timeout: '15000'
  })

  return {
    file: path,
    lines: response.data.split('\n').length,
    size: response.data.length,
    content: response.data
  }
}
