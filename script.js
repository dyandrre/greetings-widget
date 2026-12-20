const greetingsLabel = document.querySelector(".greetings");
const clockLabel = document.querySelector(".clock");
const dateLabel = document.querySelector(".date");

const greetingsTypes = [
  ["Доброї ночі", [0, 5]],
  ["Доброго ранку", [6, 11]],
  ["Добрий день", [12, 17]],
  ["Добрий вечір", [18, 23]],
];
const directAddresses = [
  "Денисе",
  "друже",
  "козаче",
  "шановний",
  "босе",
  "пане",
];
const emojies = ["✌️", "👋", "😁", "🤟", "😇"];
const months = [
  "січня",
  "лютого",
  "березня",
  "квітня",
  "травня",
  "червня",
  "липня",
  "серпня",
  "вересня",
  "жовтня",
  "листопада",
  "грудня",
];
const daysOfWeek = [
  "Неділя",
  "Понеділок",
  "Вівторок",
  "Середа",
  "Четвер",
  "Пʼятниця",
  "Субота",
];

const randomAddress =
  directAddresses[Math.floor(Math.random() * directAddresses.length)];
const randomEmojie = emojies[Math.floor(Math.random() * emojies.length)];

const formatTime = (date) => {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
};

const formatGreeting = (date) => {
  return `${
    greetingsTypes.find((greeting) => {
      return (
        greeting[1][0] <= date.getHours() && date.getHours() <= greeting[1][1]
      );
    })[0]
  }, ${randomAddress}! ${randomEmojie}`;
};

const formatDate = (date) => {
  return `${daysOfWeek[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
};

const startClock = () => {
  const date = new Date();
  clockLabel.textContent = formatTime(date);
  greetingsLabel.textContent = formatGreeting(date);
  dateLabel.textContent = formatDate(date);

  setTimeout(() => startClock(), 1000 - (Date.now() % 1000));
};

startClock();
