// Simple patients page script
const tableBody = document.getElementById("patientsTableBody");
const modal = document.getElementById("addPatientModal");

function addPatient() {
  const name = document.getElementById("patientName").value;
  const age = document.getElementById("patientAge").value;
  const gender = document.getElementById("patientGender").value;
  const phone = document.getElementById("patientPhone").value;
  
  if (!name || !age || !gender || !phone) {
    alert('Please fill all fields');
    return;
  }
  
  const patient = {
    id: "PT-" + String(Date.now()).slice(-3),
    name: name,
    age: age,
    gender: gender,
    phone: phone,
    status: "Admitted"
  };
  
  // Save to localStorage
  let patients = JSON.parse(localStorage.getItem('patients') || '[]');
  patients.push(patient);
  localStorage.setItem('patients', JSON.stringify(patients));
  
  // Add to table
  const row = document.createElement("div");
  row.className = "table__row";
  row.innerHTML = `
    <span>${patient.id}</span>
    <span>${patient.name}</span>
    <span>${patient.age}</span>
    <span>${patient.gender}</span>
    <span>${patient.phone}</span>
    <span><span class="badge badge--success">${patient.status}</span></span>
    <span style="display: flex; gap: 4px; justify-content: center;">
      <button class="chip-btn chip-btn--primary" onclick="viewPatient('${patient.id}')">View</button>
      <button class="chip-btn chip-btn--ghost" onclick="editPatient('${patient.id}')">Edit</button>
      <button class="chip-btn chip-btn--ghost" onclick="deletePatient('${patient.id}')">Delete</button>
    </span>
  `;
  tableBody.appendChild(row);
  
  // Reset form
  document.getElementById("patientName").value = "";
  document.getElementById("patientAge").value = "";
  document.getElementById("patientGender").value = "";
  document.getElementById("patientPhone").value = "";
  
  // Close modal
  modal.classList.remove("modal--open");
  
  alert('Patient added successfully!');
}

// Load existing patients
function loadPatients() {
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  patients.forEach(patient => {
    const row = document.createElement("div");
    row.className = "table__row";
    row.innerHTML = `
      <span>${patient.id}</span>
      <span>${patient.name}</span>
      <span>${patient.age}</span>
      <span>${patient.gender}</span>
      <span>${patient.phone}</span>
      <span><span class="badge badge--success">${patient.status}</span></span>
      <span style="display: flex; gap: 4px; justify-content: center;">
        <button class="chip-btn chip-btn--primary" onclick="viewPatient('${patient.id}')">View</button>
        <button class="chip-btn chip-btn--ghost" onclick="editPatient('${patient.id}')">Edit</button>
        <button class="chip-btn chip-btn--ghost" onclick="deletePatient('${patient.id}')">Delete</button>
      </span>
    `;
    tableBody.appendChild(row);
  });
}

// When page loads
document.addEventListener('DOMContentLoaded', function() {
  loadPatients();
  
  // Add click handler to save button
  const saveBtn = document.getElementById('saveBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', addPatient);
  }
});

// View patient function
function viewPatient(id) {
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  const patient = patients.find(p => p.id === id);
  if (patient) {
    alert(`Patient Details:\n\nID: ${patient.id}\nName: ${patient.name}\nAge: ${patient.age}\nGender: ${patient.gender}\nPhone: ${patient.phone}\nStatus: ${patient.status}`);
  }
}

// Delete patient function
function deletePatient(id) {
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  const patient = patients.find(p => p.id === id);
  if (patient && confirm(`Delete patient ${patient.name}?`)) {
    const updatedPatients = patients.filter(p => p.id !== id);
    localStorage.setItem('patients', JSON.stringify(updatedPatients));
    
    // Remove from table
    const rows = tableBody.querySelectorAll('.table__row');
    rows.forEach(row => {
      if (row.innerHTML.includes(id)) {
        row.remove();
      }
    });
    
    alert('Patient deleted successfully!');
  }
}

// Update patient status function
function updatePatientStatus(id) {
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  const patient = patients.find(p => p.id === id);
  if (patient) {
    const newStatus = prompt(`Update status for ${patient.name}:\n\nCurrent: ${patient.status}\n\nEnter new status (Admitted/Waiting/Discharged):`, patient.status);
    if (newStatus && newStatus.trim()) {
      patient.status = newStatus.trim();
      localStorage.setItem('patients', JSON.stringify(patients));
      
      // Reload table
      tableBody.innerHTML = '';
      loadPatients();
      
      alert(`Patient status updated to: ${newStatus}`);
    }
  }
}

// Edit patient function
let currentEditId = null;
function editPatient(id) {
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  const patient = patients.find(p => p.id === id);
  if (patient) {
    currentEditId = id;
    
    // Fill edit form
    document.getElementById('editPatientName').value = patient.name;
    document.getElementById('editPatientAge').value = patient.age;
    document.getElementById('editPatientGender').value = patient.gender;
    document.getElementById('editPatientPhone').value = patient.phone;
    document.getElementById('editPatientStatus').value = patient.status;
    
    // Show edit modal
    document.getElementById('editPatientModal').classList.add('modal--open');
  }
}

// Update patient function
function updatePatient() {
  if (!currentEditId) return;
  
  const name = document.getElementById('editPatientName').value;
  const age = document.getElementById('editPatientAge').value;
  const gender = document.getElementById('editPatientGender').value;
  const phone = document.getElementById('editPatientPhone').value;
  const status = document.getElementById('editPatientStatus').value;
  
  if (!name || !age || !gender || !phone || !status) {
    alert('Please fill all fields');
    return;
  }
  
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  const patient = patients.find(p => p.id === currentEditId);
  if (patient) {
    patient.name = name;
    patient.age = age;
    patient.gender = gender;
    patient.phone = phone;
    patient.status = status;
    
    localStorage.setItem('patients', JSON.stringify(patients));
    
    // Reload table
    tableBody.innerHTML = '';
    loadPatients();
    
    // Close modal
    document.getElementById('editPatientModal').classList.remove('modal--open');
    currentEditId = null;
    
    alert('Patient updated successfully!');
  }
}

// Add update button handler
document.addEventListener('DOMContentLoaded', function() {
  const updateBtn = document.getElementById('updatePatientBtn');
  if (updateBtn) {
    updateBtn.addEventListener('click', updatePatient);
  }
});