import { apiRequest } from "./api";
import type { AppointmentView, BackendAppointment, PacienteLoginResponse, PacienteProfile } from "./types";

export async function loginPaciente(params: { email: string; password: string }) {
  return apiRequest<PacienteLoginResponse>("/paciente-auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: params.email,
      password: params.password,
    }),
  });
}

export async function getPacienteMe(token: string) {
  return apiRequest<PacienteProfile>("/paciente-auth/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getPacienteCitas(token: string) {
  const rows = await apiRequest<BackendAppointment[]>("/paciente-auth/citas", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });

  return (rows ?? []).map((item) => mapAppointment(item));
}

export async function crearPacienteCita(params: {
  token: string;
  fecha: string;
  hora: string;
  clinicaId: number;
  motivo?: string;
}) {
  return apiRequest<BackendAppointment>("/paciente-auth/citas", {
    method: "POST",
    headers: { Authorization: `Bearer ${params.token}` },
    body: JSON.stringify({
      fecha: params.fecha,
      hora: params.hora,
      clinicaId: params.clinicaId,
      motivo: params.motivo ?? "",
    }),
  });
}

function mapAppointment(item: BackendAppointment): AppointmentView {
  const isoDate = item.fecha_hora ?? new Date().toISOString();
  const parsed = new Date(isoDate);
  const safe = Number.isNaN(parsed.getTime()) ? new Date() : parsed;

  const dateLabel = safe.toLocaleDateString("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const timeLabel = safe.toLocaleTimeString("es-EC", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const nombres = item.odontologo?.nombres ?? "";
  const apellidos = item.odontologo?.apellidos ?? "";
  const doctor = `${nombres} ${apellidos}`.trim() || "Por asignar";

  return {
    id: item.id_cita,
    isoDate,
    dateLabel,
    timeLabel,
    status: item.estado ?? "AGENDADA",
    clinic: item.clinica?.nombre ?? "Clinica",
    doctor,
    room: item.consultorio?.nombre ?? "Consultorio",
    notes: item.observaciones ?? undefined,
  };
}
