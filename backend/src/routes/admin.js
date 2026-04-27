import express from 'express'
import { query } from '../db.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'
import { formatCategory, formatProduct } from '../utils/format.js'

const router = express.Router()

router.use(authenticateToken, requireAdmin)

router.get('/dashboard', async (req, res) => {
  try {
    const [categoryRows, productRows, cartRows, messageRows, latestProducts] = await Promise.all([
      query('SELECT COUNT(*) AS total FROM categories'),
      query('SELECT COUNT(*) AS total FROM products'),
      query('SELECT COUNT(*) AS total FROM cart_items'),
      query('SELECT COUNT(*) AS total FROM messages'),
      query(
        `
          SELECT p.*, c.name AS category_name
          FROM products p
          LEFT JOIN categories c ON c.id = p.category_id
          ORDER BY p.created_at DESC
          LIMIT 6
        `
      )
    ])

    return res.json({
      stats: [
        { label: '分类总数', value: categoryRows[0].total, tip: '首页功能区与分类页同步展示' },
        { label: '商品总数', value: productRows[0].total, tip: '商品详情页与购物车联动' },
        { label: '购物车记录', value: cartRows[0].total, tip: '便于检查热门商品加购状态' },
        { label: '消息群组', value: messageRows[0].total, tip: '用于商城消息中心展示' }
      ],
      latestProducts: latestProducts.map(formatProduct)
    })
  } catch (error) {
    return res.status(500).json({ message: '后台首页加载失败' })
  }
})

router.get('/categories', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM categories ORDER BY id ASC')
    return res.json({ categories: rows.map(formatCategory) })
  } catch (error) {
    return res.status(500).json({ message: '分类列表加载失败' })
  }
})

router.post('/categories', async (req, res) => {
  try {
    const { name, level, code, iconName, iconColor } = req.body
    await query(
      'INSERT INTO categories (name, category_level, code, icon_name, icon_color) VALUES (?, ?, ?, ?, ?)',
      [name, level, code, iconName, iconColor]
    )
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '新增分类失败' })
  }
})

router.put('/categories/:id', async (req, res) => {
  try {
    const { name, level, code, iconName, iconColor } = req.body
    await query(
      'UPDATE categories SET name = ?, category_level = ?, code = ?, icon_name = ?, icon_color = ? WHERE id = ?',
      [name, level, code, iconName, iconColor, req.params.id]
    )
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '编辑分类失败' })
  }
})

router.delete('/categories/:id', async (req, res) => {
  try {
    const products = await query('SELECT COUNT(*) AS total FROM products WHERE category_id = ?', [req.params.id])
    if (products[0].total > 0) {
      return res.status(400).json({ message: '请先删除该分类下商品' })
    }
    await query('DELETE FROM categories WHERE id = ?', [req.params.id])
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '删除分类失败' })
  }
})

router.get('/products', async (req, res) => {
  try {
    const rows = await query(
      `
        SELECT p.*, c.name AS category_name
        FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
        ORDER BY p.id DESC
      `
    )
    return res.json({ products: rows.map(formatProduct) })
  } catch (error) {
    return res.status(500).json({ message: '商品列表加载失败' })
  }
})

router.post('/products', async (req, res) => {
  try {
    const { name, categoryId, price, originalPrice, stock, freight, cover, album, intro, specs } = req.body
    await query(
      `
        INSERT INTO products
        (name, category_id, price, original_price, stock, freight, cover, album, intro, specs, sales_count, theme_color)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, '#1677d2')
      `,
      [name, categoryId, price, originalPrice, stock, freight, cover, JSON.stringify(album), intro, JSON.stringify(specs)]
    )
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '新增商品失败' })
  }
})

router.put('/products/:id', async (req, res) => {
  try {
    const { name, categoryId, price, originalPrice, stock, freight, cover, album, intro, specs } = req.body
    await query(
      `
        UPDATE products
        SET name = ?, category_id = ?, price = ?, original_price = ?, stock = ?, freight = ?, cover = ?, album = ?, intro = ?, specs = ?
        WHERE id = ?
      `,
      [name, categoryId, price, originalPrice, stock, freight, cover, JSON.stringify(album), intro, JSON.stringify(specs), req.params.id]
    )
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '编辑商品失败' })
  }
})

router.delete('/products/:id', async (req, res) => {
  try {
    await query('DELETE FROM cart_items WHERE product_id = ?', [req.params.id])
    await query('DELETE FROM products WHERE id = ?', [req.params.id])
    return res.json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: '删除商品失败' })
  }
})

export default router

