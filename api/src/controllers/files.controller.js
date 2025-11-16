import { downloadFile, getAllFiles } from '../services/secret.js'
import { convertToJSON } from '../utils/convertToJSON.js'

export const transformData = async (req, res) => {
  try {
    const files = req.query.fileName ? [req.query.fileName] : await getAllFiles()

    const results = await Promise.allSettled(
      files.map((filePath, index) =>
        downloadFile(filePath).then(result => ({ ...result, originalIndex: index }))
      )
    )

    const downloadedFiles = results
      .filter(result => result.status === 'fulfilled')
      .map(result => ({
        file: result.value.file,
        lines: convertToJSON(result.value.content)
      }))

    const failedFiles = results
      .filter(result => result.status === 'rejected')
      .map((result) => ({
        file: result.reason.config?.url?.split('/').pop() || 'unknown',
        error: result.reason.message
      }))

    res.status(200).json({
      success: true,
      data: downloadedFiles,
      total: files.length,
      downloaded: downloadedFiles.length,
      failed: failedFiles.length,
      errors: failedFiles
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}

export const listFiles = async (req, res) => {
  try {
    const files = await getAllFiles()
    res.status(200).json({
      success: true,
      files
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}
