import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { packSource } from '../tools/heads/pack'

function versionServiceWorker(): Plugin {
  const publicPath = fileURLToPath(new URL('./public/', import.meta.url))
  return {
    name: 'mykicks-service-worker-version',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const hash = createHash('sha256')
      for (const file of Object.values(bundle).sort((a,b) => a.fileName.localeCompare(b.fileName))) {
        hash.update(file.fileName)
        hash.update(file.type === 'asset' ? file.source : file.code)
      }
      for (const file of readdirSync(publicPath,{recursive:true,withFileTypes:true}).filter(file => file.isFile()).sort((a,b) => join(a.parentPath,a.name).localeCompare(join(b.parentPath,b.name)))) {
        hash.update(file.name)
        hash.update(readFileSync(join(file.parentPath,file.name)))
      }
      const version = hash.digest('hex').slice(0,16)
      const assets = Object.keys(bundle).filter(name => /\.(js|css|png|webp|jpe?g|woff2)$/.test(name))
      const source = readFileSync(join(publicPath,'sw.js'),'utf8')
        .replace('__BUILD_VERSION__',version)
        .replace('/* __BUILD_ASSETS__ */[]',JSON.stringify(assets))
      this.emitFile({type:'asset',fileName:'sw.js',source})
    },
  }
}

/** The generated character files stay plain on disk and travel packed. */
function packCharacters(): Plugin {
  return {
    name: 'mykicks-pack-characters',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/characters\/heads\/(?!index|unpack)(?:bodies\/)?\w+\.ts$/.test(id)) return
      return {code:packSource(code),map:null}
    },
  }
}

/** Names the menu's files in the page itself, so they are on their way before the first script has run. */
function hurryMenu(): Plugin {
  return {
    name: 'mykicks-hurry-menu',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, {bundle}) {
        const menu = Object.values(bundle ?? {}).find(file => file.type === 'chunk' && file.name === 'main' && file.isDynamicEntry)
        if (menu?.type !== 'chunk') return
        const styles = [...menu.viteMetadata?.importedCss ?? []]
        return [
          ...[menu.fileName,...menu.imports].map(file => ({tag:'link',attrs:{rel:'modulepreload',crossorigin:true,href:`./${file}`},injectTo:'head' as const})),
          ...styles.map(file => ({tag:'link',attrs:{rel:'preload',as:'style',crossorigin:true,href:`./${file}`},injectTo:'head' as const})),
        ]
      },
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [packCharacters(),hurryMenu(),versionServiceWorker()],
  worker: {format:'es',plugins:() => [packCharacters()]},
  server: {
    port: 5197,
    strictPort: true,
    proxy: {
      '/ws': { target: 'ws://127.0.0.1:8797', ws: true },
      '/health': 'http://127.0.0.1:8797',
    },
  },
})
