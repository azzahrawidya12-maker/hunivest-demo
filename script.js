// HUNIVEST — public site + investor dashboard + Supabase Auth
const SUPABASE_URL = "https://ljihjkncgtsgsbpfgyty.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_In6-rXgacTZDLXNHmFdvtg_iFhVa-4T";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const projects = [
  {id:1,name:"Teh Via Kost",location:"Sindangsari, depan gerbang utama Kampus Baru UNTIRTA",category:"Kos-kosan",token:250000,min:500000,funding:72,yield:7.2,units:"Kamar kos",description:"Nama dan petunjuk lokasi mengikuti daftar yang diberikan pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah data simulasi HUNIVEST."},
  {id:2,name:"RedLiving Syariah MKostel - Tower A1 Kencana Loka",location:"Sindangsari, kawasan Kampus Baru UNTIRTA",category:"Kos-kosan",token:300000,min:600000,funding:84,yield:8.1,units:"Unit kamar",description:"Konsep apartemen mini sesuai keterangan pengguna. Angka token, progres, okupansi, dan proyeksi hasil hanya untuk demonstrasi."},
  {id:3,name:"Nayya Home",location:"Sindangsari, dekat Kampus Baru UNTIRTA",category:"Kos-kosan",token:275000,min:550000,funding:45,yield:7.8,units:"Kamar kos putri",description:"Khusus putri, sesuai daftar pengguna. Harga, progres, okupansi, dan proyeksi hasil merupakan data simulasi."},
  {id:4,name:"Citra Sindangsari Kost",location:"Pinggir jalan utama Palima-Ciomas, Sindangsari",category:"Kos-kosan",token:225000,min:450000,funding:91,yield:8.4,units:"Kamar kos",description:"Nama dan petunjuk lokasi mengikuti daftar pengguna. Seluruh angka finansial dan detail operasional adalah data contoh."},
  {id:5,name:"Humaira Kost",location:"Perumahan Pesona Sindangheula, Sindangsari",category:"Kos-kosan",token:200000,min:400000,funding:33,yield:7.5,units:"Kamar kos",description:"Nama dan kawasan mengikuti daftar pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah simulasi."},
  {id:6,name:"Perumahan Pesona Sindangheula",location:"Sindangheula, kawasan Sindangsari",category:"Kontrakan / Perumahan",token:250000,min:500000,funding:64,yield:7.0,units:"Unit kontrakan",description:"Kompleks utama berburu kontrakan, sesuai keterangan pengguna. Data harga, progres, okupansi, dan hasil adalah simulasi."},
  {id:7,name:"KIKA Kost & Studio",location:"Kompleks Pesona, Blok E",category:"Kontrakan / Perumahan",token:350000,min:700000,funding:58,yield:7.4,units:"Unit kost & studio",description:"Nama dan lokasi mengikuti daftar pengguna. Harga token, progres, okupansi, dan proyeksi hasil adalah data simulasi."},
  {id:8,name:"Perumahan Palima Grand City",location:"Arah lampu merah Palima",category:"Kontrakan / Perumahan",token:400000,min:800000,funding:49,yield:7.1,units:"Unit sewa",description:"Alternatif arah lampu merah Palima, sesuai keterangan pengguna. Seluruh angka finansial dan detail unit merupakan simulasi."}
];

const transactions = [
  {title:"Alokasi token simulasi",date:"10 Des 2026",type:"Pembelian demo",amount:"Rp 2.000.000",status:"Simulasi"},
  {title:"Penambahan saldo demo",date:"05 Des 2026",type:"Deposit demo",amount:"Rp 5.000.000",status:"Simulasi"},
  {title:"Distribusi hasil ilustratif",date:"01 Des 2026",type:"Imbal hasil demo",amount:"Rp 125.000",status:"Simulasi"},
  {title:"Alokasi token simulasi",date:"18 Nov 2026",type:"Pembelian demo",amount:"Rp 1.500.000",status:"Simulasi"}
];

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
function projectCard(p){
  return `<article class="property-card"><div class="property-visual"><span class="property-chip">✓ ${p.category} · DEMO</span></div><div class="property-content"><h3>${p.name}</h3><div class="property-location">⌖ ${p.location}</div><div class="property-meta"><div>Harga token<b>${rupiah(p.token)}</b></div><div>Asumsi/tahun<b>${p.yield.toLocaleString("id-ID")}%*</b></div></div><div class="progress"><i style="width:${p.funding}%"></i></div><div class="property-bottom"><small>Progres simulasi ${p.funding}%</small><button data-open-project="${p.id}">Lihat detail ↗</button></div></div></article>`;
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
  $("#dashboardHoldings").innerHTML=projects.slice(0,3).map((p,i)=>`<div class="holding-row"><div class="holding-thumb">${i===0?"⌂":i===1?"▤":"⌂"}</div><div><b>${p.name}</b><small>${p.category} · ${p.location}</small></div><strong>${[8,6.5,4][i]} HNV</strong></div>`).join("");
  $("#dashboardActivity").innerHTML=demoTransactions.slice(0,3).map(t=>`<div class="activity-row"><span class="activity-icon">↗</span><div><b>${t.title}</b><small>${t.date} · ${t.type}</small></div><strong>${t.amount}</strong></div>`).join("");
  $("#transactionRows").innerHTML=demoTransactions.map(t=>`<tr><td><b>${t.title}</b></td><td>${t.date}</td><td>${t.type}</td><td>${t.amount}</td><td><span class="status-pill">${t.status}</span></td></tr>`).join("");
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
  $("#appDetailToken").textContent=rupiah(p.token);
  $("#appDetailMin").textContent=rupiah(p.min);
  $("#appDetailYield").textContent=p.yield.toLocaleString("id-ID")+"%";
  $("#appDetailFunding").textContent=p.funding+"%";
  $("#appDetailProgress").style.width=p.funding+"%";
  $("#buyTokenCount").value=2;updateBuyEstimate();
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

// Property detail CTA
$("#detailSimulate").addEventListener("click",()=>{
  $("#publicAmount").value=activeProject.min;
  $("#publicYield").value=activeProject.yield;
  $("#publicPeriod").value=3;
  calculate("#publicAmount","#publicYield","#publicPeriod","#publicResult","#publicProfit");
  toast("Asumsi proyek dimasukkan ke kalkulator simulasi.");
  showPage("wallet");
});

// Wallet/report CSV export
function downloadCSV(filename,rows){
  const csv=rows.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
}
$("#downloadTransactions").addEventListener("click",()=>downloadCSV("HUNIVEST-riwayat-transaksi-demo.csv",[["Aktivitas","Tanggal","Jenis","Nominal","Status"],...transactions.map(t=>[t.title,t.date,t.type,t.amount,t.status])]));
$("#downloadReport").addEventListener("click",()=>downloadCSV("HUNIVEST-laporan-portofolio-demo.csv",[["Laporan HUNIVEST — DEMO"],["Periode","Juli–Desember 2026"],["Nilai portofolio simulasi","Rp 24.850.000"],["Perubahan ilustratif","+4,8%"],["Proyek diikuti","3"],["Catatan","Seluruh data merupakan simulasi, bukan transaksi atau kepemilikan nyata."],[],["Nama Proyek","Kategori","Lokasi","Harga Token","Progres"],...projects.map(p=>[p.name,p.category,p.location,rupiah(p.token),p.funding+"%"])]));

// Auto-Zakat educational calculator
// Purchase simulation: deduct virtual balance and add a visible transaction record.
function updateBuyEstimate(){
  const count=Math.max(1,Math.floor(Number($("#buyTokenCount")?.value)||1));
  if($("#buyEstimate"))$("#buyEstimate").textContent="Total simulasi: "+rupiah(count*activeProject.token);
}
$("#detailSimulate").addEventListener("click",()=>{
  const count=Math.max(1,Math.floor(Number($("#buyTokenCount").value)||1));
  const total=count*activeProject.token;
  if(total>demoBalance){toast("Saldo demo tidak cukup. Kurangi jumlah token untuk melanjutkan.");return;}
  demoBalance-=total;
  demoTransactions.unshift({title:"Pembelian token — "+activeProject.name,date:new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}),type:"Pembelian kos demo",amount:rupiah(total),status:"Berhasil · Demo"});
  localStorage.setItem("hunivest_demo_balance",String(demoBalance));
  localStorage.setItem("hunivest_demo_transactions",JSON.stringify(demoTransactions));
  renderDashboard();toast("Pembelian simulasi berhasil! Saldo virtual telah diperbarui.");
  showPage("wallet");
});
$("#buyTokenCount").addEventListener("input",updateBuyEstimate);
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

// Local demo assistant — no external AI service or personal financial advice.
function assistantReply(q){
  const s=q.toLowerCase();
  if(s.includes("token"))return "Tokenisasi properti adalah konsep merepresentasikan bagian atau hak ekonomi atas suatu aset menggunakan token digital. Detail hak, legalitas, kustodian, dan mekanisme proyek harus diperiksa secara terpisah. Di HUNIVEST ini hanya materi edukasi simulasi.";
  if(s.includes("dashboard")||s.includes("portofolio"))return "Dashboard merangkum nilai portofolio simulasi, saldo demo, jumlah token ilustratif, proyek yang diikuti, grafik perkembangan, dan aktivitas terbaru. Semua angka pada versi ini adalah data contoh.";
  if(s.includes("kalkulator")||s.includes("hitung"))return "Kalkulator menghitung ilustrasi nilai akhir berdasarkan nominal, asumsi persentase tahunan, dan periode. Hasilnya bukan janji atau jaminan keuntungan serta belum memperhitungkan biaya dan risiko.";
  if(s.includes("zakat"))return "Menu Auto-Zakat menyediakan kalkulator edukatif dengan input aset, utang jatuh tempo, dan nilai nisab. Perhitungan sebenarnya bergantung pada jenis aset, haul, nisab yang berlaku, dan ketentuan syariah. Konsultasikan dengan lembaga zakat tepercaya.";
  if(s.includes("marketplace")||s.includes("properti"))return "Marketplace berisi contoh proyek dengan kategori, lokasi, harga token simulasi, asumsi tahunan, dan progres pendanaan ilustratif. Pilih tombol Lihat detail untuk membuka halaman detail proyek.";
  if(s.includes("transaksi")||s.includes("dompet"))return "Dompet & Transaksi menampilkan saldo dan riwayat aktivitas demo. Tidak ada deposit, penarikan, pembelian, atau pemindahan dana sungguhan di versi ini.";
  return "Aku bisa menjelaskan tokenisasi properti, dashboard, marketplace, kalkulator simulasi, Auto-Zakat, dompet & transaksi, laporan, dan dampak sosial. Coba tanyakan salah satu topik tersebut.";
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
