// HUNIVEST — public site + investor dashboard + Supabase Auth
const SUPABASE_URL = "https://ljihjkncgtsgsbpfgyty.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_In6-rXgacTZDLXNHmFdvtg_iFhVa-4T";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const projects = [
  {id:1,name:"Teh Via Kost",location:"Sindangsari, depan gerbang utama Kampus Baru UNTIRTA",category:"Kos-kosan",token:10000,min:10000,funding:72,yield:5,units:"Kamar kos",image:"teh-via-kost.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan rumah kos dan unit kamar sewa di depan gerbang utama Kampus Baru UNTIRTA.",description:"Nama dan petunjuk lokasi mengikuti daftar yang diberikan pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah data simulasi HUNIVEST."},
  {id:2,name:"RedLiving Syariah MKostel - Tower A1 Kencana Loka",location:"Sindangsari, kawasan Kampus Baru UNTIRTA",category:"Kos-kosan",token:10000,min:10000,funding:84,yield:5,units:"Unit kamar",image:"redliving-mkostel.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan kos bergaya apartemen mini, Tower A1 Kencana Loka.",description:"Konsep apartemen mini sesuai keterangan pengguna. Angka token, progres, okupansi, dan proyeksi hasil hanya untuk demonstrasi."},
  {id:3,name:"Nayya Home",location:"Sindangsari, dekat Kampus Baru UNTIRTA",category:"Kos-kosan",token:10000,min:10000,funding:45,yield:5,units:"Kamar kos putri",image:"nayya-home.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan dan unit kamar kos khusus putri di kawasan Sindangsari.",description:"Khusus putri, sesuai daftar pengguna. Harga, progres, okupansi, dan proyeksi hasil merupakan data simulasi."},
  {id:4,name:"Citra Sindangsari Kost",location:"Pinggir jalan utama Palima-Ciomas, Sindangsari",category:"Kos-kosan",token:10000,min:10000,funding:91,yield:5,units:"Kamar kos",image:"citra-sindangsari.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan rumah kos di pinggir jalan utama Palima–Ciomas.",description:"Nama dan petunjuk lokasi mengikuti daftar pengguna. Seluruh angka finansial dan detail operasional adalah data contoh."},
  {id:5,name:"Humaira Kost",location:"Perumahan Pesona Sindangheula, Sindangsari",category:"Kos-kosan",token:10000,min:10000,funding:33,yield:5,units:"Kamar kos",image:"humaira-kost.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Bangunan rumah kos di kawasan Perumahan Pesona Sindangheula.",description:"Nama dan kawasan mengikuti daftar pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah simulasi."},
  {id:6,name:"Perumahan Pesona Sindangheula",location:"Sindangheula, kawasan Sindangsari",category:"Kontrakan / Perumahan",token:10000,min:10000,funding:64,yield:5,units:"Unit kontrakan",image:"pesona-sindangheula.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Unit rumah tinggal/kontrakan di kompleks Perumahan Pesona Sindangheula.",description:"Kompleks utama berburu kontrakan, sesuai keterangan pengguna. Data harga, progres, okupansi, dan hasil adalah simulasi."},
  {id:7,name:"KIKA Kost & Studio",location:"Kompleks Pesona, Blok E",category:"Kontrakan / Perumahan",token:10000,min:10000,funding:58,yield:5,units:"Unit kost & studio",image:"kika-kost-studio.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Unit kost dan studio di Kompleks Pesona Blok E.",description:"Nama dan lokasi mengikuti daftar pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah data simulasi."},
  {id:8,name:"Perumahan Palima Grand City",location:"Arah lampu merah Palima",category:"Kontrakan / Perumahan",token:10000,min:10000,funding:49,yield:5,units:"Unit sewa",image:"palima-grand-city.jpg",akad:"Platform → Investor: Mudharabah; Platform → Mitra: Ijarah (skema ilustrasi demo)",assetBasis:"Unit rumah tinggal/sewa di kawasan Palima Grand City.",description:"Alternatif arah lampu merah Palima, sesuai keterangan pengguna. Seluruh angka finansial dan detail unit merupakan simulasi."}
];

const transactions = [
  {title:"Alokasi token simulasi",date:"10 Des 2026",type:"Pembelian demo",amount:"Rp 2.000.000",status:"Simulasi"},
  {title:"Penambahan saldo demo",date:"05 Des 2026",type:"Deposit demo",amount:"Rp 5.000.000",status:"Simulasi"},
  {title:"Distribusi hasil ilustratif",date:"01 Des 2026",type:"Imbal hasil demo",amount:"Rp 125.000",status:"Simulasi"},
  {title:"Alokasi token simulasi",date:"18 Nov 2026",type:"Pembelian demo",amount:"Rp 1.500.000",status:"Simulasi"}
];

const TOKEN_PRICE = 10000;
const MONTHLY_PROFIT_PER_TOKEN = 500;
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
function assetUrl(filename){ return `assets/${filename}`; }
function projectCard(p){
  return `<article class="property-card"><div class="property-visual"><img src="${assetUrl(p.image)}" alt="Foto ilustrasi ${p.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/teh-via-kost.jpg'"><span class="property-chip">✓ ${p.category} · DEMO</span></div><div class="property-content"><h3>${p.name}</h3><div class="property-location">⌖ ${p.location}</div><div class="property-meta"><div>Harga per token<b>${rupiah(TOKEN_PRICE)}</b></div><div>Estimasi/bulan/token<b>${rupiah(MONTHLY_PROFIT_PER_TOKEN)}</b></div></div><div class="progress"><i style="width:${p.funding}%"></i></div><div class="property-bottom"><small>Progres simulasi ${p.funding}%</small><button data-open-project="${p.id}">Lihat detail ↗</button></div></div></article>`;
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
function renderDashboard(){
  const name=currentUser?.user_metadata?.full_name || currentUser?.email?.split("@")[0] || "Investor";
  const first=name.trim().split(/\s+/)[0];
  $("#welcomeName").textContent=first;
  $("#sidebarName").textContent=name;
  $("#sidebarEmail").textContent=currentUser?.email||"";
  $("#sidebarAvatar").textContent=first.charAt(0).toUpperCase();
  $("#topAvatar").textContent=first.charAt(0).toUpperCase();
  $("#settingsName").value=name;
  $("#settingsEmail").value=currentUser?.email||"";
  const bal=$("#dashboardBalance"); if(bal)bal.textContent=rupiah(demoBalance); const wb=$("#walletBalance");if(wb)wb.textContent=rupiah(demoBalance);
  const ownedTokens=18.5+Number(localStorage.getItem("hunivest_demo_tokens")||0);
  const dt=$("#dashboardTokenTotal");if(dt)dt.innerHTML=ownedTokens.toLocaleString("id-ID")+' <small class="unit">HNV</small>';
  const wt=$("#walletTokenTotal");if(wt)wt.textContent=ownedTokens.toLocaleString("id-ID")+" HNV";
  $("#dashboardHoldings").innerHTML=projects.slice(0,3).map((p,i)=>`<div class="holding-row"><div class="holding-thumb">${i===0?"⌂":i===1?"▤":"⌂"}</div><div><b>${p.name}</b><small>${p.category} · ${p.location}</small></div><strong>${[8,6.5,4][i]} HNV</strong></div>`).join("");
  $("#dashboardActivity").innerHTML=demoTransactions.slice(0,3).map(t=>`<div class="activity-row"><span class="activity-icon">↗</span><div><b>${t.title}</b><small>${t.date} · ${t.type}</small></div><strong>${t.amount}</strong></div>`).join("");
  $("#transactionRows").innerHTML=demoTransactions.map(t=>`<tr><td><b>${t.title}</b>${t.receiptId?`<br><button class="receipt-reopen" data-receipt-id="${t.receiptId}">Lihat struk</button>`:""}</td><td>${t.date}</td><td>${t.type}</td><td>${t.amount}</td><td><span class="status-pill">${t.status}</span></td></tr>`).join("");
}
function showPage(page){
  const allowed=["dashboard","marketplace","property","wallet","zakat","assistant","impact","reports","settings"];
  if(!allowed.includes(page))page="dashboard";
  $$(".app-page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  $$(".investor-nav [data-page]").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  const labels={dashboard:"Dashboard",marketplace:"Marketplace",property:"Detail Properti",wallet:"Dompet & Transaksi",zakat:"Auto-Zakat",assistant:"AI Assistant",impact:"Dampak Sosial",reports:"Laporan",settings:"Pengaturan Akun"};
  $("#topbarPage").textContent=labels[page];
  $("#investorSidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
function openProject(id){
  const p=projects.find(x=>x.id===Number(id)); if(!p)return;
  activeProject=p;
  $("#appDetailName").textContent=p.name;
  $("#appDetailLocation").textContent=p.location;
  $("#appDetailCategory").textContent=p.category;
  $("#appDetailToken").textContent=rupiah(TOKEN_PRICE)+" / token";
  $("#appDetailMin").textContent="1 token ("+rupiah(TOKEN_PRICE)+")";
  $("#appDetailYield").textContent=rupiah(MONTHLY_PROFIT_PER_TOKEN)+" / token / bulan";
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
  $("#authHeroTitle").innerHTML=view==="register"?"Mulai perjalanan<br><em>investasi syariah.</em>":"Satu Token,<br><em>Satu Kepemilikan.</em>";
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
  $("#publicSite").classList.add("hidden");
  $("#authScreen").classList.add("hidden");
  $("#investorApp").classList.remove("hidden");
  renderDashboard(); renderInvestorProjects(); showPage("dashboard");
}
async function logout(){
  if(!demoMode){
    const {error}=await supabaseClient.auth.signOut();
    if(error){toast("Gagal keluar: "+error.message);return;}
  }
  demoMode=false;localStorage.removeItem("hunivest_demo_user");
  currentUser=null;showPublic();toast("Kamu sudah keluar dari akun.");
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
  if(page){e.preventDefault();if(!currentUser){setAuthView("login");return;}showPage(page.dataset.page);return;}
  const project=e.target.closest("[data-open-project]");
  if(project){openProject(project.dataset.openProject);return;}
});
$("#backToPublic").addEventListener("click",e=>{e.preventDefault();showPublic();});
$("#authBack").addEventListener("click",showPublic);
$("#logoutButton").addEventListener("click",logout);
$("#settingsLogout").addEventListener("click",logout);
$("#sidebarToggle").addEventListener("click",()=>$("#investorSidebar").classList.toggle("open"));
$("#marketSearch").addEventListener("input",renderInvestorProjects);
$("#marketCategory").addEventListener("change",renderInvestorProjects);

// Demo login: works without email confirmation or a live Supabase account.
$("#demoLoginButton").addEventListener("click",()=>{
  demoMode=true;
  currentUser={email:"demo@hunivest.local",user_metadata:{full_name:"Investor Demo"}};
  localStorage.setItem("hunivest_demo_user",JSON.stringify(currentUser));
  showInvestor(currentUser);toast("Berhasil masuk ke mode demo. Semua transaksi bersifat virtual.");
});

// Supabase registration
$("#registerForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget,button=form.querySelector('button[type="submit"]');
  const fullName=$("#registerName").value.trim(),email=$("#registerEmail").value.trim(),password=$("#registerPassword").value;
  button.disabled=true;button.textContent="Memproses...";
  try{
    const {data,error}=await supabaseClient.auth.signUp({email,password,options:{data:{full_name:fullName},emailRedirectTo:window.location.href.split("#")[0]}});
    if(error)throw error;
    form.reset();
    if(data.session){showInvestor(data.user);toast("Akun berhasil dibuat. Selamat datang di HUNIVEST!");}
    else{setAuthView("login");toast("Pendaftaran berhasil. Silakan konfirmasi email, lalu masuk.");}
  }catch(err){toast("Pendaftaran gagal: "+(err.message||"Silakan coba lagi."));}
  finally{button.disabled=false;button.textContent="Buat akun";}
});

// Supabase login
$("#loginForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget,button=form.querySelector('button[type="submit"]');
  const email=$("#loginEmail").value.trim(),password=$("#loginPassword").value;
  button.disabled=true;button.textContent="Memproses...";
  try{
    const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});
    if(error)throw error;
    form.reset();showInvestor(data.user);toast("Berhasil masuk. Dashboard investor siap digunakan.");
  }catch(err){toast("Login gagal: "+(err.message||"Periksa email dan kata sandi."));}
  finally{button.disabled=false;button.textContent="Masuk";}
});

// Keep public/investor experience in sync with Supabase session on refresh.
const savedDemoUser=localStorage.getItem("hunivest_demo_user");
if(savedDemoUser){
  try{demoMode=true;currentUser=JSON.parse(savedDemoUser);showInvestor(currentUser);}
  catch{localStorage.removeItem("hunivest_demo_user");showPublic();}
}else{
  supabaseClient.auth.getSession().then(({data,error})=>{
    if(error){console.error(error);showPublic();return;}
    if(data.session)showInvestor(data.session.user);else showPublic();
  });
}
supabaseClient.auth.onAuthStateChange((_event,session)=>{
  if(session?.user){showInvestor(session.user);}
  else if(!session){currentUser=null;showPublic();}
});

// Wallet/report CSV export
function downloadCSV(filename,rows){
  const csv=rows.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
}
$("#downloadTransactions").addEventListener("click",()=>downloadCSV("HUNIVEST-riwayat-transaksi-demo.csv",[["Aktivitas","Tanggal","Jenis","Nominal","Status"],...demoTransactions.map(t=>[t.title,t.date,t.type,t.amount,t.status])]));
$("#downloadReport").addEventListener("click",()=>downloadCSV("HUNIVEST-laporan-portofolio-demo.csv",[["Laporan HUNIVEST — DEMO"],["Periode","Juli–Desember 2026"],["Nilai portofolio simulasi","Rp 24.850.000"],["Perubahan ilustratif","+4,8%"],["Proyek diikuti","3"],["Catatan","Seluruh data merupakan simulasi, bukan transaksi atau kepemilikan nyata."],[],["Nama Proyek","Kategori","Lokasi","Harga Token","Progres"],...projects.map(p=>[p.name,p.category,p.location,rupiah(p.token),p.funding+"%"])]));

// Auto-Zakat educational calculator
// Token purchase flow: review details first, then explicitly confirm the virtual transaction.
function updateBuyEstimate(){
  const raw=Number($("#buyTokenCount")?.value)||1;
  const count=Math.max(1,Math.floor(raw));
  if($("#buyEstimate"))$("#buyEstimate").textContent=`Total: ${rupiah(count*TOKEN_PRICE)} · Estimasi/bulan: ${rupiah(count*MONTHLY_PROFIT_PER_TOKEN)}`;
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
  $("#reviewProfit").textContent=rupiah(count*MONTHLY_PROFIT_PER_TOKEN)+" / bulan";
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
  const receipt={id:receiptId,property:activeProject.name,location:activeProject.location,count,total,date,profit:count*MONTHLY_PROFIT_PER_TOKEN,akadInvestor:"Mudharabah",akadPartner:"Ijarah",asset:activeProject.assetBasis,image:assetUrl(activeProject.image)};
  demoTransactions.unshift({title:`Pembelian ${count} token — ${activeProject.name}`,date,type:"Pembelian token · Demo",amount:rupiah(total),status:"Berhasil · Simulasi",receiptId,akad:"Mudharabah / Ijarah"});
  localStorage.setItem("hunivest_demo_balance",String(demoBalance));
  localStorage.setItem("hunivest_demo_transactions",JSON.stringify(demoTransactions));
  localStorage.setItem("hunivest_demo_tokens",String(Number(localStorage.getItem("hunivest_demo_tokens")||0)+count));
  localStorage.setItem("hunivest_last_receipt",JSON.stringify(receipt));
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
  $("#receiptProfit").textContent=rupiah(r.profit)+" / bulan (estimasi)";
  $("#receiptAkadInvestor").textContent="Mudharabah — hubungan Platform dengan Investor";
  $("#receiptAkadPartner").textContent="Ijarah — hubungan Platform dengan Mitra";
  $("#receiptAsset").textContent=r.asset;
  modal.classList.remove("hidden"); document.body.classList.add("modal-open");
}
function closeReceipt(){ $("#receiptModal")?.classList.add("hidden"); document.body.classList.remove("modal-open"); }
$("#receiptClose")?.addEventListener("click",closeReceipt);
$("#receiptDone")?.addEventListener("click",()=>{closeReceipt();showPage("wallet");});
$("#receiptPrint")?.addEventListener("click",()=>window.print());

function calculateZakat(){
  const assets=Math.max(0,Number($("#zakatAssets").value)||0);
  const debt=Math.max(0,Number($("#zakatDebt").value)||0);
  const nisab=Math.max(0,Number($("#zakatNisab").value)||0);
  const net=Math.max(0,assets-debt);
  const eligible=nisab>0&&net>=nisab;
  const amount=eligible?net*.025:0;
  $("#zakatResult").textContent=rupiah(amount);
  $("#zakatStatus").textContent=eligible?"Mencapai nisab — cek ketentuan haul":"Belum mencapai nisab";
  $("#zakatExplanation").textContent=eligible?"Aset bersih mencapai nilai nisab yang dimasukkan. Angka 2,5% hanya ilustrasi dan belum memastikan kewajiban zakat.":"Aset bersih belum mencapai nilai nisab yang dimasukkan. Periksa kembali nilai nisab dan jenis aset yang diperhitungkan.";
}
$("#calculateZakat").addEventListener("click",calculateZakat);
["#zakatAssets","#zakatDebt","#zakatNisab"].forEach(id=>$(id).addEventListener("input",calculateZakat));
calculateZakat();

// HUNIVEST demo knowledge assistant: rule-based, grounded in the displayed demo catalog.
// It is not connected to an external AI model and does not provide investment advice.
function assistantReply(q){
  const s=q.toLowerCase();
  const money=n=>rupiah(n);
  const list=projects.map((p,i)=>`${i+1}. ${p.name} — ${p.category}; lokasi: ${p.location}; harga token ${money(TOKEN_PRICE)} per token; asumsi tahunan ${p.yield.toLocaleString("id-ID")}%`).join("\n");
  const findProject=()=>projects.find(p=>s.includes(p.name.toLowerCase()) || p.name.toLowerCase().split(/\s+/).some(w=>w.length>4 && s.includes(w)));
  const p=findProject();
  if(/halo|hai|assalam|selamat/.test(s)) return "Halo! Aku HUNIVEST Assistant. Aku bisa membantu menjelajahi katalog kos Sindangsari, menjelaskan token simulasi, menghitung estimasi pembelian, membandingkan properti, serta menjelaskan fitur dompet, transaksi, dan Auto-Zakat. Silakan pilih pertanyaan cepat atau ketik pertanyaanmu.";
  if(/daftar|list|semua kos|kos.*sindang|properti apa|aset apa/.test(s)) return "Berikut katalog HUNIVEST di sekitar Sindangsari dan Kampus Baru UNTIRTA. Harga token dan asumsi hasil adalah angka DEMO, bukan penawaran resmi:\n"+list+"\n\nPilih nama properti tertentu jika ingin melihat ringkasannya.";
  if(/putri|khusus perempuan|khusus wanita/.test(s)) return "Berdasarkan keterangan katalog yang kamu berikan, Nayya Home adalah kos khusus putri. Detail fasilitas, harga sewa, ketersediaan kamar, dan aturan penghuni perlu dikonfirmasi langsung kepada pengelola.";
  if(/banding|beda|perbandingan/.test(s)) {
    const names=projects.filter(x=>s.includes(x.name.toLowerCase().split(/\s+/).filter(w=>w.length>3).join(" ")) || x.name.toLowerCase().split(/\s+/).some(w=>w.length>4&&s.includes(w)));
    const chosen=names.length>=2?names.slice(0,2):projects.slice(0,2);
    return "Perbandingan berdasarkan angka simulasi HUNIVEST:\n"+chosen.map(x=>`${x.name}: token ${money(x.token)}, asumsi tahunan ${x.yield.toLocaleString("id-ID")}%, progres demo ${x.funding}%. Lokasi: ${x.location}.`).join("\n")+"\n\nAngka tersebut bukan data kinerja terverifikasi. Bandingkan juga kondisi bangunan, legalitas, okupansi aktual, biaya perawatan, dan perjanjian dengan pemilik.";
  }
  if(p) return `${p.name}\nKategori: ${p.category}\nLokasi menurut katalog: ${p.location}\nHarga token: ${money(TOKEN_PRICE)}\nMinimum pembelian: 1 token\nEstimasi hasil ilustratif: ${money(MONTHLY_PROFIT_PER_TOKEN)} per token per bulan\nProgres pendanaan demo: ${p.funding}%\n\n${p.description}\n\nInformasi fasilitas, jumlah kamar, harga sewa, okupansi aktual, kepemilikan, dan legalitas belum diverifikasi. Buka Marketplace lalu tekan Lihat detail untuk mencoba simulasi pembelian.`;
  if(/beli|pembelian|cara.*invest|cara.*token|pesan token/.test(s)) return "Cara mencoba pembelian token di DEMO:\n1. Buka Marketplace.\n2. Pilih kos lalu tekan Lihat detail.\n3. Masukkan jumlah token (Rp10.000 per token).\n4. Periksa halaman detail pembelian yang memuat nominal, akad ilustratif, aset dasar, dan estimasi hasil.\n5. Tekan Konfirmasi pembelian simulasi.\n6. Buka Dompet & Transaksi untuk melihat catatannya.\n\nSaldo yang digunakan adalah saldo virtual di browser ini. Tidak ada pembayaran, kepemilikan, atau akad investasi sungguhan.";
  if(/harga|berapa.*token|modal|minimal|minimum|biaya.*beli/.test(s)) return p?`${p.name}: nilai setiap token ${money(TOKEN_PRICE)}. Estimasi hasil ilustratif ${money(MONTHLY_PROFIT_PER_TOKEN)} per token per bulan. Ini angka demo, bukan harga atau hasil resmi.`:"Semua properti memakai nilai token yang sama: Rp10.000 per token. Estimasi hasil demo Rp500 per token per bulan. Sebutkan nama kos untuk melihat detail aset dasarnya.";
  if(/okupansi|terisi|kamar kosong|tingkat hunian/.test(s)) return "Okupansi adalah persentase kamar yang sedang tersewa dibandingkan total kamar yang tersedia. Contoh: jika 8 dari 10 kamar terisi, okupansi = 80%. HUNIVEST demo belum memiliki data okupansi aktual untuk kos-kos dalam katalog, jadi jangan menganggap angka progres pendanaan sebagai okupansi.";
  if(/risiko|aman|kerugian|rugi|jaminan|untung|keuntungan|imbal hasil|yield/.test(s)) return "Risiko yang perlu diperiksa sebelum investasi properti antara lain kamar kosong, keterlambatan pembayaran sewa, biaya perawatan, kerusakan bangunan, perubahan permintaan, sengketa atau masalah legalitas, serta ketidakjelasan hak investor. Persentase tahunan di HUNIVEST hanya asumsi demo, bukan keuntungan yang dijanjikan atau dijamin.";
  if(/tokenisasi|token itu|apa itu token/.test(s)) return "Tokenisasi properti adalah konsep merepresentasikan hak atau kepentingan tertentu atas aset melalui token digital. Token tidak otomatis berarti sertifikat tanah atau kepemilikan langsung. Hak pemegang token, badan penerbit, perjanjian, legalitas, kustodian, dan mekanisme keluar harus jelas. HUNIVEST saat ini hanya simulasi edukatif.";
  if(/dashboard|portofolio/.test(s)) return "Dashboard merangkum saldo virtual, ringkasan portofolio, aset contoh, dan aktivitas simulasi. Nilai yang tampil merupakan data demonstrasi. Setelah mencoba pembelian token, cek aktivitasnya di Dompet & Transaksi.";
  if(/kalkulator|hitung.*hasil|simulasi.*hasil|estimasi/.test(s)) return "Kalkulator simulasi membantu menghitung ilustrasi nilai akhir dari modal, asumsi persentase tahunan, dan periode. Rumus demo menggunakan pertumbuhan majemuk: modal × (1 + tingkat tahunan)^jumlah tahun. Hasil tidak menjamin keuntungan dan belum memperhitungkan biaya, pajak, kekosongan kamar, atau risiko.";
  if(/zakat|nisab|haul/.test(s)) return "Auto-Zakat adalah kalkulator edukatif zakat maal. Masukkan total aset yang termasuk perhitungan, kurangi utang jatuh tempo, lalu bandingkan aset bersih dengan nisab. Jika memenuhi nisab dan haul, kalkulator menampilkan ilustrasi 2,5%. Penentuan aset, nisab, dan haul perlu mengikuti ketentuan syariah serta konsultasi lembaga zakat tepercaya.";
  if(/transaksi|dompet|saldo|deposit|tarik/.test(s)) return "Dompet & Transaksi menampilkan saldo virtual serta riwayat pembelian simulasi. Tombol beli hanya mengurangi saldo demo dan menambahkan catatan transaksi pada browser. Deposit dan penarikan uang sungguhan belum tersedia.";
  if(/laporan|unduh|csv/.test(s)) return "Menu Laporan menyediakan ringkasan portofolio demo dan unduhan CSV. File tersebut berisi angka simulasi, bukan laporan keuangan atau bukti kepemilikan.";
  if(/dampak sosial|lingkungan|komunitas/.test(s)) return "Menu Dampak Sosial menampilkan contoh indikator yang dapat dinilai, seperti lingkungan, kontribusi komunitas, dan tata kelola. Nilai yang tampil bersifat ilustratif sampai ada data dan bukti dari pengelola properti.";
  if(/fasilitas|kamar mandi|wifi|parkir|ac|listrik|air|jumlah kamar/.test(s)) return "Detail fasilitas, jumlah kamar, biaya listrik dan air, Wi-Fi, parkir, serta kondisi bangunan belum tersedia atau terverifikasi pada katalog demo. Silakan konfirmasi langsung kepada pemilik/pengelola sebelum mengambil keputusan.";
  if(/lokasi|alamat|arah|maps|kampus/.test(s)) return "Katalog menggunakan nama dan petunjuk lokasi yang kamu berikan: sekitar Sindangsari, Kampus Baru UNTIRTA, Palima-Ciomas, Pesona Sindangheula, dan Palima Grand City. Alamat jalan, titik peta, serta jarak tempuh belum diverifikasi.";
  if(/kontak|telepon|wa|pemilik|pengelola/.test(s)) return "Nomor kontak pemilik atau pengelola belum tersedia di data demo. HUNIVEST tidak akan mengarang nomor telepon. Hubungi pengelola melalui sumber resmi atau informasi yang kamu miliki.";
  if(/bantuan|fitur|bisa apa|menu/.test(s)) return "Aku bisa membantu dengan: daftar kos, detail tiap properti, perbandingan kos, harga token simulasi, cara mencoba beli token, penjelasan risiko, okupansi, tokenisasi, dashboard, kalkulator, Auto-Zakat, dompet, transaksi, laporan, dan dampak sosial. Coba ketik salah satu topik itu.";
  return "Aku belum menemukan jawaban yang tepat dari panduan demo. Coba tanyakan dengan kata kunci seperti: daftar kos, Nayya Home, harga token, cara beli token, bandingkan kos, okupansi, risiko, fasilitas, lokasi, kalkulator, atau zakat. Untuk data nyata seperti fasilitas, kontak, harga sewa, dan ketersediaan kamar, perlu konfirmasi kepada pengelola.";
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

// Initial view: the auth session handler decides which shell is visible.
