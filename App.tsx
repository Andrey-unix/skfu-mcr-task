import { StatusBar, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f2e9" />

      <View style={styles.topLine}>
        <View style={styles.logoMark}>
          <Text style={styles.logoMarkText}>т</Text>
        </View>
        <Text style={styles.brand}>ТИХИЙ МАРШРУТ</Text>
        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>НАЧИНАЕМ</Text>
        </View>
      </View>

      <View style={styles.hero}>
        <Text style={styles.eyebrow}>ГОРОД — ЭТО НЕ ТОЛЬКО ТОЧКА А НА КАРТЕ</Text>
        <Text style={styles.title}>Открой свой город заново.</Text>
        <Text style={styles.description}>
          Небольшие прогулки, неожиданные улицы и места, мимо которых обычно проходишь.
        </Text>
      </View>

      <View style={styles.routeCard}>
        <View style={styles.routeCardTop}>
          <Text style={styles.cardEyebrow}>МАРШРУТ ДНЯ</Text>
          <Text style={styles.routeNumber}>№ 01</Text>
        </View>
        <Text style={styles.routeTitle}>От парка до старых улочек</Text>
        <Text style={styles.routeDescription}>
          Спокойный круг для тех, кому хочется замедлиться и посмотреть по сторонам.
        </Text>
        <View style={styles.routeMeta}>
          <View style={styles.metaItem}>
            <Text style={styles.metaValue}>35 мин</Text>
            <Text style={styles.metaLabel}>ВРЕМЯ</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaValue}>2,4 км</Text>
            <Text style={styles.metaLabel}>ДЛИНА</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaValue}>Лёгкий</Text>
            <Text style={styles.metaLabel}>УРОВЕНЬ</Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomNote}>
        <Text style={styles.bottomNoteTitle}>Не спеши. Замечай.</Text>
        <Text style={styles.bottomNoteText}>
          Это стартовый экран приложения, созданный на Expo и React Native.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f2e9',
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 36,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#24483d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoMarkText: {
    color: '#f5f2e9',
    fontSize: 21,
    fontWeight: '700',
  },
  brand: {
    color: '#24483d',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  statusPill: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#e5e9d8',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6f8d54',
  },
  statusText: {
    color: '#456044',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  hero: {
    marginTop: 72,
    marginBottom: 34,
  },
  eyebrow: {
    color: '#7c876c',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 16,
  },
  title: {
    color: '#203d34',
    fontSize: 42,
    lineHeight: 47,
    fontWeight: '700',
    letterSpacing: -1.6,
    maxWidth: 330,
  },
  description: {
    color: '#667166',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 18,
    maxWidth: 330,
  },
  routeCard: {
    backgroundColor: '#24483d',
    borderRadius: 24,
    padding: 22,
  },
  routeCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardEyebrow: {
    color: '#b8c5a6',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  routeNumber: {
    color: '#d9e1c7',
    fontSize: 11,
    fontWeight: '700',
  },
  routeTitle: {
    color: '#f5f2e9',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    marginTop: 24,
    maxWidth: 260,
  },
  routeDescription: {
    color: '#d0d9ca',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },
  routeMeta: {
    borderTopWidth: 1,
    borderTopColor: '#547063',
    marginTop: 24,
    paddingTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flex: 1,
    gap: 5,
  },
  metaValue: {
    color: '#f5f2e9',
    fontSize: 13,
    fontWeight: '700',
  },
  metaLabel: {
    color: '#b8c5a6',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1,
  },
  metaDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#547063',
    marginHorizontal: 10,
  },
  bottomNote: {
    marginTop: 'auto',
    paddingTop: 30,
  },
  bottomNoteTitle: {
    color: '#24483d',
    fontSize: 17,
    fontWeight: '700',
  },
  bottomNoteText: {
    color: '#788074',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
});
