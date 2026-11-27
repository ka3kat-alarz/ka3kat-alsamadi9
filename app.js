let menuData = [
 {category:"asroniyeh",title:"الكلاسيك",items:[["كعكة سادة",100000],["زعتر وزيت",200000],["بندورة وبصل",300000],["بندورة وبصل وجبنة",400000]]},
 {category:"asroniyeh",title:"اللبنة",items:[["لبنة وزيتون",250000],["لبنة ومكدوس",300000],["لبنة ومرتديلا",450000]]},
 {category:"asroniyeh",title:"الأجبان",items:[["عكاوي",380000],["عكاوي دوبل",500000],["حلّوم",400000],["حلّوم دوبل",500000],["قشقوان",430000],["قشقوان دوبل",550000],["بيكون",350000],["بيكون دوبل",450000],["فيتا",350000],["بلغاري",350000],["شل وزبدة",380000]]},
 {category:"asroniyeh",title:"ميكس أجبان",items:[["عكاوي وبيكون",550000],["بيكون وحلوم",550000],["عكاوي وحلوم",600000],["بيكون وقشقوان",600000],["عكاوي وقشقوان",650000],["شل وعكاوي",650000],["شل وقشقوان",650000],["فيتا وقشقوان",650000],["بلغاري وقشقوان",650000],["عكاوي وحلوم وقشقوان",750000],["عكاوي وبيكون وقشقوان",750000],["عكاوي وبيكون وحلوم وقشقوان",800000],["عكاوي وقشقوان وموزاريلا وتشدّر",830000]]},
 {category:"asroniyeh",title:"مرتديلا",items:[["مرتديلا",400000],["مرتديلا وبيكون",600000],["مرتديلا وحلوم",600000],["مرتديلا وعكاوي",600000],["مرتديلا وقشقوان",620000]]},
 {category:"asroniyeh",title:"لحوم ودجاج",items:[["سجق وقشقوان",550000],["فاهيتا وقشقوان",550000],["طاووق وقشقوان",550000],["تشدّر هوت دوغ",600000],["حبش وقشقوان",650000]]},
 {category:"asroniyeh",title:"كعكة بيتزا",items:[["خضرا",500000],["مرتديلا",650000],["سجق",650000],["بيبروني",650000],["تشدّر هوت دوغ",650000],["حبش",700000],["دجاج باربكيو",700000]]},
 {category:"asroniyeh",title:"الصحون",items:[["خضرا",100000],["لبنة وزيتون وحر",250000],["لبنة ومكدوس",300000],["لبنة إكسترا",300000],["مشكل",600000],["مشكل إكسترا",800000]]},
 {category:"asroniyeh",title:"الحلو",items:[["نوتيلا",400000],["نوتيلا وموز",450000],["نوتيلا إكسترا",500000]]},
 {category:"tripoliyeh",title:"الكلاسيك",items:[["كعكة سادة",30000],["زعتر وزيت",100000],["بندورة وبصل",150000],["بندورة وبصل وجبنة",250000]]},
 {category:"tripoliyeh",title:"اللبنة",items:[["لبنة وزيتون",130000],["لبنة ومكدوس",160000],["لبنة ومرتديلا",250000]]},
 {category:"tripoliyeh",title:"الأجبان",items:[["عكاوي",190000],["عكاوي دوبل",250000],["حلّوم",200000],["حلّوم دوبل",250000],["قشقوان",230000],["قشقوان دوبل",280000],["بيكون",180000],["بيكون دوبل",230000],["فيتا",160000],["بلغاري",160000],["شل وزبدة",200000]]},
 {category:"tripoliyeh",title:"ميكس أجبان",items:[["عكاوي وبيكون",280000],["بيكون وحلوم",280000],["عكاوي وحلوم",280000],["بيكون وقشقوان",300000],["شل وعكاوي",300000],["عكاوي وقشقوان",330000],["شل وقشقوان",330000],["فيتا وقشقوان",330000],["بلغاري وقشقوان",330000],["عكاوي وحلوم وقشقوان",350000],["عكاوي وبيكون وقشقوان",350000],["عكاوي وبيكون وحلوم وقشقوان",400000]]},
 {category:"tripoliyeh",title:"مرتديلا",items:[["مرتديلا",200000],["مرتديلا وبيكون",300000],["مرتديلا وحلوم",300000],["مرتديلا وعكاوي",300000],["مرتديلا وقشقوان",300000]]},
 {category:"tripoliyeh",title:"لحوم ودجاج",items:[["سجق وقشقوان",280000],["فاهيتا وقشقوان",280000],["طاووق وقشقوان",280000],["حبش وقشقوان",330000]]},
 {category:"tripoliyeh",title:"كعكة بيتزا",items:[["خضرا",250000],["مرتديلا",330000],["سجق",330000],["بيبروني",330000],["حبش",350000],["دجاج باربكيو",350000]]},
 {category:"tripoliyeh",title:"الحلو",items:[["نوتيلا",200000],["نوتيلا وموز",230000],["نوتيلا إكسترا",250000]]},
 {category:"manakish",title:"الكلاسيك",items:[["زعتر",100000],["زعتر مع خضرا",120000],["بندورة وبصل",250000],["بندورة وبصل وجبنة",300000]]},
 {category:"manakish",title:"اللبنة",items:[["لبنة وزيتون",200000],["لبنة ومكدوس",250000]]},
 {category:"manakish",title:"الأجبان",items:[["عكاوي",250000],["عكاوي دوبل",380000],["حلّوم",300000],["حلّوم دوبل",380000],["قشقوان",350000],["قشقوان دوبل",420000],["بيكون",300000],["بيكون دوبل",400000],["فيتا",250000],["بلغاري",250000],["شل",330000]]},
 {category:"manakish",title:"ميكس أجبان",items:[["كوتكتيل طبقتين",330000],["عكاوي وبيكون",400000],["بيكون وحلوم",400000],["عكاوي وحلوم",400000],["بيكون وقشقوان",420000],["عكاوي وقشقوان",420000],["شل وقشقوان",420000],["فيتا وقشقوان",420000],["بلغاري وقشقوان",420000],["عكاوي وحلوم وقشقوان",500000],["عكاوي وبيكون وقشقوان",500000],["4 أجبان",600000],["عكاوي وقشقوان وموزاريلا وتشدّر",700000]]},
 {category:"manakish",title:"مرتديلا",items:[["مرتديلا وبيكون",420000],["مرتديلا وحلوم",420000],["مرتديلا وعكاوي",450000],["مرتديلا وقشقوان",470000]]},
 {category:"manakish",title:"لحوم ودجاج",items:[["سجق وقشقوان",400000],["فاهيتا وقشقوان",400000],["طاووق وقشقوان",400000],["حبش وقشقوان",450000]]},
 {category:"manakish",title:"متنوعة بيتزا",items:[["خضرا",330000],["مرتديلا",430000],["سجق",430000],["بيبروني",430000],["حبش",450000],["دجاج باربكيو",450000]]},
 {category:"manakish",title:"الحلو",items:[["نوتيلا",300000],["نوتيلا وموز",330000],["نوتيلا إكسترا",350000]]}
];
const categoryNames={asroniyeh:"كعكة العصرونية",tripoliyeh:"كعكة الطرابلسية",manakish:"مناقيش مشروحين"};
const money=n=>new Intl.NumberFormat("en-US").format(n)+" ل.ل";
let activeCategory="all", cart=[], pendingProduct=null, modalQuantity=1;
const groupsEl=document.getElementById("menuGroups"), search=document.getElementById("searchInput");
function renderMenu(){
 const q=search.value.trim().toLowerCase();
 const filtered=menuData.filter(g=>(activeCategory==="all"||g.category===activeCategory)&&g.items.some(i=>i[0].toLowerCase().includes(q)));
 groupsEl.innerHTML=filtered.map((g,gi)=>`<section class="menu-group"><div class="group-title"><h3>${categoryNames[g.category]} · ${g.title}</h3></div>${g.items.filter(i=>i[0].toLowerCase().includes(q)).map((item)=>`<div class="menu-item"><span class="item-name">${item[0]}</span><span class="dots"></span><span class="item-price">${money(item[1])}</span><button class="add-item" aria-label="أضف ${item[0]}" data-name="${item[0]}" data-price="${item[1]}" data-category="${g.category}">+</button></div>`).join("")}</section>`).join("");
 document.getElementById("resultsCount").textContent=`${filtered.reduce((n,g)=>n+g.items.filter(i=>i[0].toLowerCase().includes(q)).length,0)} صنف`;
 groupsEl.querySelectorAll(".add-item").forEach(b=>b.addEventListener("click",()=>openProductModal(b.dataset.name,+b.dataset.price,b.dataset.category)));
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".tab.active").classList.remove("active");b.classList.add("active");activeCategory=b.dataset.category;renderMenu()}));
search.addEventListener("input",renderMenu);
document.querySelectorAll("[data-jump]").forEach(c=>c.addEventListener("click",()=>{activeCategory=c.dataset.jump;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));renderMenu();document.getElementById("menu").scrollIntoView({behavior:"smooth"})}));
function openProductModal(name,price,category){
 pendingProduct={name,price,category};modalQuantity=1;
 document.getElementById("productModalTitle").textContent=name;
 document.getElementById("productModalCategory").textContent=categoryNames[category];
 document.getElementById("productModalPrice").textContent=money(price);
 document.getElementById("productOptions").value="";
 document.getElementById("modalQty").textContent=modalQuantity;
 document.getElementById("productModal").classList.add("show");
 document.getElementById("productBackdrop").classList.add("show");
}
function closeProductModal(){document.getElementById("productModal").classList.remove("show");document.getElementById("productBackdrop").classList.remove("show")}
function addToCart(name,price,category,qty=1,options=""){
 const found=cart.find(x=>x.name===name&&x.price===price&&x.category===category&&x.options===options);
 if(found)found.qty+=qty;else cart.push({name,price,category,qty,options});
 renderCart();closeProductModal();const t=document.getElementById("toast");t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1300)
}
document.getElementById("modalMinus").addEventListener("click",()=>{modalQuantity=Math.max(1,modalQuantity-1);document.getElementById("modalQty").textContent=modalQuantity});
document.getElementById("modalPlus").addEventListener("click",()=>{modalQuantity=Math.min(99,modalQuantity+1);document.getElementById("modalQty").textContent=modalQuantity});
document.getElementById("confirmProduct").addEventListener("click",()=>{if(pendingProduct)addToCart(pendingProduct.name,pendingProduct.price,pendingProduct.category,modalQuantity,document.getElementById("productOptions").value.trim())});
document.getElementById("productModalClose").addEventListener("click",closeProductModal);
document.getElementById("productBackdrop").addEventListener("click",closeProductModal);
function changeQty(idx,delta){cart[idx].qty+=delta;if(cart[idx].qty<=0)cart.splice(idx,1);renderCart()}
function renderCart(){document.getElementById("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);document.getElementById("cartTotal").textContent=money(cart.reduce((n,x)=>n+x.price*x.qty,0));const el=document.getElementById("cartItems");if(!cart.length){el.innerHTML='<div class="empty-cart">سلّتك بعدها فاضية 🍽️<small>ضيف الأصناف اللي بتحبّها من المنيو.</small></div>';return}el.innerHTML=cart.map((x,i)=>`<div class="cart-row"><div><b>${x.name}</b><small>${categoryNames[x.category]} · ${money(x.price)} × ${x.qty}${x.options?`<br>ملاحظات: ${x.options}`:""}</small></div><div class="qty"><button data-i="${i}" data-d="-1">−</button><b>${x.qty}</b><button data-i="${i}" data-d="1">+</button></div></div>`).join("");el.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>changeQty(+b.dataset.i,+b.dataset.d)))}
function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("backdrop").classList.toggle("show",open);document.getElementById("cartDrawer").setAttribute("aria-hidden",String(!open))}
["openCart","contactCart"].forEach(id=>document.getElementById(id).addEventListener("click",()=>toggleCart(true)));
document.getElementById("closeCart").addEventListener("click",()=>toggleCart(false));document.getElementById("backdrop").addEventListener("click",()=>toggleCart(false));
document.getElementById("checkout").addEventListener("click",()=>{
 if(!cart.length){alert("السلّة فاضية! أضف صنفاً أولاً.");return}
 const name=document.getElementById("customerName").value.trim(),note=document.getElementById("customerNote").value.trim();
 let msg="مرحباً، بدي أطلب من كعكة الصمدي:%0A"+cart.map(x=>`• ${x.name} (${categoryNames[x.category]}) × ${x.qty} — ${money(x.price*x.qty)}${x.options?` | ملاحظات: ${x.options}`:""}`).join("%0A")+`%0Aالمجموع: ${money(cart.reduce((n,x)=>n+x.price*x.qty,0))}`+(name?`%0Aالاسم: ${name}`:"")+(note?`%0Aملاحظات: ${note}`:"");
 const orderPayload={customerName:name, note, items:cart.map(x=>({name:x.name,category:categoryNames[x.category],qty:x.qty,price:x.price,options:x.options||""})), total:cart.reduce((n,x)=>n+x.price*x.qty,0)};
 if(window.firebaseBridge?.saveOrder){window.firebaseBridge.saveOrder(orderPayload).catch(err=>console.warn("تعذّر حفظ الطلب أونلاين",err));}
 const phone=(window.STORE_CONFIG&&window.STORE_CONFIG.whatsappNumber||"").replace(/\D/g,"");
 if(!phone){navigator.clipboard?.writeText(decodeURIComponent(msg.replaceAll("%0A","\n"))).then(()=>alert("رقم واتساب المتجر غير مضاف بعد. تم نسخ تفاصيل الطلب؛ أضف الرقم في config.js لتفعيل الإرسال المباشر.")).catch(()=>alert("أضف رقم واتساب المتجر في ملف config.js لتفعيل الطلب المباشر."));return}
 window.open(`https://wa.me/${phone}?text=${msg}`,"_blank");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderMenu();renderCart();
window.addEventListener('cloud-menu-loaded',e=>{menuData=e.detail;renderMenu()});
