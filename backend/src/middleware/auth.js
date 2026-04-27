import jwt from 'jsonwebtoken'
import { query } from '../db.js'
import { formatUser } from '../utils/format.js'

const JWT_SECRET = process.env.JWT_SECRET || 'micro_mall_secret'

export async function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || ''
    const token = authHeader.replace('Bearer ', '')

    if (!token) {
      return res.status(401).json({ message: '未登录或登录已过期' })
    }

    const payload = jwt.verify(token, JWT_SECRET)
    const rows = await query('SELECT * FROM users WHERE id = ? LIMIT 1', [payload.id])

    if (!rows.length) {
      return res.status(401).json({ message: '用户不存在' })
    }

    req.user = formatUser(rows[0])
    next()
  } catch (error) {
    return res.status(401).json({ message: '登录状态无效' })
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: '无管理员权限' })
  }
  return next()
}

