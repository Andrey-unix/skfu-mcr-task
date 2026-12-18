import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Spinner from "@/components/Spinner";
import { getIpApi } from "@/entities/ip/api/getIpApi";

type IpState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; ip: string }
  | { status: "error"; message: string };

const INITIAL_STATE: IpState = { status: "idle" };

export default function IpViewer() {
  const [state, setState] = useState<IpState>(INITIAL_STATE);
  const { width } = useWindowDimensions();
  const isWide = width >= 720;
  const isLoading = state.status === "loading";

  const handleGetIp = async (): Promise<void> => {
    if (isLoading) return;

    setState({ status: "loading" });

    try {
      const data = await getIpApi();
      setState({ status: "success", ip: data.ip });
    } catch (error: unknown) {
      const message = error instanceof Error
        ? error.message
        : "Не удалось определить IP-адрес. Попробуйте ещё раз.";
      setState({ status: "error", message });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.page, isWide && styles.pageWide]}>
          <View style={styles.header}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>◎</Text>
            </View>
            <Text style={styles.brandName}>мой<Text style={styles.brandAccent}>IP</Text></Text>
            <View style={styles.headerSpacer} />
            <View style={styles.secureBadge}>
              <View style={styles.secureDot} />
              <Text style={styles.secureBadgeText}>IPIFY API</Text>
            </View>
          </View>

          <View style={styles.hero}>
            <View style={styles.eyebrowRow}>
              <View style={styles.eyebrowLine} />
              <Text style={styles.eyebrow}>ИНСТРУМЕНТ ПОДКЛЮЧЕНИЯ</Text>
            </View>
            <Text style={styles.title}>Узнайте свой IP<Text style={styles.titleAccent}>.</Text></Text>
            <Text style={styles.subtitle}>
              Ваш внешний адрес в интернете. Получите его одним нажатием — быстро и бесплатно.
            </Text>
          </View>

          <View style={[styles.resultCard, isWide && styles.resultCardWide]}>
            <View style={styles.cardTopRow}>
              <Text style={styles.cardLabel}>ВАШ СЕТЕВОЙ АДРЕС</Text>
              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>PUBLIC</Text>
              </View>
            </View>

            <View style={styles.resultArea}>
              {state.status === "idle" && (
                <View style={styles.placeholderContainer}>
                  <Text style={styles.placeholderIcon}>⌁</Text>
                  <Text style={styles.placeholderTitle}>Пока адрес не запрошен</Text>
                  <Text style={styles.placeholderText}>Нажмите кнопку ниже, чтобы узнать свой IP</Text>
                </View>
              )}

              {state.status === "loading" && <Spinner />}

              {state.status === "success" && (
                <View style={styles.successContainer}>
                  <Text style={styles.resultCaption}>ВАШ ПУБЛИЧНЫЙ IP</Text>
                  <Text style={styles.ipAddress} selectable>{state.ip}</Text>
                  <Text style={styles.successHint}>Адрес успешно получен</Text>
                </View>
              )}

              {state.status === "error" && (
                <View style={styles.errorContainer} accessibilityRole="alert">
                  <Text style={styles.errorIcon}>!</Text>
                  <Text style={styles.errorTitle}>Не удалось получить IP</Text>
                  <Text style={styles.errorMessage}>{state.message}</Text>
                </View>
              )}
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.cardFooterIcon}>⌁</Text>
              <Text style={styles.cardFooterText}>Запрос выполняется по защищённому соединению HTTPS</Text>
            </View>
          </View>

          <Pressable
            onPress={handleGetIp}
            disabled={isLoading}
            accessibilityRole="button"
            accessibilityState={{ disabled: isLoading, busy: isLoading }}
            style={({ pressed }) => [
              styles.button,
              pressed && !isLoading && styles.buttonPressed,
              isLoading && styles.buttonDisabled
            ]}
          >
            <Text style={styles.buttonText}>{isLoading ? "Определяем адрес…" : state.status === "error" ? "Повторить запрос" : state.status === "success" ? "Обновить IP-адрес" : "Показать мой IP"}</Text>
            {!isLoading && <Text style={styles.buttonIcon}>↗</Text>}
          </Pressable>

          <Text style={styles.privacyNote}>Мы не сохраняем и не передаём ваш адрес.</Text>

          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2026 · МОЙ IP</Text>
            <View style={styles.footerStatus}>
              <View style={styles.footerStatusDot} />
              <Text style={styles.footerText}>IPIFY · HTTPS</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F6F1"
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 22
  },
  page: {
    width: "100%",
    maxWidth: 540,
    alignSelf: "center"
  },
  pageWide: {
    maxWidth: 660
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 52
  },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "#173D34",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10
  },
  brandMarkText: {
    color: "#D4F47B",
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "600"
  },
  brandName: {
    color: "#173D34",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -1
  },
  brandAccent: {
    color: "#83A83F"
  },
  headerSpacer: {
    flex: 1
  },
  secureBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: "#D8E1D6",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7
  },
  secureDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#79A33A"
  },
  secureBadgeText: {
    color: "#53665A",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1
  },
  hero: {
    marginBottom: 28
  },
  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 17
  },
  eyebrowLine: {
    width: 25,
    height: 2,
    backgroundColor: "#83A83F"
  },
  eyebrow: {
    color: "#78905D",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5
  },
  title: {
    color: "#193D34",
    fontSize: 37,
    fontWeight: "800",
    letterSpacing: -1.7,
    lineHeight: 44
  },
  titleAccent: {
    color: "#8DAF4D"
  },
  subtitle: {
    marginTop: 12,
    color: "#68776D",
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 460
  },
  resultCard: {
    backgroundColor: "#193D34",
    borderRadius: 23,
    padding: 21,
    shadowColor: "#142F29",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.13,
    shadowRadius: 20,
    elevation: 5
  },
  resultCardWide: {
    padding: 26
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  cardLabel: {
    color: "#BDCEBF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#315548",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#C7F36B"
  },
  liveText: {
    color: "#E2EDDE",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1
  },
  resultArea: {
    minHeight: 154,
    justifyContent: "center",
    paddingVertical: 10
  },
  placeholderContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 22
  },
  placeholderIcon: {
    color: "#C7F36B",
    fontSize: 36,
    lineHeight: 42,
    marginBottom: 7
  },
  placeholderTitle: {
    color: "#F3F6F1",
    fontSize: 15,
    fontWeight: "700"
  },
  placeholderText: {
    marginTop: 6,
    color: "#AFC0B2",
    fontSize: 12,
    textAlign: "center"
  },
  successContainer: {
    alignItems: "center",
    paddingVertical: 18
  },
  resultCaption: {
    color: "#AFC0B2",
    fontSize: 10,
    letterSpacing: 1.4,
    fontWeight: "800",
    marginBottom: 8
  },
  ipAddress: {
    color: "#D4F47B",
    fontSize: 31,
    fontWeight: "800",
    letterSpacing: -0.5
  },
  successHint: {
    color: "#C3D0C5",
    fontSize: 12,
    marginTop: 8
  },
  errorContainer: {
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 15
  },
  errorIcon: {
    color: "#193D34",
    backgroundColor: "#F6C8B9",
    width: 27,
    height: 27,
    borderRadius: 14,
    textAlign: "center",
    textAlignVertical: "center",
    overflow: "hidden",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 8
  },
  errorTitle: {
    color: "#FFE5DC",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 5
  },
  errorMessage: {
    color: "#E4C9C0",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center"
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#315548",
    paddingTop: 15
  },
  cardFooterIcon: {
    color: "#C7F36B",
    fontSize: 18
  },
  cardFooterText: {
    color: "#B6C7B9",
    fontSize: 10,
    flexShrink: 1
  },
  button: {
    minHeight: 58,
    marginTop: 19,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: "#B8E568",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#597A2C",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 3
  },
  buttonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.99 }]
  },
  buttonDisabled: {
    opacity: 0.62
  },
  buttonText: {
    color: "#1D3D31",
    fontSize: 15,
    fontWeight: "800"
  },
  buttonIcon: {
    color: "#1D3D31",
    fontSize: 19,
    fontWeight: "700"
  },
  privacyNote: {
    textAlign: "center",
    marginTop: 13,
    color: "#829087",
    fontSize: 11
  },
  footer: {
    marginTop: 45,
    paddingTop: 17,
    borderTopWidth: 1,
    borderTopColor: "#DCE4DA",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  footerText: {
    color: "#839087",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8
  },
  footerStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  footerStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#82A944"
  },
});
