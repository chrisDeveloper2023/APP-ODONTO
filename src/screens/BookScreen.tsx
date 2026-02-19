import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert } from "react-native";
import { colors } from "../theme/colors";
import { spacing, radius } from "../theme/spacing";
import { typography } from "../theme/typography";
import { PrimaryButton } from "../components/PrimaryButton";
import { useAuth } from "../services/AuthContext";
import { crearPacienteCita } from "../services/pacienteApi";

const slots = ["09:00", "10:30", "12:00", "14:15", "15:45"];

export function BookScreen() {
  const { token, paciente } = useAuth();
  const defaultDate = new Date().toISOString().slice(0, 10);
  const [fecha, setFecha] = useState(defaultDate);
  const [slot, setSlot] = useState(slots[1]);
  const [motivo, setMotivo] = useState("Control general");
  const [saving, setSaving] = useState(false);

  async function handleCreate() {
    if (!token || !paciente?.id_clinica) {
      Alert.alert("No disponible", "No hay sesion activa para agendar.");
      return;
    }

    try {
      setSaving(true);
      await crearPacienteCita({
        token,
        fecha,
        hora: slot,
        clinicaId: paciente.id_clinica,
        motivo,
      });
      Alert.alert("Cita creada", "Tu cita fue registrada correctamente.");
    } catch (error: any) {
      Alert.alert("No se pudo agendar", error?.message || "Intenta mas tarde.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Agendar cita</Text>
      <Text style={styles.subtitle}>Agenda en tu clinica principal con los horarios disponibles.</Text>

      <Text style={styles.sectionTitle}>Fecha (YYYY-MM-DD)</Text>
      <TextInput value={fecha} onChangeText={setFecha} style={styles.input} placeholder="2026-02-20" />

      <Text style={styles.sectionTitle}>Horario disponible</Text>
      <View style={styles.slotGrid}>
        {slots.map((item) => (
          <Pressable
            key={item}
            onPress={() => setSlot(item)}
            style={[styles.slot, slot === item && styles.slotActive]}
          >
            <Text style={[styles.slotText, slot === item && styles.slotTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Resumen</Text>
        <Text style={styles.summaryText}>Clinica: {paciente?.clinica?.nombre ?? "Tu clinica"}</Text>
        <Text style={styles.summaryText}>Fecha: {fecha}</Text>
        <Text style={styles.summaryText}>Hora: {slot}</Text>
      </View>

      <Text style={styles.sectionTitle}>Motivo</Text>
      <TextInput value={motivo} onChangeText={setMotivo} style={styles.input} placeholder="Escribe el motivo" />

      <PrimaryButton label={saving ? "Guardando..." : "Confirmar cita"} onPress={handleCreate} disabled={saving} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fog },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: {
    fontSize: 26,
    color: colors.ink,
    ...typography.title,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    color: colors.muted,
    ...typography.body,
  },
  sectionTitle: {
    fontSize: 14,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 1.3,
    marginBottom: spacing.sm,
    ...typography.label,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.steel,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: "#FFFFFF",
    color: colors.ink,
    marginBottom: spacing.lg,
    ...typography.body,
  },
  slotGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  slot: {
    width: "30%",
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: colors.steel,
    alignItems: "center",
  },
  slotActive: {
    backgroundColor: colors.mint,
    borderColor: colors.mint,
  },
  slotText: {
    color: colors.ink,
    ...typography.body,
  },
  slotTextActive: {
    color: "#FFFFFF",
    ...typography.label,
  },
  summary: {
    backgroundColor: colors.snow,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.steel,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    fontSize: 14,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    ...typography.label,
  },
  summaryText: {
    marginTop: spacing.xs,
    color: colors.ink,
    ...typography.body,
  },
});
