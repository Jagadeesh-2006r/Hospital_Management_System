// Simple billing page script
const tableBody = document.getElementById("billingTableBody");
const modal = document.getElementById("addInvoiceModal");

function addInvoice() {
  const patient = document.getElementById("invoicePatient").value;
  const doctor = document.getElementById("invoiceDoctor").value;
  const date = document.getElementById("invoiceDate").value;
  const amount = document.getElementById("invoiceAmount").value;
  
  if (!patient || !doctor || !date || !amount) {
    alert('Please fill all fields');
    return;
  }
  
  const invoice = {
    id: "INV-" + String(Date.now()).slice(-3),
    patient: patient,
    doctor: doctor,
    date: date,
    amount: Number(amount),
    status: "Pending"
  };
  
  // Save to localStorage
  let invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
  invoices.push(invoice);
  localStorage.setItem('invoices', JSON.stringify(invoices));
  
  // Add to table
  const row = document.createElement("div");
  row.className = "table__row";
  row.innerHTML = `
    <span>${invoice.id}</span>
    <span>${invoice.patient}</span>
    <span>${invoice.doctor}</span>
    <span>${invoice.date}</span>
    <span>₹${invoice.amount.toLocaleString('en-IN')}</span>
    <span><span class="badge badge--warning">${invoice.status}</span></span>
    <span>
      <button class="chip-btn chip-btn--primary" onclick="viewInvoice('${invoice.id}')">View</button>
      <button class="chip-btn chip-btn--ghost" onclick="toggleInvoice('${invoice.id}')">Toggle</button>
    </span>
  `;
  tableBody.appendChild(row);
  
  // Reset form
  document.getElementById("invoicePatient").value = "";
  document.getElementById("invoiceDoctor").value = "";
  document.getElementById("invoiceDate").value = "";
  document.getElementById("invoiceAmount").value = "";
  
  // Close modal
  modal.classList.remove("modal--open");
  
  alert('Invoice created successfully!');
}

// Load existing invoices
function loadInvoices() {
  const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
  invoices.forEach(invoice => {
    const row = document.createElement("div");
    row.className = "table__row";
    row.innerHTML = `
      <span>${invoice.id}</span>
      <span>${invoice.patient}</span>
      <span>${invoice.doctor}</span>
      <span>${invoice.date}</span>
      <span>₹${invoice.amount.toLocaleString('en-IN')}</span>
      <span><span class="badge ${invoice.status === 'Paid' ? 'badge--success' : 'badge--warning'}">${invoice.status}</span></span>
      <span>
        <button class="chip-btn chip-btn--primary" onclick="viewInvoice('${invoice.id}')">View</button>
        <button class="chip-btn chip-btn--ghost" onclick="toggleInvoice('${invoice.id}')">Toggle</button>
      </span>
    `;
    tableBody.appendChild(row);
  });
}

// When page loads
document.addEventListener('DOMContentLoaded', function() {
  loadInvoices();
  
  // Add click handler to save button
  const saveBtn = document.getElementById('saveInvoiceBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', addInvoice);
  }
});

// View invoice function
function viewInvoice(id) {
  const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
  const invoice = invoices.find(i => i.id === id);
  if (invoice) {
    alert(`Invoice Details:\n\nID: ${invoice.id}\nPatient: ${invoice.patient}\nDoctor: ${invoice.doctor}\nDate: ${invoice.date}\nAmount: ₹${invoice.amount.toLocaleString('en-IN')}\nStatus: ${invoice.status}`);
  }
}

// Toggle invoice status function
function toggleInvoice(id) {
  const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
  const invoice = invoices.find(i => i.id === id);
  if (invoice) {
    const newStatus = invoice.status === 'Paid' ? 'Pending' : 'Paid';
    invoice.status = newStatus;
    localStorage.setItem('invoices', JSON.stringify(invoices));
    
    // Reload the table to show updated status
    tableBody.innerHTML = '';
    loadInvoices();
    
    alert(`Invoice ${id} marked as ${newStatus}!`);
  }
}