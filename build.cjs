// Rebuild the standalone game from local assets. No build dependencies.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const files=[
  "src/core.js",
  "src/art.js",
  "src/content.js",
  "src/packs.js",
  "src/vocabulary.js",
  "src/questions.js",
  "src/locale.js",
  "src/languages.js",
  "src/curriculum.js",
  "src/profiles.js",
  "src/archive.js",
  "src/challenges.js",
  "src/projects.js",
  "src/scenery.js",
  "src/shell.js",
  "src/lessons.js",
  "src/quiz.js",
  "src/basket.js",
  "src/studio.js",
  "src/stories.js",
  "src/postcards.js",
  "src/adventures.js",
  "src/stages.js",
  "src/writing.js",
  "src/records.js",
  "src/handsOn.js",
  "src/fieldnotes.js",
  "src/guest.js",
  "src/navigation.js",
  "src/arcade.js",
  "src/main.js"
]
const fonts=read('src/fonts.css').replace(/\{\{([a-z]+-\d+\.woff2)\}\}/g,(_,file)=>fs.readFileSync('fonts/'+file).toString('base64'))
const game=files.map(read).join('')
const css=read('src/style.css')+read('src/arcade.css')
const output=read('app/template.html').replace('__FONT_RULES__',()=>fonts).replace('__STYLES__',()=>css).replace('__GAME__',()=>game)
function emit(f,s){
 fs.mkdirSync(path.dirname(f),{recursive:true})
 fs.writeFileSync(f,s)
}
emit('dist/Wondertrail.html',output)
emit('mobile/ios/Wondertrail.html',output)
const web=output.replace("connect-src 'none';","connect-src 'self'; worker-src 'self'; manifest-src 'self';").replace("img-src data: blob:;","img-src 'self' data: blob:;")
 .replace('</head>','<link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./fox-180.png"><link rel="icon" href="./fox-192.png"></head>')
 .replace('</body>','<script>if("serviceWorker" in navigator && location.protocol!=="file:"){navigator.serviceWorker.register("./worker.js").catch(()=>toast("Offline installation unavailable. Keep the page open to play."))}</script></body>')
emit('web/index.html',web)
const hash=crypto.createHash('sha256').update(web).update(read('app/worker.js'))
for(const name of ['fox-180.png','fox-192.png','fox-512.png','manifest.webmanifest']){
 const buf=fs.readFileSync('app/'+name)
 emit('web/'+name,buf);hash.update(buf)
}
emit('web/worker.js',read('app/worker.js').replace('BUILD_VERSION',hash.digest('hex').slice(0,16)))
console.log('Built standalone game, web app and iOS resource')
