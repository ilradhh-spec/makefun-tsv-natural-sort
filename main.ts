// Natural sort key: digit runs compare by length, then lexically.
import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let d=process.env.MAKEFUN_INPUT_DIR,f=R(d)[0],r=F(d+'/'+f,'utf8').split('\n');r.pop()
let K=s=>s.split('\t')[1].replace(/\d+/g,m=>(m=m.replace(/^0+/,''),'5'+(''+m.length).padStart(4,0)+m))
r.sort((a,b)=>(a=K(a),b=K(b),a<b?-1:a>b?1:0))
W(process.env.MAKEFUN_OUTPUT_DIR+'/'+f.slice(0,-3)+'.out',r.join('\n')+'\n')
