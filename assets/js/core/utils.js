function mid(){return(globalThis.crypto&&crypto.randomUUID)?crypto.randomUUID():'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function pd(v){if(!v)return null;let [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)} function fd(v){let d=pd(v);return d?d.toLocaleDateString('es-CL'):'—'} function days(v){let d=pd(v);if(!d)return null;let t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/86400000)}
function statusOf(r){if(r.manualStatus&&r.manualStatus!=='auto')return r.manualStatus;if(!r.eta)return'noeta';let d=days(r.eta);if(d<0)return'overdue';if(d===0)return'today';if(d<=14)return'soon';return'transit'}
const labels={transit:'En tránsito',soon:'Próximo',today:'Llega hoy',overdue:'Atrasado',arrived:'Recibido',advanced:'Adelantado',delayed:'Atrasado',cancelled:'Cancelado',noeta:'Sin ETA'};
function badge(s){return`<span class="badge ${s}">${labels[s]||s}</span>`}
function stat(n,l,m,filter){return`<div class="stat ${filter?'clickable':''}" ${filter?`data-stat-filter="${filter}"`:''}><div class="num">${n}</div><div class="label">${l}</div><div class="mini">${m||''}</div>${filter?'<div class="arrow">→</div>':''}</div>`}
function counts(){let c={};data.forEach(r=>c[statusOf(r)]=(c[statusOf(r)]||0)+1);return c}
