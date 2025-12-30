const AppointmentsStore = (function () {
  const STORAGE_KEY = 'hospital_appointments';
  
  const defaultAppointments = [
    {
      id: "AP-001",
      patient: "Arjun Kumar",
      doctor: "Dr. Mehta",
      date: "2025-12-30",
      time: "09:30",
      status: "Confirmed",
    },
    {
      id: "AP-002",
      patient: "Priya Singh",
      doctor: "Dr. Rao",
      date: "2025-12-30",
      time: "11:00",
      status: "Pending",
    },
  ];

  function loadAppointments() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultAppointments;
    } catch (e) {
      return defaultAppointments;
    }
  }

  function saveAppointments(appointments) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch (e) {
      console.warn('Failed to save appointments');
    }
  }

  let appointments = loadAppointments();

  function generateId() {
    const maxId = appointments.reduce((max, a) => {
      const num = parseInt(a.id.split('-')[1]);
      return num > max ? num : max;
    }, 0);
    return `AP-${String(maxId + 1).padStart(3, "0")}`;
  }

  function getAll() {
    return [...appointments];
  }

  function add(data) {
    const newAppointment = { id: generateId(), ...data };
    appointments.push(newAppointment);
    saveAppointments(appointments);
    return newAppointment;
  }

  function update(id, updates) {
    const index = appointments.findIndex((a) => a.id === id);
    if (index === -1) return null;
    appointments[index] = { ...appointments[index], ...updates };
    saveAppointments(appointments);
    return appointments[index];
  }

  function remove(id) {
    appointments = appointments.filter((a) => a.id !== id);
    saveAppointments(appointments);
  }

  return {
    getAll,
    add,
    update,
    remove,
  };
})();