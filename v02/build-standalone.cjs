/* Produce one offline HTML file; scripts and CSS are CSP hash-pinned. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const base=__dirname,root=path.dirname(base);
const read=n=>fs.readFileSync(path.resolve(base,n),'utf8');
const style=read('style.css'),scripts=[read('../fixtures/v02/development.js'),read('core.js'),read('ui.js')];
const hash=s=>"'sha256-"+crypto.createHash('sha256').update(s).digest('base64')+"'";
if(scripts.some(s=>/<\/script/i.test(s))||/<\/style/i.test(style))throw Error('Unsafe closing tag in inline content');
let html=read('index.html');
html=html.replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/,'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src '+scripts.map(hash).join(' ')+'; style-src '+hash(style)+'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'">');
html=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+style+'</style>');
html=html.replace('<a href="../index.html">Original prototype</a>','');
html=html.replace('<script src="../fixtures/v02/development.js"></script><script src="core.js"></script><script src="ui.js"></script>',()=>scripts.map(x=>'<script>'+x+'</script>').join(''));
fs.writeFileSync(path.join(root,'relay-v02.html'),html);
console.log('Built standalone HTML:',Buffer.byteLength(html),'bytes');
