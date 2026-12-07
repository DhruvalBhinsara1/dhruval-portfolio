import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function localApiPlugin(): Plugin {
  return {
    name: 'local-api-chat',
    configureServer(server) {
      dotenv.config({ path: path.resolve(__dirname, '.env.local') })

      server.middlewares.use('/api/chat', async (req, res, next) => {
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
            const chatModulePath = './api/chat.js'
            const { default: handler } = (await import(/* @vite-ignore */ chatModulePath)) as {
              default: (req: unknown, res: unknown) => Promise<unknown>
            }

            const mockReq = { method: req.method, body }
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
            console.error('Vite /api/chat middleware error:', error)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ fallback: true, error: 'Local API error' }))
          }
        })
      })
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
