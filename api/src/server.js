import express from 'express'
import cors from 'cors'
import router from './routes/api.routes.js'

const app = express()
const PORT = 3000

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/v1', router)

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API working' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Invalid route' })
})

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`API working:  http://localhost:${PORT}`)
  })
}

export default app
