let employees = JSON.parse(localStorage.getItem("employees")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

const empSelect = document.getElementById("employeeSelect");
const records = document.getElementById("records");

function save() {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("attendance", JSON.stringify(attendance));
}

/* Load employees */
function loadEmployees() {
  empSelect.innerHTML = "";
  employees.forEach((emp, index) => {
    let option = document.createElement("option");
    option.value = index;
    option.textContent = emp.name + " (" + emp.dept + ")";
    empSelect.appendChild(option);
  });
}

/* Add employee */
function addEmployee() {
  const name = document.getElementById("empName").value.trim();
  const dept = document.getElementById("empDept").value.trim();

  if (!name || !dept) return alert("Fill all fields");

  employees.push({ name, dept });
  save();
  loadEmployees();

  document.getElementById("empName").value = "";
  document.getElementById("empDept").value = "";
}

/* Mark attendance */
function markAttendance() {
  const date = document.getElementById("attendanceDate").value;
  const empIndex = empSelect.value;
  const status = document.getElementById("status").value;

  if (!date) return alert("Select date");

  attendance.push({
    id: Date.now(),
    date,
    name: employees[empIndex].name,
    dept: employees[empIndex].dept,
    status
  });

  save();
  displayRecords();
}

/* Delete */
function deleteRecord(id) {
  attendance = attendance.filter(a => a.id !== id);
  save();
  displayRecords();
}

/* Display */
function displayRecords() {
  const filterDate = document.getElementById("filterDate").value;
  records.innerHTML = "";

  let filtered = attendance;
  if (filterDate) {
    filtered = attendance.filter(a => a.date === filterDate);
  }

  let present = 0, absent = 0, late = 0;

  filtered.forEach(a => {
    if (a.status === "Present") present++;
    if (a.status === "Absent") absent++;
    if (a.status === "Late") late++;

    records.innerHTML += `
      <tr>
        <td>${a.date}</td>
        <td>${a.name}</td>
        <td>${a.dept}</td>
        <td>${a.status}</td>
        <td><button class="delete" onclick="deleteRecord(${a.id})">Delete</button></td>
      </tr>
    `;
  });

  document.getElementById("totalCount").textContent = filtered.length;
  document.getElementById("presentCount").textContent = present;
  document.getElementById("absentCount").textContent = absent;
  document.getElementById("lateCount").textContent = late;
}

/* Init */
loadEmployees();
displayRecords();

