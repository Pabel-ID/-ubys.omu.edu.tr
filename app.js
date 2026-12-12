const DEMO_USERS = [
  {
    username: "20240101",
    password: "123",
    fullName: "ÖĞRENCİ ADI SOYADI"
  }
];

const MODULES = [
  {
    title: "ÖĞRENCİ SİSTEMİ",
    expanded: true,
    items: [
      { label: "- Öğrenci Bilgi Ekranı", target: "ogrenci-bilgi" },
      { label: "- - Ders İçeriklerim", target: "ders-iceriklerim" },
      { label: "- - Anketler", target: "anketler" }
    ]
  },
  { title: "ÖĞRENCİ BİLGİ SİSTEMİ", expanded: false, items: [{ label: "- Not ve Dönem Bilgileri", target: "notlar" }] },
  { title: "ELEKTRONİK BELGE YÖNETİM SİSTEMİ", expanded: false, items: [{ label: "- Dilekçe İşlemleri", target: "ebys" }] },
  { title: "AKADEMİK PERFORMANS BİLGİ SİSTEMİ", expanded: false, items: [{ label: "- Akademik Özet", target: "apbs" }] },
  { title: "BAP İŞLEMLERİ", expanded: false, items: [{ label: "- Proje Başvuruları", target: "bap" }] },
  { title: "UBYS Akademi", expanded: false, items: [{ label: "- Eğitimlerim", target: "akademi" }] },
  { title: "AYRILMA / KAYIT SÜREÇ TAKİBİ", expanded: false, items: [{ label: "- Süreç Durumu", target: "surec" }] },
  { title: "TOPLUMSAL KATKI KOORDİNATÖRLÜĞÜ", expanded: false, items: [{ label: "- Etkinlikler", target: "toplumsal" }] },
  { title: "BAŞVURU İŞLEMLERİ", expanded: false, items: [{ label: "- Başvurularım", target: "basvuru" }] },
  { title: "TEKNOLOJİ TRANSFER OFİSİ", expanded: false, items: [{ label: "- TTO Duyurular", target: "tto" }] },
  { title: "SERTİFİKA/KURS EĞİTİM PROGRAMLARI", expanded: false, items: [{ label: "- Kurslarım", target: "sertifika" }] },
  { title: "KALİTE YÖNETİM SİSTEMİ", expanded: false, items: [{ label: "- Kalite Belgeleri", target: "kalite" }] },
  { title: "KURUMSAL DEĞERLENDİRME", expanded: false, items: [{ label: "- Formlar", target: "degerlendirme" }] },
  { title: "MEZUN YÖNETİM SİSTEMİ", expanded: false, items: [{ label: "- Mezun Bilgileri", target: "mezun" }] },
  { title: "STRATEJİK YÖNETİM BİLGİ SİSTEMİ", expanded: false, items: [{ label: "- Stratejik Plan", target: "stratejik" }] }
];

const loginView = document.getElementById("loginView");
const portalView = document.getElementById("portalView");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const authError = document.getElementById("authError");
const edevletBtn = document.getElementById("edevletBtn");
const helpLink = document.getElementById("helpLink");

const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const moduleDrawer = document.getElementById("moduleDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const moduleSearchInput = document.getElementById("moduleSearchInput");
const moduleList = document.getElementById("moduleList");
const logoutBtn = document.getElementById("logoutBtn");
const portalStudentName = document.getElementById("portalStudentName");
const profileAvatar = document.getElementById("profileAvatar");
const addWidgetBtn = document.getElementById("addWidgetBtn");
const widgetContainer = document.getElementById("widgetContainer");
const portalNotice = document.getElementById("portalNotice");

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function showNotice(text) {
  portalNotice.textContent = text;
  portalNotice.classList.remove("hidden");
}

function renderPortal(user) {
  document.body.classList.remove("login-page");
  document.body.classList.add("portal-active");
  loginView.classList.add("hidden");
  portalView.classList.remove("hidden");
  portalStudentName.textContent = user.fullName;
  profileAvatar.textContent = getInitials(user.fullName) || "ÖĞ";
  renderModules("");
}

function renderLogin() {
  document.body.classList.remove("portal-active");
  document.body.classList.add("login-page");
  portalView.classList.add("hidden");
  loginView.classList.remove("hidden");
  closeDrawer();
}

function openDrawer() {
  moduleDrawer.classList.remove("hidden");
  drawerBackdrop.classList.remove("hidden");
  moduleSearchInput.focus();
}

function closeDrawer() {
  moduleDrawer.classList.add("hidden");
  drawerBackdrop.classList.add("hidden");
}

function renderModules(filterText) {
  const query = filterText.trim().toLowerCase();
  moduleList.innerHTML = "";

  MODULES.forEach((mod) => {
    const matchingItems = query
      ? mod.items.filter((item) => item.label.toLowerCase().includes(query))
      : mod.items;

    const titleMatches = !query || mod.title.toLowerCase().includes(query);
    if (!titleMatches && matchingItems.length === 0) return;

    const li = document.createElement("li");

    const parentBtn = document.createElement("button");
    parentBtn.type = "button";
    parentBtn.className = "drawer-parent-btn";
    const isOpen = query ? true : mod.expanded;
    parentBtn.innerHTML = `<span>${mod.title}</span><span>${isOpen ? "⌄" : "‹"}</span>`;

    parentBtn.addEventListener("click", () => {
      mod.expanded = !mod.expanded;
      renderModules(moduleSearchInput.value);
    });

    li.appendChild(parentBtn);

    if (isOpen && matchingItems.length > 0) {
      const subUl = document.createElement("ul");
      subUl.className = "drawer-sublist";

      matchingItems.forEach((item) => {
        const subLi = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${item.target}`;
        a.className = "drawer-sublink";
        a.textContent = item.label;
        a.addEventListener("click", (e) => {
          e.preventDefault();
          closeDrawer();
          showNotice(`"${item.label.replace(/^-+\s*/, "")}" modülü seçildi (3. adımda not/ders ekranı bağlanacak).`);
        });
        subLi.appendChild(a);
        subUl.appendChild(subLi);
      });

      li.appendChild(subUl);
    }

    moduleList.appendChild(li);
  });
}

function clearErrors() {
  usernameError.textContent = "";
  passwordError.textContent = "";
  authError.textContent = "";
  authError.style.color = "#c9302c";
  usernameInput.classList.remove("input-error");
  passwordInput.classList.remove("input-error");
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  let hasError = false;

  if (!username) {
    usernameError.textContent = "Lütfen Kullanıcı Adı giriniz.";
    usernameInput.classList.add("input-error");
    hasError = true;
  }

  if (!password) {
    passwordError.textContent = "Lütfen Parola giriniz.";
    passwordInput.classList.add("input-error");
    hasError = true;
  }

  if (hasError) return;

  const matchedUser = DEMO_USERS.find(
    (user) => user.username === username && user.password === password
  );

  if (!matchedUser) {
    authError.textContent = "Kullanıcı adı veya parola hatalı.";
    return;
  }

  localStorage.setItem("ubys_active_user", JSON.stringify(matchedUser));
  renderPortal(matchedUser);
});

edevletBtn.addEventListener("click", () => {
  clearErrors();
  authError.textContent = "e-Devlet simülasyonu henüz aktif değil.";
});

helpLink.addEventListener("click", (event) => {
  event.preventDefault();
  clearErrors();
  authError.textContent = "Demo kullanıcı: 20240101 / 123 (app.js içinden değiştirilebilir).";
});

toggleSidebarBtn.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

moduleSearchInput.addEventListener("input", (e) => {
  renderModules(e.target.value);
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("ubys_active_user");
  usernameInput.value = "";
  passwordInput.value = "";
  renderLogin();
});

let widgetCount = 0;
addWidgetBtn.addEventListener("click", () => {
  widgetCount += 1;
  const card = document.createElement("div");
  card.className = "widget-card";
  card.innerHTML = `<span><strong>Widget #${widgetCount}</strong> - Dönem Özeti / Kısayol</span><span>Aktif</span>`;
  widgetContainer.appendChild(card);
});

document.querySelectorAll(".side-menu a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showNotice(`"${link.dataset.action}" menü öğesine tıklandı.`);
  });
});

const savedUser = localStorage.getItem("ubys_active_user");
if (savedUser) {
  try {
    renderPortal(JSON.parse(savedUser));
  } catch (_) {
    localStorage.removeItem("ubys_active_user");
  }
}
