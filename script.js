let events = JSON.parse(localStorage.getItem("events")) || [];
let editIndex = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

const form = document.getElementById("eventForm");
const darkModeToggle = document.getElementById("darkModeToggle");
const calendarGrid = document.getElementById("calendarGrid");
const monthYear = document.getElementById("monthYear");

function renderCalendar() {
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  monthYear.textContent = new Date(currentYear, currentMonth).toLocaleString("default", { month: "long", year: "numeric" });
  calendarGrid.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    calendarGrid.innerHTML += `<div class="calendar-cell"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.className = "calendar-cell";
    cell.innerHTML = `<strong>${day}</strong>`;

    events.forEach(event => {
      const eventDate = new Date(event.date);
      if (
        eventDate.getDate() === day &&
        eventDate.getMonth() === currentMonth &&
        eventDate.getFullYear() === currentYear
      ) {
        const label = document.createElement("span");
        label.className = `event-label ${event.category}`;
        label.textContent = event.name;
        cell.appendChild(label);
      }
    });

    calendarGrid.appendChild(cell);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const newEvent = {
    name: document.getElementById("eventName").value,
    date: document.getElementById("eventDate").value,
    time: document.getElementById("eventTime").value,
    category: document.getElementById("eventCategory").value
  };

  if (editIndex !== null) {
    events[editIndex] = newEvent;
    editIndex = null;
  } else {
    events.push(newEvent);
  }

  localStorage.setItem("events", JSON.stringify(events));
  renderCalendar();
  form.reset();
});

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("prevMonth").addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
});

renderCalendar();
