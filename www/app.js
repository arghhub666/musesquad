"use strict";
/* MuseSquad v1.0.0 — © ARGH. Multi akun Muse dalam satu aplikasi. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const fmt=n=>n==null?"—":Number(n).toLocaleString((typeof state!=="undefined"&&state.settings.lang==="id")?"id-ID":"en-US");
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
id:{support:"Bantuan & Masukan",tagline:"Multi Akun Muse",todayUse:"Pemakaian Hari Ini",searchPh:"Cari akun atau ruang…",owner:"Pemilik",back:"Kembali",reload:"Muat Ulang",openBrowser:"Buka di Browser",slotNote:"Login, pengaturan, konektor, dan kode redeem Muse ada di dalam akun ini, persis seperti Muse asli. MuseSquad tidak menyimpan password.",home:"Beranda",slot:"Slot",room:"Ruang Tim",monitor:"Monitor",settings:"Pengaturan"},
en:{support:"Help & Feedback",tagline:"Multiple Muse Accounts",todayUse:"Today's Usage",searchPh:"Search accounts or rooms…",owner:"Owner",back:"Back",reload:"Reload",openBrowser:"Open in Browser",slotNote:"Sign-in, settings, connectors, and Muse redeem codes live inside this account, exactly like the real Muse. MuseSquad never stores passwords.",home:"Home",slot:"Slots",room:"Team Room",monitor:"Monitor",settings:"Settings"}};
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

Object.assign(I18N.id,{tokensLeft:"Sisa Token",active:"Aktif",signInNeeded:"Perlu Login",inactive:"Tidak Aktif",noAccounts:"Belum ada akun",members:"anggota",teamLeader:"Ketua Tim",workingNow:"Sedang bekerja",noMembers:"Belum ada anggota.",tokensPerAccount:"Sisa Token per Akun",tokensPerAccountSub:"Pantau sisa token tiap akun Muse.",welcomeTitle:"Selamat datang di MuseSquad",welcomeLead:"Kelola semua akun Muse kamu dari satu tempat. Tambahkan akun pertamamu untuk memulai.",welcomePoint1Title:"Sesi terpisah per slot",welcomePoint1:"Tiap akun Muse login di slotnya sendiri, persis seperti di muse.ai.",welcomePoint2Title:"Ruang Tim antar akun",welcomePoint2:"Agent dari tiap akun berdiskusi, memilih ketua tim, dan menerima tugas.",welcomePoint3Title:"Monitor token",welcomePoint3:"Pantau sisa token tiap akun dari satu layar.",welcomeNote:"MuseSquad tidak menyimpan password. Sesi login tersimpan per slot di perangkat ini, dan pengaturan serta konektor tiap akun tetap milik Muse aslinya.",addFirstAccount:"Tambah Akun Muse Pertama",addFirstSub:"Beri nama slot dan agent-nya. Setelah slot dibuat, buka slotnya untuk login akun Muse di dalamnya.",slotName:"Nama slot",slotNamePh:"Nama untuk slot akun ini",agentName:"Nama agent",agentNamePh:"Nama agent untuk akun ini",jobTitle:"Jabatan",jobTitlePh:"Jabatan agent",emailLabel:"Email akun (opsional, hanya label)",emailPh:"Alamat email akun",createFirstSlot:"Buat Slot Pertama",viewHomeFirst:"Lihat Beranda Dulu",homeSub:"Kelola semua akun Muse kamu.",addAccount:"+ Tambah Akun",activeAccounts:"Akun Aktif",allConnected:"● Semua terhubung",totalTokensLeft:"Total Sisa Token",remaining:"tersisa",noTokenData:"Belum ada data token",agentsWorking:"Agent Bekerja",agent:"agent",addAccountToStart:"Tambahkan akun untuk memulai",spaces:"Spaces",space:"Space",noSpacesRecorded:"Belum ada Space tercatat",lastOpened:"Terakhir Dibuka",viewAll:"Lihat Semua",continue:"Lanjutkan →",workingAgents:"Agent Sedang Bekerja",working:"Bekerja",noAgents:"Belum ada agent",noAgentsSub:"Tambahkan slot akun Muse pertamamu, lalu beri nama agent dan jabatannya.",addClaudeAccount:"+ Tambah Akun Muse",spacesAllAccounts:"Spaces dari Semua Akun",addSpace:"+ Tambah Space",ownedBy:"Milik",deletedAccount:"akun terhapus",openFromOwnerSlot:"buka dari dalam slot akunnya",open:"Buka",noSpaces:"Belum ada Space",noSpacesSub:"Catat Space dari akun-akunmu di sini, lalu buka langsung ke slot pemiliknya.",slotsTitle:"Slot Akun Muse",slotsSub:"Tiap slot login akun Muse sendiri, sesi terpisah, tanpa password tersimpan.",openClaude:"Buka Muse",updateTokens:"Perbarui Token",edit:"Ubah",chatAgent:"Chat Agent",noSlots:"Belum ada slot akun",noSlotsSub:"Tambahkan akun Muse pertamamu. Kamu akan login di dalam slot itu, persis seperti di muse.ai.",roomSub:"Obrolan agent antar akun Muse. Tugas diteruskan MuseSquad ke akun tujuan.",createRoom:"+ Buat Ruang",leader:"Ketua",noRooms:"Belum ada ruang",noRoomsSub:"Buat Ruang Tim pertamamu.",membersBtn:"Anggota",roomEmptyTitle:"Ruang Tim masih kosong",roomEmptySub:"Tambahkan akun Muse, lalu agent dari tiap akun bisa berdiskusi di sini, memilih ketua tim, dan menerima tugas.",addTask:"Tambah tugas",messageTeam:"Pesan ke tim…",send:"Kirim",sendMessage:"Kirim pesan",monitorSub:"Aktivitas dan sisa token tiap akun Muse.",connectedSlots:"slot terhubung",runningTasks:"sedang menjalankan tugas",acrossAccounts:"dari semua akun",rooms:"ruang",openTasks:"tugas terbuka",activityChart:"Grafik Aktivitas 7 Hari",activityRecorded:"Aktivitas tercatat di MuseSquad (pesan dan tugas ruang tim).",noActivity:"Belum ada aktivitas. Grafik terisi setelah kamu menambah akun dan mulai bekerja di Ruang Tim.",update:"Perbarui",noAccountsToMonitor:"Belum ada akun untuk dipantau",noAccountsToMonitorSub:"Tambahkan slot akun Muse, lalu perbarui angka tokennya dari halaman akunmu.",settingsSub:"Tema, bahasa, dan notifikasi MuseSquad. Pengaturan dan konektor tiap akun Muse ada di dalam slot akunnya.",appearance:"Tema Tampilan",appearanceSub:"Putih seperti aplikasi Muse, atau hitam.",light:"Putih",dark:"Hitam",language:"Bahasa",languageSub:"Bahasa antarmuka MuseSquad — 20 bahasa, pilihan tersimpan.",notification:"Notifikasi",notifDone:"Tugas selesai",notifDoneSub:"Agent menyelesaikan tugas",notifApproval:"Butuh persetujuan",notifApprovalSub:"Kartu izin menunggu keputusanmu",notifToken:"Token menipis",notifTokenSub:"Sisa token akun hampir habis",notifSession:"Sesi berakhir",notifSessionSub:"Akun perlu login ulang",notifMessage:"Pesan baru",notifMessageSub:"Balasan masuk di salah satu akun",redeem:"Kode Redeem Muse",redeemSub:"Dimasukkan di dalam slot akun, persis seperti Muse asli.",openAccountSlot:"Buka Slot Akun",about:"Tentang MuseSquad",aboutSub:"v1.0.0 • © ARGH. Aplikasi tidak menyimpan password; sesi login tersimpan per slot di perangkat ini.",agentAvatar:"Avatar agent",ownPhoto:"Foto sendiri",builtInAvatar:"Avatar bawaan Muse",avatarColour:"Warna avatar",uploadPhoto:"Unggah Foto Sendiri",useBuiltInAvatar:"Kembali ke Avatar Bawaan",avatarNote:"Default-nya orb Muse beranimasi. Foto yang diunggah dipotong persegi dan tersimpan di perangkat ini untuk akun/agent ini.",avatarOrb:"Orb Muse",avatarRing:"Cincin",avatarGradient:"Gradien",avatarPrisma:"Prisma",days:["Sen","Sel","Rab","Kam","Jum","Sab","Min"]});
Object.assign(I18N.en,{tokensLeft:"Tokens Left",active:"Active",signInNeeded:"Sign-in Needed",inactive:"Inactive",noAccounts:"No accounts yet",members:"members",teamLeader:"Team Leader",workingNow:"Working",noMembers:"No members yet.",tokensPerAccount:"Tokens Left per Account",tokensPerAccountSub:"Track the remaining tokens for each Muse account.",welcomeTitle:"Welcome to MuseSquad",welcomeLead:"Manage all your Muse accounts from one place. Add your first account to get started.",welcomePoint1Title:"Separate session per slot",welcomePoint1:"Each Muse account signs in within its own slot, just like on muse.ai.",welcomePoint2Title:"Team Room across accounts",welcomePoint2:"Agents from each account discuss work, choose a team leader, and receive tasks.",welcomePoint3Title:"Token monitor",welcomePoint3:"Track every account's remaining tokens from one screen.",welcomeNote:"MuseSquad never stores passwords. Sign-in sessions are kept separately per slot on this device, and each account's settings and connectors remain part of the real Muse.",addFirstAccount:"Add Your First Muse Account",addFirstSub:"Name the slot and its agent. Once the slot is created, open it to sign in to the Muse account inside.",slotName:"Slot name",slotNamePh:"Name for this account slot",agentName:"Agent name",agentNamePh:"Name for this account's agent",jobTitle:"Job title",jobTitlePh:"Agent job title",emailLabel:"Account email (optional, label only)",emailPh:"Account email address",createFirstSlot:"Create First Slot",viewHomeFirst:"View Home First",homeSub:"Manage all your Muse accounts.",addAccount:"+ Add Account",activeAccounts:"Active Accounts",allConnected:"● All connected",totalTokensLeft:"Total Tokens Left",remaining:"remaining",noTokenData:"No token data yet",agentsWorking:"Agents Working",agent:"agents",addAccountToStart:"Add an account to get started",spaces:"Spaces",space:"Spaces",noSpacesRecorded:"No Spaces recorded yet",lastOpened:"Last Opened",viewAll:"View All",continue:"Continue →",workingAgents:"Agents at Work",working:"Working",noAgents:"No agents yet",noAgentsSub:"Add your first Muse account slot, then give its agent a name and job title.",addClaudeAccount:"+ Add Muse Account",spacesAllAccounts:"Spaces from All Accounts",addSpace:"+ Add Space",ownedBy:"Owned by",deletedAccount:"deleted account",openFromOwnerSlot:"open it from the owning account slot",open:"Open",noSpaces:"No Spaces yet",noSpacesSub:"Record Spaces from your accounts here, then open them directly in the owning slot.",slotsTitle:"Muse Account Slots",slotsSub:"Each slot signs in to its own Muse account with a separate session and no stored password.",openClaude:"Open Muse",updateTokens:"Update Tokens",edit:"Edit",chatAgent:"Chat with Agent",noSlots:"No account slots yet",noSlotsSub:"Add your first Muse account. You will sign in inside that slot, just like on muse.ai.",roomSub:"Agent chat across Muse accounts. MuseSquad relays tasks to the destination account.",createRoom:"+ Create Room",leader:"Leader",noRooms:"No rooms yet",noRoomsSub:"Create your first Team Room.",membersBtn:"Members",roomEmptyTitle:"Your Team Room is empty",roomEmptySub:"Add a Muse account, and the agent from each account can discuss work here, choose a team leader, and receive tasks.",addTask:"Add task",messageTeam:"Message the team…",send:"Send",sendMessage:"Send message",monitorSub:"Activity and remaining tokens for each Muse account.",connectedSlots:"connected slots",runningTasks:"currently running tasks",acrossAccounts:"across all accounts",rooms:"rooms",openTasks:"open tasks",activityChart:"7-Day Activity",activityRecorded:"Activity recorded in MuseSquad (Team Room messages and tasks).",noActivity:"No activity yet. This chart fills in after you add an account and start working in the Team Room.",update:"Update",noAccountsToMonitor:"No accounts to monitor yet",noAccountsToMonitorSub:"Add a Muse account slot, then update its token figures from your account page.",settingsSub:"MuseSquad theme, language, and notifications. Each Muse account's settings and connectors live inside its slot.",appearance:"Appearance",appearanceSub:"White like the Muse app, or black.",light:"Light",dark:"Dark",language:"Language",languageSub:"MuseSquad interface language — 20 languages, saved automatically.",notification:"Notification",notifDone:"Task finished",notifDoneSub:"An agent completes a task",notifApproval:"Approval needed",notifApprovalSub:"A permission card is waiting for your decision",notifToken:"Tokens running low",notifTokenSub:"An account's remaining tokens are nearly exhausted",notifSession:"Session expired",notifSessionSub:"An account needs to sign in again",notifMessage:"New message",notifMessageSub:"A reply arrives in one of your accounts",redeem:"Muse Redeem Code",redeemSub:"Enter it inside the account slot, just like in the real Muse.",openAccountSlot:"Open Account Slot",about:"About MuseSquad",aboutSub:"v1.0.0 • © ARGH. The app never stores passwords; sign-in sessions are kept separately per slot on this device.",agentAvatar:"Agent avatar",ownPhoto:"Your photo",builtInAvatar:"Built-in Muse avatar",avatarColour:"Avatar colour",uploadPhoto:"Upload Your Photo",useBuiltInAvatar:"Use Built-in Avatar",avatarNote:"The animated Muse orb is the default. Uploaded photos are cropped square and stored on this device for this account and agent.",avatarOrb:"Muse Orb",avatarRing:"Ring",avatarGradient:"Gradient",avatarPrisma:"Prisma",days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]});


Object.assign(I18N.id,{roomUnit:"ruang",you:"Kamu",taskCard:"Kartu Tugas",of:"dari",completed:"selesai",sendToAccount:"Kirim ke Akun",privateChatWith:"Chat pribadi dengan",privateChatSub:"Pesan tugas diteruskan ke slot akunnya.",openAccount:"Buka Akunnya",messageFor:"Pesan untuk",notifications:"Notifikasi",notificationsSub:"Pemberitahuan dari akun-akun Muse-mu.",markAllRead:"Tandai Semua Dibaca",noNotifications:"Tidak ada notifikasi",noNotificationsSub:"Tugas selesai, persetujuan, token menipis, dan sesi berakhir akan muncul di sini.",photoSelected:"Foto avatar dipilih. Simpan untuk menerapkannya.",photoUnreadable:"Foto tidak bisa dibaca. Coba gambar lain.",addAccountTitle:"Tambah Akun Muse",addAccountNote:"Setelah dibuat, buka slotnya dan login akun Muse di dalamnya. Password tidak disimpan MuseSquad.",cancel:"Batal",createSlot:"Buat Slot",claudeAccount:"Akun Muse",justAdded:"Baru ditambahkan",slotCreated:"dibuat. Buka untuk login akun Muse.",editSlot:"Ubah Slot",status:"Status",deleteSlot:"Hapus Slot",save:"Simpan",slotSaved:"tersimpan.",slotDeleted:"Slot dihapus dari MuseSquad. Akun Muse-nya sendiri tidak terpengaruh.",tokensLeftTitle:"Sisa Token",tokenModalSub:"Masukkan angka token terbaru dari halaman akun Muse-mu agar Monitor selalu akurat.",remainingTokens:"Sisa token",remainingTokensPh:"Jumlah sisa token",totalTokens:"Total token",totalTokensPh:"Jumlah total token",tokensLow:"Token menipis",tokensRemaining:"tersisa",addSlotFirst:"Tambahkan slot akun dulu.",recordSpace:"Catat Space",spaceName:"Nama Space",ownedByAccount:"Milik akun",spaceNote:"Space aslinya hidup di dalam akun Muse pemiliknya; MuseSquad mencatat dan membukakan slotnya.",newSpace:"Space Baru",choose:"Pilih",noSlotsAddFirst:"Belum ada slot akun. Tambahkan akun Muse terlebih dahulu.",createTeamRoom:"Buat Ruang Tim",roomName:"Nama ruang",roomNamePh:"Nama ruang tim",description:"Keterangan",descriptionPh:"Keterangan ruang (opsional)",agentMembers:"Anggota agent",newRoom:"Ruang Baru",roomCreated:"Ruang dibuat. Diskusikan siapa ketua timnya, lalu kamu yang memutuskan.",membersOf:"Anggota",chooseAgents:"Pilih agent",addAndInviteFirst:"Tambahkan akun Muse dan undang agent ke ruang ini dulu.",chooseTeamLeader:"Pilih Ketua Tim",chooseLeaderSub:"Bicarakan dulu di ruang obrolan siapa yang paling cocok memimpin. Setelah itu kamu memilih langsung di sini — keputusan ada di tanganmu.",currentLeader:"Ketua saat ini",makeLeader:"Jadikan Ketua",close:"Tutup",appointedLeader:"ditetapkan sebagai Ketua Tim",leaderThanks:"Terima kasih atas kepercayaannya. Saya akan koordinasikan tugas tim dan pantau progresnya.",leaderChosen:"Ketua tim terpilih",becameLeader:"menjadi ketua",addTaskTitle:"Tambah Tugas",task:"Tugas",taskTitlePh:"Judul tugas",forAgent:"Untuk agent",add:"Tambah",newTask:"Tugas baru",taskFinished:"Tugas selesai",taskCopied:"Tugas disalin. Slot",slotOpenedPaste:"dibuka — tempel (Ctrl+V) dan kirim di chat Muse-nya.",taskFrom:"Tugas dari",teamLeaderLower:"ketua tim",reportBack:"Laporkan hasilnya kembali ke Ruang Tim MuseSquad.",workingEllipsis:"sedang bekerja...",taskAccepted:"Siap, tugas diterima. Saya kerjakan di akun saya, hasilnya saya laporkan di sini.",relayNote:"MuseSquad menyalin tugas ini — buka slot",relayNote2:"dan tempel untuk menjalankannya di Muse asli.",agentAccepted:"Siap, saya terima tugasnya. Buka slot akun saya dan tempel tugasnya agar saya kerjakan di Muse asli.",openingAndroid:"Membuka",inAndroidSlot:"di slot Android...",openOnMuse:"Buka",browserSlotNote:"Di browser, tiap akun Muse dibuka di tab terpisah agar sesinya tidak tercampur. Di aplikasi Windows dan Android MuseSquad, akun ini terbuka langsung di dalam slot dengan sesi tersendiri.",openMuseFor:"Buka muse.ai untuk",slotContentsNote:"Login, pengaturan, konektor, Spaces, dan kode redeem ada di dalam akun tersebut."});
Object.assign(I18N.en,{roomUnit:"room",you:"You",taskCard:"Task Card",of:"of",completed:"completed",sendToAccount:"Send to Account",privateChatWith:"Private chat with",privateChatSub:"Task messages are relayed to the account slot.",openAccount:"Open Account",messageFor:"Message for",notifications:"Notifications",notificationsSub:"Updates from your Muse accounts.",markAllRead:"Mark All as Read",noNotifications:"No notifications",noNotificationsSub:"Finished tasks, approvals, low tokens, and expired sessions will appear here.",photoSelected:"Avatar photo selected. Save to apply it.",photoUnreadable:"That photo could not be read. Try another image.",addAccountTitle:"Add Muse Account",addAccountNote:"Once created, open the slot and sign in to the Muse account inside. MuseSquad never stores passwords.",cancel:"Cancel",createSlot:"Create Slot",claudeAccount:"Muse Account",justAdded:"Just added",slotCreated:"created. Open it to sign in to the Muse account.",editSlot:"Edit Slot",status:"Status",deleteSlot:"Delete Slot",save:"Save",slotSaved:"saved.",slotDeleted:"Slot removed from MuseSquad. The Muse account itself is unaffected.",tokensLeftTitle:"Tokens Left",tokenModalSub:"Enter the latest token figures from your Muse account page so Monitor stays accurate.",remainingTokens:"Remaining tokens",remainingTokensPh:"Number of remaining tokens",totalTokens:"Total tokens",totalTokensPh:"Total number of tokens",tokensLow:"Tokens running low",tokensRemaining:"has",addSlotFirst:"Add an account slot first.",recordSpace:"Record Space",spaceName:"Space name",ownedByAccount:"Owned by account",spaceNote:"The real Space lives inside its owner's Muse account; MuseSquad records it and opens that slot.",newSpace:"New Space",choose:"Select",noSlotsAddFirst:"No account slots yet. Add a Muse account first.",createTeamRoom:"Create Team Room",roomName:"Room name",roomNamePh:"Team Room name",description:"Description",descriptionPh:"Room description (optional)",agentMembers:"Agent members",newRoom:"New Room",roomCreated:"Room created. Discuss who should lead the team, then make the decision yourself.",membersOf:"Members of",chooseAgents:"Choose agents",addAndInviteFirst:"Add a Muse account and invite its agent to this room first.",chooseTeamLeader:"Choose Team Leader",chooseLeaderSub:"Discuss in the chat who is best suited to lead. Then choose directly here — the decision is yours.",currentLeader:"Current leader",makeLeader:"Make Leader",close:"Close",appointedLeader:"has been appointed Team Leader of",leaderThanks:"Thank you for your trust. I will coordinate the team's tasks and track progress.",leaderChosen:"Team leader chosen",becameLeader:"is now leading",addTaskTitle:"Add Task",task:"Task",taskTitlePh:"Task title",forAgent:"For agent",add:"Add",newTask:"New task",taskFinished:"Task finished",taskCopied:"Task copied. Slot",slotOpenedPaste:"is open — paste (Ctrl+V) and send it in that Muse chat.",taskFrom:"Task from",teamLeaderLower:"team leader",reportBack:"Report the result back to the MuseSquad Team Room.",workingEllipsis:"is working...",taskAccepted:"Got it — task received. I will work on it in my account and report the result here.",relayNote:"MuseSquad copies this task — open the",relayNote2:"slot and paste it to run it in the real Muse.",agentAccepted:"Got it. Open my account slot and paste the task so I can work on it in the real Muse.",openingAndroid:"Opening",inAndroidSlot:"in the Android slot...",openOnMuse:"Open",browserSlotNote:"In a browser, each Muse account opens in a separate tab so sessions never mix. In the MuseSquad Windows and Android apps, this account opens directly inside its slot with its own session.",openMuseFor:"Open muse.ai for",slotContentsNote:"Sign-in, settings, connectors, Spaces, and redeem codes live inside that account."});

const t=k=>(I18N[state.settings.lang]||{})[k]||I18N.en[k]||I18N.id[k]||k;

function emptyState(settings){
  const lang=(settings&&settings.lang)||"en";
  return {settings:settings||{theme:"light",lang:"en",notif:{done:true,approval:true,token:true,session:true,message:true}},
  slots:[],spaces:[],
  rooms:[{id:"room-main",name:lang==="id"?"Ruang Tim":"Team Room",desc:lang==="id"?"Diskusi dan bagi tugas antar akun":"Discussion and task sharing across accounts",color:"#6c5ce7",members:[],leaderId:null,messages:[],tasks:[]}],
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
const AVATAR_STYLES=[["orb","avatarOrb"],["ring","avatarRing"],["duo","avatarGradient"],["prisma","avatarPrisma"]];
function orbBg(s){const[a,b]=ORBS[(s.orb||0)%8];
  if(s.avatarStyle==="ring")return `radial-gradient(circle,var(--panel) 0 48%,transparent 50%),conic-gradient(from 30deg,${a},${b},${a})`;
  if(s.avatarStyle==="duo")return `linear-gradient(135deg,${a},${b})`;
  if(s.avatarStyle==="prisma")return `conic-gradient(from 30deg,${a},${b},#ff7ab6,#ffb35c,${a})`;
  return `conic-gradient(from 30deg,${a},${b},${a})`;}
const orb=(s,size=44)=>s.avatarPhoto
  ?`<div class="orb photo ${s.working?"working":""}" style="width:${size}px;height:${size}px"><img src="${s.avatarPhoto}" alt="Avatar ${esc(s.agentName||s.name||"")}"><span class="dot ${s.status==="login"?"wait":s.status==="off"?"off":""}"></span></div>`
  :`<div class="orb ${s.working?"working":""}" style="width:${size}px;height:${size}px;background:${orbBg(s)}"><span class="dot ${s.status==="login"?"wait":s.status==="off"?"off":""}"></span></div>`;
const pct=s=>s.tokenTotal?Math.max(0,Math.min(100,Math.round(s.tokenLeft/s.tokenTotal*100))):0;
const tokenBar=s=>`<div class="token-row"><span>${t("tokensLeft")}</span><span><b>${fmt(s.tokenLeft)}</b> / ${fmt(s.tokenTotal)}</span></div><div class="bar ${pct(s)<25?"low":""}"><i style="width:${pct(s)}%"></i></div>`;
const statusPill=s=>s.status==="active"?`<span class="pill">● ${t("active")}</span>`:s.status==="login"?`<span class="pill warn">${t("signInNeeded")}</span>`:`<span class="pill off">${t("inactive")}</span>`;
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
  $("#sideTodayNote").textContent=state.slots.length?state.slots.filter(s=>s.status==="active").length+" / "+state.slots.length+" "+t("activeAccounts").toLowerCase():t("noAccounts");
  renderRight();
}
function renderRight(){
  const room=roomById(activeRoomId)||state.rooms[0];
  const members=room?room.members.map(slotById).filter(Boolean):[];
  $("#rightPanel").innerHTML=`
   <h3>${t("room")}</h3><p class="sub">${members.length} ${t("members")} • ${members.filter(s=>s.status==="active").length} online</p>
   ${members.map(s=>`<div class="member">${orb(s,36)}<div><strong>${esc(s.agentName)} ${room.leaderId===s.id?`<span class="crown">${ICO.crown} ${t("teamLeader")}</span>`:""}</strong><small>${esc(s.role)} • ${s.working?t("workingNow"):"Online"}</small></div></div>`).join("")||`<p class="sub">${t("noMembers")}</p>`}
   <div class="section"><h3>${t("tokensPerAccount")}</h3><p class="sub">${t("tokensPerAccountSub")}</p>
   ${state.slots.map(s=>`<div style="margin:12px 0"><div class="token-row"><span><b>${esc(s.name)}</b></span><span>${pct(s)}%</span></div>${tokenBar(s)}</div>`).join("")||`<p class="sub">${t("noAccounts")}.</p>`}</div>`;
}

/* ---------- views ---------- */
function render(){document.body.dataset.view=view;renderChrome();({welcome:viewWelcome,home:viewHome,slot:viewSlots,room:viewRooms,monitor:viewMonitor,settings:viewSettings,notif:viewNotif}[view]||viewHome)();const _v=document.querySelector("#view");if(_v)_v.scrollTop=0}
function head(title,sub,actions=""){return `<div class="page-head"><div><h1>${title}</h1><p>${sub}</p></div><div class="spacer"></div>${actions}</div>`}
function viewWelcome(){
  $("#view").innerHTML=`
  <div class="welcome">
    <div class="welcome-copy">
      <img class="welcome-logo" src="icon.png" alt="Logo MuseSquad" width="92" height="92">
      <h1>${t("welcomeTitle")}</h1>
      <p class="welcome-lead">${t("welcomeLead")}</p>
      <ul class="welcome-points">
        <li><strong>${t("welcomePoint1Title")}</strong><span>${t("welcomePoint1")}</span></li>
        <li><strong>${t("welcomePoint2Title")}</strong><span>${t("welcomePoint2")}</span></li>
        <li><strong>${t("welcomePoint3Title")}</strong><span>${t("welcomePoint3")}</span></li>
      </ul>
      <p class="welcome-note">${t("welcomeNote")}</p>
    </div>
    <div class="card welcome-form">
      <h2>${t("addFirstAccount")}</h2>
      <p class="sub">${t("addFirstSub")}</p>
      ${field(t("slotName"),`<input id="fName" placeholder="${t("slotNamePh")}">`)}
      ${field(t("agentName"),`<input id="fAgent" placeholder="${t("agentNamePh")}">`)}
      ${field(t("jobTitle"),`<input id="fRole" placeholder="${t("jobTitlePh")}">`)}
      <div id="avatarPicker">${avatarPickerHtml()}</div>
 ${field(t("emailLabel"),`<input id="fEmail" placeholder="${t("emailPh")}">`)}
      <button class="btn primary welcome-cta" onclick="saveSlot()">${t("createFirstSlot")}</button>
      <button class="btn ghost welcome-cta" onclick="go('home')">${t("viewHomeFirst")}</button>
    </div>
  </div>`;
}

function viewHome(){
  const active=state.slots.filter(s=>s.status==="active"),working=state.slots.filter(s=>s.working);
  const left=state.slots.reduce((a,s)=>a+s.tokenLeft,0),total=state.slots.reduce((a,s)=>a+s.tokenTotal,0);
  const last=[...state.slots].sort((a,b)=>b.lastOpened-a.lastOpened)[0];
  $("#view").innerHTML=head(t("home"),t("homeSub"),`<button class="btn primary" onclick="addSlot()">${t("addAccount")}</button>`)+`
  <div class="grid c4">
    <div class="card stat"><small>${t("activeAccounts")}</small><strong>${active.length} <span style="font-size:14px;color:var(--muted)">/ ${state.slots.length}</span></strong><small>${active.length?t("allConnected"):t("noAccounts")}</small></div>
    <div class="card stat"><small>${t("totalTokensLeft")}</small><strong>${fmt(left)}</strong><div class="bar"><i style="width:${total?left/total*100:0}%"></i></div><small style="margin-top:6px">${total?Math.round(left/total*100)+"% "+t("remaining"):t("noTokenData")}</small></div>
    <div class="card stat"><small>${t("agentsWorking")}</small><strong>${working.length} ${t("agent")}</strong><small>${state.slots.length?"/ "+state.slots.length+" "+t("agent"):t("addAccountToStart")}</small></div>
    <div class="card stat"><small>${t("spaces")}</small><strong>${state.spaces.length} ${t("space")}</strong><small>${state.spaces.length?"/ "+new Set(state.spaces.map(x=>x.slotId)).size+" "+t("slot").toLowerCase():t("noSpacesRecorded")}</small></div>
  </div>
  ${last?`<div class="section"><div class="section-head"><h2>${t("lastOpened")}</h2><button onclick="go('slot')">${t("viewAll")}</button></div>
    <div class="card slot-card"><div class="slot-top">${orb(last,52)}<div style="flex:1"><strong>${esc(last.name)}</strong><small>${esc(last.agentName)} • ${esc(last.role)}</small></div>${statusPill(last)}<button class="btn primary" onclick="openSlot('${last.id}')">${t("continue")}</button></div>${tokenBar(last)}</div></div>`:""}
  <div class="section"><div class="section-head"><h2>${t("workingAgents")}</h2><span class="pill">${working.length} ${t("active").toLowerCase()}</span><button onclick="go('room')">${t("room")}</button></div>
    ${state.slots.length?`<div class="card">${state.slots.map(s=>`<div class="agent-row">${orb(s,46)}<div class="grow"><strong>${esc(s.agentName)} ${isLeader(s.id)?`<span class="crown">${ICO.crown}</span>`:""}</strong><small>${esc(s.role)} • ${esc(s.name)}</small><div class="task">${esc(s.task||"")}</div></div>${s.working?`<span class="pill">${t("working")}</span>`:statusPill(s)}<button class="btn small ghost" onclick="chatAgent('${s.id}')">Chat</button></div>`).join("")}</div>`:emptyBox(t("noAgents"),t("noAgentsSub"),`<button class="btn primary" onclick="addSlot()">${t("addClaudeAccount")}</button>`)}</div>
  <div class="section"><div class="section-head"><h2>${t("spacesAllAccounts")}</h2><button onclick="addSpace()">${t("addSpace")}</button></div>
    <div class="grid c2">${state.spaces.map(sp=>{const s=slotById(sp.slotId);return `<div class="card space-card"><div class="space-ico" style="background:linear-gradient(135deg,${ORBS[(s?.orb||0)%8][0]},${ORBS[(s?.orb||0)%8][1]})">${esc(sp.name[0]||"S")}</div><div style="flex:1"><strong>${esc(sp.name)}</strong><div class="sub">${t("ownedBy")} ${esc(s?.name||t("deletedAccount"))} — ${t("openFromOwnerSlot")}</div></div><button class="btn small ghost" onclick="openSlot('${sp.slotId}')">${t("open")}</button></div>`}).join("")||emptyBox(t("noSpaces"),t("noSpacesSub"),state.slots.length?`<button class="btn ghost" onclick="addSpace()">${t("addSpace")}</button>`:"")}</div></div>`;
}
const emptyBox=(t2,s,action="")=>`<div class="empty"><strong>${t2}</strong>${s}${action?`<div class="empty-action">${action}</div>`:""}</div>`;
const isLeader=id=>state.rooms.some(r=>r.leaderId===id);
window.go=v=>{view=v;render()};

function viewSlots(){
  $("#view").innerHTML=head(t("slotsTitle"),t("slotsSub"),`<button class="btn primary" onclick="addSlot()">${t("addClaudeAccount")}</button>`)+
  (state.slots.length?`<div class="grid c2">${state.slots.map(s=>`<div class="card slot-card">
    <div class="slot-top">${orb(s,52)}<div style="flex:1"><strong>${esc(s.name)}</strong><small>${esc(s.agentName)} • ${esc(s.role)}${s.email?" • "+esc(s.email):""}</small></div>${statusPill(s)}</div>
    ${tokenBar(s)}
    <div class="row-actions"><button class="btn primary small" onclick="openSlot('${s.id}')">${t("openClaude")}</button>
    <button class="btn ghost small" onclick="editToken('${s.id}')">${t("updateTokens")}</button>
    <button class="btn ghost small" onclick="editSlot('${s.id}')">${t("edit")}</button>
    <button class="btn ghost small" onclick="editSlot('${s.id}')">Avatar</button>
    <button class="btn ghost small" onclick="chatAgent('${s.id}')">${t("chatAgent")}</button></div></div>`).join("")}</div>`
  :emptyBox(t("noSlots"),t("noSlotsSub"),`<button class="btn primary" onclick="addSlot()">${t("addClaudeAccount")}</button>`));
}

function viewRooms(){
  if(chatWith)return viewAgentChat();
  const room=roomById(activeRoomId)||state.rooms[0];if(room)activeRoomId=room.id;
  $("#view").innerHTML=head(t("room"),t("roomSub"),`<button class="btn primary" onclick="addRoom()">${t("createRoom")}</button>`)+`
  <div class="room-layout">
    <div class="room-list">${state.rooms.map(r=>`<button class="room-item ${r.id===activeRoomId?"active":""}" onclick="activeRoomId='${r.id}';render()"><span class="room-ico" style="background:${r.color}">${esc(r.name[0])}</span><span><strong>${esc(r.name)}</strong><small>${r.members.length} ${t("members")}${r.leaderId?" • "+t("leader")+": "+esc(slotById(r.leaderId)?.agentName||""):""}</small></span></button>`).join("")}</div>
    ${room?chatHtml(room):emptyBox(t("noRooms"),t("noRoomsSub"))}
  </div>`;
  const body=$("#chatBody");if(body)body.scrollTop=body.scrollHeight;
  const input=$("#composerInput");
  if(input){input.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendRoomMsg()}}}
}
function chatHtml(room){
  return `<div class="card chat-card">
   <div class="chat-head"><span class="room-ico" style="background:${room.color}">${esc(room.name[0])}</span>
     <div><strong>${esc(room.name)}</strong><div class="sub">${room.members.length} ${t("members")} • ${room.members.map(id=>slotById(id)?.agentName).filter(Boolean).join(", ")}</div></div>
     <div class="spacer"></div>
     <button class="btn ghost small" onclick="chooseLeader('${room.id}')">${ICO.crown} ${t("leader")}</button>
     <button class="btn ghost small" onclick="roomMembers('${room.id}')">${t("membersBtn")}</button></div>
   <div id="chatBody">${room.messages.length||room.tasks.length?room.messages.map(m=>msgHtml(room,m)).join("")+`
     ${room.tasks.length?taskHtml(room):""}`:`
     <div class="chat-empty"><img class="chat-empty-logo" src="icon.png" alt="Logo MuseSquad" width="76" height="76">
       <strong>${t("roomEmptyTitle")}</strong>
       <p>${t("roomEmptySub")}</p>
       <button class="btn primary" onclick="addSlot()">${t("addClaudeAccount")}</button></div>`}</div>
   <div class="typing" id="typing" hidden></div>
   <div class="composer"><div class="composer-box">
     <button class="composer-plus" title="${t("addTask")}" aria-label="${t("addTask")}" onclick="addTask('${room.id}')">${ICO.plus}</button>
     <textarea id="composerInput" rows="1" placeholder="${t("messageTeam")}"></textarea>
     <button class="send-btn" title="${t("send")}" aria-label="${t("sendMessage")}" onclick="sendRoomMsg()">${ICO.send}</button>
   </div></div></div>`;
}
function msgHtml(room,m){
  if(m.type==="sys")return `<div class="sys">${esc(m.text)}</div>`;
  const s=m.slotId?slotById(m.slotId):null;
  return `<div class="msg ${m.me?"me":""}">${s?orb(s,38):`<div class="owner-ava" style="width:38px;height:38px">A</div>`}
   <div class="bubble"><span class="who">${m.me?t("you"):esc(s?.agentName||"Agent")}</span> <span class="role">${m.me?t("owner"):esc(s?.role||"")}${room.leaderId===m.slotId?` <span class="crown">${ICO.crown} ${t("teamLeader")}</span>`:""}</span><span class="time">${esc(m.time||"")}</span>
   <p>${esc(m.text)}</p>${m.relay?`<p style="font-size:11px;opacity:.75">↪ ${esc(m.relay)}</p>`:""}</div></div>`;
}
function taskHtml(room){
  return `<div class="taskcard"><h4>${ICO.clip} ${t("taskCard")} — ${room.tasks.filter(x=>x.done).length} ${t("of")} ${room.tasks.length} ${t("completed")}</h4>
  ${room.tasks.map(x=>`<label class="task-item ${x.done?"done":""}"><input type="checkbox" ${x.done?"checked":""} onchange="toggleTask('${room.id}','${x.id}')">
   <span style="flex:1">${esc(x.text)}</span><small style="color:var(--muted)">${esc(slotById(x.assignee)?.agentName||"")}</small>
   ${!x.done&&x.assignee?`<button class="btn small ghost" onclick="relayTask('${room.id}','${x.id}')">${t("sendToAccount")}</button>`:""}</label>`).join("")}</div>`;
}
function viewAgentChat(){
  const s=slotById(chatWith);if(!s){chatWith=null;return viewRooms()}
  const key="chat-"+s.id;state[key]=state[key]||[{id:uid(),type:"sys",text:t("privateChatWith")+" "+s.agentName+". "+t("privateChatSub")}];
  $("#view").innerHTML=head("Chat "+esc(s.agentName),esc(s.role)+" • "+esc(s.name),`<button class="btn ghost" onclick="chatWith=null;render()">← ${t("room")}</button><button class="btn primary" onclick="openSlot('${s.id}')">${t("openAccount")}</button>`)+
  `<div class="card chat-card"><div id="chatBody">${state[key].map(m=>msgHtml({leaderId:null},m)).join("")}</div>
   <div class="composer"><div class="composer-box">
     <textarea id="composerInput" rows="1" placeholder="${t("messageFor")} ${esc(s.agentName)}…"></textarea>
     <button class="send-btn" title="${t("send")}" aria-label="${t("sendMessage")}" onclick="sendAgentMsg()">${ICO.send}</button>
   </div></div></div>`;
  const b=$("#chatBody");b.scrollTop=b.scrollHeight;
  $("#composerInput").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendAgentMsg()}};
}
window.chatAgent=id=>{chatWith=id;view="room";render()};

function viewMonitor(){
  const days=t("days"),max=Math.max(...state.activity,1);
  $("#view").innerHTML=head(t("monitor"),t("monitorSub"))+`
  <div class="grid c4">
    <div class="card stat"><small>${t("activeAccounts")}</small><strong>${state.slots.filter(s=>s.status==="active").length} / ${state.slots.length}</strong><small>${t("connectedSlots")}</small></div>
    <div class="card stat"><small>${t("agentsWorking")}</small><strong>${state.slots.filter(s=>s.working).length}</strong><small>${t("runningTasks")}</small></div>
    <div class="card stat"><small>${t("totalTokensLeft")}</small><strong>${fmt(state.slots.reduce((a,s)=>a+s.tokenLeft,0))}</strong><small>${t("acrossAccounts")}</small></div>
    <div class="card stat"><small>${t("room")}</small><strong>${state.rooms.length} ${state.rooms.length===1?t("roomUnit"):t("rooms")}</strong><small>${state.rooms.reduce((a,r)=>a+r.tasks.filter(x=>!x.done).length,0)} ${t("openTasks")}</small></div>
  </div>
  <div class="section card"><h3>${t("activityChart")}</h3><p class="sub">${state.slots.length?t("activityRecorded"):t("noActivity")}</p>
    <div class="chart">${state.activity.map((v,i)=>`<div class="col"><i style="height:${Math.max(4,v/max*100)}%"></i><small>${days[i]}</small></div>`).join("")}</div></div>
  <div class="section"><div class="section-head"><h2>${t("tokensPerAccount")}</h2></div>
    ${state.slots.length?`<div class="card">${state.slots.map(s=>`<div class="agent-row">${orb(s,42)}<div class="grow"><strong>${esc(s.name)}</strong><small>${esc(s.agentName)} • ${esc(s.role)}</small>${tokenBar(s)}</div><span class="pill ${pct(s)<25?"warn":""}">${pct(s)}%</span><button class="btn small ghost" onclick="editToken('${s.id}')">${t("update")}</button></div>`).join("")}</div>`:emptyBox(t("noAccountsToMonitor"),t("noAccountsToMonitorSub"),`<button class="btn primary" onclick="addSlot()">${t("addClaudeAccount")}</button>`)}</div></div>`;
}
function viewSettings(){
  const st=state.settings;
  $("#view").innerHTML=head(t("settings"),t("settingsSub"))+`
  <div class="card">
    <div class="set-row"><div class="grow"><strong>${t("appearance")}</strong><small>${t("appearanceSub")}</small></div>
      <div class="seg"><button class="${st.theme==="light"?"active":""}" onclick="setTheme('light')">${ICO.sun} ${t("light")}</button><button class="${st.theme==="dark"?"active":""}" onclick="setTheme('dark')">${ICO.moon} ${t("dark")}</button></div></div>
    <div class="set-row"><div class="grow"><strong>${t("language")}</strong><small>${t("languageSub")}</small></div>
      <select onchange="setLang(this.value)" aria-label="Language">${Object.entries(LANGS).map(([code,name])=>`<option value="${code}" ${st.lang===code?"selected":""}>${name}</option>`).join("")}</select></div>
    ${[["done",t("notifDone"),t("notifDoneSub")],["approval",t("notifApproval"),t("notifApprovalSub")],["token",t("notifToken"),t("notifTokenSub")],["session",t("notifSession"),t("notifSessionSub")],["message",t("notifMessage"),t("notifMessageSub")]].map(([k,label,sub])=>`
    <div class="set-row"><div class="grow"><strong>${t("notification")}: ${label}</strong><small>${sub}</small></div>
      <button class="switch ${st.notif[k]?"on":""}" onclick="toggleNotif('${k}')"><i></i></button></div>`).join("")}
    <div class="set-row"><div class="grow"><strong>${t("redeem")}</strong><small>${t("redeemSub")}</small></div>
      <button class="btn ghost small" onclick="go('slot')">${t("openAccountSlot")}</button></div>
    <div class="set-row"><div class="grow"><strong>${t("support")}</strong><small>GitHub — github.com/arghhub666/musesquad</small></div>
      <button class="btn ghost small" onclick="window.open('https://github.com/arghhub666/musesquad/issues','_blank')">${t("support")}</button></div>
    <div class="set-row"><div class="grow"><strong>${t("about")}</strong><small>${t("aboutSub")}</small></div></div>
  </div>`;
}
function viewNotif(){
  $("#view").innerHTML=head(t("notifications"),t("notificationsSub"),`<button class="btn ghost" onclick="markAllRead()">${t("markAllRead")}</button>`)+
  `<div class="card">${state.notifications.map(n=>`<div class="notif"><div style="flex:1"><strong>${n.read?"":"● "}${esc(n.title)}</strong><div>${esc(n.body)}</div><small>${esc(n.time)}</small></div></div>`).join("")||emptyBox(t("noNotifications"),t("noNotificationsSub"))}</div>`;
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
  return `<div class="field"><label>${t("agentAvatar")}</label>
  <div class="avatar-picker">
    <div class="avatar-preview">${orb(preview,64)}<small>${avatarPick.photo?t("ownPhoto"):t("builtInAvatar")}</small></div>
    <div class="avatar-options">
      <div class="swatches">${ORBS.map((c,i)=>`<button type="button" class="swatch ${!avatarPick.photo&&avatarPick.orb===i?"selected":""}" title="${t("avatarColour")} ${i+1}" aria-label="${t("avatarColour")} ${i+1}" style="background:conic-gradient(from 30deg,${c[0]},${c[1]},${c[0]})" onclick="pickOrb(${i})"></button>`).join("")}</div>
      <div class="seg avatar-styles">${AVATAR_STYLES.map(([v,label])=>`<button type="button" class="${!avatarPick.photo&&avatarPick.style===v?"active":""}" onclick="pickAvatarStyle('${v}')">${t(label)}</button>`).join("")}</div>
      <div class="row-actions">
        <label class="btn ghost small avatar-upload">${t("uploadPhoto")}<input type="file" accept="image/*" hidden onchange="uploadAvatar(this)"></label>
        ${avatarPick.photo?`<button type="button" class="btn ghost small" onclick="removeAvatarPhoto()">${t("useBuiltInAvatar")}</button>`:""}
      </div>
      <small class="avatar-note">${t("avatarNote")}</small>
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
    toast(t("photoSelected"))};
  img.onerror=()=>{URL.revokeObjectURL(url);toast(t("photoUnreadable"))};
  img.src=url;
};
window.addSlot=()=>{avatarPick={orb:state.slots.length%8,style:"orb",photo:null};modal(`<h3>${t("addAccountTitle")}</h3>
 ${field(t("slotName"),`<input id="fName" placeholder="${t("slotNamePh")}">`)}
 ${field(t("agentName"),`<input id="fAgent" placeholder="${t("agentNamePh")}">`)}
 ${field(t("jobTitle"),`<input id="fRole" placeholder="${t("jobTitlePh")}">`)}
 <div id="avatarPicker">${avatarPickerHtml()}</div>
 ${field(t("emailLabel"),`<input id="fEmail" placeholder="${t("emailPh")}">`)}
 <p class="sub" style="color:var(--muted)">${t("addAccountNote")}</p>
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveSlot()">${t("createSlot")}</button></div>`)};
window.saveSlot=()=>{const name=$("#fName").value.trim()||t("claudeAccount")+" "+(state.slots.length+1);
  const s={id:uid(),name,email:$("#fEmail").value.trim(),role:$("#fRole").value.trim()||"Agent",orb:avatarPick.orb,avatarStyle:avatarPick.style,avatarPhoto:avatarPick.photo,status:"login",tokenLeft:0,tokenTotal:0,tokenManual:true,lastOpened:Date.now(),agentName:$("#fAgent").value.trim()||name,task:t("justAdded"),working:false};
  state.slots.push(s);state.rooms[0]?.members.push(s.id);save();closeModal();view="slot";render();toast(name+" "+t("slotCreated"))};
window.editSlot=id=>{const s=slotById(id);avatarPick={orb:s.orb||0,style:s.avatarStyle||"orb",photo:s.avatarPhoto||null};modal(`<h3>${t("editSlot")}</h3>
 ${field(t("slotName"),`<input id="fName" placeholder="${t("slotNamePh")}" value="${esc(s.name)}">`)}${field(t("agentName"),`<input id="fAgent" placeholder="${t("agentNamePh")}" value="${esc(s.agentName)}">`)}
 ${field(t("jobTitle"),`<input id="fRole" placeholder="${t("jobTitlePh")}" value="${esc(s.role)}">`)}
 <div id="avatarPicker">${avatarPickerHtml()}</div>
 ${field(t("status"),`<select id="fStatus"><option value="active" ${s.status==="active"?"selected":""}>${t("active")}</option><option value="login" ${s.status==="login"?"selected":""}>${t("signInNeeded")}</option><option value="off" ${s.status==="off"?"selected":""}>${t("inactive")}</option></select>`)}
 <div class="modal-actions"><button class="btn danger" onclick="deleteSlot('${id}')">${t("deleteSlot")}</button><span style="flex:1"></span><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveEditSlot('${id}')">${t("save")}</button></div>`)};
window.saveEditSlot=id=>{const s=slotById(id);s.name=$("#fName").value.trim()||s.name;s.agentName=$("#fAgent").value.trim()||s.agentName;s.role=$("#fRole").value.trim()||s.role;s.status=$("#fStatus").value;s.orb=avatarPick.orb;s.avatarStyle=avatarPick.style;s.avatarPhoto=avatarPick.photo;save();closeModal();render();toast(s.agentName+" "+t("slotSaved"))};
window.deleteSlot=id=>{state.slots=state.slots.filter(s=>s.id!==id);state.rooms.forEach(r=>r.members=r.members.filter(m=>m!==id));state.spaces=state.spaces.filter(x=>x.slotId!==id);save();closeModal();render();toast(t("slotDeleted"))};
window.editToken=id=>{const s=slotById(id);modal(`<h3>${t("tokensLeftTitle")} — ${esc(s.name)}</h3>
 <p class="sub" style="color:var(--muted);margin-bottom:12px">${t("tokenModalSub")}</p>
 ${field(t("remainingTokens"),`<input id="fLeft" type="number" inputmode="numeric" placeholder="${t("remainingTokensPh")}" min="0" value="${s.tokenLeft}">`)}
 ${field(t("totalTokens"),`<input id="fTotal" type="number" inputmode="numeric" placeholder="${t("totalTokensPh")}" min="0" value="${s.tokenTotal}">`)}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveToken('${id}')">${t("save")}</button></div>`)};
window.saveToken=id=>{const s=slotById(id);s.tokenLeft=+$("#fLeft").value||0;s.tokenTotal=+$("#fTotal").value||0;s.tokenManual=true;save();closeModal();render();
  if(pct(s)<25&&s.tokenTotal)notify("token",t("tokensLow"),s.name+" "+t("tokensRemaining")+" "+fmt(s.tokenLeft)+" tokens.")};
window.addSpace=()=>{if(!state.slots.length)return toast(t("addSlotFirst"));
  modal(`<h3>${t("recordSpace")}</h3>${field(t("spaceName"),`<input id="fName" placeholder="${t("spaceName")}">`)}
  ${field(t("ownedByAccount"),`<select id="fSlot">${state.slots.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>`)}
  <p class="sub" style="color:var(--muted)">${t("spaceNote")}</p>
  <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveSpace()">${t("save")}</button></div>`)};
window.saveSpace=()=>{state.spaces.push({id:uid(),name:$("#fName").value.trim()||t("newSpace"),slotId:$("#fSlot").value});save();closeModal();render()};
const memberChecks=selected=>state.slots.length?`<div class="checks">${state.slots.map(s=>`<label class="member-check">${orb(s,38)}<span class="grow"><strong>${esc(s.agentName)}</strong><small>${esc(s.role)} • ${esc(s.name)}</small></span><input type="checkbox" class="fMember" value="${s.id}" ${selected.includes(s.id)?"checked":""} aria-label="${t("choose")} ${esc(s.agentName)}"></label>`).join("")}</div>`:`<p class="checks-empty">${t("noSlotsAddFirst")}</p>`;
window.addRoom=()=>modal(`<h3>${t("createTeamRoom")}</h3>${field(t("roomName"),`<input id="fName" placeholder="${t("roomNamePh")}">`)}
 ${field(t("description"),`<input id="fDesc" placeholder="${t("descriptionPh")}">`)}
 ${field(t("agentMembers"),memberChecks(state.slots.map(s=>s.id)))}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveRoom()">${t("createRoom").replace("+ ","")}</button></div>`);
window.saveRoom=()=>{const members=$$(".fMember").filter(c=>c.checked).map(c=>c.value);
  const r={id:uid(),name:$("#fName").value.trim()||t("newRoom"),desc:$("#fDesc").value.trim(),color:ORBS[state.rooms.length%8][0],members,leaderId:null,
   messages:[{id:uid(),type:"sys",text:t("roomCreated")}],tasks:[]};
  state.rooms.push(r);activeRoomId=r.id;save();closeModal();view="room";render()};
window.roomMembers=id=>{const r=roomById(id);modal(`<h3>${t("membersOf")} ${esc(r.name)}</h3>
 ${field(t("chooseAgents"),memberChecks(r.members))}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveMembers('${id}')">${t("save")}</button></div>`)};
window.saveMembers=id=>{roomById(id).members=$$(".fMember").filter(c=>c.checked).map(c=>c.value);save();closeModal();render()};
window.chooseLeader=id=>{const r=roomById(id);
  if(!r.members.length)return toast(t("addAndInviteFirst"));
  modal(`<h3>${t("chooseTeamLeader")}</h3>
  <p class="sub" style="color:var(--muted);line-height:1.6;margin-bottom:14px">${t("chooseLeaderSub")}</p>
  ${r.members.map(m=>{const s=slotById(m);if(!s)return"";return `<div class="leader-row">${orb(s,44)}
    <div class="grow"><strong>${esc(s.agentName)} ${r.leaderId===s.id?`<span class="crown">${ICO.crown} ${t("currentLeader")}</span>`:""}</strong><small>${esc(s.role)} • ${esc(s.name)}</small></div>
    <button class="btn ${r.leaderId===s.id?"ghost":"primary"} small" onclick="setLeader('${r.id}','${s.id}')">${r.leaderId===s.id?t("teamLeader"):t("makeLeader")}</button></div>`}).join("")}
  <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("close")}</button></div>`)};
window.setLeader=(roomId,slotId)=>{const r=roomById(roomId);r.leaderId=slotId;
  const s=slotById(slotId);r.messages.push({id:uid(),type:"sys",text:s.agentName+" "+t("appointedLeader")+" "+r.name+"."});
  r.messages.push({id:uid(),slotId,text:t("leaderThanks"),time:nowT()});
  save();closeModal();render();notify("done",t("leaderChosen"),s.agentName+" "+t("becameLeader")+" "+r.name+".")};
window.addTask=id=>{const r=roomById(id);modal(`<h3>${t("addTaskTitle")}</h3>${field(t("task"),`<input id="fTask" placeholder="${t("taskTitlePh")}">`)}
 ${field(t("forAgent"),`<select id="fAssignee">${r.members.map(m=>`<option value="${m}">${esc(slotById(m)?.agentName||"")}</option>`).join("")}</select>`)}
 <div class="modal-actions"><button class="btn ghost" onclick="closeModal()">${t("cancel")}</button><button class="btn primary" onclick="saveTask('${id}')">${t("add")}</button></div>`)};
window.saveTask=id=>{roomById(id).tasks.push({id:uid(),text:$("#fTask").value.trim()||t("newTask"),done:false,assignee:$("#fAssignee").value});save();closeModal();render()};
window.toggleTask=(roomId,taskId)=>{const x=roomById(roomId).tasks.find(y=>y.id===taskId);x.done=!x.done;save();render();
  if(x.done)notify("done",t("taskFinished"),x.text)};

/* ---------- relay ---------- */
async function relayToSlot(slot,text){
  try{await navigator.clipboard.writeText(text)}catch(e){}
  toast(t("taskCopied")+" "+slot.name+" "+t("slotOpenedPaste"));
  openSlot(slot.id);
}
window.relayTask=(roomId,taskId)=>{const r=roomById(roomId),x=r.tasks.find(y=>y.id===taskId),s=slotById(x.assignee);
  if(!s)return;const leader=slotById(r.leaderId);
  relayToSlot(s,`[${t("taskFrom")} ${r.name}${leader?", "+t("teamLeaderLower")+" "+leader.agentName:""}] ${x.text}\n${t("reportBack")}`)};
window.sendRoomMsg=()=>{
  const room=roomById(activeRoomId),input=$("#composerInput"),text=input.value.trim();if(!text||!room)return;
  room.messages.push({id:uid(),me:true,text,time:nowT()});
  state.activity[6]++;save();render();
  const mentioned=room.members.map(slotById).filter(s=>s&&text.toLowerCase().includes("@"+s.agentName.toLowerCase().replace(/\s/g,""))||s&&text.toLowerCase().includes("@"+s.agentName.toLowerCase()));
  const targets=mentioned.length?mentioned:(room.leaderId?[slotById(room.leaderId)].filter(Boolean):[]);
  if(targets.length){
    const s=targets[0];s.working=true;s.task=text.slice(0,60);save();
    const typing=$("#typing");if(typing){typing.hidden=false;typing.textContent=s.agentName+" "+t("workingEllipsis")}
    room.messages.push({id:uid(),slotId:s.id,text:t("taskAccepted"),time:nowT(),
      relay:t("relayNote")+" "+s.name+" "+t("relayNote2")});
    save();setTimeout(()=>{render();relayToSlot(s,text)},900);
  }
};
window.sendAgentMsg=()=>{
  const s=slotById(chatWith),input=$("#composerInput"),text=input.value.trim();if(!text||!s)return;
  const key="chat-"+s.id;state[key].push({id:uid(),me:true,text,time:nowT()});
  state[key].push({id:uid(),slotId:s.id,text:t("agentAccepted"),time:nowT()});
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
    body.innerHTML=`<div class="slot-fallback"><p>${t("openingAndroid")} ${esc(s.name)} ${t("inAndroidSlot")}</p></div>`;
    window.MuseSquadAndroid.openSlot(s.id,s.name);
  }else if(isElectron){
    body.innerHTML=`<webview id="slotWebview" src="https://muse.ai" partition="persist:musesquad-${s.id}" allowpopups></webview>`;
    const wv=$("#slotWebview");
    wv.addEventListener("did-finish-load",()=>{if(s.status!=="active"){s.status="active";save();renderChrome()}});
  }else{
    body.innerHTML=`<div class="slot-fallback"><h2 style="margin-bottom:10px">${t("openOnMuse")} ${esc(s.name)} — muse.ai</h2>
     <p style="line-height:1.6">${t("browserSlotNote")}</p>
     <p style="margin:18px 0"><button class="btn primary" onclick="window.open('https://muse.ai','musesquad-${s.id}')">${t("openMuseFor")} ${esc(s.name)}</button></p>
     <p style="color:#888;font-size:13px">${t("slotContentsNote")}</p></div>`;
  }
};
$("#slotBack").onclick=()=>{$("#slotOverlay").hidden=true;$("#slotBody").innerHTML="";render()};
$("#slotReload").onclick=()=>{const wv=$("#slotWebview");if(wv)wv.reload();else if(openSlotId)openSlot(openSlotId)};
$("#slotExternal").onclick=()=>window.open("https://muse.ai","_blank");
window.closeModal=closeModal;
render();
setTimeout(()=>{const sp=$("#splash");if(sp){sp.classList.add("done");setTimeout(()=>sp.remove(),550)}},950);
