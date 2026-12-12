const DEMO_USERS = [
  { username: "20240101", password: "123", fullName: "ÖĞRENCİ ADI SOYADI" }
];
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const authError = document.getElementById("authError");
const edevletBtn = document.getElementById("edevletBtn");
const helpLink = document.getElementById("helpLink");

function clearErrors() {
  usernameError.textContent = "";
  passwordError.textContent = "";
  authError.textContent = "";
  usernameInput.classList.remove("input-error");
  passwordInput.classList.remove("input-error");
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  let hasError = false;
  if (!username) { usernameError.textContent = "Lütfen Kullanıcı Adı giriniz."; usernameInput.classList.add("input-error"); hasError = true; }
  if (!password) { passwordError.textContent = "Lütfen Parola giriniz."; passwordInput.classList.add("input-error"); hasError = true; }
  if (hasError) return;
  const matchedUser = DEMO_USERS.find((user) => user.username === username && user.password === password);
  if (!matchedUser) { authError.textContent = "Kullanıcı adı veya parola hatalı."; return; }
  localStorage.setItem("ubys_active_user", JSON.stringify(matchedUser));
  authError.style.color = "#2e7d32";
  authError.textContent = `Giriş başarılı: ${matchedUser.fullName}`;
});
edevletBtn.addEventListener("click", () => { clearErrors(); authError.textContent = "e-Devlet simülasyonu henüz aktif değil."; });
helpLink.addEventListener("click", (event) => { event.preventDefault(); clearErrors(); authError.textContent = "Demo kullanıcı bilgilerini app.js içinden düzenleyebilirsiniz."; });
