import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Play, Square, Activity } from 'lucide-react-native';
import { useState } from 'react';

export default function AddPeriodScreen() {
  const router = useRouter();
  const [painLevel, setPainLevel] = useState(3);

  const painLevels = [
    { level: 1, label: 'නැත | None', color: '#10B981' },
    { level: 2, label: 'සුළු | Mild', color: '#84CC16' },
    { level: 3, label: 'මධ්‍යම | Moderate', color: '#F59E0B' },
    { level: 4, label: 'දැඩි | Severe', color: '#F97316' },
    { level: 5, label: 'ඉතා දැඩි | Extreme', color: '#EF4444' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Period එක Add කරන්න</Text>
        <Text style={styles.subtitle}>Add Period</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.actionSection}>
          <Text style={styles.sectionTitle}>Period Status</Text>

          <View style={styles.buttonRow}>
            <Pressable style={[styles.actionButton, styles.startButton]}>
              <View style={styles.buttonIcon}>
                <Play size={24} color="#FFFFFF" fill="#FFFFFF" />
              </View>
              <Text style={styles.buttonText}>Period Start</Text>
              <Text style={styles.buttonSubtext}>ආරම්භය සටහන් කරන්න</Text>
            </Pressable>

            <Pressable style={[styles.actionButton, styles.endButton]}>
              <View style={styles.buttonIcon}>
                <Square size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.buttonText}>Period End</Text>
              <Text style={styles.buttonSubtext}>අවසානය සටහන් කරන්න</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.painSection}>
          <Text style={styles.sectionTitle}>වේදනා මට්ටම | Pain Level</Text>

          <View style={styles.painLevelContainer}>
            <View style={styles.sliderTrack}>
              {painLevels.map((item, index) => (
                <Pressable
                  key={item.level}
                  style={[
                    styles.painDot,
                    { backgroundColor: item.color },
                    painLevel === item.level && styles.activePainDot,
                  ]}
                  onPress={() => setPainLevel(item.level)}
                >
                  <Text style={styles.painDotNumber}>{item.level}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.painLabelContainer}>
              <Text style={styles.painLabel}>{painLevels[painLevel - 1].label}</Text>
            </View>
          </View>

          <View style={styles.painIndicators}>
            <View style={styles.painIndicatorRow}>
              <View style={[styles.painIndicatorDot, { backgroundColor: '#10B981' }]} />
              <Text style={styles.painIndicatorText}>Low</Text>
            </View>
            <View style={styles.painIndicatorRow}>
              <View style={[styles.painIndicatorDot, { backgroundColor: '#F59E0B' }]} />
              <Text style={styles.painIndicatorText}>Medium</Text>
            </View>
            <View style={styles.painIndicatorRow}>
              <View style={[styles.painIndicatorDot, { backgroundColor: '#EF4444' }]} />
              <Text style={styles.painIndicatorText}>High</Text>
            </View>
          </View>
        </View>

        <Pressable
          style={styles.symptomsButton}
          onPress={() => router.push('/symptoms')}
        >
          <Activity size={24} color="#9B59B6" />
          <View style={styles.symptomsTextContainer}>
            <Text style={styles.symptomsButtonText}>රෝග ලක්ෂණ Add කරන්න</Text>
            <Text style={styles.symptomsButtonSubtext}>Add Symptoms & Mood</Text>
          </View>
        </Pressable>

        <Pressable style={styles.saveButton}>
          <Text style={styles.saveButtonText}>සුරකින්න | Save</Text>
        </Pressable>

        <View style={styles.noteCard}>
          <Text style={styles.noteText}>
            💡 දින දර්ශනයෙන් ඔබට කෙටිකාලීන සටහන් බැලිය හැක
          </Text>
          <Text style={styles.noteTextEnglish}>
            You can view your tracking history in the Calendar tab
          </Text>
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
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#D84B8A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#A67B8B',
  },
  content: {
    padding: 20,
  },
  actionSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B4567',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  startButton: {
    backgroundColor: '#FF69B4',
  },
  endButton: {
    backgroundColor: '#9B59B6',
  },
  buttonIcon: {
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  buttonSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  painSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  painLevelContainer: {
    marginBottom: 16,
  },
  sliderTrack: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  painDot: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activePainDot: {
    borderColor: '#8B4567',
    transform: [{ scale: 1.1 }],
  },
  painDotNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  painLabelContainer: {
    alignItems: 'center',
  },
  painLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4567',
  },
  painIndicators: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  painIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  painIndicatorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  painIndicatorText: {
    fontSize: 12,
    color: '#6B7280',
  },
  symptomsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E9D5FF',
  },
  symptomsTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  symptomsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4567',
  },
  symptomsButtonSubtext: {
    fontSize: 13,
    color: '#9B59B6',
  },
  saveButton: {
    backgroundColor: '#FF69B4',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  noteCard: {
    backgroundColor: '#E6F3FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  noteText: {
    fontSize: 14,
    color: '#1E40AF',
    lineHeight: 20,
    marginBottom: 4,
  },
  noteTextEnglish: {
    fontSize: 12,
    color: '#3B82F6',
    lineHeight: 18,
  },
});
