// 预渲染脚本：build 后把首页渲染为带完整正文的静态 HTML，写回 dist/index.html
// 目的：让不执行 JS 的爬虫（尤其百度）也能抓到完整内容，提升 SEO 收录。
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, extname, join, resolve } from 'node:path'
import puppeteer from 'puppeteer'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = resolve(__dirname, '..', 'dist')
const indexPath = join(distDir, 'index.html')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
}

// 用本地静态服务器托管 dist（file:// 无法解析 /assets 绝对路径）
function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
      let filePath = join(distDir, urlPath)
      if (urlPath === '/' || urlPath.endsWith('/')) filePath = join(distDir, 'index.html')
      const data = await readFile(filePath)
      res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' })
      res.end(data)
    } catch {
      res.writeHead(404)
      res.end('Not found')
    }
  })
  return new Promise((res) => {
    server.listen(0, '127.0.0.1', () => res(server))
  })
}

async function main() {
  const server = await startServer()
  const { port } = server.address()

  // 浏览器解析优先级：PUPPETEER_EXECUTABLE_PATH 环境变量 > 已安装的 Chrome 渠道 > puppeteer 内置 Chromium
  const launchOptions = {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  }
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    launchOptions.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH
  } else {
    launchOptions.channel = 'chrome'
  }

  let browser
  try {
    browser = await puppeteer.launch(launchOptions)
  } catch {
    // 回退：使用 puppeteer 内置下载的 Chromium
    delete launchOptions.channel
    delete launchOptions.executablePath
    browser = await puppeteer.launch(launchOptions)
  }

  try {
    const page = await browser.newPage()
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle0', timeout: 60000 })
    // 等待 Vue 挂载完成（#app 内出现真实内容）
    await page.waitForSelector('#app main', { timeout: 30000 })

    let html = await page.evaluate(() => '<!doctype html>\n' + document.documentElement.outerHTML)
    await readFile(indexPath, 'utf8') // 确认存在
    const { writeFile } = await import('node:fs/promises')
    await writeFile(indexPath, html, 'utf8')

    console.log(`[prerender] ✓ 已写入 ${indexPath}（${(html.length / 1024).toFixed(1)} KB）`)
  } finally {
    await browser.close()
    server.close()
  }
}

main().catch((err) => {
  console.error('[prerender] 失败:', err)
  process.exit(1)
})
