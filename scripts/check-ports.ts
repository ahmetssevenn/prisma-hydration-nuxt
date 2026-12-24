/**
 * `npm run dev:all` öncesinde çalışır. Kapılar doluysa Nuxt sessizce başka kapıya (hatta API'ninkine)
 * geçer ve site veri yükleyemez; bu yüzden ikinci kopya açmak yerine uyarıp dururuz.
 */
import { connect } from 'node:net'

const isBusy = (port: number, host: string) =>
  new Promise<boolean>((resolve) => {
    const socket = connect({ port, host, timeout: 1000 })
    const finish = (busy: boolean) => {
      socket.destroy()
      resolve(busy)
    }
    socket.once('connect', () => finish(true))
    socket.once('error', () => finish(false))
    socket.once('timeout', () => finish(false))
  })

const busy: number[] = []
for (const port of [3000, Number(process.env.API_PORT) || 3001]) {
  const results = await Promise.all(['127.0.0.1', '::1'].map((host) => isBusy(port, host)))
  if (results.includes(true)) busy.push(port)
}

if (busy.length) {
  console.error(`\nKapı dolu: ${busy.join(', ')}. Site büyük olasılıkla zaten açık: http://localhost:3000`)
  console.error('Yeniden başlatmak için önce çalıştığı terminalde Ctrl+C ile durdurun.\n')
  process.exit(1)
}
