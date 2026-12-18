import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

interface SpinnerProps {
  label?: string;
}

export default function Spinner({ label = "Получаем IP-адрес" }: SpinnerProps) {
  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator size="large" color="#C7F36B" />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 116,
    alignItems: "center",
    justifyContent: "center",
    gap: 14
  },
  label: {
    color: "#D6E0D7",
    fontSize: 14,
    fontWeight: "500"
  }
});
