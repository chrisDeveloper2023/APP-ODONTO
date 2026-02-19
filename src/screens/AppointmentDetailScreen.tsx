import { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { spacing, radius } from "../theme/spacing";
import { typography } from "../theme/typography";
import { StatusPill } from "../components/StatusPill";
import { PrimaryButton } from "../components/PrimaryButton";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { useAuth } from "../services/AuthContext";
import { getPacienteCitas } from "../services/pacienteApi";
import type { AppointmentView } from "../services/types";

export function AppointmentDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "AppointmentDetail">>();
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<AppointmentView[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!token) {
        if (active) setLoading(false);
        return;
      }
      try {
        const data = await getPacienteCitas(token);
        if (!active) return;
        setAppointments(data);
      } catch {
        if (!active) return;
        setAppointments([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  const appointment = useMemo(
    () => appointments.find((item) => item.id === route.params.id),
    [appointments, route.params.id],
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.tide} />
      </View>
    );
  }

  if (!appointment) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>No encontramos la cita.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.date}>{appointment.dateLabel}</Text>
          <StatusPill status={appointment.status} />
        </View>
        <Text style={styles.time}>{appointment.timeLabel}</Text>

        <View style={styles.row}>
          <Ionicons name="medkit" size={18} color={colors.tideDark} />
          <Text style={styles.rowText}>{appointment.doctor}</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="business" size={18} color={colors.tideDark} />
          <Text style={styles.rowText}>{appointment.clinic}</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="location" size={18} color={colors.tideDark} />
          <Text style={styles.rowText}>{appointment.room}</Text>
        </View>

        <Text style={styles.notesLabel}>Motivo</Text>
        <Text style={styles.notes}>{appointment.notes ?? "Sin notas registradas"}</Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton label="Confirmar (proximamente)" disabled />
        <PrimaryButton label="Cancelar (proximamente)" variant="outline" disabled />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fog,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: radius.lg,
    padding: spacing.lg,
    shadowColor: "#1B2430",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  date: {
    fontSize: 20,
    color: colors.ink,
    ...typography.subtitle,
  },
  time: {
    fontSize: 16,
    color: colors.muted,
    marginTop: spacing.xs,
    ...typography.body,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  rowText: {
    fontSize: 14,
    color: colors.ink,
    ...typography.body,
  },
  notesLabel: {
    marginTop: spacing.lg,
    fontSize: 12,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 1.3,
    ...typography.label,
  },
  notes: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.ink,
    ...typography.body,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.fog,
  },
  empty: {
    color: colors.muted,
    ...typography.body,
  },
});
