"use strict";
/* MuseSquad v1.0.0 — © ARGH. Multi akun Muse dalam satu aplikasi. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const fmt=n=>n==null?"—":Number(n).toLocaleString("id-ID");
const nowT=()=>new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
const isElectron=!!window.museSquadNative;
const ICO={
phone:'<svg class="ico" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
crown:'<svg class="ico crown-ico" viewBox="0 0 24 24"><path d="M3 18h18M4.2 18 2.8 7.5l5.1 3.8L12 4.6l4.1 6.7 5.1-3.8L19.8 18z"/></svg>',
clip:'<svg class="ico" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/></svg>',
sun:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
moon:'<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
send:'<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'};
const ORBS=[["#6c5ce7","#00c2c2"],["#ff7ab6","#ffb35c"],["#22c55e","#0ea5e9"],["#f59e0b","#ef4444"],["#8b5cf6","#ec4899"],["#06b6d4","#6366f1"],["#f97316","#facc15"],["#10b981","#84cc16"]];

const I18N={
id:{support:"Bantuan & Masukan",tagline:"Multi Akun Muse",todayUse:"Pemakaian Hari Ini",searchPh:"Cari akun, ruang, atau agent...",owner:"Pemilik",back:"Kembali",reload:"Muat Ulang",openBrowser:"Buka di Browser",slotNote:"Login, pengaturan, konektor, dan kode redeem Muse ada di dalam akun ini, persis seperti Muse asli. MuseSquad tidak menyimpan password.",home:"Beranda",slot:"Slot",room:"Ruang Tim",monitor:"Monitor",settings:"Pengaturan"},
en:{support:"Help & Feedback",tagline:"Multi Muse Accounts",todayUse:"Today's Usage",searchPh:"Search accounts, rooms, or agents...",owner:"Owner",back:"Back",reload:"Reload",openBrowser:"Open in Browser",slotNote:"Sign-in, settings, connectors, and Muse redeem codes live inside this account, exactly like the real Muse. MuseSquad never stores passwords.",home:"Home",slot:"Slots",room:"Team Room",monitor:"Monitor",settings:"Settings"}};
const LANGS={id:"Bahasa Indonesia",en:"English",ms:"Bahasa Melayu",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",it:"Italiano",nl:"Nederlands",hi:"हिन्दी",ar:"العربية",ja:"日本語",ko:"한국어",zh:"中文",ru:"Русский",tr:"Türkçe",vi:"Tiếng Việt",th:"ไทย",fil:"Filipino",bn:"বাংলা"};
Object.assign(I18N,{
ms:{support:"Bantuan & Maklum Balas",tagline:"Multi Akaun Muse",home:"Laman Utama",slot:"Slot",room:"Bilik Pasukan",monitor:"Monitor",settings:"Tetapan",owner:"Pemilik",back:"Kembali",reload:"Muat Semula",openBrowser:"Buka dalam Pelayar"},
es:{support:"Ayuda y comentarios",tagline:"Cuentas Muse múltiples",home:"Inicio",slot:"Cuentas",room:"Sala del equipo",monitor:"Monitor",settings:"Ajustes",owner:"Propietario",back:"Volver",reload:"Recargar",openBrowser:"Abrir en el navegador"},
pt:{support:"Ajuda e comentários",tagline:"Várias contas Muse",home:"Início",slot:"Contas",room:"Sala da equipe",monitor:"Monitor",settings:"Configurações",owner:"Proprietário",back:"Voltar",reload:"Recarregar",openBrowser:"Abrir no navegador"},
fr:{support:"Aide et commentaires",tagline:"Comptes Muse multiples",home:"Accueil",slot:"Comptes",room:"Salle d'équipe",monitor:"Moniteur",settings:"Paramètres",owner:"Propriétaire",back:"Retour",reload:"Recharger",openBrowser:"Ouvrir dans le navigateur"},
de:{support:"Hilfe & Feedback",tagline:"Mehrere Muse-Konten",home:"Start",slot:"Konten",room:"Teamraum",monitor:"Monitor",settings:"Einstellungen",owner:"Inhaber",back:"Zurück",reload:"Neu laden",openBrowser:"Im Browser öffnen"},
it:{support:"Aiuto e feedback",tagline:"Account Muse multipli",home:"Home",slot:"Account",room:"Stanza del team",monitor:"Monitor",settings:"Impostazioni",owner:"Proprietario",back:"Indietro",reload:"Ricarica",openBrowser:"Apri nel browser"},
nl:{support:"Hulp & feedback",tagline:"Meerdere Muse-accounts",home:"Home",slot:"Accounts",room:"Teamruimte",monitor:"Monitor",settings:"Instellingen",owner:"Eigenaar",back:"Terug",reload:"Opnieuw laden",openBrowser:"Openen in browser"},
hi:{support:"सहायता और प्रतिक्रिया",tagline:"कई Muse खाते",home:"होम",slot:"खाते",room:"टीम रूम",monitor:"मॉनिटर",settings:"सेटिंग्स",owner:"मालिक",back:"वापस",reload:"फिर लोड करें",openBrowser:"ब्राउज़र में खोलें"},
ar:{support:"المساعدة والملاحظات",tagline:"حسابات Muse متعددة",home:"الرئيسية",slot:"الحسابات",room:"غرفة الفريق",monitor:"المراقبة",settings:"الإعدادات",owner:"المالك",back:"رجوع",reload:"إعادة تحميل",openBrowser:"فتح في المتصفح"},
ja:{support:"ヘルプとフィードバック",tagline:"複数のClaudeアカウント",home:"ホーム",slot:"アカウント",room:"チームルーム",monitor:"モニター",settings:"設定",owner:"所有者",back:"戻る",reload:"再読み込み",openBrowser:"ブラウザで開く"},
ko:{support:"도움말 및 피드백",tagline:"여러 Muse 계정",home:"홈",slot:"계정",room:"팀 룸",monitor:"모니터",settings:"설정",owner:"소유자",back:"뒤로",reload:"새로고침",openBrowser:"브라우저에서 열기"},
zh:{support:"帮助与反馈",tagline:"多个 Muse 账户",home:"首页",slot:"账户",room:"团队房间",monitor:"监控",settings:"设置",owner:"所有者",back:"返回",reload:"重新加载",openBrowser:"在浏览器中打开"},
ru:{support:"Помощь и отзывы",tagline:"Несколько аккаунтов Muse",home:"Главная",slot:"Аккаунты",room:"Комната команды",monitor:"Монитор",settings:"Настройки",owner:"Владелец",back:"Назад",reload:"Перезагрузить",openBrowser:"Открыть в браузере"},
tr:{support:"Yardım ve Geri Bildirim",tagline:"Birden çok Muse hesabı",home:"Ana Sayfa",slot:"Hesaplar",room:"Ekip Odası",monitor:"İzleme",settings:"Ayarlar",owner:"Sahip",back:"Geri",reload:"Yenile",openBrowser:"Tarayıcıda aç"},
vi:{support:"Trợ giúp & Phản hồi",tagline:"Nhiều tài khoản Muse",home:"Trang chủ",slot:"Tài khoản",room:"Phòng nhóm",monitor:"Theo dõi",settings:"Cài đặt",owner:"Chủ sở hữu",back:"Quay lại",reload:"Tải lại",openBrowser:"Mở trong trình duyệt"},
th:{support:"ความช่วยเหลือและข้อเสนอแนะ",tagline:"หลายบัญชี Muse",home:"หน้าแรก",slot:"บัญชี",room:"ห้องทีม",monitor:"มอนิเตอร์",settings:"การตั้งค่า",owner:"เจ้าของ",back:"กลับ",reload:"โหลดใหม่",openBrowser:"เปิดในเบราว์เซอร์"},
fil:{support:"Tulong at Feedback",tagline:"Maraming Muse account",home:"Home",slot:"Mga Account",room:"Team Room",monitor:"Monitor",settings:"Settings",owner:"May-ari",back:"Bumalik",reload:"I-reload",openBrowser:"Buksan sa browser"},
bn:{support:"সহায়তা ও মতামত",tagline:"একাধিক Muse অ্যাকাউন্ট",home:"হোম",slot:"অ্যাকাউন্ট",room:"টিম রুম",monitor:"মনিটর",settings:"সেটিংস",owner:"মালিক",back:"ফিরুন",reload:"রিলোড",openBrowser:"ব্রাউজারে খুলুন"}});
const t=k=>(I18N[state.settings.lang]||I18N.id)[k]||k;

function emptyState(settings){
  return {settings:settings||{theme:"light",lang:"id",notif:{done:true,approval:true,token:true,session:true,message:true}},
  slots:[],spaces:[],
  rooms:[{id:"room-main",name:"Ruang Tim",desc:"Diskusi dan bagi tugas antar akun",color:"#6c5ce7",members:[],leaderId:null,messages:[],tasks:[]}],
  activity:[0,0,0,0,0,0,0],notifications:[]};
}
let state;
try{const saved=JSON.parse(localStorage.getItem("musesquad-v1")||localStorage.getItem("musedeck-v1"));
  state=(!saved||saved.demo)?emptyState(saved&&saved.settings):saved;
  (state.rooms||[]).forEach(r=>{delete r.poll});
}catch(e){state=emptyState()}
let view=state.slots.length?"home":"welcome", activeRoomId=state.rooms[0]?.id, openSlotId=null, chatWith=null;
const save=()=>localStorage.setItem("musesquad-v1",JSON.stringify(state));
const slotById=id=>state.slots.find(s=>s.id===id);
const roomById=id=>state.rooms.find(r=>r.id===id);
const AVATAR_STYLES=[["orb","Orb Muse"],["ring","Cincin"],["duo","Gradien"],["prisma","Prisma"]];
function orbBg(s){const[a,b]=ORBS[(s.orb||0)%8];
  if(s.avatarStyle==="ring")return `radial-gradient(circle,var(--panel) 0 48%,transparent 50%),conic-gradient(from 30deg,${a},${b},${a})`;
  if(s.avatarStyle==="duo")return `linear-gradient(135deg,${a},${b})`;
  if(s.avatarStyle==="prisma")return `conic-gradient(from 30deg,${a},${b},#ff7ab6,#ffb35c,${a})`;
  return `conic-gradient(from 30deg,${a},${b},${a})`;}
const orb=(s,size=44)=>s.avatarPhoto
  ?`<div class="orb photo ${s.working?"working":""}" style="width:${size}px;height:${size}px"><img src="${s.avatarPhoto}" alt="Avatar ${esc(s.agentName||s.name||"")}"><span class="dot ${s.status==="login"?"wait":s.status==="off"?"off":""}"></span></div>`
  :`<div class="orb ${s.working?"working":""}" style="width:${size}px;height:${size}px;background:${orbBg(s)}"><span class="dot ${s.status==="login"?"wait":s.status==="off"?"off":""}"></span></div>`;
const pct=s=>s.tokenTotal?Math.max(0,Math.min(100,Math.round(s.tokenLeft/s.tokenTotal*100))):0;
const tokenBar=s=>`<div class="token-row"><span>Sisa Token${s.tokenManual?' <span title="Diperbarui manual">✎</span>':""}</span><span><b>${fmt(s.tokenLeft)}</b> / ${fmt(s.tokenTotal)}</span></div><div class="bar ${pct(s)<25?"low":""}"><i style="width:${pct(s)}%"></i></div>`;
const statusPill=s=>s.status==="active"?`<span class="pill">● Aktif</span>`:s.status==="login"?`<span class="pill warn">Perlu Login</span>`:`<span class="pill off">Tidak Aktif</span>`;
function toast(msg){const d=document.createElement("div");d.className="toast";d.textContent=msg;$("#toastWrap").append(d);setTimeout(()=>d.remove(),3600)}
function notify(kind,title,body){if(state.settings.notif[kind]===false)return;state.notifications.unshift({id:uid(),kind,title,body,time:nowT(),read:false});save();renderChrome();
  if("Notification" in window&&Notification.permission==="granted")new Notification("MuseSquad — "+title,{body});}

/* ---------- chrome ---------- */
const NAV=[["home","Beranda",'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'],
["slot","Slot",'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'],
["room","Ruang Tim",'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'],
["monitor","Monitor",'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>']];
function renderChrome(){
  document.documentElement.dataset.theme=state.settings.theme;
  document.documentElement.lang=state.settings.lang;
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el=>el.placeholder=t(el.dataset.i18nPh));
  const counts={slot:state.slots.length,room:state.rooms.length};
  const navHtml=NAV.map(([v,label,icon])=>`<button class="nav-item ${view===v?"active":""}" data-nav="${v}"><svg viewBox="0 0 24 24">${icon}</svg>${t(v)==="home"?label:t(v)}${counts[v]?`<span class="count">${counts[v]}</span>`:""}</button>`).join("");
  $("#sideNav").innerHTML=navHtml;$("#bottomNav").innerHTML=navHtml;
  $$("[data-nav]").forEach(b=>b.onclick=()=>{view=b.dataset.nav;chatWith=null;render()});
  const unread=state.notifications.filter(n=>!n.read).length;
  $("#notifBadge").hidden=!unread;$("#notifBadge").textContent=unread;
  const used=state.slots.reduce((a,s)=>a+(s.tokenTotal-s.tokenLeft),0),total=state.slots.reduce((a,s)=>a+s.tokenTotal,0);
  $("#sideToday").textContent=fmt(Math.round(used/7))+" token";
  $("#sideTodayBar").style.width=(total?Math.min(100,used/total*100):0)+"%";
  $("#sideTodayNote").textContent=state.slots.length?state.slots.filter(s=>s.status==="active").length+" dari "+state.slots.length+" akun aktif":"Belum ada akun";
  renderRight();
}
function renderRight(){
  const room=roomById(activeRoomId)||state.rooms[0];
  const members=room?room.members.map(slotById).filter(Boolean):[];
  $("#rightPanel").innerHTML=`
   <h3>Ruang Tim</h3><p class="sub">${members.length} anggota • ${members.filter(s=>s.status==="active").length} online</p>
   ${members.map(s=>`<div class="member">${orb(s,36)}<div><strong>${esc(s.agentName)} ${room.leaderId===s.id?`<span class="crown">${ICO.crown} Ketua Tim</span>`:""}</strong><small>${esc(s.role)} • ${s.working?"Sedang bekerja":"Online"}</small></div></div>`).join("")||'<p class="sub">Belum ada anggota.</p>'}
   <div class="section"><h3>Sisa Token per Akun</h3><p class="sub">Diperbarui manual dari halaman akun Muse.</p>
   ${state.slots.map(s=>`<div style="margin:12px 0"><div class="token-row"><span><b>${esc(s.name)}</b></span><span>${pct(s)}%</span></div>${tokenBar(s)}</div>`).join("")||'<p class="sub">Belum ada akun.</p>'}</div>`;
}

/* ---------- views ---------- */
function render(){document.body.dataset.view=view;renderChrome();({welcome:viewWelcome,home:viewHome,slot:viewSlots,room:viewRooms,monitor:viewMonitor,settings:viewSettings,notif:viewNotif}[view]||viewHome)();const _v=document.querySelector("#view");if(_v)_v.scrollTop=0}
function head(title,sub,actions=""){return `<div class="page-head"><div><h1>${title}</h1><p>${sub}</p></div><div class="spacer"></div>${actions}</div>`}
function viewWelcome(){
  $("#view").innerHTML=`
  <div class="welcome">
    <div class="welcome-copy">
      <img class="welcome-logo" src="icon.png" alt="Logo MuseSquad" width="92" height="92">
      <h1>Selamat datang di MuseSquad</h1>
      <p class="welcome-lead">Kelola semua akun Muse kamu dari satu tempat. Tambahkan akun pertamamu untuk memulai.</p>
      <ul class="welcome-points">
        <li><strong>Sesi terpisah per slot</strong><span>Tiap akun Muse login di slotnya sendiri, persis seperti di muse.ai.</span></li>
        <li><strong>Ruang Tim antar akun</strong><span>Agent dari tiap akun berdiskusi, memilih ketua tim, dan menerima tugas.</span></li>
        <li><strong>Monitor token</strong><span>Pantau sisa token tiap akun dari satu layar.</span></li>
      </ul>
      <p class="welcome-note">MuseSquad tidak menyimpan password. Sesi login tersimpan per slot di perangkat ini, dan pengaturan serta konektor tiap akun tetap milik Muse aslinya.</p>
    </div>
    <div class="card welcome-form">
      <h2>Tambah Akun Muse Pertama</h2>
      <p class="sub">Beri nama slot dan agent-nya. Setelah slot dibuat, buka slotnya untuk login akun Muse di dalamnya.</p>
      ${field("Nama slot",'<input id="fName" placeholder="mis. Muse Utama">')}
      ${field("Nama agent",'<input id="fAgent" placeholder="mis. Go Blox">')}
      ${field("Jabatan",'<input id="fRole" placeholder="mis. Manager">')}
      <div id="avatarPicker">${avatarPickerHtml()}</div>
 ${field("Email akun (opsional, hanya label)",'<input id="fEmail" placeholder="nama@email.com">')}
      <button class="btn primary welcome-cta" onclick="saveSlot()">Buat Slot Pertama</button>
      <button class="btn ghost welcome-cta" onclick="go('home')">Lihat Beranda Dulu</button>
    </div>
  </div>`;
}

function viewHome(){
  const active=state.slots.filter(s=>s.status==="active"),working=state.slots.filter(s=>s.working);
  const left=state.slots.reduce((a,s)=>a+s.tokenLeft,0),total=state.slots.reduce((a,s)=>a+s.tokenTotal,0);
  const last=[...state.slots].sort((a,b)=>b.lastOpened-a.lastOpened)[0];
  $("#view").innerHTML=head("Beranda","Kelola semua akun Muse kamu.",`<button class="btn primary" onclick="addSlot()">+ Tambah Akun</button>`)+`
  <div class="grid c4">
    <div class="card stat"><small>Akun Aktif</small><strong>${active.length} <span style="font-size:14px;color:var(--muted)">/ ${state.slots.length}</span></strong><small>${active.length?"● Semua terhubung":"Belum ada akun"}</small></div>
    <div class="card stat"><small>Total Sisa Token</small><strong>${fmt(left)}</strong><div class="bar"><i style="width:${total?left/total*100:0}%"></i></div><small style="margin-top:6px">${total?Math.round(left/total*100)+"% tersisa • diperbarui manual":"Belum ada data token"}</small></div>
    <div class="card stat"><small>Agent Bekerja</small><strong>${working.length} agent</strong><small>${state.slots.length?"dari "+state.slots.length+" agent":"Tambahkan akun untuk memulai"}</small></div>
    <div class="card stat"><small>Spaces</small><strong>${state.spaces.length} Space</strong><small>${state.spaces.length?"dari "+new Set(state.spaces.map(x=>x.slotId)).size+" akun":"Belum ada Space tercatat"}</small></div>
  </div>
  ${last?`<div class="section"><div class="section-head"><h2>Terakhir Dibuka</h2><button onclick="go('slot')">Lihat Semua</button></div>
    <div class="card slot-card"><div class="slot-top">${orb(last,52)}<div style="flex:1"><strong>${esc(last.name)}</strong><small>${esc(last.agentName)} • ${esc(last.role)}</small></div>${statusPill(last)}<button class="btn primary" onclick="openSlot('${last.id}')">Lanjutkan →</button></div>${tokenBar(last)}</div></div>`:""}
  <div class="section"><div class="section-head"><h2>Agent Sedang Bekerja</h2><span class="pill">${working.length} aktif</span><button onclick="go('room')">Ruang Tim</button></div>
    ${state.slots.length?`<div class="card">${state.slots.map(s=>`<div class="agent-row">${orb(s,46)}<div class="grow"><strong>${esc(s.agentName)} ${isLeader(s.id)?`<span class="crown">${ICO.crown}</span>`:""}</strong><small>${esc(s.role)} • ${esc(s.name)}</small><div class="task">${esc(s.task||"")}</div></div>${s.working?'<span class="pill">Bekerja</span>':statusPill(s)}<button class="btn small ghost" onclick="chatAgent('${s.id}')">Chat</button></div>`).join("")}</div>`:emptyBox("Belum ada agent","Tambahkan slot akun Muse pertamamu, lalu beri nama agent dan jabatannya.",`<button class="btn primary" onclick="addSlot()">+ Tambah Akun Muse</button>`)}</div>
  <div class="section"><div class="section-head"><h2>Spaces dari Semua Akun</h2><button onclick="addSpace()">+ Tambah Space</button></div>
    <div class="grid c2">${state.spaces.map(sp=>{const s=slotById(sp.slotId);return `<div class="card space-card"><div class="space-ico" style="background:linear-gradient(135deg,${ORBS[(s?.orb||0)%8][0]},${ORBS[(s?.orb||0)%8][1]})">${esc(sp.name[0]||"S")}</div><div style="flex:1"><strong>${esc(sp.name)}</strong><div class="sub">Milik ${esc(s?.name||"akun terhapus")} — buka dari dalam slot akunnya</div></div><button class="btn small ghost" onclick="openSlot('${sp.slotId}')">Buka</button></div>`}).join("")||emptyBox("Belum ada Space","Catat Space dari akun-akunmu di sini, lalu buka langsung ke slot pemiliknya.",state.slots.length?`<button class="btn ghost" onclick="addSpace()">+ Tambah Space</button>`:"")}</div></div>`;
}
const emptyBox=(t2,s,action="")=>`<div class="empty"><strong>${t2}</strong>${s}${action?`<div class="empty-action">${action}</div>`:""}</div>`;
const isLeader=id=>state.rooms.some(r=>r.leaderId===id);
window.go=v=>{view=v;render()};

function viewSlots(){
  $("#view").innerHTML=head("Slot Akun Muse","Tiap slot login akun Muse sendiri, sesi terpisah, tanpa password tersimpan.",`<button class="btn primary" onclick="addSlot()">+ Tambah Akun Muse</button>`)+
  (state.slots.length?`<div class="grid c2">${state.slots.map(s=>`<div class="card slot-card">
    <div class="slot-top">${orb(s,52)}<div style="flex:1"><strong>${esc(s.name)}</strong><small>${esc(s.agentName)} • ${esc(s.role)}${s.email?" • "+esc(s.email):""}</small></div>${statusPill(s)}</div>
    ${tokenBar(s)}
    <div class="row-actions"><button class="btn primary small" onclick="openSlot('${s.id}')">Buka Muse</button>
    <button class="btn ghost small" onclick="editToken('${s.id}')">Perbarui Token</button>
    <button class="btn ghost small" onclick="editSlot('${s.id}')">Ubah</button>
    <button class="btn ghost small" onclick="editSlot('${s.id}')">Avatar</button>
    <button class="btn ghost small" onclick="chatAgent('${s.id}')">Chat Agent</button></div></div>`).join("")}</div>`
  :emptyBox("Belum ada slot akun","Tambahkan akun Muse pertamamu. Kamu akan login di dalam slot itu, persis seperti di muse.ai.",`<button class="btn primary" onclick="addSlot()">+ Tambah Akun Muse</button>`));
}

function viewRooms(){
  if(chatWith)return viewAgentChat();
  const room=roomById(activeRoomId)||state.rooms[0];if(room)activeRoomId=room.id;
  $("#view").innerHTML=head("Ruang Tim","Obrolan agent antar akun Muse. Tugas diteruskan MuseSquad ke akun tujuan.",`<button class="btn primary" onclick="addRoom()">+ Buat Ruang</button>`)+`
  <div class="room-layout">
    <div class="room-list">${state.rooms.map(r=>`<button class="room-item ${r.id===activeRoomId?"active":""}" onclick="activeRoomId='${r.id}';render()"><span class="room-ico" style="background:${r.color}">${esc(r.name[0])}</span><span><strong>${esc(r.name)}</strong><small>${r.members.length} anggota${r.leaderId?" • Ketua: "+esc(slotById(r.leaderId)?.agentName||""):""}</small></span></button>`).join("")}</div>
    ${room?chatHtml(room):emptyBox("Belum ada ruang","Buat Ruang Tim pertamamu.")}
  </div>`;
  const body=$("#chatBody");if(body)body.scrollTop=body.scrollHeight;
  const input=$("#composerInput");
  if(input){input.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendRoomMsg()}}}
}
function chatHtml(room){
  return `<div class="card chat-card">
   <div class="chat-head"><span class="room-ico" style="background:${room.color}">${esc(room.name[0])}</span>
     <div><strong>${esc(room.name)}</strong><div class="sub">${room.members.length} anggota • ${room.members.map(id=>slotById(id)?.agentName).filter(Boolean).join(", ")}</div></div>
     <div class="spacer"></div>
     <button class="icon-btn" title="Panggilan suara agent" onclick="voiceCall()">${ICO.phone}</button>
     <button class="btn ghost small" onclick="chooseLeader('${room.id}')">${ICO.crown} Pilih Ketua</button>
     <button class="btn ghost small" onclick="roomMembers('${room.id}')">Anggota</button></div>
   <div id="chatBody">${room.messages.length||room.tasks.length?room.messages.map(m=>msgHtml(room,m)).join("")+`
     ${room.tasks.length?taskHtml(room):""}`:`
     <div class="chat-empty"><img class="chat-empty-logo" src="icon.png" alt="Logo MuseSquad" width="76" height="76">
       <strong>Ruang Tim masih kosong</strong>
       <p>Tambahkan akun Muse, lalu agent dari tiap akun bisa berdiskusi di sini, memilih ketua tim, dan menerima tugas.</p>
       <button class="btn primary" onclick="addSlot()">+ Tambah Akun Muse</button></div>`}</div>
   <div class="typing" id="typing" hidden></div>
   <div class="composer"><div class="composer-box">
     <button class="composer-plus" title="Tambah tugas" aria-label="Tambah tugas" onclick="addTask('${room.id}')">${ICO.plus}</button>
     <textarea id="composerInput" rows="1" placeholder="Pesan ke tim…"></textarea>
     <button class="send-btn" title="Kirim" aria-label="Kirim pesan" onclick="sendRoomMsg()">${ICO.send}</button>
   </div></div></div>`;
}
function msgHtml(room,m){
  if(m.type==="sys")return `<div class="sys">${esc(m.text)}</div>`;
  const s=m.slotId?slotById(m.slotId):null;
  return `<div class="msg ${m.me?"me":""}">${s?orb(s,38):`<div class="owner-ava" style="width:38px;height:38px">A</div>`}
   <div class="bubble"><span class="who">${m.me?"Kamu":esc(s?.agentName||"Agent")}</span> <span class="role">${m.me?"Pemilik":esc(s?.role||"")}${room.leaderId===m.slotId?` <span class="crown">${ICO.crown} Ketua Tim</span>`:""}</span><span class="time">${esc(m.time||"")}</span>
   <p>${esc(m.text)}</p>${m.relay?`<p style="font-size:11px;opacity:.75">↪ ${esc(m.relay)}</p>`:""}</div></div>`;
}
function taskHtml(room){
  return `<div class="taskcard"><h4>${ICO.clip} Kartu Tugas — ${room.tasks.filter(x=>x.done).length} dari ${room.tasks.length} selesai</h4>
  ${room.tasks.map(x=>`<label class="task-item ${x.done?"done":""}"><input type="checkbox" ${x.done?"checked":""} onchange="toggleTask('${room.id}','${x.id}')">
   <span style="flex:1">${esc(x.text)}</span><small style="color:var(--muted)">${esc(slotById(x.assignee)?.agentName||"")}</small>
   ${!x.done&&x.assignee?`<button class="btn small ghost" onclick="relayTask('${room.id}','${x.id}')">Kirim ke Akun</button>`:""}</label>`).join("")}</div>`;
}
function viewAgentChat(){
  const s=slotById(chatWith);if(!s){chatWith=null;return viewRooms()}
  const key="chat-"+s.id;state[key]=state[key]||[{id:uid(),type:"sys",text:"Chat pribadi dengan "+s.agentName+". Pesan tugas diteruskan ke slot akunnya."}];
  $("#view").innerHTML=head("Chat "+esc(s.agentName),esc(s.role)+" • "+esc(s.name),`<button class="btn ghost" onclick="chatWith=null;render()">← Ruang Tim</button><button class="btn primary" onclick="openSlot('${s.id}')">Buka Akunnya</button>`)+
  `<div class="card chat-card"><div id="chatBody">${state[key].map(m=>msgHtml({leaderId:null},m)).join("")}</div>
   <div class="composer"><div class="composer-box">
     <textarea id="composerInput" rows="1" placeholder="Pesan untuk ${esc(s.agentName)}…"></textarea>
     <button class="send-btn" title="Kirim" aria-label="Kirim pesan" onclick="sendAgentMsg()">${ICO.send}</button>
   </div></div></div>`;
  const b=$("#chatBody");b.scrollTop=b.scrollHeight;
  $("#composerInput").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendAgentMsg()}};
}
window.chatAgent=id=>{chatWith=id;view="room";render()};

function viewMonitor(){
  const days=["Sen","Sel","Rab","Kam","Jum","Sab","Min"],max=Math.max(...state.activity,1);
  $("#view").innerHTML=head("Monitor","Aktivitas dan sisa token tiap akun Muse.")+`
  <div class="grid c4">
    <div class="card stat"><small>Akun Aktif</small><strong>${state.slots.filter(s=>s.status==="active").length} / ${state.slots.length}</strong><small>slot terhubung</small></div>
    <div class="card stat"><small>Agent Bekerja</small><strong>${state.slots.filter(s=>s.working).length}</strong><small>sedang menjalankan tugas</small></div>
    <div class="card stat"><small>Total Sisa Token</small><strong>${fmt(state.slots.reduce((a,s)=>a+s.tokenLeft,0))}</strong><small>diperbarui manual</small></div>
    <div class="card stat"><small>Ruang Tim</small><strong>${state.rooms.length} ruang</strong><small>${state.rooms.reduce((a,r)=>a+r.tasks.filter(x=>!x.done).length,0)} tugas terbuka</small></div>
  </div>
  <div class="section card"><h3>Grafik Aktivitas 7 Hari</h3><p class="sub">${state.slots.length?"Aktivitas tercatat di MuseSquad (pesan dan tugas ruang tim).":"Belum ada aktivitas. Grafik terisi setelah kamu menambah akun dan mulai bekerja di Ruang Tim."}</p>
    <div class="chart">${state.activity.map((v,i)=>`<div class="col"><i style="height:${Math.max(4,v/max*100)}%"></i><small>${days[i]}</small></div>`).join("")}</div></div>
  <div class="section"><div class="section-head"><h2>Sisa Token per Akun</h2></div>
    ${state.slots.length?`<div class="card">${state.slots.map(s=>`<div class="agent-row">${orb(s,42)}<div class="grow"><strong>${esc(s.name)}</strong><small>${esc(s.agentName)} • ${esc(s.role)}</small>${tokenBar(s)}</div><span class="pill ${pct(s)<25?"warn":""}">${pct(s)}%</span><button class="btn small ghost" onclick="editToken('${s.id}')">Perbarui</button></div>`).join("")}</div>`:emptyBox("Belum ada akun untuk dipantau","Tambahkan slot akun Muse, lalu perbarui angka tokennya dari halaman akunmu.",`<button class="btn primary" onclick="addSlot()">+ Tambah Akun Muse</button>`)}</div>
    ${state.slots.length?`<p class="sub" style="margin-top:10px;color:var(--muted)">Catatan jujur: MuseSquad belum bisa membaca sisa token otomatis dari akun Muse. Angka di sini kamu perbarui manual dari halaman akunmu, dan ditandai ✎.</p>`:""}</div>`;
}
function viewSettings(){
  const st=state.settings;
  $("#view").innerHTML=head("Pengaturan","Tema, bahasa, dan notifikasi MuseSquad. Pengaturan dan konektor tiap akun Muse ada di dalam slot akunnya.")+`
  <div class="card">
    <div class="set-row"><div class="grow"><strong>Tema Tampilan</strong><small>Putih seperti aplikasi Muse, atau hitam.</small></div>
      <div class="seg"><button class="${st.theme==="light"?"active":""}" onclick="setTheme('light')">${ICO.sun} Putih</button><button class="${st.theme==="dark"?"active":""}" onclick="setTheme('dark')">${ICO.moon} Hitam</button></div></div>
    <div class="set-row"><div class="grow"><strong>Bahasa</strong><small>Bahasa antarmuka MuseSquad — 20 bahasa, pilihan tersimpan.</small></div>
      <select onchange="setLang(this.value)" aria-label="Language">${Object.entries(LANGS).map(([code,name])=>`<option value="${code}" ${st.lang===code?"selected":""}>${name}</option>`).join("")}</select></div>
    ${[["done","Tugas selesai","Agent menyelesaikan tugas"],["approval","Butuh persetujuan","Kartu izin menunggu keputusanmu"],["token","Token menipis","Sisa token akun hampir habis"],["session","Sesi berakhir","Akun perlu login ulang"],["message","Pesan baru","Balasan masuk di salah satu akun"]].map(([k,label,sub])=>`
    <div class="set-row"><div class="grow"><strong>Notifikasi: ${label}</strong><small>${sub}</small></div>
      <button class="switch ${st.notif[k]?"on":""}" onclick="toggleNotif('${k}')"><i></i></button></div>`).join("")}
    <div class="set-row"><div class="grow"><strong>Kode Redeem Muse</strong><small>Dimasukkan di dalam slot akun, persis seperti Muse asli.</small></div>
      <button class="btn ghost small" onclick="go('slot')">Buka Slot Akun</button></div>
    <div class="set-row"><div class="grow"><strong>${t("support")}</strong><small>GitHub — github.com/arghhub666/musesquad</small></div>
      <button class="btn ghost small" onclick="window.open('https://github.com/arghhub666/musesquad/issues','_blank')">${t("support")}</button></div>
    <div class="set-row"><div class="grow"><strong>Tentang MuseSquad</strong><small>v1.0.0 • © ARGH. Aplikasi tidak menyimpan password; sesi login tersimpan per slot di perangkat ini.</small></div></div>
  </div>`;
}
function viewNotif(){
  $("#view").innerHTML=head("Notifikasi","Pemberitahuan dari akun-akun Muse-mu.",`<button class="btn ghost" onclick="markAllRead()">Tandai Semua Dibaca</button>`)+
  `<div class="card">${state.notifications.map(n=>`<div class="notif"><div style="flex:1"><strong>${n.read?"":"● "}${esc(n.title)}</strong><div>${esc(n.body)}</div><small>${esc(n.time)}</small></div></div>`).join("")||emptyBox("Tidak ada notifikasi","Tugas selesai, persetujuan, token menipis, dan sesi berakhir akan muncul di sini.")}</div>`;
}
window.markAllRead=()=>{state.notifications.forEach(n=>n.read=true);save();render()};
window.setTheme=v=>{state.settings.theme=v;save();render()};
window.setLang=v=>{state.settings.lang=v;save();render()};
window.toggleNotif=k=>{state.settings.notif[k]=!state.settings.notif[k];save();render()};
$("#notifBtn").onclick=()=>{view="notif";render()};
$("#settingsBtn").onclick=()=>{view="settings";render()};
$("#searchInput").oninput=e=>{const q=e.target.value.toLowerCase();if(!q)return;
  const s=state.slots.find(x=>(x.name+x.agentName+x.role).toLowerCase().includes(q));
  const r=state.rooms.find(x=>x.name.toLowerCase().includes(q));
  if(r&&!s){activeRoomId=r.id;view="room";render()}else if(s){view="slot";render()}};
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}});

/* ---------- modal helpers ---------- */
function modal(html){$("#modal").innerHTML=html;$("#modalWrap").hidden=false}
function closeModal(){$("#modalWrap").hidden=true}
$("#modalWrap").onclick=e=>{if(e.target.id==="modalWrap")closeModal()};
const field=(label,inner)=>`<div class="field"><label>${label}</label>${inner}</div>`;

let avatarPick={orb:0,style:"orb",photo:null};
function avatarPickerHtml(){
  const preview={orb:avatarPick.orb,avatarStyle:avatarPick.style,avatarPhoto:avatarPick.photo,working:true,status:"active",agentName:"Agent"};
  return `<div class="field"><label>Avatar agent</label>
  <div class="avatar-picker">
    <div class="avatar-preview">${orb(preview,64)}<small>${avatarPick.photo?"Foto sendiri":"Avatar bawaan Muse"}</small></div>
    <div class="avatar-options">
      <div class="swatches">${ORBS.map((c,i)=>`<button type="button" class="swatch ${!avatarPick.photo&&avatarPick.orb===i?"selected":""}" title="Warna avatar ${i+1}" aria-label="Warna avatar ${i+1}" style="background:conic-gradient(from 30deg,${c[0]},${c[1]},${c[0]})" onclick="pickOrb(${i})"></button>`).join("")}</div>
      <div class="seg avatar-styles">${AVATAR_STYLES.map(([v,label])=>`<button type="button" class="${!avatarPick.photo&&avatarPick.style===v?"active":""}" onclick="pickAvatarStyle('${v}')">${label}</button>`).join("")}</div>
      <div class="row-actions">
        <label class="btn ghost small avatar-upload">Unggah Foto Sendiri<input type="file" accept="image/*" hidden onchange="uploadAvatar(this)"></label>
        ${avatarPick.photo?`<button type="button" class="btn ghost small" onclick="removeAvatarPhoto()">Kembali ke Avatar Bawaan</button>`:""}
      </div>
      <small class="avatar-note">Default-nya orb Muse beranimasi. Foto yang diunggah dipotong persegi dan tersimpan di perangkat ini untuk akun/agent ini.</small>
    </div>
  </div></div>`;
}
const refreshAvatarPicker=()=>{const el=$("#avatarPicker");if(el)el.innerHTML=avatarPickerHtml()};
window.pickOrb=i=>{avatarPick.orb=i;avatarPick.photo=null;refreshAvatarPicker()};
window.pickAvatarStyle=v=>{avatarPick.style=v;avatarPick.photo=null;refreshAvatarPicker()};
window.removeAvatarPhoto=()=>{avatarPick.photo=null;refreshAvatarPicker()};
window.uploadAvatar=input=>{
  const file=input.files&&input.files[0];if(!file)return;
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const side=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement("canvas");
    c.width=c.height=256;const ctx=c.getContext("2d");
    ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,256,256);
    avatarPick.photo=c.toDataURL("image/jpeg",.88);URL.revokeObjectURL(url);refreshAvatarPicker();
    toast("Foto avatar dipilih. Simpan untuk menerapkannya.")};
  img.onerror=()=>{URL.revokeObjectURL(url);toast("Foto tidak bisa dibaca. Coba gambar lain.")};
  img.src=url;
};
window.addSlot=()=>{avatarPick={orb:state.slots.length%8,style:"orb",photo:null};modal(`<h3>Tambah Akun Muse</h3>
 ${field("Nama slot",'<input id="fName" placeholder="mis. Muse Utama">')}
 ${field("Nama agent",'<input id="fAgent" placeholder="mis. Felix">')}
 ${field("Jabatan",'<input id="fRole" placeholder="mis. Produser Video">')}
 <div id="avatarPicker">${avatarPickerHtml()}</div>
 ${field("Email akun (opsional, hanya label)",'<input id="fEmail" placeholder="nama@email.com">')}
 <p class="sub" style="color:var(--muted)">Setelah dibuat, buka slotnya dan login akun Muse di dalamnya. Password tidak disimpan MuseSquad.</p>
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveSlot()">Buat Slot</button></div>`)};
window.saveSlot=()=>{const name=$("#fName").value.trim()||"Akun Muse "+(state.slots.length+1);
  const s={id:uid(),name,email:$("#fEmail").value.trim(),role:$("#fRole").value.trim()||"Agent",orb:avatarPick.orb,avatarStyle:avatarPick.style,avatarPhoto:avatarPick.photo,status:"login",tokenLeft:0,tokenTotal:0,tokenManual:true,lastOpened:Date.now(),agentName:$("#fAgent").value.trim()||name,task:"Baru ditambahkan",working:false};
  state.slots.push(s);state.rooms[0]?.members.push(s.id);save();closeModal();view="slot";render();toast("Slot "+name+" dibuat. Buka untuk login akun Muse.")};
window.editSlot=id=>{const s=slotById(id);avatarPick={orb:s.orb||0,style:s.avatarStyle||"orb",photo:s.avatarPhoto||null};modal(`<h3>Ubah Slot</h3>
 ${field("Nama slot",`<input id="fName" value="${esc(s.name)}">`)}${field("Nama agent",`<input id="fAgent" value="${esc(s.agentName)}">`)}
 ${field("Jabatan",`<input id="fRole" value="${esc(s.role)}">`)}
 <div id="avatarPicker">${avatarPickerHtml()}</div>
 ${field("Status",`<select id="fStatus"><option value="active" ${s.status==="active"?"selected":""}>Aktif</option><option value="login" ${s.status==="login"?"selected":""}>Perlu Login</option><option value="off" ${s.status==="off"?"selected":""}>Tidak Aktif</option></select>`)}
 <div class="modal-actions"><button class="btn danger" onclick="deleteSlot('${id}')">Hapus Slot</button><span style="flex:1"></span><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveEditSlot('${id}')">Simpan</button></div>`)};
window.saveEditSlot=id=>{const s=slotById(id);s.name=$("#fName").value.trim()||s.name;s.agentName=$("#fAgent").value.trim()||s.agentName;s.role=$("#fRole").value.trim()||s.role;s.status=$("#fStatus").value;s.orb=avatarPick.orb;s.avatarStyle=avatarPick.style;s.avatarPhoto=avatarPick.photo;save();closeModal();render();toast("Slot dan avatar "+s.agentName+" tersimpan.")};
window.deleteSlot=id=>{state.slots=state.slots.filter(s=>s.id!==id);state.rooms.forEach(r=>r.members=r.members.filter(m=>m!==id));state.spaces=state.spaces.filter(x=>x.slotId!==id);save();closeModal();render();toast("Slot dihapus dari MuseSquad. Akun Muse-nya sendiri tidak terpengaruh.")};
window.editToken=id=>{const s=slotById(id);modal(`<h3>Sisa Token — ${esc(s.name)}</h3>
 <p class="sub" style="color:var(--muted);margin-bottom:12px">Lihat angka aslinya di halaman akun Muse-mu, lalu masukkan di sini. MuseSquad menandainya sebagai data manual (✎).</p>
 ${field("Sisa token",`<input id="fLeft" type="number" min="0" value="${s.tokenLeft}">`)}
 ${field("Total token",`<input id="fTotal" type="number" min="0" value="${s.tokenTotal}">`)}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveToken('${id}')">Simpan</button></div>`)};
window.saveToken=id=>{const s=slotById(id);s.tokenLeft=+$("#fLeft").value||0;s.tokenTotal=+$("#fTotal").value||0;s.tokenManual=true;save();closeModal();render();
  if(pct(s)<25&&s.tokenTotal)notify("token","Token menipis",s.name+" tersisa "+fmt(s.tokenLeft)+" token.")};
window.addSpace=()=>{if(!state.slots.length)return toast("Tambahkan slot akun dulu.");
  modal(`<h3>Catat Space</h3>${field("Nama Space",'<input id="fName" placeholder="mis. ARGH CREW">')}
  ${field("Milik akun",`<select id="fSlot">${state.slots.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>`)}
  <p class="sub" style="color:var(--muted)">Space aslinya hidup di dalam akun Muse pemiliknya; MuseSquad mencatat dan membukakan slotnya.</p>
  <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveSpace()">Simpan</button></div>`)};
window.saveSpace=()=>{state.spaces.push({id:uid(),name:$("#fName").value.trim()||"Space Baru",slotId:$("#fSlot").value});save();closeModal();render()};
window.addRoom=()=>modal(`<h3>Buat Ruang Tim</h3>${field("Nama ruang",'<input id="fName" placeholder="mis. Ruang Video">')}
 ${field("Keterangan",'<input id="fDesc" placeholder="mis. Proyek video fakta Islam">')}
 ${field("Anggota agent",`<div class="checks">${state.slots.map(s=>`<label><input type="checkbox" class="fMember" value="${s.id}" checked> ${esc(s.agentName)} — ${esc(s.role)}</label>`).join("")||"Belum ada slot akun."}</div>`)}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveRoom()">Buat Ruang</button></div>`);
window.saveRoom=()=>{const members=$$(".fMember").filter(c=>c.checked).map(c=>c.value);
  const r={id:uid(),name:$("#fName").value.trim()||"Ruang Baru",desc:$("#fDesc").value.trim(),color:ORBS[state.rooms.length%8][0],members,leaderId:null,
   messages:[{id:uid(),type:"sys",text:"Ruang dibuat. Diskusikan siapa ketua timnya, lalu kamu yang memutuskan."}],tasks:[]};
  state.rooms.push(r);activeRoomId=r.id;save();closeModal();view="room";render()};
window.roomMembers=id=>{const r=roomById(id);modal(`<h3>Anggota ${esc(r.name)}</h3>
 ${field("Pilih agent",`<div class="checks">${state.slots.map(s=>`<label><input type="checkbox" class="fMember" value="${s.id}" ${r.members.includes(s.id)?"checked":""}> ${esc(s.agentName)} — ${esc(s.role)}</label>`).join("")}</div>`)}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveMembers('${id}')">Simpan</button></div>`)};
window.saveMembers=id=>{roomById(id).members=$$(".fMember").filter(c=>c.checked).map(c=>c.value);save();closeModal();render()};
window.chooseLeader=id=>{const r=roomById(id);
  if(!r.members.length)return toast("Tambahkan akun Muse dan undang agent ke ruang ini dulu.");
  modal(`<h3>Pilih Ketua Tim</h3>
  <p class="sub" style="color:var(--muted);line-height:1.6;margin-bottom:14px">Bicarakan dulu di ruang obrolan siapa yang paling cocok memimpin. Setelah itu kamu memilih langsung di sini — keputusan ada di tanganmu.</p>
  ${r.members.map(m=>{const s=slotById(m);if(!s)return"";return `<div class="leader-row">${orb(s,44)}
    <div class="grow"><strong>${esc(s.agentName)} ${r.leaderId===s.id?`<span class="crown">${ICO.crown} Ketua saat ini</span>`:""}</strong><small>${esc(s.role)} • ${esc(s.name)}</small></div>
    <button class="btn ${r.leaderId===s.id?"ghost":"primary"} small" onclick="setLeader('${r.id}','${s.id}')">${r.leaderId===s.id?"Ketua Tim":"Jadikan Ketua"}</button></div>`}).join("")}
  <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Tutup</button></div>`)};
window.setLeader=(roomId,slotId)=>{const r=roomById(roomId);r.leaderId=slotId;
  const s=slotById(slotId);r.messages.push({id:uid(),type:"sys",text:s.agentName+" ditetapkan sebagai Ketua Tim "+r.name+"."});
  r.messages.push({id:uid(),slotId,text:"Terima kasih atas kepercayaannya. Saya akan koordinasikan tugas tim dan pantau progresnya.",time:nowT()});
  save();closeModal();render();notify("done","Ketua tim terpilih",s.agentName+" menjadi ketua "+r.name+".")};
window.addTask=id=>{const r=roomById(id);modal(`<h3>Tambah Tugas</h3>${field("Tugas",'<input id="fTask" placeholder="mis. Buat video episode berikutnya">')}
 ${field("Untuk agent",`<select id="fAssignee">${r.members.map(m=>`<option value="${m}">${esc(slotById(m)?.agentName||"")}</option>`).join("")}</select>`)}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Batal</button><button class="btn primary" onclick="saveTask('${id}')">Tambah</button></div>`)};
window.saveTask=id=>{roomById(id).tasks.push({id:uid(),text:$("#fTask").value.trim()||"Tugas baru",done:false,assignee:$("#fAssignee").value});save();closeModal();render()};
window.toggleTask=(roomId,taskId)=>{const x=roomById(roomId).tasks.find(y=>y.id===taskId);x.done=!x.done;save();render();
  if(x.done)notify("done","Tugas selesai",x.text)};
window.voiceCall=()=>toast("Panggilan suara agent belum aktif di v1.0.0 — gunakan obrolan teks Ruang Tim dulu.");

/* ---------- relay ---------- */
async function relayToSlot(slot,text){
  try{await navigator.clipboard.writeText(text)}catch(e){}
  toast("Tugas disalin. Slot "+slot.name+" dibuka — tempel (Ctrl+V) dan kirim di chat Muse-nya.");
  openSlot(slot.id);
}
window.relayTask=(roomId,taskId)=>{const r=roomById(roomId),x=r.tasks.find(y=>y.id===taskId),s=slotById(x.assignee);
  if(!s)return;const leader=slotById(r.leaderId);
  relayToSlot(s,`[Tugas dari ${r.name}${leader?", ketua tim "+leader.agentName:""}] ${x.text}\nLaporkan hasilnya kembali ke Ruang Tim MuseSquad.`)};
window.sendRoomMsg=()=>{
  const room=roomById(activeRoomId),input=$("#composerInput"),text=input.value.trim();if(!text||!room)return;
  room.messages.push({id:uid(),me:true,text,time:nowT()});
  state.activity[6]++;save();render();
  const mentioned=room.members.map(slotById).filter(s=>s&&text.toLowerCase().includes("@"+s.agentName.toLowerCase().replace(/\s/g,""))||s&&text.toLowerCase().includes("@"+s.agentName.toLowerCase()));
  const targets=mentioned.length?mentioned:(room.leaderId?[slotById(room.leaderId)].filter(Boolean):[]);
  if(targets.length){
    const s=targets[0];s.working=true;s.task=text.slice(0,60);save();
    const typing=$("#typing");if(typing){typing.hidden=false;typing.textContent=s.agentName+" sedang bekerja..."}
    room.messages.push({id:uid(),slotId:s.id,text:"Siap, tugas diterima. Saya kerjakan di akun saya, hasilnya saya laporkan di sini.",time:nowT(),
      relay:"MuseSquad menyalin tugas ini — buka slot "+s.name+" dan tempel untuk menjalankannya di Muse asli."});
    save();setTimeout(()=>{render();relayToSlot(s,text)},900);
  }
};
window.sendAgentMsg=()=>{
  const s=slotById(chatWith),input=$("#composerInput"),text=input.value.trim();if(!text||!s)return;
  const key="chat-"+s.id;state[key].push({id:uid(),me:true,text,time:nowT()});
  state[key].push({id:uid(),slotId:s.id,text:"Siap, saya terima tugasnya. Buka slot akun saya dan tempel tugasnya agar saya kerjakan di Muse asli.",time:nowT()});
  s.working=true;s.task=text.slice(0,60);save();render();setTimeout(()=>relayToSlot(s,text),900);
};

/* ---------- slot overlay ---------- */
window.openSlot=id=>{
  const s=slotById(id);if(!s)return;openSlotId=id;s.lastOpened=Date.now();save();
  $("#slotName").textContent=s.name;$("#slotSub").textContent=s.agentName+" • "+s.role;
  $("#slotOrb").innerHTML=orb(s,40);
  $("#slotOverlay").hidden=false;
  const body=$("#slotBody");
  if(window.MuseSquadAndroid){
    body.innerHTML=`<div class="slot-fallback"><p>Membuka ${esc(s.name)} di slot Android...</p></div>`;
    window.MuseSquadAndroid.openSlot(s.id,s.name);
  }else if(isElectron){
    body.innerHTML=`<webview id="slotWebview" src="https://muse.ai" partition="persist:musesquad-${s.id}" allowpopups></webview>`;
    const wv=$("#slotWebview");
    wv.addEventListener("did-finish-load",()=>{if(s.status!=="active"){s.status="active";save();renderChrome()}});
  }else{
    body.innerHTML=`<div class="slot-fallback"><h2 style="margin-bottom:10px">Buka ${esc(s.name)} di muse.ai</h2>
     <p style="line-height:1.6">Di browser, tiap akun Muse dibuka di tab terpisah agar sesinya tidak tercampur. Di aplikasi Windows dan Android MuseSquad, akun ini terbuka langsung di dalam slot dengan sesi tersendiri.</p>
     <p style="margin:18px 0"><button class="btn primary" onclick="window.open('https://muse.ai','musesquad-${s.id}')">Buka muse.ai untuk ${esc(s.name)}</button></p>
     <p style="color:#888;font-size:13px">Login, pengaturan, konektor, Spaces, dan kode redeem ada di dalam akun tersebut.</p></div>`;
  }
};
$("#slotBack").onclick=()=>{$("#slotOverlay").hidden=true;$("#slotBody").innerHTML="";render()};
$("#slotReload").onclick=()=>{const wv=$("#slotWebview");if(wv)wv.reload();else if(openSlotId)openSlot(openSlotId)};
$("#slotExternal").onclick=()=>window.open("https://muse.ai","_blank");
window.closeModal=closeModal;
render();
setTimeout(()=>{const sp=$("#splash");if(sp){sp.classList.add("done");setTimeout(()=>sp.remove(),550)}},950);
