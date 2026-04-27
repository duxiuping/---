import express from 'express'
import jwt from 'jsonwebtoken'
import { query } from '../db.js'
import { formatUser } from '../utils/format.js'

const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || 'micro_mall_secret'

router.post('/login', async (req, res) => {
  try {
    const { username, password, role } = req.body
    const rows = await query(
      'SELECT * FROM users WHERE username = ? AND role = ? LIMIT 1',
      [username, role || 'customer']
    )

    if (!rows.length || rows[0].password !== password) {
      return res.status(401).json({ message: '用户名或密码错误' })
    }

    const user = formatUser(rows[0])
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' })
    return res.json({ token, user })
  } catch (error) {
    return res.status(500).json({ message: '登录接口异常' })
  }
})

export default router

