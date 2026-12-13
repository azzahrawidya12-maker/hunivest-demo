// HUNIVEST — local-only demo (tanpa koneksi backend / Supabase)

const projects = [
  {id:1,name:"Teh Via Kost",location:"Sindangsari, depan gerbang utama Kampus Baru UNTIRTA",category:"Kos-kosan",token:10000,min:10000,funding:72,units:"Kamar kos",image:"teh-via-kost.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan rumah kos dan unit kamar sewa di depan gerbang utama Kampus Baru UNTIRTA.",description:"Nama dan petunjuk lokasi mengikuti daftar yang diberikan pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah data simulasi HUNIVEST."},
  {id:2,name:"RedLiving Syariah MKostel - Tower A1 Kencana Loka",location:"Sindangsari, kawasan Kampus Baru UNTIRTA",category:"Kos-kosan",token:10000,min:10000,funding:84,units:"Unit kamar",image:"redliving-mkostel.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan kos bergaya apartemen mini, Tower A1 Kencana Loka.",description:"Konsep apartemen mini sesuai keterangan pengguna. Angka token, progres, okupansi, dan proyeksi hasil hanya untuk demonstrasi."},
  {id:3,name:"Nayya Home",location:"Sindangsari, dekat Kampus Baru UNTIRTA",category:"Kos-kosan",token:10000,min:10000,funding:45,units:"Kamar kos putri",image:"nayya-home.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan dan unit kamar kos khusus putri di kawasan Sindangsari.",description:"Khusus putri, sesuai daftar pengguna. Harga, progres, okupansi, dan proyeksi hasil merupakan data simulasi."},
  {id:4,name:"Citra Sindangsari Kost",location:"Pinggir jalan utama Palima-Ciomas, Sindangsari",category:"Kos-kosan",token:10000,min:10000,funding:91,units:"Kamar kos",image:"citra-sindangsari.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan rumah kos di pinggir jalan utama Palima–Ciomas.",description:"Nama dan petunjuk lokasi mengikuti daftar pengguna. Seluruh angka finansial dan detail operasional adalah data contoh."},
  {id:5,name:"Humaira Kost",location:"Perumahan Pesona Sindangheula, Sindangsari",category:"Kos-kosan",token:10000,min:10000,funding:33,units:"Kamar kos",image:"humaira-kost.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan rumah kos di kawasan Perumahan Pesona Sindangheula.",description:"Nama dan kawasan mengikuti daftar pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah simulasi."},
  {id:6,name:"Perumahan Pesona Sindangheula",location:"Sindangheula, kawasan Sindangsari",category:"Kontrakan / Perumahan",token:10000,min:10000,funding:64,units:"Unit kontrakan",image:"pesona-sindangheula.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Unit rumah tinggal/kontrakan di kompleks Perumahan Pesona Sindangheula.",description:"Kompleks utama berburu kontrakan, sesuai keterangan pengguna. Data harga, progres, okupansi, dan hasil adalah simulasi."},
  {id:7,name:"KIKA Kost & Studio",location:"Kompleks Pesona, Blok E",category:"Kontrakan / Perumahan",token:10000,min:10000,funding:58,units:"Unit kost & studio",image:"kika-kost-studio.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Unit kost dan studio di Kompleks Pesona Blok E.",description:"Nama dan lokasi mengikuti daftar pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah data simulasi."},
  {id:8,name:"Perumahan Palima Grand City",location:"Arah lampu merah Palima",category:"Kontrakan / Perumahan",token:10000,min:10000,funding:49,units:"Unit sewa",image:"palima-grand-city.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Unit rumah tinggal/sewa di kawasan Palima Grand City.",description:"Alternatif arah lampu merah Palima, sesuai keterangan pengguna. Seluruh angka finansial dan detail unit merupakan simulasi."}
];

const transactions = [];

const TOKEN_PRICE = 10000;
const REPORTING_MONTHS = 3;
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(n)||0);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let activeProject = projects[0];
let currentUser = null;
let demoMode = false;
let demoBalance = Number(localStorage.getItem("hunivest_demo_balance") || 5250000);
let demoTransactions = JSON.parse(localStorage.getItem("hunivest_demo_transactions") || "null") || [...transactions];

function toast(message){
  const el=$("#toast"); if(!el) return;
  el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),3400);
}
function assetUrl(filename){ return filename; }
function projectCard(p){
  return `<article class="property-card"><div class="property-visual"><img src="${assetUrl(p.image)}" alt="Foto ilustrasi ${p.name}" loading="lazy" onerror="this.onerror=null;this.src='teh-via-kost.jpg'"><span class="property-chip">✓ ${p.category} · DEMO</span></div><div class="property-content"><h3>${p.name}</h3><div class="property-location">⌖ ${p.location}</div><div class="property-meta"><div>Harga per token<b>${rupiah(TOKEN_PRICE)}</b></div><div>Periode laporan<b>Setiap 3 bulan</b></div></div><div class="progress"><i style="width:${p.funding}%"></i></div><div class="property-bottom"><small>Progres simulasi ${p.funding}%</small><button data-open-project="${p.id}">Lihat detail ↗</button></div></div></article>`;
}
function filterProjects(search,category){
  const q=(search||"").trim().toLowerCase();
  return projects.filter(p=>(category==="all"||!category||p.category===category)&&`${p.name} ${p.location} ${p.category}`.toLowerCase().includes(q));
}
function renderPublicProjects(){
  const grid=$("#publicPropertyGrid"); if(!grid)return;
  const list=filterProjects($("#publicSearch").value,$("#publicCategory").value);
  grid.innerHTML=list.map(projectCard).join("")||'<p class="empty-state">Tidak ada properti yang cocok.</p>';
}
function renderInvestorProjects(){
  const grid=$("#investorPropertyGrid"); if(!grid)return;
  const list=filterProjects($("#marketSearch").value,$("#marketCategory").value);
  grid.innerHTML=list.map(projectCard).join("")||'<p class="empty-state">Tidak ada properti yang cocok.</p>';
}
function calculate(amountId,yieldId,periodId,resultId,profitId){
  const amount=Math.max(0,Number($(amountId).value)||0);
  const rate=Math.max(0,Math.min(100,Number($(yieldId).value)||0))/100;
  const years=Math.max(0,Math.min(50,Number($(periodId).value)||0));
  const total=amount*Math.pow(1+rate,years);
  $(resultId).textContent=rupiah(total);
  $(profitId).textContent="Ilustrasi pertumbuhan: "+rupiah(total-amount);
}
function renderProfileAvatar(){
  const saved=localStorage.getItem("hunivest_profile_avatar");
  ["#sidebarAvatar","#topAvatar","#settingsAvatarPreview"].forEach(sel=>{
    const el=$(sel); if(!el)return;
    el.classList.add("profile-avatar");
    if(saved){
      if(saved.startsWith("data:image/")){el.innerHTML=`<img src="${saved}" alt="Foto profil">`;}
      else {el.textContent=saved;}
    } else {
      const name=currentUser?.user_metadata?.full_name||currentUser?.email?.split("@")[0]||"I";
      el.textContent=name.trim().charAt(0).toUpperCase();
    }
  });
  $$(".avatar-choice").forEach(btn=>btn.classList.toggle("selected",saved===btn.dataset.avatar));
}
function saveProfileAvatar(value){
  if(value)localStorage.setItem("hunivest_profile_avatar",value);
  else localStorage.removeItem("hunivest_profile_avatar");
  renderProfileAvatar();
  toast(value?"Foto/avatar profil berhasil disimpan.":"Foto profil dihapus.");
}
function renderDashboard(){
  const name=currentUser?.user_metadata?.full_name || currentUser?.email?.split("@")[0] || "Investor";
  const first=name.trim().split(/\s+/)[0];
  $("#welcomeName").textContent=first;
  $("#sidebarName").textContent=name;
  $("#sidebarEmail").textContent=currentUser?.email||"";
  $("#sidebarAvatar").textContent=first.charAt(0).toUpperCase();
  $("#topAvatar").textContent=first.charAt(0).toUpperCase();
  $("#settingsAvatarPreview").textContent=first.charAt(0).toUpperCase();
  renderProfileAvatar();
  $("#settingsName").value=name;
  $("#settingsEmail").value=currentUser?.email||"";
  const bal=$("#dashboardBalance"); if(bal)bal.textContent=rupiah(demoBalance); const wb=$("#walletBalance");if(wb)wb.textContent=rupiah(demoBalance);
  const ownedTokens=getPurchasedTokenCount();
  const dt=$("#dashboardTokenTotal");if(dt)dt.innerHTML=ownedTokens.toLocaleString("id-ID")+' <small class="unit">token</small>';
  const wt=$("#walletTokenTotal");if(wt)wt.textContent=ownedTokens.toLocaleString("id-ID")+" token";
  renderProjectPortfolio();
  const dashboardPurchases=getReportPurchases();
  const dashboardByProject=new Map();dashboardPurchases.forEach(r=>{const id=Number(r.projectId)||projects.find(p=>p.name===r.property)?.id;if(!id)return;const v=dashboardByProject.get(id)||{tokens:0};v.tokens+=Number(r.count)||0;dashboardByProject.set(id,v);});
  const dashboardRows=projects.filter(p=>dashboardByProject.has(p.id));
  $("#dashboardHoldings").innerHTML=dashboardRows.length?dashboardRows.map(p=>`<div class="holding-row"><div class="holding-thumb">⌂</div><div><b>${p.name}</b><small>${p.category} · ${p.location}</small></div><strong>${dashboardByProject.get(p.id).tokens.toLocaleString("id-ID")} token</strong></div>`).join(""):'<p class="empty-state">Belum ada kontribusi modal per proyek.</p>';
  $("#dashboardActivity").innerHTML=demoTransactions.slice(0,3).map(t=>`<div class="activity-row"><span class="activity-icon">↗</span><div><b>${t.title}</b><small>${t.date} · ${t.type}</small></div><strong>${t.amount}</strong></div>`).join("");
  $("#transactionRows").innerHTML=demoTransactions.map(t=>`<tr><td><b>${t.title}</b>${t.receiptId?`<br><button class="receipt-reopen" data-receipt-id="${t.receiptId}">Lihat struk</button>`:""}</td><td>${t.date}</td><td>${t.type}</td><td>${t.amount}</td><td><span class="status-pill">${t.status}</span></td></tr>`).join("");
}
function showPage(page){
  const allowed=["dashboard","marketplace","property","syariah","wallet","zakat","assistant","impact","reports","settings","admin"];
  if(!allowed.includes(page))page="dashboard";
  if(page==="admin" && !isHunivestAdmin()){toast("Halaman ini khusus admin.");page="dashboard";}
  $$(".app-page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  $$(".investor-nav [data-page]").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  const labels={dashboard:"Dashboard",marketplace:"Marketplace",property:"Detail Properti",syariah:"Pusat Syariah",wallet:"Dompet & Transaksi",zakat:"Auto-Zakat",assistant:"AI Assistant",impact:"Dampak Sosial",reports:"Laporan",settings:"Pengaturan Akun",admin:"Admin Properti"};
  $("#topbarPage").textContent=labels[page];
  $("#investorSidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
  if(page==="admin")loadAdminData();
  if(page==="syariah")loadInvestorPropertyData();
}
function openProject(id){
  const p=projects.find(x=>x.id===Number(id)); if(!p)return;
  activeProject=p;
  $("#appDetailName").textContent=p.name;
  $("#appDetailLocation").textContent=p.location;
  $("#appDetailCategory").textContent=p.category;
  $("#appDetailToken").textContent=rupiah(TOKEN_PRICE)+" / token";
  $("#appDetailMin").textContent="1 token ("+rupiah(TOKEN_PRICE)+")";
  $("#appDetailYield").textContent="Setiap 3 bulan · berdasarkan laba aktual";
  $("#appDetailImage").src=assetUrl(p.image);
  $("#appDetailAkad").textContent=p.akad;
  $("#appDetailAsset").textContent=p.assetBasis;
  $("#appDetailFunding").textContent=p.funding+"%";
  $("#appDetailProgress").style.width=p.funding+"%";
  $("#buyTokenCount").value=1;updateBuyEstimate();
  showPage("property");
}
function setAuthView(view){
  $("#publicSite").classList.add("hidden");
  $("#investorApp").classList.add("hidden");
  $("#authScreen").classList.remove("hidden");
  $("#loginForm").classList.toggle("hidden",view!=="login");
  $("#registerForm").classList.toggle("hidden",view!=="register");
  $("#authHeroTitle").innerHTML=view==="register"?"Mulai perjalanan<br><em>investasi syariah.</em>":"Satu Token,<br><em>Satu Partisipasi Usaha.</em>";
  window.scrollTo(0,0);
}
function showPublic(){
  $("#authScreen").classList.add("hidden");
  $("#investorApp").classList.add("hidden");
  $("#publicSite").classList.remove("hidden");
  window.scrollTo(0,0);
}
function showInvestor(user){
  currentUser=user;
  const adminNav=$("#adminNavItem");
  if(adminNav)adminNav.classList.toggle("hidden",!isHunivestAdmin());
  $("#publicSite").classList.add("hidden");
  $("#authScreen").classList.add("hidden");
  $("#investorApp").classList.remove("hidden");
  renderDashboard(); renderInvestorProjects(); showPage("dashboard");
}

// ADMIN PROPERTI — seluruh data disimpan lokal di browser demo ini.
const HUNIVEST_ADMIN_EMAILS = ["admin@hunivest.demo"];
const DOC_TYPES = ["Identitas pemilik / mitra","Bukti hak atau kewenangan atas aset","Perjanjian pengelolaan / sewa","Opini / tinjauan syariah","Laporan kondisi dan okupansi"];
const LOCAL_DOCS_KEY="hunivest_local_property_documents";
const LOCAL_HEALTH_KEY="hunivest_local_property_health";
const LOCAL_QUARTERLY_KEY="hunivest_local_quarterly_reports";
const LOCAL_DB_NAME="hunivest_demo_files";
// Data awal admin untuk demonstrasi. Seluruh angka bersifat ilustratif, bukan data operasional terverifikasi.
(function seedHunivestAdminDemo(){
 const demoDate="2026-12-12T09:00:00.000Z";
 const healthRows=[[1, 20, 16, 24000000, 4200000, "Baik"], [2, 30, 24, 36000000, 7200000, "Baik"], [3, 16, 13, 15600000, 3100000, "Baik"], [4, 24, 21, 31500000, 5600000, "Perlu perawatan"], [5, 12, 9, 10800000, 2400000, "Baik"], [6, 18, 14, 19600000, 4800000, "Baik"], [7, 10, 8, 12000000, 2600000, "Baik"], [8, 22, 17, 25500000, 5900000, "Perlu perawatan"]];
 const existingHealth=readLocal(LOCAL_HEALTH_KEY);
 if(!existingHealth.length) writeLocal(LOCAL_HEALTH_KEY,healthRows.map(([property_id,total_rooms,occupied_rooms,rent_income,operating_cost,maintenance_status])=>({property_id,total_rooms,occupied_rooms,rent_income,operating_cost,maintenance_status,notes:"DATA SIMULASI HUNIVEST. Seluruh angka ilustratif dan belum diverifikasi dengan pemilik/pengelola.",created_at:demoDate})));
 const existingDocs=readLocal(LOCAL_DOCS_KEY);
 if(!existingDocs.length || existingDocs.every(d=>String(d.id||"").startsWith("placeholder-"))){
   writeLocal(LOCAL_DOCS_KEY,[{"id": "demo-1-1", "property_id": 1, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-1-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-1-2", "property_id": 1, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-1-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-1-3", "property_id": 1, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-1-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-1-4", "property_id": 1, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-1-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-1-5", "property_id": 1, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-1-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-2-1", "property_id": 2, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-2-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-2-2", "property_id": 2, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-2-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-2-3", "property_id": 2, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-2-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-2-4", "property_id": 2, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-2-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-2-5", "property_id": 2, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-2-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-3-1", "property_id": 3, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-3-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-3-2", "property_id": 3, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-3-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-3-3", "property_id": 3, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-3-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-3-4", "property_id": 3, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-3-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-3-5", "property_id": 3, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-3-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-4-1", "property_id": 4, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-4-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-4-2", "property_id": 4, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-4-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-4-3", "property_id": 4, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-4-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-4-4", "property_id": 4, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-4-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-4-5", "property_id": 4, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-4-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-5-1", "property_id": 5, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-5-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-5-2", "property_id": 5, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-5-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-5-3", "property_id": 5, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-5-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-5-4", "property_id": 5, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-5-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-5-5", "property_id": 5, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-5-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-6-1", "property_id": 6, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-6-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-6-2", "property_id": 6, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-6-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-6-3", "property_id": 6, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-6-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-6-4", "property_id": 6, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-6-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-6-5", "property_id": 6, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-6-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-7-1", "property_id": 7, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-7-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-7-2", "property_id": 7, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-7-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-7-3", "property_id": 7, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-7-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-7-4", "property_id": 7, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-7-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-7-5", "property_id": 7, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-7-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-8-1", "property_id": 8, "doc_type": "Identitas pemilik / mitra", "title": "Identitas pemilik / mitra — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-8-dokumen-1.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-8-2", "property_id": 8, "doc_type": "Bukti hak atau kewenangan atas aset", "title": "Bukti hak atau kewenangan atas aset — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-8-dokumen-2.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-8-3", "property_id": 8, "doc_type": "Perjanjian pengelolaan / sewa", "title": "Perjanjian pengelolaan / sewa — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-8-dokumen-3.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-8-4", "property_id": 8, "doc_type": "Opini / tinjauan syariah", "title": "Opini / tinjauan syariah — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-8-dokumen-4.pdf", "created_at": "2026-12-12T09:00:00.000Z"}, {"id": "demo-8-5", "property_id": 8, "doc_type": "Laporan kondisi dan okupansi", "title": "Laporan kondisi dan okupansi — Contoh PDF Simulasi", "status": "Contoh simulasi", "notes": "PDF fiktif untuk demo; bukan bukti asli dan belum diverifikasi.", "file_url": "properti-8-dokumen-5.pdf", "created_at": "2026-12-12T09:00:00.000Z"}]);
 }
})();
// Migrate old demo PDF paths saved in this browser from the former subfolder to repository root.
try {
  const savedDocs = readLocal(LOCAL_DOCS_KEY);
  if (Array.isArray(savedDocs) && savedDocs.length) {
    const migratedDocs = savedDocs.map(doc => {
      if (!doc || typeof doc.file_url !== "string") return doc;
      const cleanUrl = doc.file_url.replace(/^\.?\/?dokumen-simulasi\//i, "");
      return cleanUrl === doc.file_url ? doc : { ...doc, file_url: cleanUrl };
    });
    if (JSON.stringify(savedDocs) !== JSON.stringify(migratedDocs)) {
      writeLocal(LOCAL_DOCS_KEY, migratedDocs);
    }
  }
} catch (migrationError) {
  console.warn("HUNIVEST: migrasi alamat PDF demo tidak berhasil", migrationError);
}
;
function isHunivestAdmin(){return !!currentUser && HUNIVEST_ADMIN_EMAILS.includes(String(currentUser.email||"").toLowerCase());}
function adminEscape(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function readLocal(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch{return [];}}
function writeLocal(key,value){localStorage.setItem(key,JSON.stringify(value));}
// Laporan triwulanan bawaan untuk demo: data ilustratif, bukan data usaha aktual.
(function seedQuarterlyDemoReports(){
 const existing=readLocal(LOCAL_QUARTERLY_KEY);
 if(existing.length && existing.every(r=>r.source==="Data simulasi bawaan prototipe")) return;
 const rows=[
  [1,36000000,21000000,100000000,60],[2,45000000,27000000,120000000,60],
  [3,27000000,16500000,80000000,60],[4,42000000,25500000,110000000,60],
  [5,24000000,15000000,70000000,60],[6,33000000,21000000,90000000,60],
  [7,30000000,19500000,85000000,60],[8,39000000,24000000,105000000,60]
 ];
 writeLocal(LOCAL_QUARTERLY_KEY,rows.map(([project_id,revenue,total_cost,total_investor_capital,investor_ratio])=>({
  project_id,period:"Triwulan III 2026 (Juli–September)",revenue,rent_cost:0,operating_cost:total_cost,
  total_investor_capital,investor_ratio,notes:"Data simulasi bawaan prototipe; bukan data usaha aktual.",simulation:true,source:"Data simulasi bawaan prototipe",created_at:"2026-10-05T09:00:00.000Z"
 })));
})();

function openLocalFileDB(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(LOCAL_DB_NAME,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("files"))req.result.createObjectStore("files");};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
}
async function saveLocalFile(id,file){
 const db=await openLocalFileDB();
 return new Promise((resolve,reject)=>{const tx=db.transaction("files","readwrite");tx.objectStore("files").put(file,id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});
}
async function openLocalFile(id){
 const db=await openLocalFileDB();
 return new Promise((resolve,reject)=>{const tx=db.transaction("files","readonly");const req=tx.objectStore("files").get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
}
function fillAdminPropertySelects(){
 ["#adminDocProperty","#adminHealthProperty"].forEach(sel=>{const el=$(sel);if(el)el.innerHTML=projects.map(p=>`<option value="${p.id}">${adminEscape(p.name)}</option>`).join("");});
}
function fmtAdminDate(v){return v?new Date(v).toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}):"—";}
async function loadAdminData(){
 if(!isHunivestAdmin())return;fillAdminPropertySelects();
 renderAdminTables(readLocal(LOCAL_DOCS_KEY),readLocal(LOCAL_HEALTH_KEY));
 renderAdminQuarterlyRows(readLocal(LOCAL_QUARTERLY_KEY));
}
function renderAdminTables(docs,health){
 const d=$("#adminDocumentsRows"),r=$("#adminHealthRows");
 if(d)d.innerHTML=docs.length?docs.slice().reverse().map(x=>`<tr><td>${adminEscape(projects.find(p=>p.id===Number(x.property_id))?.name||x.property_id)}</td><td>${adminEscape(x.doc_type)}<small>${adminEscape(x.title)}</small></td><td>${adminEscape(x.status)}</td><td>${fmtAdminDate(x.created_at)}</td><td>${x.file_url?`<a class="btn btn-outline btn-small pdf-open-link" href="./${adminEscape(x.file_url)}" target="_blank" rel="noopener">Lihat PDF</a>`:x.file_id?`<button class="btn btn-outline btn-small" type="button" data-admin-file="${adminEscape(x.file_id)}">Buka file</button>`:"Belum ada file"}</td></tr>`).join(""):'<tr><td colspan="5">Belum ada dokumen.</td></tr>';
 if(r)r.innerHTML=health.length?health.slice().reverse().map(x=>`<tr><td>${adminEscape(projects.find(p=>p.id===Number(x.property_id))?.name||x.property_id)}</td><td>${Number(x.occupied_rooms)}/${Number(x.total_rooms)} (${x.total_rooms?Math.round(x.occupied_rooms/x.total_rooms*100):0}%)</td><td>${rupiah(Number(x.rent_income))}</td><td>${rupiah(Number(x.operating_cost))}</td><td>${adminEscape(x.maintenance_status)}</td><td>${fmtAdminDate(x.created_at)}</td></tr>`).join(""):'<tr><td colspan="6">Belum ada laporan.</td></tr>';
}
function renderAdminQuarterlyRows(reports){
 const body=$("#adminQuarterlyRows");if(!body)return;
 body.innerHTML=reports.length?reports.slice().sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at))).map(r=>{
  const project=projects.find(p=>p.id===Number(r.project_id));
  const profit=Number(r.revenue)-Number(r.rent_cost)-Number(r.operating_cost);
  return `<tr><td>${adminEscape(project?.name||r.project_id)}</td><td>${adminEscape(r.period)}</td><td>${rupiah(r.revenue)}</td><td>${rupiah(Number(r.rent_cost)+Number(r.operating_cost))}</td><td>${rupiah(profit)}</td><td>${Number(r.investor_ratio)}%</td></tr>`;
 }).join(""):'<tr><td colspan="6">Belum ada laporan triwulanan.</td></tr>';
}
async function loadInvestorPropertyData(){
 const list=$("#investorVerificationList"),metrics=$("#investorHealthMetrics"),history=$("#investorHealthHistory");
 if(!list||!metrics)return;
 const filter=$("#investorPropertyFilter");
 if(filter&&!filter.dataset.ready){filter.innerHTML=projects.map(p=>`<option value="${p.id}">${adminEscape(p.name)}</option>`).join("");filter.dataset.ready="1";filter.addEventListener("change",loadInvestorPropertyData);}
 const selected=Number(filter?.value||projects[0].id);
 const docs=readLocal(LOCAL_DOCS_KEY).filter(d=>Number(d.property_id)===selected);
 const health=readLocal(LOCAL_HEALTH_KEY).filter(d=>Number(d.property_id)===selected).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
 const latestByType={};docs.forEach(d=>{if(!latestByType[d.doc_type])latestByType[d.doc_type]=d;});
 list.innerHTML=DOC_TYPES.map(type=>{
  const d=latestByType[type],status=d?.status||"Belum tersedia",ok=status==="Terverifikasi";
  const cls=ok?"status-success":status==="Ditolak"?"status-rejected":"status-pending";
  return `<div class="verification-row"><b>${ok?"✓ ":""}${adminEscape(type)}</b><span class="status-pill ${cls}">${adminEscape(status)}</span>${d?.file_url?`<a class="doc-view-link pdf-open-link" href="./${adminEscape(d.file_url)}" target="_blank" rel="noopener">Lihat PDF <span aria-hidden="true">↗</span></a>`:d?.file_id?`<button class="doc-view-link" type="button" data-admin-file="${adminEscape(d.file_id)}">Lihat dokumen ↗</button>`:""}</div>`;
 }).join("");
 const latest=health[0];
 if(latest){
  const occupancy=latest.total_rooms?Math.round(latest.occupied_rooms/latest.total_rooms*100):0;
  metrics.innerHTML=`<div><small>Status kamar</small><b>${latest.occupied_rooms} terisi dari ${latest.total_rooms} kamar</b></div><div><small>Okupansi</small><b>${occupancy}%</b></div><div><small>Pendapatan sewa</small><b>${rupiah(Number(latest.rent_income))}</b></div><div><small>Pemeliharaan</small><b>${adminEscape(latest.maintenance_status)}</b></div>`;
  if(history)history.innerHTML=`<p class="demo-note">Laporan terakhir: ${fmtAdminDate(latest.created_at)} · ${adminEscape(latest.notes||"Tidak ada catatan tambahan")}. Biaya operasional: ${rupiah(Number(latest.operating_cost))}.</p>`;
 }else{metrics.innerHTML='<div><small>Status kamar</small><b>Belum ada data demo</b></div><div><small>Okupansi</small><b>Belum dilaporkan</b></div><div><small>Pendapatan sewa</small><b>Belum dilaporkan</b></div><div><small>Pemeliharaan</small><b>Belum dilaporkan</b></div>';if(history)history.innerHTML="";}
}
$("#adminDocumentForm")?.addEventListener("submit",async e=>{
 e.preventDefault();if(!isHunivestAdmin()){toast("Masuk sebagai Admin Demo untuk mengelola data.");return;}
 const file=$("#adminDocFile").files[0];if(!file)return;
 if(file.size>5*1024*1024){toast("Ukuran file maksimal 5 MB untuk penyimpanan demo lokal.");return;}
 const id="doc-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
 try{await saveLocalFile(id,file);}catch(err){toast("Penyimpanan browser tidak tersedia atau penuh.");return;}
 const docs=readLocal(LOCAL_DOCS_KEY);
 docs.push({id, file_id:id,property_id:Number($("#adminDocProperty").value),doc_type:$("#adminDocType").value,title:$("#adminDocTitle").value.trim(),status:$("#adminDocStatus").value,notes:$("#adminDocNotes").value.trim(),created_at:new Date().toISOString()});
 writeLocal(LOCAL_DOCS_KEY,docs);e.target.reset();fillAdminPropertySelects();toast("Dokumen tersimpan di browser demo ini.");loadAdminData();loadInvestorPropertyData();
});
$("#adminHealthForm")?.addEventListener("submit",e=>{
 e.preventDefault();if(!isHunivestAdmin())return;
 const total=Number($("#adminTotalRooms").value),occupied=Number($("#adminOccupiedRooms").value);
 if(occupied>total){toast("Kamar terisi tidak boleh melebihi total kamar.");return;}
 const reports=readLocal(LOCAL_HEALTH_KEY);
 reports.push({property_id:Number($("#adminHealthProperty").value),total_rooms:total,occupied_rooms:occupied,rent_income:Number($("#adminRentIncome").value),operating_cost:Number($("#adminOperatingCost").value),maintenance_status:$("#adminMaintenance").value,notes:$("#adminHealthNotes").value.trim(),created_at:new Date().toISOString()});
 writeLocal(LOCAL_HEALTH_KEY,reports);e.target.reset();fillAdminPropertySelects();toast("Laporan tersimpan di browser demo ini.");loadAdminData();loadInvestorPropertyData();
});

$("#adminRefresh")?.addEventListener("click",loadAdminData);
document.addEventListener("click",async e=>{
const btn=e.target.closest("[data-admin-file]");if(!btn)return;
 try{const file=await openLocalFile(btn.dataset.adminFile);if(!file){toast("File tidak ditemukan di penyimpanan browser ini.");return;}const url=URL.createObjectURL(file);const tab=window.open(url,"_blank");if(!tab){const a=document.createElement("a");a.href=url;a.download=file.name;a.click();}setTimeout(()=>URL.revokeObjectURL(url),60000);}catch{toast("Tidak dapat membuka file pada browser ini.");}
});
async function logout(){
  demoMode=false;localStorage.removeItem("hunivest_demo_user");
  currentUser=null;showPublic();toast("Kamu sudah keluar dari mode demo.");
}

// Public page events
$("#publicSearch").addEventListener("input",renderPublicProjects);
$("#publicCategory").addEventListener("change",renderPublicProjects);
renderPublicProjects();
$("#publicCalculate").addEventListener("click",()=>calculate("#publicAmount","#publicYield","#publicPeriod","#publicResult","#publicProfit"));
["#publicAmount","#publicYield","#publicPeriod"].forEach(id=>$(id).addEventListener("change",()=>calculate("#publicAmount","#publicYield","#publicPeriod","#publicResult","#publicProfit")));
calculate("#publicAmount","#publicYield","#publicPeriod","#publicResult","#publicProfit");
$(".menu-toggle").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));
$$(".main-nav a").forEach(a=>a.addEventListener("click",()=>$(".main-nav").classList.remove("open")));

// Navigation/auth triggers
document.addEventListener("click",e=>{
  const receiptButton=e.target.closest("[data-receipt-id]");
  if(receiptButton){const saved=JSON.parse(localStorage.getItem("hunivest_last_receipt")||"null");if(saved&&saved.id===receiptButton.dataset.receiptId)showReceipt(saved);else toast("Struk demo tidak ditemukan di perangkat ini.");return;}
  const auth=e.target.closest("[data-auth-view]");
  if(auth){e.preventDefault();setAuthView(auth.dataset.authView);return;}
  const page=e.target.closest("[data-page]");
  if(page){e.preventDefault();if(!currentUser){setAuthView("login");return;}showPage(page.dataset.page);if(page.dataset.page==="reports")renderInvestorReport();return;}
  const project=e.target.closest("[data-open-project]");
  if(project){openProject(project.dataset.openProject);return;}
  const impact=e.target.closest("[data-impact-toggle]");
  if(impact){const key=impact.dataset.impactToggle;const detail=$("#impact-"+key);if(detail){const opening=detail.classList.contains("hidden");detail.classList.toggle("hidden");impact.textContent=opening?"Tutup penjelasan ↑":"Lihat contoh dampak ↗";}return;}
});
$("#backToPublic").addEventListener("click",e=>{e.preventDefault();showPublic();});
$("#authBack").addEventListener("click",showPublic);
$("#logoutButton").addEventListener("click",logout);
$("#profilePhotoInput").addEventListener("change",e=>{
  const file=e.target.files?.[0]; if(!file)return;
  if(!file.type.startsWith("image/")){toast("Pilih file gambar yang valid.");e.target.value="";return;}
  if(file.size>2*1024*1024){toast("Ukuran foto maksimal 2 MB agar penyimpanan demo tidak penuh.");e.target.value="";return;}
  const reader=new FileReader();reader.onload=()=>saveProfileAvatar(reader.result);reader.readAsDataURL(file);
  e.target.value="";
});
$$(".avatar-choice").forEach(btn=>btn.addEventListener("click",()=>saveProfileAvatar(btn.dataset.avatar)));
$("#removeProfilePhoto").addEventListener("click",()=>saveProfileAvatar(null));
$("#settingsLogout").addEventListener("click",logout);
$("#sidebarToggle").addEventListener("click",()=>$("#investorSidebar").classList.toggle("open"));
$("#marketSearch").addEventListener("input",renderInvestorProjects);
$("#marketCategory").addEventListener("change",renderInvestorProjects);

// Demo login investor lokal.
$("#demoLoginButton").addEventListener("click",()=>{
  demoMode=true;
  currentUser={email:"investor@hunivest.demo",user_metadata:{full_name:"Investor Demo"}};
  localStorage.setItem("hunivest_demo_user",JSON.stringify(currentUser));
  showInvestor(currentUser);toast("Berhasil masuk ke mode demo. Semua transaksi bersifat virtual.");
});
$("#adminDemoLoginButton").addEventListener("click",()=>{
  demoMode=true;
  currentUser={email:"admin@hunivest.demo",user_metadata:{full_name:"Admin HUNIVEST Demo"}};
  localStorage.setItem("hunivest_demo_user",JSON.stringify(currentUser));
  showInvestor(currentUser);showPage("admin");toast("Masuk sebagai Admin Demo. Data hanya tersimpan di browser ini.");
});

// Login dan pendaftaran lokal untuk prototype demo — tidak memakai server/auth eksternal.
$("#registerForm").addEventListener("submit",e=>{
 e.preventDefault();
 const fullName=$("#registerName").value.trim(),email=$("#registerEmail").value.trim();
 if(!fullName||!email){toast("Lengkapi nama dan email untuk akun demo.");return;}
 const user={email,user_metadata:{full_name:fullName}};
 localStorage.setItem("hunivest_demo_user",JSON.stringify(user));demoMode=true;showInvestor(user);toast("Akun demo berhasil dibuat. Data hanya tersimpan di browser ini.");
});
$("#loginForm").addEventListener("submit",e=>{
 e.preventDefault();
 const email=$("#loginEmail").value.trim();
 if(!email){toast("Masukkan email untuk masuk mode demo.");return;}
 const user={email,user_metadata:{full_name:email=== "admin@hunivest.demo"?"Admin HUNIVEST":"Investor Demo"}};
 localStorage.setItem("hunivest_demo_user",JSON.stringify(user));demoMode=true;showInvestor(user);
 toast(email==="admin@hunivest.demo"?"Berhasil masuk sebagai Admin Demo.":"Berhasil masuk ke mode demo.");
});
const savedDemoUser=localStorage.getItem("hunivest_demo_user");
if(savedDemoUser){try{demoMode=true;currentUser=JSON.parse(savedDemoUser);showInvestor(currentUser);}catch{localStorage.removeItem("hunivest_demo_user");showPublic();}}
else{showPublic();}

// Wallet export as PDF
function escapePDFText(value){
  return String(value ?? "").replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
}
function downloadTransactionsPDF(){
  const rows = demoTransactions.map(t => `<tr><td>${escapePDFText(t.title)}</td><td>${escapePDFText(t.date)}</td><td>${escapePDFText(t.type)}</td><td>${escapePDFText(t.amount)}</td><td>${escapePDFText(t.status)}</td></tr>`).join("");
  const popup = window.open("", "_blank");
  if(!popup){ alert("Izinkan pop-up untuk HUNIVEST agar laporan PDF dapat dibuat."); return; }
  popup.document.open();
  popup.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>HUNIVEST - Riwayat Transaksi Demo</title>
  <style>
  @page{size:A4;margin:18mm}*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#292a28}
  h1{font:bold 24px Georgia,serif;margin:0 0 6px}p{color:#666;margin:4px 0 18px}
  .tag{display:inline-block;padding:6px 10px;background:#f1ede5;border-radius:20px;font-size:10px;letter-spacing:.08em}
  table{width:100%;border-collapse:collapse;margin-top:20px}th,td{padding:10px 7px;border-bottom:1px solid #e8e2d8;text-align:left;vertical-align:top}
  th{background:#f7f5f0;font-size:10px;text-transform:uppercase}td{font-size:11px}
  .foot{margin-top:24px;padding-top:12px;border-top:1px solid #e8e2d8;color:#777;font-size:10px}
  .actions{margin:18px 0}.actions button{border:0;border-radius:20px;background:#292a28;color:white;padding:10px 18px;cursor:pointer}
  @media print{.actions{display:none}}
  </style></head><body>
  <span class="tag">HUNIVEST • MODE SIMULASI</span><h1>Riwayat Transaksi</h1>
  <p>Ringkasan aktivitas akun demonstrasi. Tanggal cetak: ${new Date().toLocaleDateString("id-ID")}</p>
  <div class="actions"><button onclick="window.print()">Cetak / Simpan sebagai PDF</button></div>
  <table><thead><tr><th>Aktivitas</th><th>Tanggal</th><th>Jenis</th><th>Nominal</th><th>Status</th></tr></thead>
  <tbody>${rows || '<tr><td colspan="5">Belum ada transaksi.</td></tr>'}</tbody></table>
  <div class="foot">Dokumen ini merupakan laporan simulasi HUNIVEST, bukan bukti transaksi uang sungguhan atau laporan keuangan resmi.</div>
  <script>window.onload=()=>setTimeout(()=>window.print(),350);</script></body></html>`);
  popup.document.close();
}
const downloadTransactionsButton=$("#downloadTransactions");
if(downloadTransactionsButton){
  downloadTransactionsButton.textContent="Unduh PDF ↓";
  downloadTransactionsButton.addEventListener("click",downloadTransactionsPDF);
}
function getReportPurchases(){
  return demoTransactions.filter(t=>t.receiptId).map(t=>{
    const receipt=JSON.parse(localStorage.getItem("hunivest_receipt_"+t.receiptId)||"null");
    return receipt ? {...receipt,transactionDate:t.date} : null;
  }).filter(Boolean);
}
function getQuarterLabel(date=new Date()){
  const quarter=Math.floor(date.getMonth()/3)+1;
  const year=date.getFullYear();
  const monthStart=(quarter-1)*3;
  const start=new Date(year,monthStart,1).toLocaleDateString("id-ID",{month:"short"});
  const end=new Date(year,monthStart+2,1).toLocaleDateString("id-ID",{month:"short"});
  return `Triwulan ${quarter} ${year} (${start}–${end})`;
}
function renderProjectPortfolio(){
  const purchases=getReportPurchases();
  const byProject=new Map();
  purchases.forEach(r=>{
    const key=Number(r.projectId)||projects.find(p=>p.name===r.property)?.id;
    if(!key)return;
    const current=byProject.get(key)||{tokens:0,capital:0};
    current.tokens+=Number(r.count)||0; current.capital+=Number(r.total)||0;
    byProject.set(key,current);
  });
  const reports=readLocal(LOCAL_QUARTERLY_KEY);
  const rows=$("#projectPortfolioRows");
  if(rows){
    const entries=projects.filter(p=>byProject.has(p.id));
    rows.innerHTML=entries.length?entries.map(p=>{
      const holding=byProject.get(p.id),report=reports.find(r=>Number(r.project_id)===p.id);
      if(!report)return `<tr><td><b>${p.name}</b><br><small>${p.location}</small></td><td>${holding.tokens.toLocaleString("id-ID")}</td><td>${rupiah(holding.capital)}</td><td>Menunggu laporan</td><td>Belum tersedia</td><td>Belum dihitung</td></tr>`;
      const profit=Number(report.revenue)-Number(report.rent_cost)-Number(report.operating_cost),pool=Number(report.total_investor_capital)||0;
      const investorShare=profit>0&&pool>0?profit*(Number(report.investor_ratio)||0)/100*(holding.capital/pool):0;
      return `<tr><td><b>${p.name}</b><br><small>${p.location}</small></td><td>${holding.tokens.toLocaleString("id-ID")}</td><td>${rupiah(holding.capital)}</td><td>${report.period}</td><td>${rupiah(profit)}</td><td>${profit>0&&pool>0?rupiah(investorShare):"Tidak ada laba dibagikan"}</td></tr>`;
    }).join(""):'<tr><td colspan="6">Belum ada kontribusi modal. Lihat laporan usaha setiap proyek di bagian bawah.</td></tr>';
  }
  const reportRows=$("#quarterlyReportRows");
  if(reportRows){
    reportRows.innerHTML=projects.map(p=>{
      const report=reports.find(r=>Number(r.project_id)===p.id);if(!report)return `<tr><td>${p.name}</td><td colspan="5">Laporan belum tersedia</td></tr>`;
      const costs=Number(report.rent_cost)+Number(report.operating_cost),profit=Number(report.revenue)-costs,holding=byProject.get(p.id),pool=Number(report.total_investor_capital)||0;
      const personal=holding&&profit>0&&pool>0?rupiah(profit*(Number(report.investor_ratio)||0)/100*(holding.capital/pool)):holding?"Tidak ada pembagian":"Belum berpartisipasi";
      return `<tr><td><b>${p.name}</b></td><td>${rupiah(report.revenue)}</td><td>${rupiah(costs)}</td><td>${rupiah(profit)}</td><td>${Number(report.investor_ratio)}% : ${100-Number(report.investor_ratio)}%</td><td>${personal}</td></tr>`;
    }).join("");
  }
  const totalCapital=purchases.reduce((sum,r)=>sum+(Number(r.total)||0),0),totalTokens=purchases.reduce((sum,r)=>sum+(Number(r.count)||0),0);
  const capitalEl=$("#walletContributionTotal");if(capitalEl)capitalEl.textContent=rupiah(totalCapital);
  const tokenEl=$("#walletTokenTotal");if(tokenEl)tokenEl.textContent=totalTokens.toLocaleString("id-ID")+" token";
  const label=$("#quarterlyPeriodLabel");if(label)label.textContent="Triwulan III 2026 · Juli–September · data simulasi bawaan";
  const status=$("#quarterlyProjectStatus");if(status)status.textContent="Laporan contoh sudah tersedia otomatis untuk seluruh proyek. Angka pendapatan, biaya, modal, dan pembagian merupakan data simulasi, bukan hasil usaha aktual atau data terverifikasi.";
}

function renderInvestorReport(){
  const purchases=getReportPurchases();
  const tokens=purchases.reduce((sum,r)=>sum+Number(r.count||0),0);
  const total=purchases.reduce((sum,r)=>sum+Number(r.total||0),0);
  const name=currentUser?.user_metadata?.full_name||currentUser?.email?.split("@")[0]||"Investor Demo";
  const period=new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});
  const set=(id,value)=>{const el=$(id);if(el)el.textContent=value;};
  set("reportPeriod",`Nama investor: ${name} · Dibuat: ${period} · Laporan usaha disusun per triwulan untuk masing-masing proyek`);
  set("reportTokenCount",tokens.toLocaleString("id-ID")+" token");
  set("reportPurchaseValue",rupiah(total));
  const holdingRows=$("#reportHoldingRows"),transactionRows=$("#reportTransactionRows");
  const grouped=new Map();purchases.forEach(r=>{const key=Number(r.projectId)||projects.find(p=>p.name===r.property)?.id||r.property;const v=grouped.get(key)||{property:r.property,count:0,total:0};v.count+=Number(r.count)||0;v.total+=Number(r.total)||0;grouped.set(key,v);});
  if(holdingRows)holdingRows.innerHTML=grouped.size?[...grouped.values()].map(r=>`<tr><td>${r.property}</td><td>${Number(r.count).toLocaleString("id-ID")}</td><td>${rupiah(r.total)}</td><td>Mudharabah / Ijarah</td></tr>`).join(""):'<tr><td colspan="4">Belum ada kontribusi modal yang dikonfirmasi.</td></tr>';
  if(transactionRows)transactionRows.innerHTML=purchases.length?purchases.map(r=>`<tr><td>${r.transactionDate||r.date}</td><td>${r.id}</td><td>${r.property}</td><td>${Number(r.count).toLocaleString("id-ID")}</td><td>${rupiah(r.total)}</td></tr>`).join(""):'<tr><td colspan="5">Belum ada transaksi pembelian.</td></tr>';
}
function downloadInvestorPDF(){
  renderInvestorReport();
  if(!window.jspdf?.jsPDF){toast("Komponen PDF belum termuat. Periksa koneksi internet lalu coba lagi.");return;}
  const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:"mm",format:"a4"});
  const margin=16, pageW=210, contentW=178; let y=18;
  const name=currentUser?.user_metadata?.full_name||currentUser?.email?.split("@")[0]||"Investor Demo";
  const purchases=getReportPurchases(); const tokens=purchases.reduce((s,r)=>s+Number(r.count||0),0); const total=purchases.reduce((s,r)=>s+Number(r.total||0),0);
  const fmtDate=new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});
  const money=n=>rupiah(n);
  doc.setFillColor(31,67,51);doc.rect(0,0,pageW,43,"F");
  doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(18);doc.text("HUNIVEST",margin,18);
  doc.setFont("helvetica","normal");doc.setFontSize(9);doc.text("SATU TOKEN, SATU PARTISIPASI USAHA",margin,25);
  doc.setFont("helvetica","bold");doc.setFontSize(14);doc.text("LAPORAN PORTOFOLIO INVESTOR",margin,36);
  y=54;doc.setTextColor(35,48,40);doc.setFont("helvetica","bold");doc.setFontSize(11);doc.text("Informasi laporan",margin,y);y+=7;
  doc.setFont("helvetica","normal");doc.setFontSize(9);doc.text(`Nama investor: ${name}`,margin,y);y+=5;doc.text(`Tanggal dibuat: ${fmtDate}`,margin,y);y+=5;doc.text("Jenis akun: Demo / simulasi",margin,y);y+=10;
  doc.setFillColor(242,245,240);doc.roundedRect(margin,y,contentW,27,2,2,"F");
  doc.setFont("helvetica","normal");doc.setFontSize(8);doc.text("TOTAL TOKEN",margin+5,y+7);doc.text("NILAI PEMBELIAN",margin+68,y+7);doc.text("PERIODE LAPORAN",margin+127,y+7);
  doc.setFont("helvetica","bold");doc.setFontSize(11);doc.text(`${tokens.toLocaleString("id-ID")} token`,margin+5,y+17);doc.text(money(total),margin+68,y+17);doc.text("Setiap 3 bulan",margin+127,y+17);y+=38;
  const section=(title)=>{if(y>265){doc.addPage();y=20;}doc.setFont("helvetica","bold");doc.setFontSize(11);doc.setTextColor(31,67,51);doc.text(title,margin,y);y+=7;};
  const line=(txt)=>{doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(55,62,57);const lines=doc.splitTextToSize(txt,contentW);if(y+lines.length*4.5>278){doc.addPage();y=20;}doc.text(lines,margin,y);y+=lines.length*4.5+2;};
  section("Rincian pembelian token");
  if(!purchases.length)line("Belum ada pembelian token yang dikonfirmasi pada akun demo ini.");
  purchases.forEach((r,i)=>{line(`${i+1}. ${r.property} | ${Number(r.count).toLocaleString("id-ID")} token | ${money(r.total)} | ${r.date} | Struk: ${r.id}`);});
  section("Informasi akad dalam rancangan demo");
  line("Platform dengan investor: Mudharabah. Platform dengan mitra: Ijarah. Penjelasan ini menggambarkan rancangan simulasi HUNIVEST dan bukan pengesahan hukum atau fatwa atas akad produk nyata.");
  section("Catatan penting dan batasan laporan");
  line("Laporan dan pembagian hasil direncanakan setiap 3 bulan berdasarkan keuntungan aktual masing-masing proyek. Tidak ada keuntungan tetap atau jaminan hasil.");
  line("Token hanya mencatat kontribusi modal dalam proyek demo, bukan bukti kepemilikan tanah atau bangunan. Seluruh transaksi dalam dokumen ini bersifat virtual, bukan bukti pembayaran, sertifikat investasi, laporan audit, atau penawaran investasi.");
  line("Data diambil dari riwayat pembelian demo yang tersimpan secara lokal pada browser/perangkat ini. Data dapat berbeda atau hilang jika penyimpanan browser dihapus atau pengguna berpindah perangkat.");
  line("Sebelum digunakan untuk produk nyata, data aset, dasar perhitungan imbal hasil, legalitas, perlindungan investor, serta penerapan akad wajib diverifikasi oleh pihak profesional dan otoritas terkait.");
  const pages=doc.getNumberOfPages();for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(130,130,130);doc.text("HUNIVEST · DOKUMEN DEMO · BUKAN BUKTI INVESTASI",margin,289);doc.text(`Halaman ${i}/${pages}`,pageW-margin,289,{align:"right"});}
  doc.save(`HUNIVEST-Laporan-Investor-Demo-${new Date().toISOString().slice(0,10)}.pdf`);
}
$("#downloadReport").addEventListener("click",downloadInvestorPDF);


// Auto-Zakat educational calculator
// Token purchase flow: review details first, then explicitly confirm the virtual transaction.
function updateBuyEstimate(){
  const raw=Number($("#buyTokenCount")?.value)||1;
  const count=Math.max(1,Math.floor(raw));
  if($("#buyEstimate"))$("#buyEstimate").textContent=`Total kontribusi: ${rupiah(count*TOKEN_PRICE)} · Laporan hasil usaha setiap 3 bulan jika ada keuntungan.`;
}
function openPurchaseReview(){
  const raw=Number($("#buyTokenCount").value);
  const count=Math.floor(raw);
  if(!Number.isFinite(count)||count<1){toast("Masukkan jumlah token minimal 1.");return;}
  const total=count*TOKEN_PRICE;
  $("#reviewPropertyName").textContent=activeProject.name;
  $("#reviewPropertyLocation").textContent=activeProject.location;
  $("#reviewPropertyImage").src=assetUrl(activeProject.image);
  $("#reviewTokenCount").textContent=count.toLocaleString("id-ID")+" token";
  $("#reviewTotal").textContent=rupiah(total);
  const reviewPeriod=$("#reviewProfit"); if(reviewPeriod)reviewPeriod.textContent="Setiap 3 bulan";
  $("#reviewAsset").textContent=activeProject.assetBasis;
  $("#reviewBalance").textContent=rupiah(demoBalance);
  $("#reviewAfter").textContent=rupiah(demoBalance-total);
  $("#reviewConfirm").disabled=total>demoBalance;
  $("#reviewBalanceWarning").textContent=total>demoBalance?"Saldo virtual tidak mencukupi. Kurangi jumlah token atau isi saldo demo.":"Periksa detail di atas sebelum menyetujui transaksi simulasi.";
  $("#purchaseReview").classList.remove("hidden");
  document.body.classList.add("modal-open");
}
function closePurchaseReview(){
  $("#purchaseReview").classList.add("hidden");
  document.body.classList.remove("modal-open");
}
$("#detailSimulate").addEventListener("click",openPurchaseReview);
$("#reviewClose").addEventListener("click",closePurchaseReview);
$("#reviewCancel").addEventListener("click",closePurchaseReview);
$("#purchaseReview").addEventListener("click",e=>{if(e.target.id==="purchaseReview")closePurchaseReview();});
$("#reviewConfirm").addEventListener("click",()=>{
  const count=Math.floor(Number($("#buyTokenCount").value));
  const total=count*TOKEN_PRICE;
  if(count<1||total>demoBalance){toast("Jumlah token tidak valid atau saldo demo tidak cukup.");return;}
  demoBalance-=total;
  const date=new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});
  const receiptId="HNV-DEMO-"+Date.now().toString().slice(-8);
  const receipt={id:receiptId,projectId:activeProject.id,property:activeProject.name,location:activeProject.location,count,total,date,reportingPeriodMonths:REPORTING_MONTHS,akadInvestor:"Mudharabah",akadPartner:"Ijarah",asset:activeProject.assetBasis,image:assetUrl(activeProject.image)};
  demoTransactions.unshift({title:`Kontribusi modal ${count} token — ${activeProject.name}`,date,type:"Kontribusi modal · Simulasi",amount:rupiah(total),status:"Tercatat · Simulasi",receiptId,projectId:activeProject.id,akad:"Mudharabah / Ijarah"});
  localStorage.setItem("hunivest_demo_balance",String(demoBalance));
  localStorage.setItem("hunivest_demo_transactions",JSON.stringify(demoTransactions));
  localStorage.setItem("hunivest_demo_tokens",String(Number(localStorage.getItem("hunivest_demo_tokens")||0)+count));
  calculateZakat();
  localStorage.setItem("hunivest_last_receipt",JSON.stringify(receipt));
  localStorage.setItem("hunivest_receipt_"+receiptId,JSON.stringify(receipt));
  closePurchaseReview();renderDashboard();showReceipt(receipt);toast(`Simulasi pembelian ${count} token berhasil. Saldo virtual diperbarui.`);
});
$("#buyTokenCount").addEventListener("input",updateBuyEstimate);

function showReceipt(r){
  if(!r){ try{r=JSON.parse(localStorage.getItem("hunivest_last_receipt")||"null");}catch(_){r=null;} }
  const modal=$("#receiptModal"); if(!modal||!r)return;
  $("#receiptId").textContent=r.id; $("#receiptDate").textContent=r.date;
  $("#receiptProperty").textContent=r.property; $("#receiptLocation").textContent=r.location;
  $("#receiptTokens").textContent=r.count.toLocaleString("id-ID")+" token";
  $("#receiptUnitPrice").textContent=rupiah(TOKEN_PRICE); $("#receiptTotal").textContent=rupiah(r.total);
  const receiptPeriod=$("#receiptProfit"); if(receiptPeriod)receiptPeriod.textContent="Setiap 3 bulan · sesuai laba aktual";
  $("#receiptAkadInvestor").textContent="Mudharabah — hubungan Platform dengan Investor";
  $("#receiptAkadPartner").textContent="Ijarah — hubungan Platform dengan Mitra";
  $("#receiptAsset").textContent=r.asset;
  modal.classList.remove("hidden"); document.body.classList.add("modal-open");
}
function closeReceipt(){ $("#receiptModal")?.classList.add("hidden"); document.body.classList.remove("modal-open"); }
$("#receiptClose")?.addEventListener("click",closeReceipt);
$("#receiptDone")?.addEventListener("click",()=>{closeReceipt();showPage("wallet");});
$("#receiptPrint")?.addEventListener("click",()=>window.print());

function getPurchasedTokenCount(){ return Math.max(0, Number(localStorage.getItem("hunivest_demo_tokens") || 0)); }
function calculateZakat(){
  const tokens=getPurchasedTokenCount();
  const tokenValue=tokens*TOKEN_PRICE;
  const cash=Math.max(0,Number($("#zakatCash").value)||0);
  const debt=Math.max(0,Number($("#zakatDebt").value)||0);
  const goldPrice=Math.max(0,Number($("#zakatGoldPrice").value)||0);
  const nisab=goldPrice*85;
  const gross=tokenValue+cash;
  const net=Math.max(0,gross-debt);
  const haulDate=$("#zakatHaulDate").value;
  const selectedHaulTime=haulDate?new Date(haulDate+"T00:00:00").getTime():NaN;
  const todayStart=new Date(); todayStart.setHours(0,0,0,0);
  const futureHaul=Number.isFinite(selectedHaulTime)&&selectedHaulTime>todayStart.getTime();
  const haulDays=haulDate&&!futureHaul?Math.floor((todayStart.getTime()-selectedHaulTime)/86400000):-1;
  const reached=nisab>0&&net>=nisab;
  const haulMet=haulDays>=354&&!futureHaul;
  const due=reached&&haulMet;
  const amount=due?net*.025:0;
  $("#zakatTokenCount").value=tokens.toLocaleString("id-ID")+" token";
  $("#zakatTokenValue").value=rupiah(tokenValue);
  $("#zakatResult").textContent=rupiah(amount);
  $("#zakatBreakdown").textContent=`Nilai token ${rupiah(tokenValue)} + uang/tabungan ${rupiah(cash)} − utang jatuh tempo ${rupiah(debt)} = harta bersih ${rupiah(net)}. Nisab 85 gram × ${rupiah(goldPrice)} = ${rupiah(nisab)}. Kadar 2,5%.`;
  if(!tokens && !cash){
    $("#zakatStatus").textContent="Belum ada harta yang dimasukkan";
    $("#zakatExplanation").textContent="Belum ada token pembelian yang tercatat. Masukkan uang/tabungan yang benar-benar kamu miliki jika ingin menghitung harta lainnya.";
  } else if(!reached){
    $("#zakatStatus").textContent="Belum mencapai nisab";
    $("#zakatExplanation").textContent=`Harta bersih ${rupiah(net)} masih di bawah nisab ${rupiah(nisab)}. Saat ini belum ada zakat investasi yang dihitung dengan metode ini.`;
  } else if(!haulMet){
    $("#zakatStatus").textContent="Nisab tercapai, haul belum terpenuhi";
    $("#zakatExplanation").textContent=futureHaul?"Tanggal yang dimasukkan berada di masa depan. Masukkan tanggal sebenarnya saat harta pertama kali mencapai nisab.":haulDays<0?"Harta bersih sudah mencapai nisab, tetapi tanggal pertama kali mencapai nisab belum diisi. Isi tanggal yang benar agar masa haul dapat diperiksa.":`Baru ${haulDays} hari sejak tanggal yang dimasukkan. Metode ini mensyaratkan sekitar 354 hari (satu tahun Hijriah); zakat belum dihitung.`;
  } else {
    $("#zakatStatus").textContent="Nisab dan haul terpenuhi";
    $("#zakatExplanation").textContent=`Berdasarkan metode zakat investasi/surat berharga yang dipilih, harta bersih ${rupiah(net)} telah melewati nisab dan tanggal haul sudah lebih dari 354 hari. Estimasi zakat 2,5% dihitung dari harta bersih.`;
  }
}
$("#calculateZakat").addEventListener("click",calculateZakat);

// A clearly labeled test scenario lets users verify that the calculator can
// produce a non-zero result without falsifying their personal zakat record.
$("#zakatExample")?.addEventListener("click",()=>{
  $("#zakatCash").value="220000000";
  $("#zakatDebt").value="0";
  // Use the currently displayed gold-price input so the nisab and breakdown agree.
  const sampleDate=new Date(); sampleDate.setDate(sampleDate.getDate()-355);
  const yyyy=sampleDate.getFullYear();
  const mm=String(sampleDate.getMonth()+1).padStart(2,"0");
  const dd=String(sampleDate.getDate()).padStart(2,"0");
  $("#zakatHaulDate").value=`${yyyy}-${mm}-${dd}`;
  calculateZakat();
  toast("Contoh simulasi dimuat. Ini data latihan, bukan catatan harta atau tanggal haul pribadimu.");
});
["#zakatCash","#zakatDebt","#zakatGoldPrice","#zakatHaulDate"].forEach(id=>$(id).addEventListener("input",calculateZakat));
// Recalculate immediately whenever a simulated token purchase is confirmed.
calculateZakat();

// HUNIVEST demo knowledge assistant: rule-based, grounded in the displayed demo catalog.
// It is not connected to an external AI model and does not provide investment advice.
function assistantReply(q){
  const s=q.toLowerCase();
  const money=n=>rupiah(n);
  const list=projects.map((p,i)=>`${i+1}. ${p.name} — ${p.category}; lokasi: ${p.location}; harga token ${money(TOKEN_PRICE)} per token; periode laporan setiap 3 bulan`).join("\n");
  const findProject=()=>projects.find(p=>s.includes(p.name.toLowerCase()) || p.name.toLowerCase().split(/\s+/).some(w=>w.length>4 && s.includes(w)));
  const p=findProject();
  if(/halo|hai|assalam|selamat/.test(s)) return "Halo! Aku HUNIVEST Learning Assistant. Aku bisa jadi teman belajar investasi properti dan keuangan syariah: mulai dari tokenisasi, akad, cara membaca potensi hasil, risiko, sampai simulasi pembelian token kos. Kamu boleh bertanya dengan bahasa sehari-hari atau meminta contoh hitungan. Semua angka dan transaksi di website ini adalah data demo.";
  if(/beda.*mudharabah|mudharabah.*ijarah|perbedaan.*akad|akad.*apa/.test(s)) return `Perbedaannya: Mudharabah adalah kerja sama pengelolaan modal/usaha dengan pembagian keuntungan sesuai nisbah. Ijarah adalah sewa manfaat aset atau jasa dengan imbalan yang disepakati. Keduanya punya fungsi berbeda dan tidak boleh hanya ditempel sebagai label.\n\nDi demo HUNIVEST, alur konsep ditampilkan Platform → Investor: Mudharabah dan Platform → Mitra: Ijarah. Struktur hukum dan syariahnya tetap perlu ditinjau ahli serta dituangkan dalam perjanjian yang benar.`;
  if(/mudharabah|mudarabah/.test(s)) return `Mudharabah adalah akad kerja sama ketika satu pihak menyediakan modal (shahibul maal) dan pihak lain mengelola usaha (mudharib). Keuntungan dibagi berdasarkan nisbah yang disepakati, bukan nominal tetap yang dijamin. Kerugian usaha pada prinsipnya ditanggung pemilik modal sepanjang bukan akibat kelalaian, pelanggaran, atau kesalahan pengelola.

Dalam rancangan HUNIVEST demo, label Platform → Investor ditulis Mudharabah. Ini baru gambaran konsep; peran para pihak, sumber keuntungan, nisbah, risiko, dan dokumen akad wajib ditetapkan secara sah sebelum produk nyata.`;
  if(/ijarah/.test(s)) return `Ijarah adalah akad pemindahan hak manfaat suatu aset atau jasa dengan imbalan sewa (ujrah), tanpa otomatis memindahkan kepemilikan aset. Contoh sederhana: pemilik menyewakan manfaat kamar kos kepada penghuni dengan harga dan masa sewa yang disepakati.

Dalam rancangan HUNIVEST demo, label Platform → Mitra ditulis Ijarah. Pastikan objek manfaat, masa sewa, ujrah, tanggung jawab perawatan, dan pihak yang berakad jelas dalam dokumen sebenarnya.`;
  if(/beda.*mudharabah|mudharabah.*ijarah|perbedaan.*akad|akad.*apa/.test(s)) return `Perbedaannya: Mudharabah adalah kerja sama pengelolaan modal/usaha dengan pembagian keuntungan sesuai nisbah. Ijarah adalah sewa manfaat aset atau jasa dengan imbalan yang disepakati. Keduanya punya fungsi berbeda dan tidak boleh hanya ditempel sebagai label.

Di demo HUNIVEST, alur konsep ditampilkan Platform → Investor: Mudharabah dan Platform → Mitra: Ijarah. Struktur hukum dan syariahnya tetap perlu ditinjau ahli serta dituangkan dalam perjanjian yang benar.`;
  if(/contoh.*hitung|simulasi.*(untung|hasil)|hitung.*(keuntungan|imbal hasil)/.test(s)) return "Contoh mekanisme: pendapatan sewa satu proyek dikurangi biaya sewa kepada pemilik dan biaya operasional untuk memperoleh laba bersih. Jika ada laba yang dapat dibagikan, bagian investor dihitung berdasarkan porsi modalnya dan nisbah yang disepakati. Perhitungan dilakukan per proyek dan dilaporkan setiap 3 bulan. HUNIVEST demo belum mencatat laba aktual, sehingga tidak menampilkan nominal keuntungan yang dijanjikan.";
  const tokenQuestion=s.match(/(\d+(?:[.,]\d+)?)\s*token/);
  if(tokenQuestion && /berapa|hitung|hasil|keuntungan|per bulan|estimasi/.test(s)){const qty=Number(tokenQuestion[1].replace(",","."));if(Number.isFinite(qty)&&qty>0&&qty<=1000000){return `${qty.toLocaleString("id-ID")} token mencatat kontribusi modal simulasi sebesar ${money(qty*TOKEN_PRICE)}. Jumlah token saja tidak menentukan keuntungan. Hasil baru dapat dihitung setelah pendapatan dan biaya proyek diketahui, lalu laba bersih dibagikan berdasarkan nisbah yang disepakati. Laporan dilakukan setiap 3 bulan.`;}}
  if(/nisbah|bagi hasil|pembagian hasil/.test(s)) return "Nisbah adalah rasio pembagian keuntungan yang disepakati dalam akad, misalnya 60:40. Rasio itu diterapkan pada keuntungan yang menjadi dasar pembagian, bukan otomatis pada modal dan bukan jaminan nominal tetap. Sebelum bertransaksi, periksa siapa para pihak, berapa nisbahnya, bagaimana keuntungan dihitung, kapan dibagikan, biaya apa yang dipotong, dan bagaimana kerugian ditangani. Di HUNIVEST demo, nisbah final belum ditetapkan.";
  if(/kalau.*rugi|kerugian.*(siapa|ditanggung)|risiko.*(investor|pemilik modal)/.test(s)) return "Risiko dan penanggung kerugian bergantung pada akad serta penyebab kerugian. Dalam mudharabah, kerugian usaha normal pada prinsipnya mengurangi modal pemilik modal; pengelola menanggung kerugian jika terbukti lalai, melanggar kesepakatan, atau melakukan kesalahan. Dalam ijarah, kewajiban pemilik dan penyewa terkait aset/manfaat harus diatur sesuai sebab kerusakan dan perjanjian. Demo ini belum memiliki kontrak yang menetapkan pembagian tanggung jawab.";
  if(/cek.*(sebelum|legal)|legalitas|due diligence|apa yang harus diperiksa|periksa.*properti/.test(s)) return "Sebelum menilai proyek kos, periksa: (1) identitas pemilik dan pengelola; (2) bukti hak atas tanah/bangunan dan izin yang relevan; (3) persetujuan pemilik untuk skema kerja sama; (4) kondisi bangunan dan biaya perawatan; (5) jumlah kamar, tarif sewa, okupansi, dan bukti penerimaan; (6) biaya operasional dan pajak; (7) akad, nisbah/ujrah, hak investor, risiko, mekanisme pengaduan, serta cara keluar; (8) siapa yang mengaudit dan melaporkan dana. Data-data ini belum tersedia/terverifikasi di demo HUNIVEST.";
  if(/apa.*(yang|bisa).*dipelajari|materi|belajar investasi|edukasi/.test(s)) return "Kamu bisa belajar bertahap: 1) dasar investasi properti; 2) tokenisasi dan hak yang diwakili token; 3) akad Mudharabah dan Ijarah; 4) membaca harga token serta simulasi hasil; 5) memahami risiko dan pemeriksaan legalitas; 6) membaca transaksi dan struk demo; 7) zakat maal dan perbedaan nisab-haul. Pilih satu topik atau ketik 'mulai dari dasar' untuk penjelasan bertahap.";
  if(/mulai dari dasar|investasi properti itu apa|apa itu investasi/.test(s)) return "Investasi properti adalah penempatan dana pada aset atau kegiatan terkait properti dengan harapan memperoleh manfaat ekonomi, misalnya pendapatan sewa atau kenaikan nilai. Potensi tersebut disertai risiko: aset bisa kosong, biaya perawatan meningkat, penyewa terlambat membayar, atau nilai aset turun. Dalam skema tokenisasi, hal terpenting adalah memahami hak apa yang benar-benar diwakili token—bukan menganggap token otomatis sebagai sertifikat atau kepemilikan langsung.";
  if(/daftar|list|semua kos|kos.*sindang|properti apa|aset apa/.test(s)) return "Berikut katalog HUNIVEST di sekitar Sindangsari dan Kampus Baru UNTIRTA. Nilai token dan seluruh data proyek adalah DEMO, bukan penawaran resmi:\n"+list+"\n\nPilih nama properti tertentu jika ingin melihat ringkasannya.";
  if(/putri|khusus perempuan|khusus wanita/.test(s)) return "Berdasarkan keterangan katalog yang kamu berikan, Nayya Home adalah kos khusus putri. Detail fasilitas, harga sewa, ketersediaan kamar, dan aturan penghuni perlu dikonfirmasi langsung kepada pengelola.";
  if(/banding|beda|perbandingan/.test(s)) {
    const names=projects.filter(x=>s.includes(x.name.toLowerCase().split(/\s+/).filter(w=>w.length>3).join(" ")) || x.name.toLowerCase().split(/\s+/).some(w=>w.length>4&&s.includes(w)));
    const chosen=names.length>=2?names.slice(0,2):projects.slice(0,2);
    return "Perbandingan berdasarkan angka simulasi HUNIVEST:\n"+chosen.map(x=>`${x.name}: token ${money(x.token)}, laporan triwulanan, progres demo ${x.funding}%. Lokasi: ${x.location}.`).join("\n")+"\n\nAngka progres bukan data kinerja atau okupansi terverifikasi. Hasil usaha tidak dijanjikan dan akan dihitung per proyek setiap 3 bulan berdasarkan pendapatan serta biaya aktual.";
  }
  if(p) return `${p.name}\nKategori: ${p.category}\nLokasi menurut katalog: ${p.location}\nHarga token: ${money(TOKEN_PRICE)}\nMinimum pembelian: 1 token\nPeriode laporan: setiap 3 bulan; pembagian berdasarkan laba aktual proyek\nProgres pendanaan demo: ${p.funding}%\n\n${p.description}\n\nInformasi fasilitas, jumlah kamar, harga sewa, okupansi aktual, kepemilikan, dan legalitas belum diverifikasi. Buka Marketplace lalu tekan Lihat detail untuk mencoba simulasi pembelian.`;
  if(/beli|pembelian|cara.*invest|cara.*token|pesan token/.test(s)) return "Cara mencoba pembelian token di DEMO:\n1. Buka Marketplace.\n2. Pilih kos lalu tekan Lihat detail.\n3. Masukkan jumlah token (Rp10.000 per token).\n4. Periksa halaman konfirmasi yang memuat nominal kontribusi, akad ilustratif, aset dasar, dan periode laporan triwulanan.\n5. Tekan Konfirmasi pembelian simulasi.\n6. Buka Dompet & Transaksi untuk melihat catatannya.\n\nSaldo yang digunakan adalah saldo virtual di browser ini. Tidak ada pembayaran, kepemilikan, atau akad investasi sungguhan.";
  if(/harga|berapa.*token|modal|minimal|minimum|biaya.*beli/.test(s)) return p?`${p.name}: nilai kontribusi per token ${money(TOKEN_PRICE)}. Laporan hasil usaha dilakukan setiap 3 bulan dan pembagian hanya jika ada laba aktual sesuai nisbah.`:"Semua properti memakai nilai kontribusi simulasi Rp10.000 per token. Hasil tidak tetap dan tidak dijamin; laporan usaha dilakukan setiap 3 bulan per proyek.";
  if(/okupansi|terisi|kamar kosong|tingkat hunian/.test(s)) return "Okupansi adalah persentase kamar yang sedang tersewa dibandingkan total kamar yang tersedia. Contoh: jika 8 dari 10 kamar terisi, okupansi = 80%. HUNIVEST demo belum memiliki data okupansi aktual untuk kos-kos dalam katalog, jadi jangan menganggap angka progres pendanaan sebagai okupansi.";
  if(/risiko|aman|kerugian|rugi|jaminan|untung|keuntungan|imbal hasil|yield/.test(s)) return "Risiko investasi kos meliputi kamar kosong (vacancy), penyewa menunggak, biaya perawatan dan renovasi, kerusakan, perubahan permintaan, persaingan kos, sengketa, masalah legalitas, serta ketidakjelasan hak investor dan likuiditas token. Cara belajar menilainya: minta data okupansi dan arus kas historis, cek biaya, legalitas aset, kontrak pengelolaan, skenario terburuk, serta mekanisme keluar. Persentase di HUNIVEST hanya asumsi demo, bukan keuntungan yang dijanjikan atau dijamin.";
  if(/tokenisasi|token itu|apa itu token/.test(s)) return "Tokenisasi properti adalah konsep merepresentasikan hak atau kepentingan tertentu atas aset melalui token digital. Token tidak otomatis berarti sertifikat tanah atau kepemilikan langsung. Hak pemegang token, badan penerbit, perjanjian, legalitas, kustodian, dan mekanisme keluar harus jelas. HUNIVEST saat ini hanya simulasi edukatif.";
  if(/dashboard|portofolio/.test(s)) return "Dashboard merangkum saldo virtual, ringkasan portofolio, aset contoh, dan aktivitas simulasi. Nilai yang tampil merupakan data demonstrasi. Setelah mencoba pembelian token, cek aktivitasnya di Dompet & Transaksi.";
  if(/kalkulator|hitung.*hasil|simulasi.*hasil|estimasi/.test(s)) return "Kalkulator simulasi membantu menghitung ilustrasi nilai akhir dari modal, asumsi persentase tahunan, dan periode. Rumus demo menggunakan pertumbuhan majemuk: modal × (1 + tingkat tahunan)^jumlah tahun. Hasil tidak menjamin keuntungan dan belum memperhitungkan biaya, pajak, kekosongan kamar, atau risiko.";
  if(/zakat|nisab|haul/.test(s)) return "Auto-Zakat adalah kalkulator edukatif zakat maal. Masukkan total aset yang termasuk perhitungan, kurangi utang jatuh tempo, lalu bandingkan aset bersih dengan nisab. Jika memenuhi nisab dan haul, kalkulator menampilkan ilustrasi 2,5%. Penentuan aset, nisab, dan haul perlu mengikuti ketentuan syariah serta konsultasi lembaga zakat tepercaya.";
  if(/transaksi|dompet|saldo|deposit|tarik/.test(s)) return "Dompet & Transaksi menampilkan saldo virtual serta riwayat pembelian simulasi. Tombol beli hanya mengurangi saldo demo dan menambahkan catatan transaksi pada browser. Deposit dan penarikan uang sungguhan belum tersedia.";
  if(/laporan|unduh|csv/.test(s)) return "Menu Laporan menyediakan ringkasan portofolio demo dan unduhan PDF. Laporan hasil usaha disusun setiap 3 bulan per proyek. Bagian investor hanya dihitung jika laporan pendapatan dan biaya proyek tersedia; semua data masih simulasi lokal.";
  if(/dampak sosial|lingkungan|komunitas/.test(s)) return "Menu Dampak Sosial menampilkan contoh indikator yang dapat dinilai, seperti lingkungan, kontribusi komunitas, dan tata kelola. Nilai yang tampil bersifat ilustratif sampai ada data dan bukti dari pengelola properti.";
  if(/fasilitas|kamar mandi|wifi|parkir|ac|listrik|air|jumlah kamar/.test(s)) return "Detail fasilitas, jumlah kamar, biaya listrik dan air, Wi-Fi, parkir, serta kondisi bangunan belum tersedia atau terverifikasi pada katalog demo. Silakan konfirmasi langsung kepada pemilik/pengelola sebelum mengambil keputusan.";
  if(/lokasi|alamat|arah|maps|kampus/.test(s)) return "Katalog menggunakan nama dan petunjuk lokasi yang kamu berikan: sekitar Sindangsari, Kampus Baru UNTIRTA, Palima-Ciomas, Pesona Sindangheula, dan Palima Grand City. Alamat jalan, titik peta, serta jarak tempuh belum diverifikasi.";
  if(/kontak|telepon|wa|pemilik|pengelola/.test(s)) return "Nomor kontak pemilik atau pengelola belum tersedia di data demo. HUNIVEST tidak akan mengarang nomor telepon. Hubungi pengelola melalui sumber resmi atau informasi yang kamu miliki.";
  if(/bantuan|fitur|bisa apa|menu/.test(s)) return "Aku bisa membantu dengan: daftar kos, detail tiap properti, perbandingan kos, harga token simulasi, cara mencoba beli token, penjelasan risiko, okupansi, tokenisasi, dashboard, kalkulator, Auto-Zakat, dompet, transaksi, laporan, dan dampak sosial. Coba ketik salah satu topik itu.";
  return "Pertanyaanmu belum tercakup dalam panduan edukasi demo yang tersedia. Coba ubah menjadi pertanyaan yang lebih spesifik, misalnya: 'jelaskan Mudharabah dengan contoh', 'apa beda Ijarah dan Mudharabah?', 'bagaimana menghitung 10 token?', 'apa risiko kamar kosong?', atau 'apa yang harus dicek sebelum investasi kos?'. Aku tidak akan mengarang data fasilitas, kontak, legalitas, atau kinerja kos yang belum tersedia. Untuk topik syariah dan keputusan investasi nyata, gunakan juga rujukan ahli/lembaga berwenang.";
}
function sendAssistant(text){
  const q=(text||"").trim();if(!q)return;
  const box=$("#chatMessages");
  box.insertAdjacentHTML("beforeend",`<div class="chat-bubble user">${escapeHTML(q)}</div><div class="chat-bubble bot">${escapeHTML(assistantReply(q))}</div>`);
  $("#assistantQuestion").value="";box.scrollTop=box.scrollHeight;
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#assistantForm").addEventListener("submit",e=>{e.preventDefault();sendAssistant($("#assistantQuestion").value);});
$$("[data-prompt]").forEach(b=>b.addEventListener("click",()=>sendAssistant(b.dataset.prompt)));

// Sharia Hub demo interactions: transparent, assumption-based calculations only.
function calculateShariaDemo(){
  const gross=Math.max(0,Number($("#shariaGross").value)||0);
  const rent=Math.max(0,Number($("#shariaRent")?.value)||0);
  const costs=Math.max(0,Number($("#shariaCosts").value)||0);
  const ratio=Math.max(0,Math.min(100,Number($("#shariaRatio").value)||0));
  const net=gross-rent-costs;
  $("#shariaNet").textContent=rupiah(net);
  $("#shariaInvestor").textContent=rupiah(net>0?net*ratio/100:0);
  $("#shariaManager").textContent=rupiah(net>0?net*(100-ratio)/100:0);
  $("#shariaCalcNote").textContent=`Simulasi 3 bulan: pendapatan penghuni ${rupiah(gross)} − sewa kepada pemilik ${rupiah(rent)} − biaya operasional ${rupiah(costs)} = ${net>0?"laba bersih ":net<0?"kerugian ":"impas "}${rupiah(Math.abs(net))}. ${net>0?`Jika laba ini dapat dibagikan, nisbah ilustratif investor ${ratio}% dan pengelola ${100-ratio}%.`:"Tidak ada pembagian hasil karena tidak ada laba. Penanganan kerugian mengikuti akad dan penyebab kerugian."} Ini bukan penetapan nisbah atau janji hasil.`;
  return {gross,rent,costs,ratio,net};
}
$("#shariaCalculate")?.addEventListener("click",calculateShariaDemo);
["#shariaGross","#shariaRent","#shariaCosts","#shariaRatio"].forEach(id=>$(id)?.addEventListener("input",calculateShariaDemo));
$$("[data-risk]").forEach(btn=>btn.addEventListener("click",()=>{
  const base=calculateShariaDemo();
  const factors={optimis:1.1,moderat:0.85,pesimis:0.6};
  const labels={optimis:"Optimistis: pendapatan kotor naik 10%",moderat:"Moderat: pendapatan kotor turun 15%",pesimis:"Pesimistis: pendapatan kotor turun 40%"};
  const gross=base.gross*factors[btn.dataset.risk];
  const net=gross-base.rent-base.costs;
  const share=net>0?net*base.ratio/100:0;
  $("#scenarioResult").textContent=`${labels[btn.dataset.risk]}. Hasil setelah sewa pemilik dan biaya operasional: ${rupiah(net)}. ${net>0?`Bagian investor pada nisbah ilustratif ${base.ratio}%: ${rupiah(share)}.`:"Tidak ada laba yang dapat dibagikan pada skenario ini."}`;
}));
calculateShariaDemo();

// Initial view: the auth session handler decides which shell is visible.

// HUNIVEST appearance preference. Buttons are explicit and persist on this device.
(function(){
  function setupHunivestTheme(){
    const lightBtn = document.getElementById("themeLightButton");
    const darkBtn = document.getElementById("themeDarkButton");
    const label = document.getElementById("themeModeLabel");
    const desc = document.getElementById("themeDescription");
    if(!lightBtn || !darkBtn) return;

    function setTheme(mode){
      const dark = mode === "dark";
      document.body.classList.toggle("dark-mode", dark);
      document.documentElement.setAttribute("data-hunivest-theme", dark ? "dark" : "light");
      lightBtn.classList.toggle("active", !dark);
      darkBtn.classList.toggle("active", dark);
      lightBtn.setAttribute("aria-pressed", String(!dark));
      darkBtn.setAttribute("aria-pressed", String(dark));
      if(label) label.textContent = "Tampilan aktif: " + (dark ? "Gelap" : "Terang");
      if(desc) desc.textContent = dark
        ? "Mode gelap aktif. Warna halaman berubah menjadi gelap dan teks menjadi terang."
        : "Mode terang aktif. Tampilan putih hangat HUNIVEST.";
      try { localStorage.setItem("hunivest-theme", dark ? "dark" : "light"); } catch(e) {}
    }
    let initial = "light";
    try { initial = localStorage.getItem("hunivest-theme") || "light"; } catch(e) {}
    setTheme(initial);
    lightBtn.addEventListener("click", function(){ setTheme("light"); });
    darkBtn.addEventListener("click", function(){ setTheme("dark"); });
  }
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", setupHunivestTheme, {once:true});
  } else {
    setupHunivestTheme();
  }
})();
