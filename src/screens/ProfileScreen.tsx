import { View, Text, StyleSheet } from "react-native";
import { useAuth } from "../services/AuthContext";
import { colors } from "../theme/colors";
import { spacing, radius } from "../theme/spacing";
import { typography } from "../theme/typography";
import { PrimaryButton } from "../components/PrimaryButton";

export function ProfileScreen() {
  const { signOut, paciente } = useAuth();
  const nombreCompleto = `${paciente?.nombres ?? ""} ${paciente?.apellidos ?? ""}`.trim();
  const clinicaNombre = paciente?.clinica?.nombre ?? "Sin clinica";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.subtitle}>Datos de la cuenta de paciente.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Paciente</Text>
        <Text style={styles.cardValue}>{nombreCompleto || "-"}</Text>
        <Text style={styles.cardLabel}>Correo</Text>
        <Text style={styles.cardValue}>{paciente?.email_login ?? paciente?.correo ?? "-"}</Text>
        <Text style={styles.cardLabel}>Telefono</Text>
        <Text style={styles.cardValue}>{paciente?.telefono ?? "-"}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Clinica principal</Text>
        <Text style={styles.cardValue}>{clinicaNombre}</Text>
        <Text style={styles.cardLabel}>Tenant</Text>
        <Text style={styles.cardValue}>{paciente?.tenant_id ?? "-"}</Text>
      </View>

      <PrimaryButton label="Cerrar sesion" variant="outline" onPress={signOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fog,
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 26,
    color: colors.ink,
    ...typography.title,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.muted,
    ...typography.body,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.steel,
  },
  cardLabel: {
    marginTop: spacing.sm,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    color: colors.muted,
    ...typography.label,
  },
  cardValue: {
    marginTop: spacing.xs,
    fontSize: 15,
    color: colors.ink,
    ...typography.body,
  },
});
