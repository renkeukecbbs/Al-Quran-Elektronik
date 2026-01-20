import { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen } from 'lucide-react-native';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(tabs)');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <BookOpen size={80} color="#2E7D32" strokeWidth={2} />
        <Text style={styles.title}>Al-Quran Elektronik</Text>
        <Text style={styles.subtitle}>Membaca dan Mendengarkan Al-Quran</Text>
        <ActivityIndicator size="large" color="#2E7D32" style={styles.loader} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B5E20',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#558B2F',
    marginTop: 8,
  },
  loader: {
    marginTop: 30,
  },
});
