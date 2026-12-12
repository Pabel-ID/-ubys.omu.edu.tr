const DEMO_USERS = [
  {
    username: "24140399",
    password: "Kubra2004",
    fullName: "KÜBRA ER"
  }
];

const TERM_LABEL = "2026 - Güz";
const COURSES_2026_GUZ = [
  {
    code: "PSİ301",
    name: "KİŞİLİK KURAMLARI",
    credit: "3,00",
    ects: "5,00",
    coordinator: "",
    attendance: "Devamlı",
    passingGrade: "0",
    hbn: "",
    status: "Durumu\nNetleşmemiş",
    skill: "",
    exams: [
      { label: "Vize", value: "67" },
      { label: "Quiz", value: "70" },
      { label: "Final", value: "Girmedi" }
    ]
  },
  {
    code: "PSİ303",
    name: "BİLİŞSEL PSİKOLOJİ",
    credit: "3,00",
    ects: "5,00",
    coordinator: "",
    attendance: "Devamlı",
    passingGrade: "0",
    hbn: "",
    status: "Durumu\nNetleşmemiş",
    skill: "",
    exams: [
      { label: "Vize", value: "72" },
      { label: "Quiz", value: "70" },
      { label: "Final", value: "Girmedi" }
    ]
  },
  {
    code: "PSİ305",
    name: "PSİKOPATOLOJİ",
    credit: "3,00",
    ects: "5,00",
    coordinator: "",
    attendance: "Devamlı",
    passingGrade: "0",
    hbn: "",
    status: "Durumu\nNetleşmemiş",
    skill: "",
    exams: [
      { label: "Vize", value: "51" },
      { label: "Quiz", value: "75" },
      { label: "Final", value: "Girmedi" }
    ]
  },
  {
    code: "PSİ307",
    name: "PSİKOLOJİK TESTLER",
    credit: "2,00",
    ects: "5,00",
    coordinator: "",
    attendance: "Devamlı",
    passingGrade: "0",
    hbn: "",
    status: "Durumu\nNetleşmemiş",
    skill: "",
    exams: [
      { label: "Vize", value: "80" },
      { label: "Quiz", value: "Girmedi" },
      { label: "Final", value: "Girmedi" }
    ]
  },
  {
    code: "PSİ325",
    name: "SOSYAL PSİKOLOJİDE SEÇME KONULAR I",
    credit: "2,00",
    ects: "5,00",
    coordinator: "",
    attendance: "Devamlı",
    passingGrade: "0",
    hbn: "",
    status: "Durumu\nNetleşmemiş",
    skill: "",
    exams: [
      { label: "Vize", value: "76" },
      { label: "Quiz", value: "Girmedi" },
      { label: "Final", value: "Girmedi" }
    ]
  },
  {
    code: "PSİ331",
    name: "KLİNİK GÖRÜŞME VE UYGULAMA",
    credit: "2,00",
    ects: "5,00",
    coordinator: "",
    attendance: "Devamlı",
    passingGrade: "0",
    hbn: "",
    status: "Durumu\nNetleşmemiş",
    skill: "",
    exams: [
      { label: "Vize", value: "82" },
      { label: "Quiz", value: "Girmedi" },
      { label: "Final", value: "Girmedi" }
    ]
  }
];

const MODULES = [
  {
    title: "ANASAYFA",
    expanded: false,
    items: [{ label: "- Anasayfa", target: "dashboard" }]
  },
  {
    title: "ÖĞRENCİ SİSTEMİ",
    expanded: true,
    items: [
      { label: "- Öğrenci Bilgi Ekranı", target: "studentInfo" },
      { label: "- - Ders İçeriklerim", target: "grades" },
      { label: "- - Anketler", target: "dashboard" }
    ]
  },
  { title: "ÖĞRENCİ BİLGİ SİSTEMİ", expanded: false, items: [{ label: "- Not ve Dönem Bilgileri", target: "grades" }] },
  { title: "ELEKTRONİK BELGE YÖNETİM SİSTEMİ", expanded: false, items: [{ label: "- Dilekçe İşlemleri", target: "dashboard" }] },
  { title: "AKADEMİK PERFORMANS BİLGİ SİSTEMİ", expanded: false, items: [{ label: "- Akademik Özet", target: "dashboard" }] },
  { title: "BAP İŞLEMLERİ", expanded: false, items: [{ label: "- Proje Başvuruları", target: "dashboard" }] },
  { title: "UBYS Akademi", expanded: false, items: [{ label: "- Eğitimlerim", target: "dashboard" }] },
  { title: "AYRILIŞ SÜREÇ TAKİBİ SİSTEMİ", expanded: false, items: [{ label: "- Süreç Durumu", target: "dashboard" }] },
  { title: "TOPLUMSAL KATKI KOORDİNATÖRLÜĞÜ", expanded: false, items: [{ label: "- Etkinlikler", target: "dashboard" }] },
  { title: "BAŞVURU İŞLEMLERİ", expanded: false, items: [{ label: "- Başvurularım", target: "dashboard" }] },
  { title: "TEKNOLOJİ TRANSFER OFİSİ", expanded: false, items: [{ label: "- TTO Duyurular", target: "dashboard" }] },
  { title: "SERTİFİKA/KURS EĞİTİM PROGRAMLARI", expanded: false, items: [{ label: "- Kurslarım", target: "dashboard" }] },
  { title: "KALİTE YÖNETİM SİSTEMİ", expanded: false, items: [{ label: "- Kalite Belgeleri", target: "dashboard" }] },
  { title: "KURUMSAL DEĞERLENDİRME", expanded: false, items: [{ label: "- Formlar", target: "dashboard" }] },
  { title: "MEZUN YÖNETİM SİSTEMİ", expanded: false, items: [{ label: "- Mezun Bilgileri", target: "dashboard" }] },
  { title: "STRATEJİK YÖNETİM BİLGİ SİSTEMİ", expanded: false, items: [{ label: "- Stratejik Plan", target: "dashboard" }] }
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
const addWidgetBtn = document.getElementById("addWidgetBtn");
const widgetContainer = document.getElementById("widgetContainer");
const portalNotice = document.getElementById("portalNotice");

const portalBody = document.querySelector(".portal-body");
const portalSidebar = document.getElementById("portalSidebar");
const dashboardSection = document.getElementById("dashboardSection");
const studentInfoSection = document.getElementById("studentInfoSection");
const gradesSection = document.getElementById("gradesSection");
const openDerslerimBtn = document.getElementById("openDerslerimBtn");
const studentInfoMenuBtn = document.getElementById("studentInfoMenuBtn");
const gradesTableBody = document.getElementById("gradesTableBody");
const courseSearchInput = document.getElementById("courseSearchInput");
const backToDashboardBtn = document.getElementById("backToDashboardBtn");
const breadcrumbDerslerim = document.getElementById("breadcrumbDerslerim");
const termTitle = document.getElementById("termTitle");

function showNotice(text) {
  portalNotice.textContent = text;
  portalNotice.classList.remove("hidden");
}

function switchSection(sectionName) {
  portalNotice.classList.add("hidden");
  dashboardSection.classList.add("hidden");
  studentInfoSection.classList.add("hidden");
  gradesSection.classList.add("hidden");

  if (sectionName === "studentInfo") {
    portalSidebar.classList.add("hidden");
    portalBody.classList.add("grades-fullwidth");
    studentInfoSection.classList.remove("hidden");
  } else if (sectionName === "grades") {
    portalSidebar.classList.add("hidden");
    portalBody.classList.add("grades-fullwidth");
    gradesSection.classList.remove("hidden");
    renderGradesTable(courseSearchInput ? courseSearchInput.value : "");
  } else {
    portalBody.classList.remove("grades-fullwidth");
    portalSidebar.classList.remove("hidden");
    dashboardSection.classList.remove("hidden");
  }
}

function renderGradesTable(filterText = "") {
  if (!gradesTableBody) return;
  termTitle.textContent = TERM_LABEL;
  const q = (filterText || "").trim().toLowerCase();
  gradesTableBody.innerHTML = "";

  const filtered = COURSES_2026_GUZ.filter((course) => {
    if (!q) return true;
    return (
      course.code.toLowerCase().includes(q) ||
      course.name.toLowerCase().includes(q) ||
      course.coordinator.toLowerCase().includes(q)
    );
  });

  filtered.forEach((course) => {
    const mainTr = document.createElement("tr");
    mainTr.innerHTML = `
      <td><a href="#ders-${course.code}" class="course-code-link">🔍 ${course.code}</a></td>
      <td>${course.name}</td>
      <td>${course.credit}</td>
      <td>${course.ects}</td>
      <td>${course.coordinator}</td>
      <td><span class="attendance-ok">${course.attendance}</span></td>
      <td>${course.passingGrade}</td>
      <td>${course.hbn}</td>
      <td><span class="status-pending">${course.status.replace(/\n/g, "<br>")}</span></td>
      <td>${course.skill}</td>
    `;
    gradesTableBody.appendChild(mainTr);

    const examRows = Array.isArray(course.exams) && course.exams.length > 0
      ? course.exams
      : [
          { label: "Vize", value: "Girmedi" },
          { label: "Quiz", value: "Girmedi" },
          { label: "Final", value: "Girmedi" }
        ];

    examRows.forEach((exam, idx) => {
      const subTr = document.createElement("tr");
      subTr.className = idx % 2 === 1 ? "exam-row alt" : "exam-row";
      subTr.innerHTML = `
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td class="exam-label-cell">${exam.label} :</td>
        <td class="exam-value-cell">${exam.value}</td>
        <td></td>
        <td></td>
        <td></td>
      `;
      gradesTableBody.appendChild(subTr);
    });
  });
}

function renderPortal(user) {
  document.body.classList.remove("login-page");
  document.body.classList.add("portal-active");
  loginView.classList.add("hidden");
  portalView.classList.remove("hidden");
  portalStudentName.textContent = user.fullName;
  renderModules("");
  switchSection("dashboard");
}

function renderLogin() {
  localStorage.removeItem("ubys_active_user");
  document.body.className = "login-page";
  studentInfoSection.classList.add("hidden");
  gradesSection.classList.add("hidden");
  dashboardSection.classList.remove("hidden");
  portalBody.classList.remove("grades-fullwidth");
  portalSidebar.classList.remove("hidden");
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
    parentBtn.innerHTML = `<span>${mod.title}</span><span class="drawer-arrow">${isOpen ? "⌄" : "‹"}</span>`;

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
          if (item.target === "studentInfo" || item.target === "grades") {
            switchSection(item.target);
          } else {
            switchSection("dashboard");
            showNotice(`"${item.label.replace(/^-+\s*/, "")}" ekranı açıldı.`);
          }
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
  authError.textContent = "Demo kullanıcı: 24140399 / Kubra2004";
});

toggleSidebarBtn.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
studentInfoMenuBtn.addEventListener("click", openDrawer);

if (openDerslerimBtn) {
  openDerslerimBtn.addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("grades");
  });
}

if (breadcrumbDerslerim) {
  breadcrumbDerslerim.addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("grades");
  });
}

backToDashboardBtn.addEventListener("click", openDrawer);

document.querySelectorAll(".info-tile[data-tile]").forEach((tile) => {
  tile.addEventListener("click", () => {
    showNotice(`"${tile.dataset.tile}" modülü seçildi.`);
  });
});

courseSearchInput.addEventListener("input", (e) => {
  renderGradesTable(e.target.value);
});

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


const openDerslerimFromInfo = document.getElementById("openDerslerimFromInfo");
if (openDerslerimFromInfo) {
  openDerslerimFromInfo.addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("grades");
  });
}

document.querySelectorAll(".omu-nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.nav;
    if (target === "dashboard" || target === "grades" || target === "studentInfo") {
      switchSection(target);
    } else {
      showNotice(`"${target}" ekranı seçildi.`);
    }
  });
});

document.querySelectorAll(".omu-pill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    showNotice(`"${btn.textContent.trim()}" menüsü açıldı.`);
  });
});


document.querySelectorAll(".grades-workspace").forEach((ws) => {
  ws.addEventListener("mouseleave", () => {
    ws.classList.remove("menu-pinned");
  });
});

if (studentInfoMenuBtn) {
  studentInfoMenuBtn.onclick = (e) => {
    e.preventDefault();
    const ws = studentInfoSection.querySelector(".grades-workspace");
    if (ws) ws.classList.toggle("menu-pinned");
  };
}

if (backToDashboardBtn) {
  backToDashboardBtn.onclick = (e) => {
    e.preventDefault();
    const ws = gradesSection.querySelector(".grades-workspace");
    if (ws) ws.classList.toggle("menu-pinned");
  };
}

renderGradesTable("");
renderLogin();
