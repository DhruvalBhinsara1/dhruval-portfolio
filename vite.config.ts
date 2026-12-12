import { defineConfig, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import dotenv from 'dotenv'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function mountApiRoute(server: ViteDevServer, route: string, modulePath: string) {
  server.middlewares.use(route, (req, res, next) => {
    if (req.method !== 'POST' && req.method !== 'OPTIONS') {
      next()
      return
    }

    const chunks: Buffer[] = []
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    req.on('end', async () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8')
        const body = raw ? JSON.parse(raw) : {}
        const resolvedUrl = pathToFileURL(path.resolve(__dirname, modulePath)).href
        const { default: handler } = (await import(/* @vite-ignore */ resolvedUrl)) as {
          default: (req: unknown, res: unknown) => Promise<unknown>
        }

        const mockReq = { method: req.method, headers: req.headers, body }
        const mockRes = {
          statusCode: 200,
          setHeader(name: string, value: string) {
            res.setHeader(name, value)
          },
          status(code: number) {
            this.statusCode = code
            res.statusCode = code
            return this
          },
          json(payload: unknown) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(payload))
            return this
          },
          end() {
            res.end()
            return this
          },
        }

        await handler(mockReq, mockRes)
      } catch (error) {
        console.error(`Vite ${route} middleware error:`, error)
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Local API error' }))
      }
    })
  })
}

function localApiPlugin(): Plugin {
  return {
    name: 'local-api-routes',
    configureServer(server) {
      dotenv.config({ path: path.resolve(__dirname, '.env.local') })
      mountApiRoute(server, '/api/chat', './api/chat.js')
      mountApiRoute(server, '/api/send-email', './api/send-email.js')
    },
  }
}

// https://vite.dev/config/

/// <reference types="node" />
export default defineConfig({
  plugins: [react(), localApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
