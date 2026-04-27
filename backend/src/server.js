import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRouter from './routes/auth.js'
import mobileRouter from './routes/mobile.js'
import adminRouter from './routes/admin.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT || 3000)

app.use(cors())
app.use(express.json({ limit: '2mb' }))

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.use('/api/auth', authRouter)
app.use('/api', mobileRouter)
app.use('/api/admin', adminRouter)

app.use((error, req, res, next) => {
  console.error(error)
  res.status(500).json({ message: '服务器内部异常' })
})

app.listen(port, () => {
  console.log(`micro mall api running at http://localhost:${port}`)
})

