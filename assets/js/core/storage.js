function sg(k){try{return localStorage.getItem(k)}catch{return mem[k]||null}} function ss(k,v){try{localStorage.setItem(k,v)}catch{mem[k]=String(v)}}
function loadData(){try{let x=JSON.parse(sg(KEY));return Array.isArray(x)?x:seed.map(x=>({...x}))}catch{return seed.map(x=>({...x}))}}
function loadSuppliers(){try{let x=JSON.parse(sg(SUPKEY));if(Array.isArray(x)&&x.length)return x}catch{} const map=new Map(); data.forEach(r=>{if(r.provider&&!map.has(r.provider))map.set(r.provider,{id:mid(),name:r.provider,origin:r.origin||'',factory:r.factory||''})}); return [...map.values()]}
function save(){ss(KEY,JSON.stringify(data));ss(SUPKEY,JSON.stringify(suppliers))}
