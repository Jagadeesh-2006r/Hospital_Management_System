// Simple doctors page script
const tableBody = document.getElementById("doctorsTableBody");
const modal = document.getElementById("addDoctorModal");

function addDoctor() {
  const name = document.getElementById("doctorName").value;
  const spec = document.getElementById("doctorSpec").value;
  const phone = document.getElementById("doctorPhone").value;
  const email = document.getElementById("doctorEmail").value;
  
  if (!name || !spec || !phone || !email) {
    alert('Please fill all fields');
    return;
  }
  
  const doctor = {
    id: "DR-" + String(Date.now()).slice(-3),
    name: name,
    specialization: spec,
    phone: phone,
    email: email,
    status: "Available"
  };
  
  // Save to localStorage
  let doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
  doctors.push(doctor);
  localStorage.setItem('doctors', JSON.stringify(doctors));
  
  // Add to table
  const row = document.createElement("div");
  row.className = "table__row";
  row.innerHTML = `
    <span>${doctor.id}</span>
    <span>${doctor.name}</span>
    <span>${doctor.specialization}</span>
    <span>${doctor.phone}</span>
    <span>${doctor.email}</span>
    <span><span class="badge badge--success">${doctor.status}</span></span>
    <span>
      <button class="chip-btn chip-btn--primary" onclick="viewDoctor('${doctor.id}')">View</button>
      <button class="chip-btn chip-btn--ghost" onclick="deleteDoctor('${doctor.id}')">Delete</button>
    </span>
  `;
  tableBody.appendChild(row);
  
  // Reset form
  document.getElementById("doctorName").value = "";
  document.getElementById("doctorSpec").value = "";
  document.getElementById("doctorPhone").value = "";
  document.getElementById("doctorEmail").value = "";
  
  // Close modal
  modal.classList.remove("modal--open");
  
  alert('Doctor added successfully!');
}

// Load existing doctors
function loadDoctors() {
  const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
  doctors.forEach(doctor => {
    const row = document.createElement("div");
    row.className = "table__row";
    row.innerHTML = `
      <span>${doctor.id}</span>
      <span>${doctor.name}</span>
      <span>${doctor.specialization}</span>
      <span>${doctor.phone}</span>
      <span>${doctor.email}</span>
      <span><span class="badge badge--success">${doctor.status}</span></span>
      <span>
        <button class="chip-btn chip-btn--primary" onclick="viewDoctor('${doctor.id}')">View</button>
        <button class="chip-btn chip-btn--ghost" onclick="deleteDoctor('${doctor.id}')">Delete</button>
      </span>
    `;
    tableBody.appendChild(row);
  });
}

// When page loads
document.addEventListener('DOMContentLoaded', function() {
  loadDoctors();
  
  // Add click handler to save button
  const saveBtn = document.getElementById('saveDoctorBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', addDoctor);
  }
});

// View doctor function
function viewDoctor(id) {
  const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
  const doctor = doctors.find(d => d.id === id);
  if (doctor) {
    alert(`Doctor Details:\n\nID: ${doctor.id}\nName: ${doctor.name}\nSpecialization: ${doctor.specialization}\nPhone: ${doctor.phone}\nEmail: ${doctor.email}\nStatus: ${doctor.status}`);
  }
}

// Delete doctor function
function deleteDoctor(id) {
  const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
  const doctor = doctors.find(d => d.id === id);
  if (doctor && confirm(`Delete doctor ${doctor.name}?`)) {
    const updatedDoctors = doctors.filter(d => d.id !== id);
    localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
    
    // Remove from table
    const rows = tableBody.querySelectorAll('.table__row');
    rows.forEach(row => {
      if (row.innerHTML.includes(id)) {
        row.remove();
      }
    });
    
    alert('Doctor deleted successfully!');
  }
}