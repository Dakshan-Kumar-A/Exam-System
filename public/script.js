const BASE_URL = "http://localhost:5000";

// ---------------- STUDENT MARKS ---------------- //
async function addMark() {
  const data = {
    id: document.getElementById("markId").value,
    name: document.getElementById("markName").value,
    subject: document.getElementById("markSubject").value,
    mark: document.getElementById("markScore").value
  };
  await fetch(`${BASE_URL}/marks`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  getMarks();
}

async function getMarks() {
  const res = await fetch(`${BASE_URL}/marks`);
  const data = await res.json();
  document.getElementById("marksList").innerHTML =
    "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
}

// ---------------- SEATING ---------------- //
async function addSeat() {
  const data = {
    id: document.getElementById("seatId").value,
    student: document.getElementById("seatStudent").value
  };
  await fetch(`${BASE_URL}/seating`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  getSeating();
}

async function getSeating() {
  const res = await fetch(`${BASE_URL}/seating`);
  const data = await res.json();
  document.getElementById("seatingList").innerHTML =
    "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
}

// ---------------- DUTIES ---------------- //
async function addDuty() {
  const data = {
    id: document.getElementById("dutyId").value,
    teacher: document.getElementById("dutyTeacher").value
  };
  await fetch(`${BASE_URL}/duties`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  getDuties();
}

async function getDuties() {
  const res = await fetch(`${BASE_URL}/duties`);
  const data = await res.json();
  document.getElementById("dutyList").innerHTML =
    "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
}
