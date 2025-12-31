import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Heart, Brain, Zap, Droplet, Apple, Moon } from 'lucide-react-native';

export default function TipsScreen() {
  const tips = [
    {
      id: '1',
      category: 'ස්වයං සත්කාර | Self Care',
      icon: Heart,
      color: '#FF69B4',
      bgColor: '#FFF0F5',
      tips: [
        {
          title: 'ජලය පානය කරන්න | Stay Hydrated',
          description:
            'දිනකට වීදුරු 8-10ක් පානය කිරීමෙන් ඔබට වඩා හොඳ දැනෙනු ඇත. විශේෂයෙන් period කාලයේදී.',
          descriptionEn: 'Drink 8-10 glasses of water daily, especially during your period.',
        },
        {
          title: 'උණුසුම් සම්පීඩන | Heat Therapy',
          description:
            'උණුසුම් ජල බෝතලයක් හෝ heating pad එකක් භාවිතයෙන් අරක්කැමි අඩු කළ හැක.',
          descriptionEn: 'Use a hot water bottle or heating pad to ease cramps.',
        },
      ],
    },
    {
      id: '2',
      category: 'මානසික සෞඛ්‍යය | Mental Wellness',
      icon: Brain,
      color: '#9B59B6',
      bgColor: '#F3E8FF',
      tips: [
        {
          title: 'භාවනාව | Meditation',
          description:
            'දිනකට විනාඩි 10ක් භාවනාව කිරීමෙන් මානසික සනීප හා සන්සුන්භාවය වැඩි කරයි.',
          descriptionEn: '10 minutes of daily meditation can reduce stress and anxiety.',
        },
        {
          title: 'හුස්ම ගැනීමේ අභ්‍යාස | Deep Breathing',
          description:
            'හුස්ම ගැනීමේ අභ්‍යාස මගින් මනෝභාවය වෙනස් වීම් පාලනය කරගත හැක.',
          descriptionEn: 'Breathing exercises help manage mood swings.',
        },
      ],
    },
    {
      id: '3',
      category: 'ශක්තිය හා ක්‍රියාකාරිත්වය | Energy & Activity',
      icon: Zap,
      color: '#F59E0B',
      bgColor: '#FFF9E6',
      tips: [
        {
          title: 'සැහැල්ලු ව්‍යායාම | Light Exercise',
          description:
            'period කාලයේදී සැහැල්ලු ව්‍යායාම කිරීමෙන් වේදනාව අඩු වේ.',
          descriptionEn: 'Light exercise during period helps reduce pain.',
        },
        {
          title: 'විවේකය | Rest Well',
          description:
            'ප්‍රමාණවත් නින්ද (පැය 7-8) ලබා ගැනීම ඉතා වැදගත්.',
          descriptionEn: 'Get adequate sleep (7-8 hours) during your cycle.',
        },
      ],
    },
    {
      id: '4',
      category: 'පෝෂණය | Nutrition',
      icon: Apple,
      color: '#10B981',
      bgColor: '#ECFDF5',
      tips: [
        {
          title: 'යකඩ සහිත ආහාර | Iron-Rich Foods',
          description:
            'කොළ පැහැති එළවළු, කුකුළු මස්, මාළු period කාලයේදී වැදගත්.',
          descriptionEn: 'Eat leafy greens, chicken, fish during your period.',
        },
        {
          title: 'සීනි අඩු කරන්න | Reduce Sugar',
          description:
            'සීනි අඩු කිරීමෙන් මනෝභාවය වෙනස් වීම් හා අරක්කැමි අඩු වේ.',
          descriptionEn: 'Reducing sugar intake helps with mood swings and cramps.',
        },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>උපදෙස් සහ මග පෙන්වීම</Text>
        <Text style={styles.subtitle}>Health Tips & Insights</Text>
      </View>

      <View style={styles.content}>
        {tips.map((category) => {
          const IconComponent = category.icon;
          return (
            <View key={category.id} style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <View style={[styles.categoryIcon, { backgroundColor: category.bgColor }]}>
                  <IconComponent size={24} color={category.color} />
                </View>
                <Text style={styles.categoryTitle}>{category.category}</Text>
              </View>

              {category.tips.map((tip, index) => (
                <View key={index} style={[styles.tipCard, { borderLeftColor: category.color }]}>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                  <Text style={styles.tipDescriptionEnglish}>{tip.descriptionEn}</Text>
                </View>
              ))}
            </View>
          );
        })}

        <View style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <Moon size={28} color="#DC2626" />
            <Text style={styles.emergencyTitle}>වෛද්‍යවරයකු හමුවන්න</Text>
          </View>
          <Text style={styles.emergencySubtitle}>See a Doctor When:</Text>

          <View style={styles.emergencyList}>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyBullet}>•</Text>
              <Text style={styles.emergencyText}>
                අධික රුධිර ප්‍රවාහයක් | Heavy bleeding (soaking pad hourly)
              </Text>
            </View>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyBullet}>•</Text>
              <Text style={styles.emergencyText}>
                දැඩි වේදනාව | Severe pain that affects daily activities
              </Text>
            </View>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyBullet}>•</Text>
              <Text style={styles.emergencyText}>
                අසාමාන්‍ය cycle | Irregular cycles (shorter than 21 or longer than 35 days)
              </Text>
            </View>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyBullet}>•</Text>
              <Text style={styles.emergencyText}>
                අසාමාන්‍ය රතු පැහැය හෝ ගන්ධය | Unusual color or odor
              </Text>
            </View>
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
  categorySection: {
    marginBottom: 24,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B4567',
    flex: 1,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  tipDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 4,
  },
  tipDescriptionEnglish: {
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 18,
  },
  emergencyCard: {
    backgroundColor: '#FEE2E2',
    borderRadius: 20,
    padding: 20,
    marginTop: 8,
    borderWidth: 2,
    borderColor: '#FECACA',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  emergencyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#991B1B',
  },
  emergencySubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    marginBottom: 12,
  },
  emergencyList: {
    gap: 12,
  },
  emergencyItem: {
    flexDirection: 'row',
    gap: 8,
  },
  emergencyBullet: {
    fontSize: 16,
    color: '#DC2626',
    fontWeight: '700',
  },
  emergencyText: {
    flex: 1,
    fontSize: 14,
    color: '#7F1D1D',
    lineHeight: 20,
  },
});
