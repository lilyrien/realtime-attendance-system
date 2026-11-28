const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

// Demo storage: records remain while the server is running.
const attendance = new Map();

app.use(express.static("public"));

function getRecords() {
  return Array.from(attendance.values()).sort((a, b) =>
    b.timestamp - a.timestamp
  );
}

io.on("connection", (socket) => {
  socket.emit("attendance update", getRecords());

  socket.on("check in", (student) => {
    const name = String(student?.name || "").trim().slice(0, 60);
    const studentId = String(student?.studentId || "").trim().slice(0, 30);

    if (!name || !studentId) {
      socket.emit("form error", "Please enter both your name and student ID.");
      return;
    }

    if (attendance.has(studentId)) {
      socket.emit("form error", "This student ID has already been recorded.");
      return;
    }

    const now = new Date();
    attendance.set(studentId, {
      name,
      studentId,
      time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      date: now.toLocaleDateString(),
      timestamp: now.getTime()
    });

    io.emit("attendance update", getRecords());
    io.emit("notice", `${name} checked in successfully.`);
  });

  socket.on("clear attendance", () => {
    attendance.clear();
    io.emit("attendance update", []);
    io.emit("notice", "The attendance list was cleared.");
  });
});

server.listen(PORT, () => {
  console.log(`Attendance app running at http://localhost:${PORT}`);
});
