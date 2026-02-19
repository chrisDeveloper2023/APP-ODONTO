import { useState } from "react";
import { View, Text, StyleSheet, TextInput, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../services/AuthContext";
import { colors, gradients } from "../theme/colors";
import { spacing, radius } from "../theme/spacing";
import { typography } from "../theme/typography";
import { PrimaryButton } from "../components/PrimaryButton";

export function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = email.trim().length > 3 && password.trim().length > 3;

  async function handleLogin() {
    try {
      setSubmitting(true);
      await signIn(email, password);
    } catch (error: any) {
      const message = error?.message || "No se pudo iniciar sesion";
      Alert.alert("Login fallido", message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <LinearGradient colors={gradients.splash} style={styles.flex}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>OdontoCloud</Text>
            <Text style={styles.heroSubtitle}>Tu sonrisa, tu agenda, tu control.</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Bienvenido</Text>
            <Text style={styles.cardHint}>Ingresa con tu cuenta de paciente.</Text>

            <TextInput
              placeholder="Correo o email de login"
              placeholderTextColor={colors.muted}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              placeholder="Password"
              placeholderTextColor={colors.muted}
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            <PrimaryButton
              label={submitting ? "Entrando..." : "Entrar"}
              onPress={handleLogin}
              disabled={!canSubmit || submitting}
            />

            <Text style={styles.helper}>Si olvidaste tu password, contacta a tu clinica.</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: "center",
  },
  hero: {
    marginBottom: spacing.xl,
  },
  heroTitle: {
    fontSize: 34,
    color: colors.ink,
    ...typography.title,
  },
  heroSubtitle: {
    marginTop: spacing.xs,
    fontSize: 16,
    color: colors.muted,
    ...typography.body,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: radius.lg,
    padding: spacing.lg,
    shadowColor: "#1B2430",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    color: colors.ink,
    ...typography.subtitle,
  },
  cardHint: {
    marginTop: spacing.xs,
    marginBottom: spacing.md,
    color: colors.muted,
    ...typography.body,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.steel,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
    fontSize: 15,
    color: colors.ink,
    ...typography.body,
  },
  helper: {
    marginTop: spacing.md,
    fontSize: 12,
    color: colors.muted,
    ...typography.body,
  },
});
