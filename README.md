# ClassTrack – Real-Time Attendance Monitoring System

A beginner-friendly classroom attendance demo built with HTML, CSS, JavaScript, Node.js, Express, and Socket.IO.

## Features
- Students submit their full name and student ID.
- Each student ID can only be checked in once per server session.
- The teacher dashboard updates instantly for all connected browsers.
- Displays present count, date, and check-in time.
- Includes a clear-list control for demonstrations.

## Requirements
- Node.js installed
- Visual Studio Code

## Run locally
1. Extract this project and open the folder in VS Code.
2. Open **Terminal → New Terminal**.
3. Run `npm install`.
4. Run `npm start`.
5. Visit http://localhost:3000.
6. Open the same address in another browser tab to see updates appear live.

Keep the terminal running. Press Ctrl+C to stop the server.

## How real-time updates work
The browser connects to the Node.js server through Socket.IO. When a student checks in, the browser sends the student's details to the server. The server validates the fields and checks for a duplicate student ID, stores the attendance record in memory, then broadcasts the updated attendance list to every connected browser. The dashboards update without refreshing the page.

## Important limitations
This is a demonstration project. Records are stored in server memory and are erased when the server stops or the list is cleared. It does not have login accounts, permanent database storage, class rosters, or production-grade access controls. The clear-list button is for demonstration use only.
