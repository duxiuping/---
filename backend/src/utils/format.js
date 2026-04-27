function toDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export function buildPoster(title, subtitle, color = '#1677d2') {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="720" height="720" viewBox="0 0 720 720">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}"/>
          <stop offset="100%" stop-color="#ff7a45"/>
        </linearGradient>
      </defs>
      <rect width="720" height="720" rx="64" fill="url(#g)"/>
      <circle cx="580" cy="160" r="120" fill="rgba(255,255,255,0.16)"/>
      <circle cx="170" cy="560" r="150" fill="rgba(255,255,255,0.12)"/>
      <text x="68" y="330" fill="white" font-size="66" font-weight="700" font-family="Arial, PingFang SC, Microsoft YaHei">${title}</text>
      <text x="68" y="420" fill="rgba(255,255,255,0.82)" font-size="30" font-family="Arial, PingFang SC, Microsoft YaHei">${subtitle}</text>
    </svg>
  `
  return toDataUri(svg)
}

export function buildAvatar(name, color = '#1677d2') {
  const text = name.slice(0, 1).toUpperCase()
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}"/>
          <stop offset="100%" stop-color="#54c2f0"/>
        </linearGradient>
      </defs>
      <rect width="220" height="220" rx="110" fill="url(#g)"/>
      <text x="110" y="132" text-anchor="middle" fill="white" font-size="88" font-weight="700" font-family="Arial">${text}</text>
    </svg>
  `
  return toDataUri(svg)
}

function parseJsonField(value, fallback = []) {
  if (!value) {
    return fallback
  }
  try {
    return JSON.parse(value)
  } catch (error) {
    return fallback
  }
}

export function formatUser(row) {
  return {
    id: row.id,
    username: row.username,
    role: row.role,
    bio: row.bio,
    phone: row.phone,
    address: row.address,
    avatarUrl: row.avatar_url || buildAvatar(row.username)
  }
}

export function formatBanner(row) {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    imageUrl: row.image_url || buildPoster(row.title, row.subtitle, row.theme_color)
  }
}

export function formatCategory(row) {
  return {
    id: row.id,
    name: row.name,
    level: row.category_level,
    code: row.code,
    iconName: row.icon_name,
    iconColor: row.icon_color
  }
}

export function formatProduct(row) {
  const cover = row.cover || buildPoster(row.name, 'Micro Mall', row.theme_color)
  const album = parseJsonField(row.album, [cover, cover, cover])
  const specs = parseJsonField(row.specs, [])
  return {
    id: row.id,
    name: row.name,
    categoryId: row.category_id,
    categoryName: row.category_name,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : 0,
    stock: row.stock,
    freight: Number(row.freight || 0),
    cover,
    album,
    intro: row.intro,
    specs,
    salesCount: row.sales_count || 0
  }
}

