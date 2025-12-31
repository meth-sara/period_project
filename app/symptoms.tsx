import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';

export default function SymptomsScreen() {
  const router = useRouter();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const symptoms = [
    { id: 'cramps', label: 'අරක්කැමි | Cramps' },
    { id: 'headache', label: 'හිසරදය | Headache' },
    { id: 'mood_swings', label: 'මනෝභාවය වෙනස් වීම | Mood Swings' },
    { id: 'back_pain', label: 'පිටුපස වේදනාව | Back Pain' },
    { id: 'fatigue', label: 'වෙහෙස | Fatigue' },
    { id: 'bloating', label: 'බඩ පෙරීම | Bloating' },
    { id: 'acne', label: 'කුරුලෑ | Acne' },
    { id: 'tender_breasts', label: 'පියයුරු වේදනාව | Tender Breasts' },
  ];

  const moods = [
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'sad', emoji: '😢', label: 'Sad' },
    { id: 'angry', emoji: '😠', label: 'Angry' },
    { id: 'anxious', emoji: '😰', label: 'Anxious' },
    { id: 'tired', emoji: '😴', label: 'Tired' },
    { id: 'energetic', emoji: '⚡', label: 'Energetic' },
  ];

  const toggleSymptom = (id: string) => {
    if (selectedSymptoms.includes(id)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== id));
    } else {
      setSelectedSymptoms([...selectedSymptoms, id]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#D84B8A" />
        </Pressable>
        <View>
          <Text style={styles.title}>රෝග ලක්ෂණ සටහන් කරන්න</Text>
          <Text style={styles.subtitle}>Track Symptoms & Mood</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>රෝග ලක්ෂණ | Symptoms</Text>
          <Text style={styles.sectionDescription}>අද දවසේ ඔබට දැනෙන ඕනෑම දෙයක් තෝරන්න</Text>

          <View style={styles.symptomsGrid}>
            {symptoms.map((symptom) => {
              const isSelected = selectedSymptoms.includes(symptom.id);
              return (
                <Pressable
                  key={symptom.id}
                  style={[styles.symptomCard, isSelected && styles.symptomCardSelected]}
                  onPress={() => toggleSymptom(symptom.id)}
                >
                  <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={[styles.symptomText, isSelected && styles.symptomTextSelected]}>
                    {symptom.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>මනෝභාවය | Mood</Text>
          <Text style={styles.sectionDescription}>අද ඔබට කොහොමද දැනෙන්නේ?</Text>

          <View style={styles.moodsGrid}>
            {moods.map((mood) => {
              const isSelected = selectedMood === mood.id;
              return (
                <Pressable
                  key={mood.id}
                  style={[styles.moodCard, isSelected && styles.moodCardSelected]}
                  onPress={() => setSelectedMood(mood.id)}
                >
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text style={[styles.moodLabel, isSelected && styles.moodLabelSelected]}>
                    {mood.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable style={styles.submitButton} onPress={() => router.back()}>
          <Text style={styles.submitButtonText}>සුරකින්න | Submit</Text>
        </Pressable>

        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            💡 දිනපතා සටහන් තබා ගැනීමෙන් ඔබගේ මාසික චක්‍රය වඩා හොඳින් තේරුම් ගත හැක
          </Text>
          <Text style={styles.tipTextEnglish}>
            Daily tracking helps you understand your menstrual cycle better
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#D84B8A',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#A67B8B',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8B4567',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#A67B8B',
    marginBottom: 16,
  },
  symptomsGrid: {
    gap: 12,
  },
  symptomCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: '#FFE4ED',
  },
  symptomCardSelected: {
    backgroundColor: '#FFF0F5',
    borderColor: '#FF69B4',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#FF69B4',
    borderColor: '#FF69B4',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  symptomText: {
    fontSize: 15,
    color: '#6B7280',
    flex: 1,
  },
  symptomTextSelected: {
    color: '#8B4567',
    fontWeight: '600',
  },
  moodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodCard: {
    width: '30%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFE4ED',
  },
  moodCardSelected: {
    backgroundColor: '#FFF0F5',
    borderColor: '#9B59B6',
  },
  moodEmoji: {
    fontSize: 36,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  moodLabelSelected: {
    color: '#8B4567',
    fontWeight: '600',
  },
  submitButton: {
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
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  tipCard: {
    backgroundColor: '#E6F3FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  tipText: {
    fontSize: 14,
    color: '#1E40AF',
    lineHeight: 20,
    marginBottom: 4,
  },
  tipTextEnglish: {
    fontSize: 12,
    color: '#3B82F6',
    lineHeight: 18,
  },
});
