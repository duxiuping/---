import express from 'express'
import { query } from '../db.js'
import { authenticateToken } from '../middleware/auth.js'
import { formatBanner, formatCategory, formatProduct, formatUser } from '../utils/format.js'

const router = express.Router()

router.get('/mobile/home', async (req, res) => {
  try {
    const [bannerRows, shortcutRows, weeklyRows, popularRows] = await Promise.all([
      query('SELECT * FROM banners ORDER BY sort_order ASC'),
      query('SELECT * FROM categories ORDER BY id ASC LIMIT 10'),
      query('SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.created_at DESC LIMIT 4'),
      query('SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.sales_count DESC LIMIT 5')
    ])

    return res.json({
      banners: bannerRows.map(formatBanner),
      shortcuts: shortcutRows.map(formatCategory),
      weeklyNew: weeklyRows.map(formatProduct),
      popular: popularRows.map(formatProduct)
    })
  } catch (error) {
    return res.status(500).json({ message: '首页数据加载失败' })
  }
})

router.get('/categories', async (req, res) => {
  try {
    const { q } = req.query
    const categoryRows = await query('SELECT * FROM categories ORDER BY id ASC')
    const categories = await Promise.all(
      categoryRows.map(async (row) => {
        const products = await query(
          `
            SELECT p.*, c.name AS category_name
            FROM products p
            LEFT JOIN categories c ON c.id = p.category_id
            WHERE p.category_id = ? ${q ? 'AND p.name LIKE ?' : ''}
            ORDER BY p.id ASC
          `,
          q ? [row.id, `%${q}%`] : [row.id]
        )
        return {
          ...formatCategory(row),
          products: products.map(formatProduct)
        }
      })
    )
    return res.json({ categories })
  } catch (error) {
    return res.status(500).json({ message: '分类数据加载失败' })
  }
})

router.get('/products/:id', async (req, res) => {
  try {
    const rows = await query(
      `
        SELECT p.*, c.name AS category_name
        FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE p.id = ?
        LIMIT 1
      `,
      [req.params.id]
    )
    if (!rows.length) {
      return res.status(404).json({ message: '商品不存在' })
    }
    return res.json({ product: formatProduct(rows[0]) })
  } catch (error) {
    return res.status(500).json({ message: '商品详情加载失败' })
  }
})

router.use(authenticateToken)

router.get('/messages', async (req, res) => {
  try {
    const rows = await query(
      "SELECT id, title, subtitle, type, unread_count AS unreadCount, DATE_FORMAT(updated_at, '%m-%d %H:%i') AS updatedAt FROM messages ORDER BY updated_at DESC"
    )
    return res.json({ items: rows })
  } catch (error) {
    return res.status(500).json({ message: '消息加载失败' })
  }
})

router.get('/cart', async (req, res) => {
  try {
    const rows = await query(
      `
        SELECT ci.id, ci.quantity, ci.checked, p.*, c.name AS category_name
        FROM cart_items ci
        LEFT JOIN products p ON p.id = ci.product_id
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE ci.user_id = ?
        ORDER BY ci.id DESC
      `,
      [req.user.id]
    )
    const items = rows.map((row) => ({
      ...formatProduct(row),
      id: row.id,
      checked: Boolean(row.checked),
      quantity: row.quantity
    }))
    return res.json({ items })
  } catch (error) {
    return res.status(500).json({ message: '购物车加载失败' })
  }
})

router.post('/cart/add', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body
    const existing = await query(
      'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ? LIMIT 1',
      [req.user.id, productId]
    )
    if (existing.length) {
      await query('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?', [quantity, existing[0].id])
    } else {
      await query(
        'INSERT INTO cart_items (user_id, product_id, quantity, checked) VALUES (?, ?, ?, 1)',
        [req.user.id, productId, quantity]
      )
    }
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '加入购物车失败' })
  }
})

router.patch('/cart/:id', async (req, res) => {
  try {
    const { quantity, checked } = req.body
    await query(
      'UPDATE cart_items SET quantity = ?, checked = ? WHERE id = ? AND user_id = ?',
      [quantity, checked ? 1 : 0, req.params.id, req.user.id]
    )
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '购物车更新失败' })
  }
})

router.delete('/cart/:id', async (req, res) => {
  try {
    await query('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [req.params.id, req.user.id])
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '购物车删除失败' })
  }
})

router.get('/profile', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM users WHERE id = ? LIMIT 1', [req.user.id])
    return res.json({ user: formatUser(rows[0]) })
  } catch (error) {
    return res.status(500).json({ message: '用户信息加载失败' })
  }
})

router.post('/profile/password', async (req, res) => {
  try {
    const { password } = req.body
    await query('UPDATE users SET password = ? WHERE id = ?', [password, req.user.id])
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '密码修改失败' })
  }
})

router.post('/profile/avatar', async (req, res) => {
  try {
    const avatarUrl = req.body.avatarUrl || null
    await query('UPDATE users SET avatar_url = ? WHERE id = ?', [avatarUrl, req.user.id])
    const rows = await query('SELECT * FROM users WHERE id = ? LIMIT 1', [req.user.id])
    return res.json({ user: formatUser(rows[0]) })
  } catch (error) {
    return res.status(500).json({ message: '头像更新失败' })
  }
})

export default router

