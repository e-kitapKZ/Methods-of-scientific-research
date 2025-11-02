// lectures.js (обновлённая версия с удалением текста "Бұл дәріс тест тапсырылғаннан кейін ашылады")

// Общее количество лекций
const totalLectures = 10;

// Загружаем прогресс из localStorage (число)
let unlockedLectures = Number(localStorage.getItem("unlockedLectures"));
if (!Number.isFinite(unlockedLectures) || unlockedLectures < 1) unlockedLectures = 1;

// Обновить карточки на lectures.html
function updateLectureCards() {
  const cards = document.querySelectorAll(".lecture-card");
  if (!cards.length) return;

  cards.forEach((card, index) => {
    const btn = card.querySelector(".lecture-btn");
    const lock = card.querySelector(".lock");
    const text = card.querySelector("p");

    if (index + 1 <= unlockedLectures) { // карточки нумеруем с 1
      card.classList.remove("locked");
      card.classList.add("unlocked");
      card.style.opacity = "1";

      // ✅ Удаляем или заменяем текст "Бұл дәріс тест тапсырылғаннан кейін ашылады"
      if (text && text.textContent.includes("This lecture will be available after completing the test.")) {
        text.textContent = "This lecture is now open. You can read it.!";
      }

      if (btn) {
        btn.style.display = "inline-block";
        btn.style.pointerEvents = "auto";
      }

      // Убираем замок
      if (lock) lock.remove();
    } else {
      card.classList.add("locked");
      if (btn) btn.style.display = "none";
    }
  });
}

// Разблокировать следующую лекцию относительно текущей (без "перепрыгиваний")
function unlockNextLecture(currentLectureNumber) {
  if (typeof currentLectureNumber !== "number" || Number.isNaN(currentLectureNumber)) return;

  const target = Math.min(totalLectures, currentLectureNumber + 1);
  if (unlockedLectures < target) {
    unlockedLectures = target;
    localStorage.setItem("unlockedLectures", String(unlockedLectures));
  }
}

// Глобальный экспорт для вызова с страниц лекций
window.unlockNextLecture = unlockNextLecture;
window.updateLectureCards = updateLectureCards;

// При загрузке: обновляем карточки и проверяем доступ к lectureN.html
document.addEventListener("DOMContentLoaded", () => {
  updateLectureCards();

  // Если открыта конкретная lectureN.html — проверяем доступ
  const match = window.location.pathname.match(/lecture(\d+)\.html$/);
  if (match) {
    const num = parseInt(match[1], 10);
    if (num > unlockedLectures) {
      alert("⚠️ This lecture is not yet open.");
      window.location.href = "lectures.html";
    }
  }
});
