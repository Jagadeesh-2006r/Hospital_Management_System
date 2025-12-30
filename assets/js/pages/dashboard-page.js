// Dashboard script to show real data
document.addEventListener('DOMContentLoaded', function() {
  updateDashboard();
});

function updateDashboard() {
  // Get data from localStorage
  const patients = JSON.parse(localStorage.getItem('patients') || '[]');
  const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');

  // Update metrics
  updateMetrics(patients, doctors, appointments, invoices);
  
  // Update recent patients table
  updateRecentPatients(patients);
  
  // Update today's appointments
  updateTodaysAppointments(appointments);
}

function updateMetrics(patients, doctors, appointments, invoices) {
  // Update patient count
  const patientCount = document.getElementById('metricPatients');
  if (patientCount) {
    patientCount.textContent = patients.length;
  }

  // Update doctor count
  const doctorCount = document.getElementById('metricDoctors');
  if (doctorCount) {
    doctorCount.textContent = doctors.length;
  }

  // Update appointment count
  const appointmentCount = document.getElementById('metricAppointments');
  if (appointmentCount) {
    appointmentCount.textContent = appointments.length;
  }

  // Calculate total revenue
  const totalRevenue = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const revenueElement = document.getElementById('metricRevenue');
  if (revenueElement) {
    revenueElement.textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;
  }
}

function updateRecentPatients(patients) {
  const recentPatientsTable = document.querySelector('.section--split .table__body');
  if (!recentPatientsTable) return;

  // Clear existing rows
  recentPatientsTable.innerHTML = '';

  // Show last 3 patients
  const recentPatients = patients.slice(-3).reverse();
  
  recentPatients.forEach(patient => {
    const row = document.createElement('div');
    row.className = 'table__row';
    row.innerHTML = `
      <span>${patient.name}</span>
      <span>Dr. General</span>
      <span><span class="badge ${
        patient.status === 'Admitted' ? 'badge--success' : 
        patient.status === 'Waiting' ? 'badge--warning' : 'badge--neutral'
      }">${patient.status}</span></span>
    `;
    recentPatientsTable.appendChild(row);
  });

  // If no patients, show message
  if (recentPatients.length === 0) {
    const row = document.createElement('div');
    row.className = 'table__row';
    row.innerHTML = '<span colspan="3" style="text-align: center; color: #64748b;">No patients added yet</span>';
    recentPatientsTable.appendChild(row);
  }
}

function updateTodaysAppointments(appointments) {
  const appointmentsList = document.querySelector('.list--timeline');
  if (!appointmentsList) return;

  // Clear existing appointments
  appointmentsList.innerHTML = '';

  // Show last 3 appointments
  const recentAppointments = appointments.slice(-3).reverse();

  recentAppointments.forEach(appointment => {
    const listItem = document.createElement('li');
    listItem.className = 'list__item';
    listItem.innerHTML = `
      <span class="list__time">${appointment.time}</span>
      <div class="list__content">
        <p class="list__title">Appointment</p>
        <p class="list__meta">${appointment.patient} · ${appointment.doctor}</p>
      </div>
    `;
    appointmentsList.appendChild(listItem);
  });

  // If no appointments, show message
  if (recentAppointments.length === 0) {
    const listItem = document.createElement('li');
    listItem.className = 'list__item';
    listItem.innerHTML = `
      <span class="list__time">--:--</span>
      <div class="list__content">
        <p class="list__title">No appointments</p>
        <p class="list__meta">No appointments scheduled yet</p>
      </div>
    `;
    appointmentsList.appendChild(listItem);
  }
}