import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

export const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '123456',
  database: process.env.MYSQL_DATABASE || 'micro_mall',
  connectionLimit: 10,
  waitForConnections: true,
  charset: 'utf8mb4'
})

export async function query(sql, params = []) {
  const [rows] = await pool.query(sql, params)
  return rows
}

