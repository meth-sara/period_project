import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { User, BookOpen, Heart, AlertCircle, Info, Settings } from 'lucide-react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile & Education</Text>
        <Text style={styles.subtitle}>ඉගෙන ගන්න සහ වෙනස් කරන්න</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <User size={48} color="#FF69B4" />
          </View>
          <Text style={styles.userName}>User Name</Text>
          <Text style={styles.userAge}>25 years old</Text>

          <Pressable style={styles.editButton}>
            <Settings size={18} color="#8B4567" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        <View style={styles.educationSection}>
          <View style={styles.sectionHeader}>
            <BookOpen size={24} color="#D84B8A" />
            <Text style={styles.sectionTitle}>අධ්‍යාපනික තොරතුරු | Education</Text>
          </View>

          <View style={styles.educationCard}>
            <View style={styles.educationHeader}>
              <Heart size={20} color="#FF69B4" />
              <Text style={styles.educationTitle}>Period එකක් යනු කුමක්ද?</Text>
            </View>
            <Text style={styles.educationText}>
              මාසික ඔසප් චක්‍රය (Period) යනු කාන්තාවන්ගේ ශරීරයේ සාමාන්‍ය ක්‍රියාවලියකි.
              සෑම මාසයකම ගර්භාෂයේ ආස්තරණය ඝණ වන අතර, ගැබ්ගැනීමක් සිදු නොවන්නේ නම් එය
              රුධිර ස්‍රාවයක් ලෙස පිටවේ.
            </Text>
            <View style={styles.divider} />
            <Text style={styles.educationTextEnglish}>
              A menstrual period is a normal part of the female reproductive cycle. Each month,
              the uterine lining thickens, and if pregnancy doesn't occur, it sheds as menstrual
              bleeding.
            </Text>

            <View style={styles.infoBox}>
              <Info size={16} color="#3B82F6" />
              <Text style={styles.infoText}>
                සාමාන්‍ය cycle එකක් දින 21-35 අතර වේ. සාමාන්‍යයෙන් දින 3-7 අතර period ස්‍රාවය
                සිදුවේ.
              </Text>
            </View>
          </View>

          <View style={styles.educationCard}>
            <View style={styles.educationHeader}>
              <AlertCircle size={20} color="#F59E0B" />
              <Text style={styles.educationTitle}>Cycle අවධීන් | Cycle Phases</Text>
            </View>

            <View style={styles.phasesList}>
              <View style={styles.phaseItem}>
                <View style={[styles.phaseDot, { backgroundColor: '#FF69B4' }]} />
                <View style={styles.phaseContent}>
                  <Text style={styles.phaseTitle}>Menstrual Phase (දින 1-5)</Text>
                  <Text style={styles.phaseDescription}>
                    Period ස්‍රාවය සිදුවන කාලය. ආහාර යකඩ සහ විවේකය වැදගත්.
                  </Text>
                </View>
              </View>

              <View style={styles.phaseItem}>
                <View style={[styles.phaseDot, { backgroundColor: '#10B981' }]} />
                <View style={styles.phaseContent}>
                  <Text style={styles.phaseTitle}>Follicular Phase (දින 1-13)</Text>
                  <Text style={styles.phaseDescription}>
                    ශක්තිය ඉහළ යන කාලය. ව්‍යායාම සඳහා හොඳ කාලයකි.
                  </Text>
                </View>
              </View>

              <View style={styles.phaseItem}>
                <View style={[styles.phaseDot, { backgroundColor: '#9B59B6' }]} />
                <View style={styles.phaseContent}>
                  <Text style={styles.phaseTitle}>Ovulation (දින 14)</Text>
                  <Text style={styles.phaseDescription}>
                    Fertile කාලය. ශරීර උෂ්ණත්වය මඳක් ඉහළ යයි.
                  </Text>
                </View>
              </View>

              <View style={styles.phaseItem}>
                <View style={[styles.phaseDot, { backgroundColor: '#F59E0B' }]} />
                <View style={styles.phaseContent}>
                  <Text style={styles.phaseTitle}>Luteal Phase (දින 15-28)</Text>
                  <Text style={styles.phaseDescription}>
                    PMS රෝග ලක්ෂණ දිස්විය හැකි කාලය. ස්වයං සත්කාරය වැදගත්.
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.educationCard, { backgroundColor: '#FEE2E2' }]}>
            <View style={styles.educationHeader}>
              <AlertCircle size={20} color="#DC2626" />
              <Text style={[styles.educationTitle, { color: '#991B1B' }]}>
                වෛද්‍යවරයා හමුවන්න | When to See a Doctor
              </Text>
            </View>

            <View style={styles.warningList}>
              <View style={styles.warningItem}>
                <Text style={styles.warningBullet}>🔴</Text>
                <Text style={styles.warningText}>
                  පැයකට pad එකක් පිරෙන තරමට අධික ස්‍රාවයක්
                </Text>
              </View>
              <View style={styles.warningItem}>
                <Text style={styles.warningBullet}>🔴</Text>
                <Text style={styles.warningText}>
                  දිනපතා ක්‍රියාකාරකම්වලට බාධා කරන දැඩි වේදනාව
                </Text>
              </View>
              <View style={styles.warningItem}>
                <Text style={styles.warningBullet}>🔴</Text>
                <Text style={styles.warningText}>දින 21ට අඩු හෝ දින 35ට වැඩි අසාමාන්‍ය cycles</Text>
              </View>
              <View style={styles.warningItem}>
                <Text style={styles.warningBullet}>🔴</Text>
                <Text style={styles.warningText}>දින 7කට වැඩි කාලයක් period ස්‍රාවය</Text>
              </View>
            </View>

            <Text style={styles.warningNote}>
              ඔබට මේ කිසිවක් දැනෙනවා නම් වෛද්‍යවරයකු හමුවීම වැදගත්.
            </Text>
          </View>
        </View>

        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>HerCycle App</Text>
          <Text style={styles.aboutText}>Version 1.0.0</Text>
          <Text style={styles.aboutDescription}>
            ශ්‍රී ලංකාවේ කාන්තාවන් සඳහා විශේෂයෙන් නිර්මාණය කළ period tracking යෙදුමකි.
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
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFE4ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 4,
  },
  userAge: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#FFF0F5',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFD1E3',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B4567',
  },
  educationSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8B4567',
  },
  educationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  educationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  educationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
  },
  educationText: {
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 24,
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
  },
  educationTextEnglish: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 22,
    marginBottom: 12,
  },
  infoBox: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 18,
  },
  phasesList: {
    gap: 16,
  },
  phaseItem: {
    flexDirection: 'row',
    gap: 12,
  },
  phaseDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  phaseContent: {
    flex: 1,
  },
  phaseTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  phaseDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  warningList: {
    gap: 12,
    marginBottom: 16,
  },
  warningItem: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  warningBullet: {
    fontSize: 16,
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: '#7F1D1D',
    lineHeight: 20,
  },
  warningNote: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991B1B',
    lineHeight: 20,
  },
  aboutCard: {
    backgroundColor: '#F3E8FF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7C3AED',
    marginBottom: 4,
  },
  aboutText: {
    fontSize: 14,
    color: '#9B59B6',
    marginBottom: 12,
  },
  aboutDescription: {
    fontSize: 13,
    color: '#8B5CF6',
    textAlign: 'center',
    lineHeight: 18,
  },
});
