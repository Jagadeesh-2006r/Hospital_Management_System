// Simple appointments page script
const tableBody = document.getElementById("appointmentsTableBody");
const modal = document.getElementById("addAppointmentModal");

function addAppointment() {
  const patient = document.getElementById("appointmentPatient").value;
  const doctor = document.getElementById("appointmentDoctor").value;
  const date = document.getElementById("appointmentDate").value;
  const time = document.getElementById("appointmentTime").value;
  
  if (!patient || !doctor || !date || !time) {
    alert('Please fill all fields');
    return;
  }
  
  const appointment = {
    id: "AP-" + String(Date.now()).slice(-3),
    patient: patient,
    doctor: doctor,
    date: date,
    time: time,
    status: "Pending"
  };
  
  // Save to localStorage
  let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  appointments.push(appointment);
  localStorage.setItem('appointments', JSON.stringify(appointments));
  
  // Add to table
  const row = document.createElement("div");
  row.className = "table__row";
  row.innerHTML = `
    <span>${appointment.id}</span>
    <span>${appointment.patient}</span>
    <span>${appointment.doctor}</span>
    <span>${appointment.date}</span>
    <span>${appointment.time}</span>
    <span><span class="badge badge--warning">${appointment.status}</span></span>
    <span style="display: flex; gap: 4px; justify-content: center;">
      <button class="chip-btn chip-btn--primary" onclick="viewAppointment('${appointment.id}')">Details</button>
      <button class="chip-btn chip-btn--ghost" onclick="editAppointment('${appointment.id}')">Edit</button>
      <button class="chip-btn chip-btn--ghost" onclick="cancelAppointment('${appointment.id}')">Cancel</button>
    </span>
  `;
  tableBody.appendChild(row);
  
  // Reset form
  document.getElementById("appointmentPatient").value = "";
  document.getElementById("appointmentDoctor").value = "";
  document.getElementById("appointmentDate").value = "";
  document.getElementById("appointmentTime").value = "";
  
  // Close modal
  modal.classList.remove("modal--open");
  
  alert('Appointment scheduled successfully!');
}

// Load existing appointments
function loadAppointments() {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  appointments.forEach(appointment => {
    const row = document.createElement("div");
    row.className = "table__row";
    row.innerHTML = `
      <span>${appointment.id}</span>
      <span>${appointment.patient}</span>
      <span>${appointment.doctor}</span>
      <span>${appointment.date}</span>
      <span>${appointment.time}</span>
      <span><span class="badge badge--warning">${appointment.status}</span></span>
      <span style="display: flex; gap: 4px; justify-content: center;">
        <button class="chip-btn chip-btn--primary" onclick="viewAppointment('${appointment.id}')">Details</button>
        <button class="chip-btn chip-btn--ghost" onclick="editAppointment('${appointment.id}')">Edit</button>
        <button class="chip-btn chip-btn--ghost" onclick="cancelAppointment('${appointment.id}')">Cancel</button>
      </span>
    `;
    tableBody.appendChild(row);
  });
}

// When page loads
document.addEventListener('DOMContentLoaded', function() {
  loadAppointments();
  
  // Add click handler to save button
  const saveBtn = document.getElementById('saveAppointmentBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', addAppointment);
  }
  
  // Add update button handler
  const updateBtn = document.getElementById('updateAppointmentBtn');
  if (updateBtn) {
    updateBtn.addEventListener('click', updateAppointment);
  }
});

// View appointment details function
function viewAppointment(id) {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const appointment = appointments.find(a => a.id === id);
  if (appointment) {
    alert(`Appointment Details:\n\nID: ${appointment.id}\nPatient: ${appointment.patient}\nDoctor: ${appointment.doctor}\nDate: ${appointment.date}\nTime: ${appointment.time}\nStatus: ${appointment.status}`);
  }
}

// Cancel appointment function
function cancelAppointment(id) {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const appointment = appointments.find(a => a.id === id);
  if (appointment && confirm(`Cancel appointment for ${appointment.patient}?`)) {
    const updatedAppointments = appointments.filter(a => a.id !== id);
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    
    // Remove from table
    const rows = tableBody.querySelectorAll('.table__row');
    rows.forEach(row => {
      if (row.innerHTML.includes(id)) {
        row.remove();
      }
    });
    
    alert('Appointment cancelled successfully!');
  }
}

// Edit appointment function
let currentEditAppointmentId = null;
function editAppointment(id) {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const appointment = appointments.find(a => a.id === id);
  if (appointment) {
    currentEditAppointmentId = id;
    
    // Fill edit form
    document.getElementById('editAppointmentPatient').value = appointment.patient;
    document.getElementById('editAppointmentDoctor').value = appointment.doctor;
    document.getElementById('editAppointmentDate').value = appointment.date;
    document.getElementById('editAppointmentTime').value = appointment.time;
    document.getElementById('editAppointmentStatus').value = appointment.status;
    
    // Show edit modal
    document.getElementById('editAppointmentModal').classList.add('modal--open');
  }
}

// Update appointment function
function updateAppointment() {
  if (!currentEditAppointmentId) return;
  
  const patient = document.getElementById('editAppointmentPatient').value;
  const doctor = document.getElementById('editAppointmentDoctor').value;
  const date = document.getElementById('editAppointmentDate').value;
  const time = document.getElementById('editAppointmentTime').value;
  const status = document.getElementById('editAppointmentStatus').value;
  
  if (!patient || !doctor || !date || !time || !status) {
    alert('Please fill all fields');
    return;
  }
  
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const appointment = appointments.find(a => a.id === currentEditAppointmentId);
  if (appointment) {
    appointment.patient = patient;
    appointment.doctor = doctor;
    appointment.date = date;
    appointment.time = time;
    appointment.status = status;
    
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Reload table
    tableBody.innerHTML = '';
    loadAppointments();
    
    // Close modal
    document.getElementById('editAppointmentModal').classList.remove('modal--open');
    currentEditAppointmentId = null;
    
    alert('Appointment updated successfully!');
  }
}