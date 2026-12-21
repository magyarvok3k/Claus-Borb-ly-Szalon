/* ============ BEÁLLÍTÁSOK: szerkeszd ezt a blokkot, és kész is vagy ============ */
var SETTINGS = {
  shopName: "Claus Borbély Szalon",   // a szalon neve. Hagyd "" értéken, ha a helyőrző maradjon.
  email: "venciboss007@gmail.com",                    // pl. "hello@szalonod.hu"
  phone: "",                    // pl. "+36 30 123 4567"
  address: "52 Strada Primăverii, Sângeorgiu de Pădure, Mureş",                  // pl. "Fő utca 12., Budapest"
  heroImage: "",                // a főoldali fotó linkje
  aboutImage: "",               // a szalon/borbély fotójának linkje
  founderImage: "",             // az alapító fotójának linkje
  founderName: "",              // pl. "Kovács Péter". Hagyd "" értéken, ha a helyőrző maradjon.
  founderBio: "",               // néhány mondat az alapítóról. Hagyd "" értéken, ha a helyőrző maradjon.
  social: { Instagram: "", Facebook: "", TikTok: "" },   // teljes https:// linkek
  slotMinutes: 30,              // egy foglalható időpont hossza percben
  /* Nyitvatartás: "" = még nincs megadva, "closed" vagy "zárva" = zárva, vagy "09:00-17:00" (24 órás) */
  hours: { Monday:"", Tuesday:"", Wednesday:"", Thursday:"", Friday:"", Saturday:"", Sunday:"" },
  gallery: [                    // add meg a fotó linkjét az src mezőben minden csempéhez
    { label:"Hajvágások", src:"" }, { label:"Fade-ek", src:"" }, { label:"Szakállstílusok", src:"" },
    { label:"Borbélyszalon belső tere", src:"" }, { label:"Borbély munka közben", src:"" }
  ]
};
/* ======================================================================= */

(function(){
  var S = SETTINGS, $ = function(id){return document.getElementById(id)};
  var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var order = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  var huDay = {Monday:"Hétfő",Tuesday:"Kedd",Wednesday:"Szerda",Thursday:"Csütörtök",Friday:"Péntek",Saturday:"Szombat",Sunday:"Vasárnap"};

  // mobile menu
  var burger = $("burger"), menu = $("menu");
  function closeMenu(){menu.classList.remove("open");burger.setAttribute("aria-expanded","false");burger.innerHTML="&#9776;";burger.setAttribute("aria-label","Menü megnyitása")}
  burger.addEventListener("click",function(){
    var o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded",o);burger.innerHTML=o?"&times;":"&#9776;";burger.setAttribute("aria-label",o?"Menü bezárása":"Menü megnyitása");
  });
  menu.addEventListener("click",function(e){if(e.target.tagName==="A")closeMenu()});

  // images
  function img(id,src,alt){ if(!src) return; var el=$(id); el.innerHTML=""; var i=document.createElement("img"); i.src=src; i.alt=alt; i.loading="lazy"; el.appendChild(i); el.style.borderStyle="solid"; }
  img("heroImg",S.heroImage,"A borbélyszalon belseje");
  img("aboutImg",S.aboutImage,"A borbélyszalon vagy a borbély");
  img("founderImg",S.founderImage,"Az alapító");

  // gallery
  var gal = $("gal");
  S.gallery.forEach(function(g){
    var d = document.createElement("div"); d.className="ph";
    if(g.src){ var i=document.createElement("img"); i.src=g.src; i.alt=g.label; i.loading="lazy"; d.appendChild(i); d.style.borderStyle="solid"; }
    else { var b=document.createElement("b"); b.textContent=g.label; var s=document.createElement("span"); s.textContent="[IDE KERÜL A FOTÓ]"; d.appendChild(b); d.appendChild(s); }
    gal.appendChild(d);
  });

  // hours table
  function parse(v){
    v=(v||"").trim().toLowerCase();
    if(!v) return {state:"unset"};
    if(v==="closed"||v==="zárva") return {state:"closed"};
    var m=v.match(/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/);
    return m ? {state:"open",from:+m[1]*60+ +m[2],to:+m[3]*60+ +m[4]} : {state:"unset"};
  }
  function hm(min){var h=Math.floor(min/60),m=min%60;return (h<10?"0":"")+h+":"+(m<10?"0":"")+m}
  var ht = $("hours");
  order.forEach(function(d){
    var p=parse(S.hours[d]), tr=document.createElement("tr"), a=document.createElement("td"), b=document.createElement("td");
    a.textContent=huDay[d]; b.textContent = p.state==="open" ? hm(p.from)+" - "+hm(p.to) : p.state==="closed" ? "Zárva" : "[IDE KERÜL A NYITVATARTÁS]";
    tr.appendChild(a); tr.appendChild(b); ht.appendChild(tr);
  });

  // shop name with varying letter sizes: first letters big, then tapering down, last letters small
  var BIG=4, SMALL=4, SIZE_BIG=1.7, SIZE_MID_START=1.3, SIZE_MID_END=0.95, SIZE_END=0.85;   // sizes in em, tweak freely
  function fancyName(el,name){
    el.textContent=""; el.setAttribute("aria-label",name); el.style.whiteSpace="nowrap";
    var letters=name.replace(/\s/g,"").length, i=0;
    name.split("").forEach(function(ch){
      if(/\s/.test(ch)){ el.appendChild(document.createTextNode(" ")); return; }
      var sz;
      if(i<BIG) sz=SIZE_BIG;
      else if(i>=letters-SMALL) sz=SIZE_END;
      else sz=SIZE_MID_START-(SIZE_MID_START-SIZE_MID_END)*((i-BIG)/Math.max(1,letters-SMALL-BIG-1));
      var sp=document.createElement("span"); sp.textContent=ch; sp.setAttribute("aria-hidden","true"); sp.style.fontSize=sz+"em";
      el.appendChild(sp); i++;
    });
  }

  // contact details and links
  if(S.shopName){
    document.title = S.shopName+" | Hajvágás, Fade és Szakállformázás";
    fancyName(document.querySelector(".logo"), S.shopName);
    fancyName(document.querySelector("footer h3"), S.shopName);
    document.querySelector(".copy").innerHTML = "&copy; "+new Date().getFullYear()+" ";
    document.querySelector(".copy").appendChild(document.createTextNode(S.shopName+". Minden jog fenntartva."));
  }
  if(S.founderName){ $("t-founder").textContent=S.founderName; }
  if(S.founderBio){ $("t-bio").textContent=S.founderBio; }
  if($("yr")) $("yr").textContent = new Date().getFullYear();
  function setLink(id,href,label){var a=$(id); if(href){a.href=href;a.classList.remove("off");if(href.indexOf("http")===0){a.target="_blank";a.rel="noopener"}}}
  if(S.email){ $("t-email").textContent=S.email; document.querySelector(".f-email").textContent=S.email; setLink("a-email","mailto:"+S.email); }
  if(S.phone){ $("t-phone").textContent=S.phone; document.querySelector(".f-phone").textContent=S.phone; setLink("a-call","tel:"+S.phone.replace(/[^\d+]/g,"")); }
  // popup (modal) for phone, e-mail and social links: shows the value, copy button, click on the value copies instantly
  var M=$("modal"), mTitle=$("m-title"), mNum=$("m-num"), mCopy=$("m-copy"), mOpen=$("m-open"), mNote=$("m-note"), mClose=$("m-close"), curText="", lastFocus=null, noteTimer;
  function showModal(title,text,openHref,openLabel){
    lastFocus=document.activeElement; curText=text||"";
    mTitle.textContent=title; mNum.textContent=text||"[MÉG NINCS MEGADVA]";
    mNum.disabled=mCopy.disabled=!text; mCopy.textContent="Másolás"; mNote.textContent="";
    if(text && openHref){
      mOpen.hidden=false; mOpen.href=openHref; mOpen.textContent=openLabel||"Megnyitás";
      if(openHref.indexOf("http")===0){mOpen.target="_blank";mOpen.rel="noopener"} else {mOpen.removeAttribute("target");mOpen.removeAttribute("rel")}
    } else mOpen.hidden=true;
    M.hidden=false; document.body.style.overflow="hidden";
    (text?mNum:mClose).focus();
  }
  function closeModal(){ M.hidden=true; document.body.style.overflow=""; if(lastFocus&&lastFocus.focus) lastFocus.focus(); }
  function copied(){
    mNote.textContent="Kimásolva ✓"; mCopy.textContent="Kimásolva ✓";
    clearTimeout(noteTimer); noteTimer=setTimeout(function(){mNote.textContent="";mCopy.textContent="Másolás"},2200);
  }
  function copyText(){
    if(!curText) return;
    function fallback(){
      var t=document.createElement("textarea"); t.value=curText; t.style.position="fixed"; t.style.opacity="0";
      document.body.appendChild(t); t.select();
      var ok=false; try{ok=document.execCommand("copy")}catch(e){}
      document.body.removeChild(t); mNum.focus();
      if(ok) copied(); else mNote.textContent="Nem sikerült másolni.";
    }
    if(navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(curText).then(copied,fallback); else fallback();
  }
  mNum.addEventListener("click",copyText);
  mCopy.addEventListener("click",copyText);
  mClose.addEventListener("click",closeModal);
  M.addEventListener("click",function(e){ if(e.target===M) closeModal(); });
  document.addEventListener("keydown",function(e){
    if(M.hidden) return;
    if(e.key==="Escape"){ closeModal(); return; }
    if(e.key==="Tab"){   // keep focus inside the popup
      var f=Array.prototype.filter.call(M.querySelectorAll("button,a[href]"),function(x){return !x.hidden && !x.disabled && x.offsetParent!==null});
      if(!f.length) return;
      var first=f[0], last=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  $("a-call").addEventListener("click",function(e){ e.preventDefault(); showModal("Telefonszám",S.phone,S.phone?"tel:"+S.phone.replace(/[^\d+]/g,""):"","Tárcsázás"); });
  $("a-email").addEventListener("click",function(e){ e.preventDefault(); showModal("E-mail cím",S.email,S.email?"mailto:"+S.email:"","E-mail írása"); });
  if(S.address){ $("t-address").textContent=S.address; document.querySelector(".f-address").textContent=S.address; setLink("a-dir","https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(S.address)); }
  ["soc","soc2"].forEach(function(id){
    var ul=$(id);
    Object.keys(S.social).forEach(function(n){
      var li=document.createElement("li"), a=document.createElement("a"), u=S.social[n];
      a.textContent=n; a.href = u && u.indexOf("https://")===0 ? u : "#contact";
      if(a.href.indexOf("https://")===0){a.target="_blank";a.rel="noopener"}
      a.addEventListener("click",function(e){ e.preventDefault(); showModal(n,u&&u.indexOf("https://")===0?u:"",u,"Megnyitás"); });
      li.appendChild(a); ul.appendChild(li);
    });
  });

  // booking: date -> time options
  var date=$("date"), time=$("time");
  var t0=new Date(); date.min=t0.getFullYear()+"-"+("0"+(t0.getMonth()+1)).slice(-2)+"-"+("0"+t0.getDate()).slice(-2);
  // bike-lock style time picker: hours wheel (1 step) + minutes wheel (15 min steps)
  var STEP=15, DEF_FROM=8*60, DEF_TO=20*60;   // default range when opening hours are not set yet
  var lock=$("lock"), touched=false, range={from:DEF_FROM,to:DEF_TO}, slotMode="pref";
  function pad(n){return (n<10?"0":"")+n}

  function Wheel(box,label,onChange){
    var H=44, idx=0, vals=[], items=[];
    box.innerHTML="";
    var up=document.createElement("button"), dn=document.createElement("button"), win=document.createElement("div");
    up.type=dn.type="button"; up.className="nudge"; dn.className="nudge";
    up.innerHTML="&#9650;"; dn.innerHTML="&#9660;"; up.setAttribute("aria-label",label+" fel"); dn.setAttribute("aria-label",label+" le");
    win.className="wheel"; win.tabIndex=0; win.setAttribute("role","spinbutton"); win.setAttribute("aria-label",label);
    var band=document.createElement("i"); band.className="band";
    box.appendChild(up); box.appendChild(win); box.appendChild(dn);

    function render(){
      var n=vals.length;
      items.forEach(function(el,i){
        var d=((i-idx)%n+n)%n; if(d>n/2) d-=n;
        el.style.transform="translateY("+(d*H)+"px) scale("+(d===0?1:.78)+")";
        el.style.opacity=Math.abs(d)>1?0:(d===0?1:.35);
      });
      win.setAttribute("aria-valuetext",vals[idx]);
    }
    function set(v,silent){ var i=vals.indexOf(v); if(i<0)i=0; idx=i; render(); if(!silent) onChange(); }
    function step(k){ idx=((idx+k)%vals.length+vals.length)%vals.length; render(); onChange(); }
    function setValues(list,keep){
      var cur=keep?vals[idx]:null; vals=list;
      win.innerHTML=""; items=[];
      vals.forEach(function(v){var e=document.createElement("div");e.className="it";e.textContent=v;win.appendChild(e);items.push(e)});
      win.appendChild(band); idx=Math.max(0,vals.indexOf(cur)); render();
    }
    up.addEventListener("click",function(){step(-1)});
    dn.addEventListener("click",function(){step(1)});
    win.addEventListener("wheel",function(e){e.preventDefault();step(e.deltaY>0?1:-1)},{passive:false});
    win.addEventListener("keydown",function(e){
      if(e.key==="ArrowUp"||e.key==="ArrowRight"){e.preventDefault();step(-1)}
      else if(e.key==="ArrowDown"||e.key==="ArrowLeft"){e.preventDefault();step(1)}
    });
    var sy=null,acc=0;   // drag / swipe to rotate
    win.addEventListener("pointerdown",function(e){sy=e.clientY;acc=0;win.setPointerCapture(e.pointerId)});
    win.addEventListener("pointermove",function(e){
      if(sy===null)return; acc+=e.clientY-sy; sy=e.clientY;
      while(acc>=H){acc-=H;step(-1)} while(acc<=-H){acc+=H;step(1)}
    });
    function end(){sy=null}
    win.addEventListener("pointerup",end); win.addEventListener("pointercancel",end);
    return {set:set,setValues:setValues,get:function(){return vals[idx]}};
  }

  var wh, wm;
  function sync(markTouched){
    if(markTouched) touched=true;
    var t=+wh.get()*60+ +wm.get();
    lock.classList.toggle("untouched",!touched);
    lock.classList.remove("invalid"); $("e-time").textContent="";
    if(!touched || slotMode==="closed"){time.value="";return}
    time.value = (t>=range.from && t<=range.to-STEP) ? hm(t) : "";
    if(!time.value){ lock.classList.add("invalid"); $("e-time").textContent="Ebben az időben zárva vagyunk ("+hm(range.from)+" - "+hm(range.to)+")."; }
  }
  function buildHours(){
    var a=Math.floor(range.from/60), b=Math.floor((range.to-STEP)/60), l=[];
    for(var h=a;h<=b;h++) l.push(pad(h));
    wh.setValues(l,true);
  }
  wh=Wheel($("wh-h"),"Óra",function(){sync(true)});
  wm=Wheel($("wh-m"),"Perc",function(){sync(true)});
  wm.setValues(["00","15","30","45"],false);
  buildHours(); sync(false);

  date.addEventListener("change",function(){
    lock.classList.remove("disabled"); touched=false; time.value="";
    if(!date.value){slotMode="pref";range={from:DEF_FROM,to:DEF_TO};buildHours();sync(false);return}
    var p=parse(S.hours[days[new Date(date.value+"T12:00:00").getDay()]]);
    if(p.state==="closed"){slotMode="closed";lock.classList.add("disabled");}
    else if(p.state==="open"){slotMode="slots";range={from:p.from,to:p.to};}
    else {slotMode="pref";range={from:DEF_FROM,to:DEF_TO};}
    buildHours(); sync(false);
  });

  // choose how to be contacted back: phone or e-mail
  Array.prototype.forEach.call(document.querySelectorAll('input[name="how"]'),function(r){
    r.addEventListener("change",function(){
      var em=r.value==="email", f=$("phone");
      $("l-contact").textContent=em?"E-mail cím":"Telefonszám";
      f.type=em?"email":"tel"; f.setAttribute("autocomplete",em?"email":"tel"); f.setAttribute("inputmode",em?"email":"tel");
      f.value=""; f.classList.remove("invalid"); $("e-phone").textContent=""; f.focus();
    });
  });

  // booking: validation and request
  function bad(id,msg){ $("e-"+id).textContent=msg; $(id==="time"?"lock":id).classList.add("invalid"); return 1; }
  $("submit").addEventListener("click",function(){
    var errs=0; ["name","phone","service","date","time"].forEach(function(k){$("e-"+k).textContent="";$(k==="time"?"lock":k).classList.remove("invalid")});
    var n=$("name").value.trim(), ph=$("phone").value.trim(), sv=$("service").value, dt=date.value, tm=time.value, nt=$("notes").value.trim();
    if(n.length<2) errs+=bad("name","Add meg a teljes neved.");
    var how=document.querySelector('input[name="how"]:checked').value;
    if(how==="phone"){ if(!/^[+()\d][\d\s().+-]{6,}$/.test(ph)) errs+=bad("phone","Adj meg érvényes telefonszámot."); }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ph)) errs+=bad("phone","Adj meg érvényes e-mail címet.");
    if(!sv) errs+=bad("service","Válassz szolgáltatást.");
    if(!dt) errs+=bad("date","Válassz dátumot.");
    else if(dt<date.min) errs+=bad("date","A mai vagy egy jövőbeli napot válassz.");
    if(dt && slotMode==="closed") errs+=bad("time","Ezen a napon zárva vagyunk. Válassz másik napot.");
    else if(!touched) errs+=bad("time","Forgasd be a kívánt időpontot.");
    else if(!tm) errs+=bad("time","Ebben az időben zárva vagyunk. Válassz másik időpontot.");
    if(errs) return;

    var text = "Időpontkérés\nNév: "+n+"\nVisszajelzés módja: "+(how==="phone"?"Telefon":"E-mail")+"\n"+(how==="phone"?"Telefon: ":"E-mail: ")+ph+"\nSzolgáltatás: "+sv+"\nDátum: "+dt+"\n"+"Időpont: "+tm+(nt?"\nMegjegyzés: "+nt:"");
    var msg=$("msg"); msg.style.display="block"; msg.innerHTML="";
    var b=document.createElement("b"), p=document.createElement("span"), pre=document.createElement("pre");
    pre.textContent=text;
    if(S.email){
      b.textContent="A kérés küldésre kész";
      p.textContent="Az e-mail alkalmazásodnak meg kell nyílnia a kitöltött adatokkal. Ott nyomd meg a küldés gombot. Ez csak egy kérés: az időpont addig nem végleges, amíg a szalon nem válaszol.";
      msg.appendChild(b); msg.appendChild(p); msg.appendChild(pre);
      window.location.href="mailto:"+S.email+"?subject="+encodeURIComponent("Időpontkérés: "+sv+", "+dt)+"&body="+encodeURIComponent(text);
    } else {
      b.textContent="Még nincs elküldve";
      p.textContent="A szalon e-mail címe még nincs megadva az oldalon, ezért semmi nem lett elküldve. Az időpontod nincs lefoglalva.";
      msg.appendChild(b); msg.appendChild(p); msg.appendChild(pre);
    }
    msg.scrollIntoView({block:"nearest"});
  });
})();
