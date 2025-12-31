import { View, Text, StyleSheet, ScrollView, ViewStyle, TextStyle } from 'react-native';

export default function CalendarScreen() {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days = [
    { date: 29, type: 'prev', isPeriod: false },
    { date: 30, type: 'prev', isPeriod: false },
    { date: 31, type: 'prev', isPeriod: false },
    { date: 1, type: 'current', isPeriod: false },
    { date: 2, type: 'current', isPeriod: false },
    { date: 3, type: 'current', isPeriod: false },
    { date: 4, type: 'current', isPeriod: false },
    { date: 5, type: 'current', isPeriod: false },
    { date: 6, type: 'current', isPeriod: false },
    { date: 7, type: 'current', isPeriod: false },
    { date: 8, type: 'current', isPeriod: false },
    { date: 9, type: 'current', isPeriod: false },
    { date: 10, type: 'current', isPeriod: false },
    { date: 11, type: 'current', isPeriod: false },
    { date: 12, type: 'current', isPeriod: false },
    { date: 13, type: 'current', isPeriod: false },
    { date: 14, type: 'current', isPeriod: false },
    { date: 15, type: 'current', isPeriod: true },
    { date: 16, type: 'current', isPeriod: true },
    { date: 17, type: 'current', isPeriod: true },
    { date: 18, type: 'current', isPeriod: true },
    { date: 19, type: 'current', isPeriod: true },
    { date: 20, type: 'current', isFertile: true },
    { date: 21, type: 'current', isFertile: true },
    { date: 22, type: 'current', isFertile: true },
    { date: 23, type: 'current', isPeriod: false },
    { date: 24, type: 'current', isPeriod: false },
    { date: 25, type: 'current', isPeriod: false },
    { date: 26, type: 'current', isPeriod: false },
    { date: 27, type: 'current', isPeriod: false },
    { date: 28, type: 'current', isPeriod: false },
    { date: 1, type: 'next', isPeriod: false },
    { date: 2, type: 'next', isPeriod: false },
    { date: 3, type: 'next', isPeriod: false },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>දින දර්ශනය | Calendar</Text>
        <Text style={styles.monthYear}>January 2025</Text>
      </View>

      <View style={styles.calendarContainer}>
        <View style={styles.daysOfWeekRow}>
          {daysOfWeek.map((day) => (
            <View key={day} style={styles.dayOfWeekCell}>
              <Text style={styles.dayOfWeekText}>{day}</Text>
            </View>
          ))}
        </View>

        <View style={styles.daysGrid}>
          {days.map((day, index) => {
            let dayStyle: ViewStyle | ViewStyle[] = styles.dayCell;
            let textStyle: TextStyle | TextStyle[] = styles.dayText;

            if (day.type === 'prev' || day.type === 'next') {
              textStyle = styles.inactiveDayText;
            }

            if (day.isPeriod) {
              dayStyle = [styles.dayCell, styles.periodDay];
              textStyle = styles.periodDayText;
            }

            if (day.isFertile) {
              dayStyle = [styles.dayCell, styles.fertileDay];
              textStyle = styles.fertileDayText;
            }

            return (
              <View key={index} style={dayStyle}>
                <Text style={textStyle}>{day.date}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Legend</Text>

        <View style={styles.legendRow}>
          <View style={[styles.legendDot, { backgroundColor: '#FF69B4' }]} />
          <Text style={styles.legendText}>Period Day | Period දිනය</Text>
        </View>

        <View style={styles.legendRow}>
          <View style={[styles.legendDot, { backgroundColor: '#C4A3F3' }]} />
          <Text style={styles.legendText}>Fertile Window | Fertile කාලය</Text>
        </View>

        <View style={styles.legendRow}>
          <View style={[styles.legendDot, { backgroundColor: '#E5E7EB' }]} />
          <Text style={styles.legendText}>Normal Day | සාමාන්‍ය දිනය</Text>
        </View>
      </View>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>📝 සටහන | Note</Text>
        <Text style={styles.noteText}>
          Period දිනයන් රතු පාටින් සටහන් වේ. Fertile කාලය දම් පාටින් පෙන්වයි.
        </Text>
        <Text style={styles.noteTextEnglish}>
          Period days are marked in pink. Fertile window is shown in purple.
        </Text>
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
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#D84B8A',
    marginBottom: 4,
  },
  monthYear: {
    fontSize: 16,
    color: '#A67B8B',
  },
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  daysOfWeekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dayOfWeekCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  dayOfWeekText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B4567',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginVertical: 2,
  },
  dayText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  inactiveDayText: {
    fontSize: 14,
    color: '#D1D5DB',
  },
  periodDay: {
    backgroundColor: '#FFD1E3',
  },
  periodDayText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D84B8A',
  },
  fertileDay: {
    backgroundColor: '#E9D5FF',
  },
  fertileDayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9B59B6',
  },
  legend: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 0,
    borderRadius: 16,
    padding: 20,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4567',
    marginBottom: 12,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  legendDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  legendText: {
    fontSize: 14,
    color: '#6B7280',
  },
  noteCard: {
    backgroundColor: '#FFF9E6',
    margin: 20,
    marginTop: 0,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#FFE8A3',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B6914',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 14,
    color: '#8B6914',
    lineHeight: 20,
    marginBottom: 4,
  },
  noteTextEnglish: {
    fontSize: 13,
    color: '#A67B8B',
    lineHeight: 18,
  },
});
