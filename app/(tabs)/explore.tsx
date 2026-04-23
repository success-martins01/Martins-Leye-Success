import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, Text } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

const MOODS = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😎', label: 'Cool' },
  { emoji: '🤔', label: 'Curious' },
  { emoji: '🔥', label: 'Excited' },
];

const GREETINGS: Record<string, string[]> = {
  Happy: [
    "That's wonderful! Keep smiling! 😊",
    'Happiness looks great on you!',
    'You are radiating good vibes today!',
  ],
  Cool: [
    'Stay cool, stay winning 😎',
    'Too cool for school!',
    'Iceberg energy. Love it.',
  ],
  Curious: [
    'Curiosity is the engine of achievement 🤔',
    'Keep asking questions!',
    'The curious mind never stops growing.',
  ],
  Excited: [
    "Let's gooo! That energy is contagious 🔥",
    'Channel that excitement into something great!',
    'Big things are coming your way!',
  ],
};

function getGreeting(name: string, mood: string): string {
  const greets = GREETINGS[mood];
  const message = greets[Math.floor(Math.random() * greets.length)];
  return `Hey ${name || 'there'}! ${message}`;
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function GreetingScreen() {
  const [name, setName] = useState('');
  const [mood, setMood] = useState('');
  const [greeting, setGreeting] = useState('');

  const handleGreet = () => {
    if (!mood) return;
    setGreeting(getGreeting(name, mood));
  };

  const reset = () => {
    setName('');
    setMood('');
    setGreeting('');
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>

      <ThemedText type="title" style={styles.title}>
        {getTimeGreeting()} 👋
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Tell us your name and mood to get a personal greeting.
      </ThemedText>

      {/* Name Input */}
      <ThemedView style={styles.field}>
        <ThemedText style={styles.label}>Your Name</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="e.g. Success"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      </ThemedView>

      {/* Mood Selector */}
      <ThemedView style={styles.field}>
        <ThemedText style={styles.label}>How are you feeling?</ThemedText>
        <View style={styles.moodGrid}>
          {MOODS.map((m) => (
            <TouchableOpacity
              key={m.label}
              style={[styles.moodBtn, mood === m.label && styles.moodBtnActive]}
              onPress={() => { setMood(m.label); setGreeting(''); }}
              activeOpacity={0.8}>
              <Text style={styles.moodEmoji}>{m.emoji}</Text>
              <Text style={[styles.moodLabel, mood === m.label && styles.moodLabelActive]}>
                {m.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Greet Button */}
      <TouchableOpacity
        style={[styles.greetBtn, !mood && styles.greetBtnDisabled]}
        onPress={handleGreet}
        activeOpacity={0.85}
        disabled={!mood}>
        <Text style={styles.greetBtnText}>Greet Me!</Text>
      </TouchableOpacity>

      {/* Greeting Result */}
      {greeting !== '' && (
        <ThemedView style={styles.resultCard}>
          <Text style={styles.resultEmoji}>
            {MOODS.find((m) => m.label === mood)?.emoji}
          </Text>
          <ThemedText style={styles.resultText}>{greeting}</ThemedText>
          <TouchableOpacity onPress={handleGreet} style={styles.shuffleBtn}>
            <Text style={styles.shuffleText}>Try another 🔄</Text>
          </TouchableOpacity>
        </ThemedView>
      )}

      {/* Reset */}
      {greeting !== '' && (
        <TouchableOpacity style={styles.resetBtn} onPress={reset} activeOpacity={0.85}>
          <Text style={styles.resetBtnText}>Start Over</Text>
        </TouchableOpacity>
      )}

    </ParallaxScrollView>
  );
}

const GREEN = '#1D9E75';
const GREEN_LIGHT = '#E1F5EE';

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
  },
  field: {
    marginBottom: 20,
    gap: 8,
  },
  label: {
    fontSize: 13,
    color: '#aaa',
    fontWeight: '500',
    letterSpacing: 0.4,
  },
  input: {
    backgroundColor: '#1e1e1e',
    borderWidth: 0.5,
    borderColor: '#333',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#fff',
  },
  moodGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  moodBtn: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    borderWidth: 0.5,
    borderColor: '#333',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 6,
  },
  moodBtnActive: {
    backgroundColor: GREEN_LIGHT,
    borderColor: GREEN,
  },
  moodEmoji: {
    fontSize: 24,
  },
  moodLabel: {
    fontSize: 11,
    color: '#888',
    fontWeight: '500',
  },
  moodLabelActive: {
    color: GREEN,
  },
  greetBtn: {
    backgroundColor: GREEN,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  greetBtnDisabled: {
    backgroundColor: '#333',
  },
  greetBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  resultCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  resultEmoji: {
    fontSize: 48,
  },
  resultText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    color: '#333',
  },
  shuffleBtn: {
    marginTop: 4,
  },
  shuffleText: {
    fontSize: 13,
    color: GREEN,
    fontWeight: '500',
  },
  resetBtn: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 8,
  },
  resetBtnText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
});