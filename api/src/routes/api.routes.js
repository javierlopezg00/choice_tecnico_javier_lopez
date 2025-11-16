import express from 'express'
import { listFiles, transformData } from '../controllers/files.controller.js'

const router = express.Router()

// Files
router.get('/files/data', transformData)
router.get('/files/list', listFiles)

export default router
