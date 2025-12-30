// Persistent store for patients using localStorage
const PatientsStore = (function () {
  const STORAGE_KEY = 'hospital_patients';
  
  // Default patients data
  const defaultPatients = [
    {
      id: "PT-001",
      name: "Arjun Kumar",
      age: 32,
      gender: "Male",
      phone: "+91-98765 43210",
      status: "Admitted",
      dateAdded: new Date().toISOString().split('T')[0]
    },
    {
      id: "PT-002",
      name: "Priya Singh",
      age: 27,
      gender: "Female",
      phone: "+91-98765 12345",
      status: "Waiting",
      dateAdded: new Date().toISOString().split('T')[0]
    },
  ];

  // Load patients from localStorage or use defaults
  function loadPatients() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultPatients;
    } catch (e) {
      console.warn('Failed to load patients from storage:', e);
      return defaultPatients;
    }
  }

  // Save patients to localStorage
  function savePatients(patients) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    } catch (e) {
      console.warn('Failed to save patients to storage:', e);
    }
  }

  let patients = loadPatients();

  function generateId() {
    const maxId = patients.reduce((max, p) => {
      const num = parseInt(p.id.split('-')[1]);
      return num > max ? num : max;
    }, 0);
    return `PT-${String(maxId + 1).padStart(3, "0")}`;
  }

  function getAll() {
    return [...patients];
  }

  function add(data) {
    const newPatient = { 
      id: generateId(), 
      ...data,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    patients.push(newPatient);
    savePatients(patients);
    return newPatient;
  }

  function update(id, updates) {
    const index = patients.findIndex((p) => p.id === id);
    if (index === -1) return null;
    patients[index] = { ...patients[index], ...updates };
    savePatients(patients);
    return patients[index];
  }

  function remove(id) {
    patients = patients.filter((p) => p.id !== id);
    savePatients(patients);
  }

  return {
    getAll,
    add,
    update,
    remove,
  };
})();
