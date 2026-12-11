const projects=[
 {id:1,name:"Apartemen BSD Syariah",location:"BSD City, Tangerang Selatan",category:"Apartemen",token:1000000,min:1000000,funding:72,yield:6.5},
 {id:2,name:"Ruko Niaga Cendana",location:"Ciputat, Tangerang Selatan",category:"Komersial",token:750000,min:1500000,funding:84,yield:7.2},
 {id:3,name:"Hunian Asri Depok",location:"Beji, Depok",category:"Hunian",token:500000,min:1000000,funding:45,yield:5.8},
 {id:4,name:"Apartemen Green Vista",location:"Bekasi Selatan, Bekasi",category:"Apartemen",token:850000,min:1700000,funding:91,yield:6.1},
 {id:5,name:"Ruang Usaha Madani",location:"Bogor Tengah, Bogor",category:"Komersial",token:600000,min:1200000,funding:33,yield:7.0},
 {id:6,name:"Residensi Harmoni",location:"Cibubur, Jakarta Timur",category:"Hunian",token:900000,min:1800000,funding:64,yield:6.3}
];
const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
function card(p){return `<article class="property-card"><div class="property-visual"><span class="property-chip">✓ ${p.category} · DEMO</span></div><div class="property-content"><h3>${p.name}</h3><div class="property-location">⌖ ${p.location}</div><div class="property-meta"><div>Harga token<b>${rupiah(p.token)}</b></div><div>Asumsi/tahun<b>${p.yield}%*</b></div></div><div class="progress"><i style="width:${p.funding}%"></i></div><div class="property-bottom"><small>Progres simulasi ${p.funding}%</small><button data-detail="${p.id}">Lihat detail ↗</button></div></div></article>`}
function renderProjects(){const q=(document.querySelector("#propertySearch")?.value||"").toLowerCase();const c=document.querySelector("#categoryFilter")?.value||"all";const list=projects.filter(p=>(c==="all"||p.category===c)&&`${p.name} ${p.location}`.toLowerCase().includes(q));document.querySelector("#propertyGrid").innerHTML=list.map(card).join("")||"<p>Tidak ada properti yang cocok.</p>";document.querySelector("#marketList").innerHTML=projects.filter(p=>(c==="all"||p.category===c)&&`${p.name} ${p.location}`.toLowerCase().includes(q)).map(p=>`<div class="market-item"><div><b>${p.name}</b><small>${p.location} · ${p.category} · progres demo ${p.funding}%</small></div><button data-detail="${p.id}">Detail proyek</button></div>`).join("")}
function showToast(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}
function showDetail(id){const p=projects.find(x=>x.id===Number(id));if(!p)return;document.querySelector("#detailName").textContent=p.name;document.querySelector("#detailLocation").textContent=p.location;document.querySelector("#detailToken").textContent=rupiah(p.token);document.querySelector("#detailMin").textContent=rupiah(p.min);document.querySelector("#detailFunding").textContent=p.funding+"%";location.hash="detail"}
document.addEventListener("click",e=>{const b=e.target.closest("[data-detail]");if(b)showDetail(b.dataset.detail)});
document.querySelector("#propertySearch").addEventListener("input",renderProjects);document.querySelector("#categoryFilter").addEventListener("change",renderProjects);renderProjects();
function calculate(){const amount=Math.max(0,Number(document.querySelector("#amount").value)||0);const rate=Math.max(0,Math.min(100,Number(document.querySelector("#yield").value)||0))/100;const years=Math.max(0,Number(document.querySelector("#period").value)||0);const total=amount*Math.pow(1+rate,years);document.querySelector("#result").textContent=rupiah(total);document.querySelector("#profit").textContent="Ilustrasi pertumbuhan: "+rupiah(total-amount)}
document.querySelector("#calculate").addEventListener("click",calculate);["amount","yield","period"].forEach(id=>document.getElementById(id).addEventListener("change",calculate));calculate();
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));

// Supabase Auth — gunakan URL dan publishable key project HUNIVEST.
const SUPABASE_URL = "https://ljihjkncgtsgsbpfgyty.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_In6-rXgacTZDLXNHmFdvtg_iFhVa-4T";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");
const userWelcome = document.querySelector("#userWelcome");
const logoutButton = document.querySelector("#logoutButton");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.querySelector("#registerName").value.trim();
  const email = document.querySelector("#registerEmail").value.trim();
  const password = document.querySelector("#registerPassword").value;
  const submit = registerForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Memproses...";
  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: window.location.origin + window.location.pathname + "#dashboard"
      }
    });
    if (error) throw error;
    if (data.session) {
      showToast("Pendaftaran berhasil. Selamat datang di HUNIVEST!");
      window.location.hash = "dashboard";
      updateUserUI(data.user);
    } else {
      showToast("Pendaftaran berhasil. Silakan cek email untuk konfirmasi sebelum login.");
    }
    registerForm.reset();
  } catch (err) {
    showToast("Pendaftaran gagal: " + (err.message || "Periksa data dan coba lagi."));
  } finally {
    submit.disabled = false;
    submit.textContent = "Buat akun";
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const submit = loginForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Memeriksa...";
  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    showToast("Login berhasil. Selamat datang!");
    window.location.hash = "dashboard";
    updateUserUI(data.user);
    loginForm.reset();
  } catch (err) {
    showToast("Login gagal: " + (err.message || "Periksa email dan kata sandi."));
  } finally {
    submit.disabled = false;
    submit.textContent = "Masuk";
  }
});

function updateUserUI(user) {
  if (!user) {
    userWelcome.textContent = "Silakan masuk untuk melihat area pengguna. Data portofolio yang tampil masih berupa simulasi.";
    logoutButton.hidden = true;
    return;
  }
  const name = user.user_metadata?.full_name || user.email || "Investor";
  userWelcome.textContent = `Halo, ${name}. Kamu berhasil masuk. Ringkasan portofolio di bawah ini masih berupa data simulasi.`;
  logoutButton.hidden = false;
}
logoutButton.addEventListener("click", async () => {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    showToast("Gagal keluar: " + error.message);
    return;
  }
  updateUserUI(null);
  showToast("Kamu sudah keluar dari akun.");
  window.location.hash = "home";
});
supabaseClient.auth.getSession().then(({ data }) => updateUserUI(data.session?.user || null));
supabaseClient.auth.onAuthStateChange((_event, session) => updateUserUI(session?.user || null));

