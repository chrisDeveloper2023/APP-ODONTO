import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { spacing, radius } from "../theme/spacing";
import { typography } from "../theme/typography";
import { StatusPill } from "../components/StatusPill";
import { useAuth } from "../services/AuthContext";
import { getPacienteCitas } from "../services/pacienteApi";
import type { AppointmentView } from "../services/types";

export function AppointmentsScreen() {
  const navigation = useNavigation<any>();
  const { token } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentView[]>([]);
  const [loading, setLoading] = useState(true);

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
        const ordered = [...data].sort((a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime());
        setAppointments(ordered);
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

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tus citas</Text>
      <Text style={styles.subtitle}>Ordenadas por fecha mas reciente.</Text>

      {loading ? <ActivityIndicator color={colors.tide} /> : null}
      {!loading && appointments.length === 0 ? <Text style={styles.subtitle}>No hay citas para mostrar.</Text> : null}

      {appointments.map((appt) => (
        <Pressable
          key={appt.id}
          style={styles.card}
          onPress={() => navigation.navigate("AppointmentDetail" as never, { id: appt.id } as never)}
        >
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.date}>{appt.dateLabel}</Text>
              <Text style={styles.time}>{appt.timeLabel}</Text>
            </View>
            <StatusPill status={appt.status} />
          </View>
          <View style={styles.row}>
            <Ionicons name="medkit" size={16} color={colors.tideDark} />
            <Text style={styles.rowText}>{appt.doctor}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="business" size={16} color={colors.tideDark} />
            <Text style={styles.rowText}>{appt.clinic}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="location" size={16} color={colors.tideDark} />
            <Text style={styles.rowText}>{appt.room}</Text>
          </View>
        </Pressable>
      ))}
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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: "#1B2430",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  date: {
    fontSize: 18,
    color: colors.ink,
    ...typography.subtitle,
  },
  time: {
    fontSize: 14,
    color: colors.muted,
    ...typography.body,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  rowText: {
    fontSize: 13,
    color: colors.ink,
    ...typography.body,
  },
});
