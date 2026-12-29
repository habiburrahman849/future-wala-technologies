require('esbuild').buildSync({entryPoints:['entry.jsx'],bundle:true,loader:{'.woff2':'dataurl','.png':'dataurl','.webp':'dataurl'},minify:true,outfile:'bundle.js'})
const fs=require('fs')
fs.writeFileSync('FutureWala.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Future Wala | Design preview</title><style>'+fs.readFileSync('bundle.css','utf8')+'</style><div id="root"></div><script>'+fs.readFileSync('bundle.js','utf8').replaceAll('</script','<\\/script')+'</script></html>')
