// Convierte dist/ (expo export -p web) en dist-web/ con rutas relativas, para subirlo como página.
// Uso: npx expo export -p web && node tools/make-artifact.js
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '../dist');
const out = path.join(__dirname, '../dist-web');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'js'), { recursive: true });
fs.mkdirSync(path.join(out, 'sfx'), { recursive: true });
const jsDir = path.join(src, '_expo/static/js/web');
const js = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js'));
for (const f of js) {
  let code = fs.readFileSync(path.join(jsDir, f), 'utf8');
  code = code.replace(/"\/assets\/assets\/sfx\//g, '"sfx/');
  fs.writeFileSync(path.join(out, 'js', f), code);
}
const sfxDir = path.join(src, 'assets/assets/sfx');
for (const f of fs.readdirSync(sfxDir)) fs.copyFileSync(path.join(sfxDir, f), path.join(out, 'sfx', f));
fs.copyFileSync(path.join(src, 'favicon.ico'), path.join(out, 'favicon.ico'));
let html = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
html = html
  .replace('<html lang="en">', '<html lang="es">')
  .replace('<title>Loro Alerta</title>', `<title>Loro Alerta</title>
    <meta name="claude:search" content="Juego para aprender ciberseguridad con Byte, un loro detective desconfiado. Se juegan 40 niveles en 8 mundos con retos de phishing, contraseñas, estafas por SMS, Wi-Fi, malware y privacidad, con jefes, sonido y voz. Estilo de juego educativo tipo trivia y puzzles, con fondo oscuro y colores vivos.">`)
  .replace(/href="\/favicon.ico"/, 'href="favicon.ico"')
  .replace(/src="\/_expo\/static\/js\/web\//g, 'src="js/')
  .replace('body {\n        overflow: hidden;\n      }', 'body {\n        overflow: hidden;\n        background: #0B1020;\n        margin: 0;\n      }');
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('listo:', fs.readdirSync(out), js);
