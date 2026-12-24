/** AGENTS.md içindeki Atomic Design ve TypeScript kurallarını denetler. */
import { readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { describe, expect, it } from 'vitest'

const SKIP = new Set(['node_modules', '.nuxt', '.output', '.git', 'dist', 'public', 'data'])
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIP.has(entry.name)) return []
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })

const names = (layer: string) => walk(`components/${layer}`).map((file) => basename(file, '.vue'))
const atoms = names('atoms')
const molecules = names('molecules')
const organisms = names('organisms')
const uses = (source: string, components: string[]) => components.filter((name) => new RegExp(`<${name}[\\s/>]`).test(source))
const STORE_OR_API = /use\w+Store\(|useApi\(|useFetch\(|useAsyncData\(|useLazyAsyncData\(|\$fetch|useAuth\(|useCart\(|useFavorites\(|useUserCollection\(/

const withoutComments = (source: string) => source.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, '')
const read = (file: string) => withoutComments(readFileSync(file, 'utf8'))

describe('Atomic Design', () => {
  it.each(walk('components/atoms'))('%s hiçbir bileşene, store veya API katmanına bağlı değil', (file) => {
    expect(uses(read(file), [...atoms, ...molecules, ...organisms])).toEqual([])
    expect(read(file)).not.toMatch(STORE_OR_API)
  })

  it.each(walk('components/molecules'))('%s organizma, store veya API kullanmıyor', (file) => {
    expect(uses(read(file), organisms)).toEqual([])
    expect(read(file)).not.toMatch(STORE_OR_API)
  })

  it.each(walk('layouts'))('%s veri çekmiyor', (file) => {
    expect(read(file)).not.toMatch(STORE_OR_API)
  })
})

describe('TypeScript', () => {
  const sources = walk('.').filter((file) => /\.(ts|vue)$/.test(file) && !file.includes('architecture.test'))

  it('açık any kullanılmıyor', () => {
    expect(sources.filter((file) => /(:|<|\bas|,)\s*any\b|\bany\[\]/.test(read(file)))).toEqual([])
  })

  it('bütün bileşenler <script setup lang="ts"> kullanıyor', () => {
    const vue = sources.filter((file) => file.endsWith('.vue') && file !== 'app.vue')
    expect(vue.filter((file) => !readFileSync(file, 'utf8').includes('<script setup lang="ts">'))).toEqual([])
  })
})
