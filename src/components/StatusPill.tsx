import { Text, StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type Props = {
  status: string;
};

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  AGENDADA: { bg: "#E9F2FB", text: colors.tideDark },
  CONFIRMADA: { bg: "#E8F7F0", text: colors.mint },
  REALIZADA: { bg: "#E3F5EC", text: colors.mint },
  CANCELADA: { bg: "#FFE9E6", text: colors.coral },
};

export function StatusPill({ status }: Props) {
  const palette = STATUS_COLORS[status] ?? { bg: "#F2F4F7", text: colors.muted };
  return (
    <View style={[styles.pill, { backgroundColor: palette.bg }]}
    >
      <Text style={[styles.text, { color: palette.text }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 12,
    ...typography.label,
  },
});
