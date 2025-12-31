import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Calendar, Activity, Heart, Droplet } from 'lucide-react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>ආයුබෝවන් 👋</Text>
        <Text style={styles.appName}>HerCycle</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircle}>
              <Calendar size={24} color="#FF69B4" />
            </View>
            <Text style={styles.cardTitle}>ඊළඟ Period | Next Period</Text>
          </View>
          <Text style={styles.cardValue}>February 12, 2025</Text>
          <Text style={styles.cardSubtext}>5 දින තුළ | In 5 days</Text>
        </View>

        <View style={styles.rowCards}>
          <View style={[styles.smallCard, { backgroundColor: '#E6F3FF' }]}>
            <View style={styles.smallIconCircle}>
              <Activity size={20} color="#4A90E2" />
            </View>
            <Text style={styles.smallCardLabel}>Cycle Length</Text>
            <Text style={styles.smallCardValue}>28</Text>
            <Text style={styles.smallCardUnit}>දින | days</Text>
          </View>

          <View style={[styles.smallCard, { backgroundColor: '#FFE6F0' }]}>
            <View style={styles.smallIconCircle}>
              <Droplet size={20} color="#FF69B4" />
            </View>
            <Text style={styles.smallCardLabel}>Period Day</Text>
            <Text style={styles.smallCardValue}>-</Text>
            <Text style={styles.smallCardUnit}>නැත | None</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: '#FFF9E6' }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: '#FFF4CC' }]}>
              <Heart size={24} color="#FFA500" />
            </View>
            <Text style={[styles.cardTitle, { color: '#CC8400' }]}>අද දින උපදෙස් | Today's Tip</Text>
          </View>
          <Text style={styles.tipText}>
            ජලය බොන්න අමතක නොකරන්න! දිනකට වීදුරු 8-10ක් පානය කිරීමෙන් ඔබට වඩා හොඳ දැනෙනු ඇත.
          </Text>
          <Text style={styles.tipTextEnglish}>
            Don't forget to stay hydrated! Drink 8-10 glasses of water daily to feel your best.
          </Text>
        </View>

        <View style={styles.quickStats}>
          <Text style={styles.sectionTitle}>ඉක්මන් දළ විශ්ලේෂණය | Quick Overview</Text>

          <View style={styles.statRow}>
            <View style={styles.statDot} />
            <Text style={styles.statText}>Average cycle: 28 days</Text>
          </View>
          <View style={styles.statRow}>
            <View style={[styles.statDot, { backgroundColor: '#9B59B6' }]} />
            <Text style={styles.statText}>Last period: Jan 15, 2025</Text>
          </View>
          <View style={styles.statRow}>
            <View style={[styles.statDot, { backgroundColor: '#3498DB' }]} />
            <Text style={styles.statText}>Tracking for: 3 months</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F7',
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#FFE4ED',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '600',
    color: '#8B4567',
    marginBottom: 4,
  },
  appName: {
    fontSize: 16,
    color: '#A67B8B',
  },
  content: {
    padding: 20,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFE4ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4567',
    flex: 1,
  },
  cardValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#D84B8A',
    marginBottom: 4,
  },
  cardSubtext: {
    fontSize: 14,
    color: '#A67B8B',
  },
  rowCards: {
    flexDirection: 'row',
    gap: 12,
  },
  smallCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  smallIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  smallCardLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  smallCardValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#374151',
  },
  smallCardUnit: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  tipText: {
    fontSize: 15,
    color: '#8B6914',
    lineHeight: 22,
    marginBottom: 8,
  },
  tipTextEnglish: {
    fontSize: 13,
    color: '#A67B8B',
    lineHeight: 20,
  },
  quickStats: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B4567',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF69B4',
  },
  statText: {
    fontSize: 14,
    color: '#6B7280',
  },
});
