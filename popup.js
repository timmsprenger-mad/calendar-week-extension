const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

const today = new Date();
let viewYear = today.getFullYear();
let viewMonth = today.getMonth();

const monthLabelEl = document.getElementById("monthLabel");
const gridEl = document.getElementById("grid");

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function getIsoWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function render() {
  monthLabelEl.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;
  gridEl.innerHTML = "";

  const corner = document.createElement("div");
  corner.className = "weeknum weeknum-corner";
  gridEl.appendChild(corner);

  WEEKDAY_LABELS.forEach((label) => {
    const el = document.createElement("div");
    el.className = "weekday";
    el.textContent = label;
    gridEl.appendChild(el);
  });

  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
  const gridStart = new Date(viewYear, viewMonth, 1 - startOffset);

  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);

    if (i % 7 === 0) {
      const weekCell = document.createElement("div");
      weekCell.className = "weeknum";
      weekCell.textContent = String(getIsoWeek(cellDate));
      gridEl.appendChild(weekCell);
    }

    const cell = document.createElement("div");
    cell.className = "day";
    if (cellDate.getMonth() !== viewMonth) cell.classList.add("outside");
    if (isSameDay(cellDate, today)) cell.classList.add("today");

    const span = document.createElement("span");
    span.textContent = String(cellDate.getDate());
    cell.appendChild(span);
    gridEl.appendChild(cell);
  }
}

document.getElementById("prev").addEventListener("click", () => {
  viewMonth -= 1;
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear -= 1;
  }
  render();
});

document.getElementById("next").addEventListener("click", () => {
  viewMonth += 1;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear += 1;
  }
  render();
});

render();
