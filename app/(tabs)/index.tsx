import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#C9D6E3', dark: '#1A2940' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.headerImage}
        />
      }>

      <ThemedView style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>SM</Text>
        </View>
        <ThemedText type="title">Success Martins-Leye</ThemedText>
        <ThemedText style={styles.handle}>@successmartins</ThemedText>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Frontend Developer</Text>
        </View>
      </ThemedView>

      <ThemedView style={styles.bioCard}>
        <ThemedText style={styles.bioText}>
          Creative frontend developer with a passion for building clean, intuitive user interfaces.
          Always learning, always shipping.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stats}>
        {[
          { value: '18', label: 'Projects' },
          { value: '1.2k', label: 'Followers' },
          { value: '340', label: 'Following' },
        ].map((stat) => (
          <View key={stat.label} style={styles.statBox}>
            <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
            <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
          </View>
        ))}
      </ThemedView>

      <ThemedView style={styles.infoSection}>
        {[
          { icon: '📍', text: 'Lagos, Nigeria' },
          { icon: '🔗', text: 'github.com/successmartins' },
          { icon: '📧', text: 'success@example.com' },
          { icon: '💼', text: 'Open to work' },
        ].map((item) => (
          <ThemedView key={item.text} style={styles.infoRow}>
            <Text style={styles.infoIcon}>{item.icon}</Text>
            <ThemedText style={styles.infoText}>{item.text}</ThemedText>
          </ThemedView>
        ))}
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Skills</ThemedText>
        <View style={styles.tags}>
          {['React Native', 'Expo', 'JavaScript', 'CSS', 'Figma', 'Git'].map((skill) => (
            <View key={skill} style={styles.tag}>
              <Text style={styles.tagText}>{skill}</Text>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView style={styles.buttons}>
        <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Follow</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.85}>
          <Text style={styles.secondaryBtnText}>Message</Text>
        </TouchableOpacity>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const GREEN = '#1D9E75';
const GREEN_LIGHT = '#E1F5EE';
const GREEN_TEXT = '#0F6E56';

const styles = StyleSheet.create({
  headerImage: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 20,
    gap: 6,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '500',
    color: GREEN_LIGHT,
  },
  handle: {
    fontSize: 13,
    color: '#888',
  },
  badge: {
    backgroundColor: GREEN_LIGHT,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: GREEN_TEXT,
  },
  bioCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
    textAlign: 'center',
  },
  stats: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '500',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  infoSection: {
    gap: 10,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoIcon: {
    fontSize: 16,
  },
  infoText: {
    fontSize: 14,
    color: '#555',
  },
  section: {
    marginBottom: 24,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#aaa',
    letterSpacing: 0.5,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: GREEN_LIGHT,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
    color: GREEN_TEXT,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: GREEN,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#333',
    fontSize: 15,
    fontWeight: '500',
  },
});