function sessionGet(k){try{return sessionStorage.getItem(k)}catch{return null}} function sessionSet(k,v){try{sessionStorage.setItem(k,v)}catch{}} function sessionRemove(k){try{sessionStorage.removeItem(k)}catch{}}
function login(){ $('#loginScreen').classList.add('hidden');$('#app').classList.remove('hidden');sessionSet('sr_logged','1');render();checkNotifications(false)}
