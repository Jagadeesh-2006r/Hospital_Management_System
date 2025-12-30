const BillingStore = (function () {
  const STORAGE_KEY = 'hospital_billing';
  
  const defaultInvoices = [
    {
      id: "INV-001",
      patient: "Arjun Kumar",
      doctor: "Dr. Mehta",
      date: "2025-12-30",
      amount: 2500,
      status: "Paid",
    },
    {
      id: "INV-002",
      patient: "Priya Singh",
      doctor: "Dr. Rao",
      date: "2025-12-30",
      amount: 1800,
      status: "Pending",
    },
  ];

  function loadInvoices() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultInvoices;
    } catch (e) {
      return defaultInvoices;
    }
  }

  function saveInvoices(invoices) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
    } catch (e) {
      console.warn('Failed to save invoices');
    }
  }

  let invoices = loadInvoices();

  function generateId() {
    const maxId = invoices.reduce((max, i) => {
      const num = parseInt(i.id.split('-')[1]);
      return num > max ? num : max;
    }, 0);
    return `INV-${String(maxId + 1).padStart(3, "0")}`;
  }

  function getAll() {
    return [...invoices];
  }

  function add(data) {
    const newInvoice = { id: generateId(), ...data };
    invoices.push(newInvoice);
    saveInvoices(invoices);
    return newInvoice;
  }

  function update(id, updates) {
    const index = invoices.findIndex((i) => i.id === id);
    if (index === -1) return null;
    invoices[index] = { ...invoices[index], ...updates };
    saveInvoices(invoices);
    return invoices[index];
  }

  function remove(id) {
    invoices = invoices.filter((i) => i.id !== id);
    saveInvoices(invoices);
  }

  return {
    getAll,
    add,
    update,
    remove,
  };
})();