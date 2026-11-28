const socket = io();

const form = document.getElementById("attendanceForm");
const nameInput = document.getElementById("studentName");
const idInput = document.getElementById("studentId");
const rows = document.getElementById("attendanceRows");
const total = document.getElementById("totalPresent");
const recordLabel = document.getElementById("recordLabel");
const formMessage = document.getElementById("formMessage");
const notice = document.getElementById("notice");

document.getElementById("today").textContent =
  new Date().toLocaleDateString(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  socket.emit("check in", {
    name: nameInput.value.trim(),
    studentId: idInput.value.trim()
  });
});

socket.on("form error", (message) => {
  formMessage.textContent = message;
  formMessage.style.color = "#c14b4b";
});

socket.on("notice", (message) => {
  notice.textContent = message;
});

socket.on("attendance update", (records) => {
  total.textContent = records.length;
  recordLabel.textContent = `${records.length} ${records.length === 1 ? "record" : "records"}`;
  rows.replaceChildren();

  if (records.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "No attendance recorded yet.";
    tr.appendChild(td);
    rows.appendChild(tr);
    return;
  }

  records.forEach((record) => {
    const tr = document.createElement("tr");
    [record.name, record.studentId, `${record.date} · ${record.time}`].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "status";
    badge.textContent = "PRESENT";
    statusCell.appendChild(badge);
    tr.appendChild(statusCell);
    rows.appendChild(tr);
  });
});

socket.on("form error", (message) => {
  formMessage.textContent = message;
  formMessage.style.color = "#c14b4b";
});

socket.on("notice", (message) => {
  notice.textContent = message;
  if (message.includes("checked in")) {
    form.reset();
    formMessage.textContent = "Attendance recorded successfully!";
    formMessage.style.color = "#16865b";
  }
});

document.getElementById("clearButton").addEventListener("click", () => {
  const confirmed = window.confirm("Clear all attendance records for this session?");
  if (confirmed) socket.emit("clear attendance");
});
