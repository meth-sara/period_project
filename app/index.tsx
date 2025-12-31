import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Heart } from 'lucide-react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Heart size={80} color="#FF69B4" fill="#FFB6D9" />
        </View>

        <Text style={styles.appName}>HerCycle</Text>

        <Text style={styles.subtitle}>
          ඔබගේ period cycle එක පහසුවෙන් track කරන්න
        </Text>

        <Text style={styles.description}>
          Track your period with ease
        </Text>
      </View>

      <Pressable
        style={styles.startButton}
        onPress={() => router.push('/basic-info')}
      >
        <Text style={styles.buttonText}>ආරම්භ කරන්න | Start</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F7',
    padding: 24,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 32,
    padding: 20,
    backgroundColor: '#FFE4ED',
    borderRadius: 100,
  },
  appName: {
    fontSize: 42,
    fontWeight: '700',
    color: '#D84B8A',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    color: '#8B4567',
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 20,
    lineHeight: 28,
  },
  description: {
    fontSize: 16,
    color: '#A67B8B',
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#FF69B4',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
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
