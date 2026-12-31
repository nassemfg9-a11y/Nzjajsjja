(()=>{if(!window.firebase)return;
firebase.initializeApp(firebase.cfg);const au_=firebase.auth(),db_=firebase.firestore();
let uid,timers=[],blocked=false;
const show=m=>{note(m.title||'',m.text||'');if(m.img&&m.img.startsWith('data:image/')){const i=new Image();i.src=m.img;i.style.cssText='max-width:100%;max-height:45vh;border-radius:12px';$('#note').insertBefore(i,$('#note').lastChild)}};
function extra(){const c=cfg.card;if(tab!='home'||!c||!(c.title||c.text||c.img))return;const d=document.createElement('div');d.className='c';d.innerHTML='<h2></h2><p></p>';d.firstChild.textContent=c.title||'';d.lastChild.textContent=c.text||'';if(c.img&&c.img.startsWith('data:image/')){const i=new Image();i.src=c.img;i.style.maxWidth='100%';d.append(i)}$('#app').append(d)}
const d2=draw;draw=()=>{d2();extra()};
function askName(){if(S.name)return register();const o=document.createElement('div');o.className='cover';o.style.zIndex=19;o.innerHTML='<p>اكتب اسمك</p><input id="nm" maxlength="30"><button style="color:#f5efdc">متابعة</button><small>يظهر اسمك لإدارة التطبيق</small>';o.querySelector('button').onclick=()=>{const v=$('#nm').value.trim();if(!v)return;S.name=v;save();o.remove();register()};document.body.append(o)}
const register=()=>db_.doc('users/'+uid).set({name:S.name,seen:Date.now()}).catch(()=>{});
au_.onAuthStateChanged(u=>{if(!u)return au_.signInAnonymously().catch(()=>{});uid=u.uid;S.uid=uid;save();askName();
db_.doc('bans/'+uid).onSnapshot(s=>{if(s.exists){blocked=true;au.pause();document.body.innerHTML='<div class="cover">تم إيقاف حسابك من الإدارة</div>'}else if(blocked)location.reload()});
db_.doc('config/app').onSnapshot(s=>{const old=cfg.v;cfg=s.data()||{};draw();if(old&&old!=cfg.v)note('تحديث','الإدارة حدّثت التطبيق')});
db_.collection('messages').where('to','in',['all',uid]).onSnapshot(q=>{timers.forEach(clearTimeout);timers=[];S.got=S.got||[];
q.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.at-b.at).filter(m=>!S.got.includes(m.id)).forEach(m=>timers.push(setTimeout(()=>{S.got=S.got.concat(m.id).slice(-200);save();show(m)},Math.max(0,m.at-Date.now()))))})});
})();
