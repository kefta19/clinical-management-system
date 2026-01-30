let patients = [];
let doctors = [];
let appointments = [];

document.getElementById("patientForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("pname").value;
  const age = document.getElementById("page").value;
  const phone = document.getElementById("pphone").value;
  const id = patients.length + 1;
  patients.push({ id, name, age, phone });
  displayPatients();
  e.target.reset();
});

document.getElementById("doctorForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("dname").value;
  const specialty = document.getElementById("dspecialty").value;
  const id = doctors.length + 1;
  doctors.push({ id, name, specialty });
  displayDoctors();
  e.target.reset();
});

document.getElementById("appointmentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const patientId = parseInt(document.getElementById("patientId").value);
  const doctorId = parseInt(document.getElementById("doctorId").value);
  const dateTime = document.getElementById("dateTime").value;
  const id = appointments.length + 1;
  appointments.push({ id, patientId, doctorId, dateTime, status: "Scheduled" });
  displayAppointments();
  e.target.reset();
});

function displayPatients() {
  const list = document.getElementById("patientList");
  list.innerHTML = "";
  patients.forEach((p) => {
    list.innerHTML += `<li>ID: ${p.id}, ${p.name}, Age: ${p.age}, Phone: ${p.phone}</li>`;
  });
}

function displayDoctors() {
  const list = document.getElementById("doctorList");
  list.innerHTML = "";
  doctors.forEach((d) => {
    list.innerHTML += `<li>ID: ${d.id}, ${d.name}, Specialty: ${d.specialty}</li>`;
  });
}

function displayAppointments() {
  const list = document.getElementById("appointmentList");
  list.innerHTML = "";
  appointments.forEach((a) => {
    list.innerHTML += `<li>ID: ${a.id}, Patient: ${a.patientId}, Doctor: ${a.doctorId}, Date: ${a.dateTime}, Status: ${a.status}</li>`;
  });
}
