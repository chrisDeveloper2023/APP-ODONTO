export type PacienteProfile = {
  id: number;
  nombres: string;
  apellidos: string;
  telefono?: string | null;
  correo?: string | null;
  email_login?: string | null;
  id_clinica: number;
  tenant_id?: number | null;
  clinica?: { id: number; nombre: string } | null;
};

export type PacienteLoginResponse = {
  token: string;
  expiresIn: number;
  paciente: PacienteProfile;
};

export type BackendAppointment = {
  id_cita: number;
  fecha_hora?: string | null;
  estado?: string | null;
  observaciones?: string | null;
  odontologo?: { nombres?: string; apellidos?: string } | null;
  consultorio?: { nombre?: string } | null;
  clinica?: { nombre?: string } | null;
};

export type AppointmentView = {
  id: number;
  isoDate: string;
  dateLabel: string;
  timeLabel: string;
  status: string;
  clinic: string;
  doctor: string;
  room: string;
  notes?: string;
};
