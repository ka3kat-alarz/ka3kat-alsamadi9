import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import { getFirestore, collection, getDocs, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';
const cfg=window.STORE_CONFIG?.firebaseConfig;
if(cfg?.apiKey&&cfg?.projectId){
 try{
  const app=initializeApp(cfg);const db=getFirestore(app);
  const snap=await getDocs(collection(db,'menuItems'));
  if(!snap.empty){const grouped=new Map();snap.docs.forEach(d=>{const x=d.data();const key=`${x.category}__${x.group}`;if(!grouped.has(key))grouped.set(key,{category:x.category,title:x.group,items:[]});grouped.get(key).items.push([x.name,Number(x.price)]);});window.dispatchEvent(new CustomEvent('cloud-menu-loaded',{detail:[...grouped.values()]}));}
  window.firebaseBridge={saveOrder:async order=>addDoc(collection(db,'orders'),{...order,createdAt:serverTimestamp(),status:'جديد'})};
  window.dispatchEvent(new Event('firebase-ready'));
 }catch(e){console.warn('Firebase public bridge:',e);window.dispatchEvent(new CustomEvent('firebase-error',{detail:e.message}));}
}
