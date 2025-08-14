// Предсказаия
const predictions = [
  { text: "Сегодня вас ждет большая удача!", type: "good" },
  { text: "Вас ожидает приятный сюрприз.", type: "good" },
  { text: "Сегодня прекрасный день для новых начинаний.", type: "good" },
  { text: "Вас ждет встреча со старым другом.", type: "good" },
  { text: "Финансовая удача на вашей стороне.", type: "good" },
  { text: "Сегодня вы получите важные известия.", type: "good" },
  { text: "Ваши мечты скоро сбудутся.", type: "good" },
  { text: "Сегодня будьте осторожны с деньгами.", type: "bad" },
  { text: "Возможны мелкие неприятности.", type: "bad" },
  { text: "Сегодня не лучший день для важных решений.", type: "bad" },
  { text: "Будьте внимательны - возможны обманы.", type: "bad" },
  { text: "Сегодня лучше остаться дома.", type: "bad" },
  { text: "Остерегайтесь необдуманных трат.", type: "bad" },
  { text: "Возможны конфликты на работе.", type: "bad" },
];

const maxNumber = predictions.length;
let timer;
let currentNumber = 0;

let timerElement = document.querySelector("#timer");
let textElement = document.querySelector("#text");
let startButton = document.querySelector("#start");
let stopButton = document.querySelector("#stop");

// Запуск тамера
startButton.addEventListener("click", () => {
  timer = setInterval(() => {
    startButton.classList.remove("active");
    stopButton.classList.add("active");
    currentNumber = Math.floor(Math.random() * maxNumber) + 1;
    timerElement.textContent = currentNumber;
  }, 100);
});

// Остановка таймера и вывод предсказания
stopButton.addEventListener("click", () => {
  clearInterval(timer);
  stopButton.classList.remove("active");

  const prediction = predictions[currentNumber - 1];

  textElement.textContent = prediction.text;
  textElement.className = prediction.type;

  timerElement.textContent = `Предсказание №${currentNumber}`;
});
