import { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, gradients } from "../theme/colors";
import { spacing, radius } from "../theme/spacing";
import { typography } from "../theme/typography";
import { SectionCard } from "../components/SectionCard";
import { PrimaryButton } from "../components/PrimaryButton";
import { StatusPill } from "../components/StatusPill";
import { useAuth } from "../services/AuthContext";
import { getPacienteCitas } from "../services/pacienteApi";
import type { AppointmentView } from "../services/types";

export function HomeScreen() {
  const navigation = useNavigation<any>();
  const { token, paciente } = useAuth();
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
        const ordered = [...data].sort((a, b) => new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime());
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

  const next = useMemo(() => {
    const now = Date.now();
    return appointments.find((item) => new Date(item.isoDate).getTime() >= now) ?? appointments[0] ?? null;
  }, [appointments]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient colors={gradients.hero} style={styles.hero}>
        <Text style={styles.heroTitle}>Hola, {paciente?.nombres ?? "paciente"}</Text>
        <Text style={styles.heroSubtitle}>Tu salud dental en un solo lugar.</Text>
        <View style={styles.heroActions}>
          <PrimaryButton label="Agendar" onPress={() => navigation.navigate("Agendar" as never)} />
          <PrimaryButton
            label="Mis citas"
            variant="outline"
            onPress={() => navigation.navigate("Citas" as never)}
            style={styles.heroOutline}
          />
        </View>
      </LinearGradient>

      <SectionCard title="Proxima cita">
        {loading ? (
          <ActivityIndicator color={colors.tide} />
        ) : next ? (
          <>
            <View style={styles.appointmentHeader}>
              <View>
                <Text style={styles.date}>{next.dateLabel}</Text>
                <Text style={styles.time}>{next.timeLabel}</Text>
              </View>
              <StatusPill status={next.status} />
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="medkit" size={18} color={colors.tideDark} />
              <Text style={styles.detailText}>{next.doctor}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="business" size={18} color={colors.tideDark} />
              <Text style={styles.detailText}>{next.clinic}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="location" size={18} color={colors.tideDark} />
              <Text style={styles.detailText}>{next.room}</Text>
            </View>
            <Pressable onPress={() => navigation.navigate("AppointmentDetail" as never, { id: next.id } as never)}>
              <Text style={styles.link}>Ver detalle completo</Text>
            </Pressable>
          </>
        ) : (
          <Text style={styles.detailText}>No tienes citas registradas aun.</Text>
        )}
      </SectionCard>

      <SectionCard title="Atajos">
        <View style={styles.quickGrid}>
          <Pressable style={styles.quickTile} onPress={() => navigation.navigate("Agendar" as never)}>
            <Ionicons name="calendar" size={20} color={colors.tide} />
            <Text style={styles.quickText}>Nueva cita</Text>
          </Pressable>
          <Pressable style={styles.quickTile} onPress={() => navigation.navigate("Citas" as never)}>
            <Ionicons name="list" size={20} color={colors.tide} />
            <Text style={styles.quickText}>Historial</Text>
          </Pressable>
          <Pressable style={styles.quickTile} onPress={() => navigation.navigate("Perfil" as never)}>
            <Ionicons name="person" size={20} color={colors.tide} />
            <Text style={styles.quickText}>Perfil</Text>
          </Pressable>
        </View>
      </SectionCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fog,
  },
  content: {
    paddingBottom: spacing.xxl,
  },
  hero: {
    padding: spacing.xl,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  heroTitle: {
    fontSize: 28,
    color: "#FFFFFF",
    ...typography.title,
  },
  heroSubtitle: {
    marginTop: spacing.xs,
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    ...typography.body,
  },
  heroActions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  heroOutline: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderColor: "rgba(255,255,255,0.5)",
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  date: {
    fontSize: 20,
    color: colors.ink,
    ...typography.subtitle,
  },
  time: {
    fontSize: 16,
    color: colors.muted,
    ...typography.body,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  detailText: {
    fontSize: 14,
    color: colors.ink,
    ...typography.body,
  },
  link: {
    marginTop: spacing.md,
    color: colors.tide,
    ...typography.label,
  },
  quickGrid: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  quickTile: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.snow,
    borderWidth: 1,
    borderColor: colors.steel,
    alignItems: "center",
    gap: spacing.xs,
  },
  quickText: {
    fontSize: 12,
    color: colors.muted,
    ...typography.label,
  },
});
