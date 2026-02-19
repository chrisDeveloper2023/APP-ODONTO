export type Appointment = {
  id: number;
  date: string;
  time: string;
  status: "AGENDADA" | "CONFIRMADA" | "REALIZADA" | "CANCELADA";
  clinic: string;
  doctor: string;
  room: string;
  notes?: string;
};

export const demoAppointments: Appointment[] = [
  {
    id: 1823,
    date: "12 Feb 2026",
    time: "10:30",
    status: "CONFIRMADA",
    clinic: "Clinica Odonto Central",
    doctor: "Dra. Sofia Ramos",
    room: "Consultorio 2",
    notes: "Control general y limpieza.",
  },
  {
    id: 1784,
    date: "28 Ene 2026",
    time: "14:15",
    status: "REALIZADA",
    clinic: "Clinica Odonto Central",
    doctor: "Dr. Luis Perez",
    room: "Consultorio 1",
  },
  {
    id: 1901,
    date: "05 Mar 2026",
    time: "09:00",
    status: "AGENDADA",
    clinic: "Clinica Sonrisa Viva",
    doctor: "Dra. Carla Mena",
    room: "Consultorio 4",
  },
];
