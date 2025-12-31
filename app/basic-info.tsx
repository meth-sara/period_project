import { View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Calendar, Clock } from 'lucide-react-native';

export default function BasicInfoScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>ඔබ ගැන කියන්න</Text>
        <Text style={styles.subtitle}>Tell us about yourself</Text>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <User size={20} color="#D84B8A" />
              <Text style={styles.label}>නම | Name</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="ඔබගේ නම ඇතුළත් කරන්න"
              placeholderTextColor="#C4A3B3"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Calendar size={20} color="#D84B8A" />
              <Text style={styles.label}>වයස | Age</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="18"
              placeholderTextColor="#C4A3B3"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Clock size={20} color="#D84B8A" />
              <Text style={styles.label}>සාමාන්‍ය cycle දිග | Average Cycle Length</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="28 දින | 28 days"
              placeholderTextColor="#C4A3B3"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Calendar size={20} color="#D84B8A" />
              <Text style={styles.label}>අවසන් period ආරම්භය | Last Period Start</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="2025-01-15"
              placeholderTextColor="#C4A3B3"
            />
          </View>
        </View>

        <Pressable
          style={styles.continueButton}
          onPress={() => router.push('/(tabs)')}
        >
          <Text style={styles.buttonText}>ඉදිරියට | Continue</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F7',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#D84B8A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#A67B8B',
    marginBottom: 32,
  },
  form: {
    gap: 24,
    marginBottom: 32,
  },
  inputGroup: {
    gap: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4567',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FFD1E3',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#8B4567',
  },
  continueButton: {
    backgroundColor: '#FF69B4',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
