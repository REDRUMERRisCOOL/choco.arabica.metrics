// Общая конфигурация: URL базы Firebase. После создания базы в Firebase
// вставьте сюда ваш URL (вида https://ВАШ-ПРОЕКТ-default-rtdb.REGION.firebasedatabase.app)
const FIREBASE_DB_URL = "https://chocoarabicautm-default-rtdb.europe-west1.firebasedatabase.app";

// Пароль админ-панели (admin.html). Замените на свой.
const ADMIN_PASSWORD = "choco2026";

// Куда ведут кнопки каналов
const CHANNEL_URLS = {
  ozon: "",           // вставьте ссылку на вашу страницу Ozon
  wb: "",             // вставьте ссылку на вашу страницу Wildberries
  site: "https://choco-arabica.ru/",
};

// Запись события в базу: type = "arrival" | "click"
// Повторные срабатывания с одного браузера не считаются: защита от
// двойных кликов и перезаходов по одной ссылке.
function trackEvent(type, blogger, channel) {
  if (!FIREBASE_DB_URL || FIREBASE_DB_URL.startsWith("__")) return;
  const b = blogger || "unknown";
  const key = type === "click" ? `ca_clk_${b}_${channel}` : `ca_arr_${b}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch (e) { /* localStorage недоступен — считаем без дедупликации */ }
  const event = { t: Date.now(), type, b };
  if (channel) event.ch = channel;
  fetch(`${FIREBASE_DB_URL}/events.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  }).catch(() => {});
}

// Блогер из адресной строки (?b=ivan или ?utm_content=ivan)
function getBlogger() {
  const p = new URLSearchParams(location.search);
  return p.get("b") || p.get("utm_content") || "";
}
