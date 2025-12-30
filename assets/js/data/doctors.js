// Persistent store for doctors using localStorage
const DoctorsStore = (function () {
  const STORAGE_KEY = 'hospital_doctors';
  
  // Default doctors data
  const defaultDoctors = [
    {
      id: "DR-001",
      name: "Dr. Mehta",
      specialization: "Cardiology",
      phone: "+91-98765 11111",
      email: "mehta@hospital.com",
      status: "Available",
      dateAdded: new Date().toISOString().split('T')[0]
    },
    {
      id: "DR-002",
      name: "Dr. Rao",
      specialization: "Orthopedics",
      phone: "+91-98765 22222",
      email: "rao@hospital.com",
      status: "In surgery",
      dateAdded: new Date().toISOString().split('T')[0]
    },
  ];

  // Load doctors from localStorage or use defaults
  function loadDoctors() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultDoctors;
    } catch (e) {
      console.warn('Failed to load doctors from storage:', e);
      return defaultDoctors;
    }
  }

  // Save doctors to localStorage
  function saveDoctors(doctors) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doctors));
    } catch (e) {
      console.warn('Failed to save doctors to storage:', e);
    }
  }

  let doctors = loadDoctors();

  function generateId() {
    const maxId = doctors.reduce((max, d) => {
      const num = parseInt(d.id.split('-')[1]);
      return num > max ? num : max;
    }, 0);
    return `DR-${String(maxId + 1).padStart(3, "0")}`;
  }

  function getAll() {
    return [...doctors];
  }

  function add(data) {
    const newDoctor = { 
      id: generateId(), 
      ...data,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    doctors.push(newDoctor);
    saveDoctors(doctors);
    return newDoctor;
  }

  function update(id, updates) {
    const index = doctors.findIndex((d) => d.id === id);
    if (index === -1) return null;
    doctors[index] = { ...doctors[index], ...updates };
    saveDoctors(doctors);
    return doctors[index];
  }

  function remove(id) {
    doctors = doctors.filter((d) => d.id !== id);
    saveDoctors(doctors);
  }

  return {
    getAll,
    add,
    update,
    remove,
  };
})();
