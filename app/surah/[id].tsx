import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import { ArrowLeft, Play, Pause, Volume2 } from 'lucide-react-native';
import { SurahDetail, SurahDetailResponse, Ayat } from '@/types/quran';

export default function SurahDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [surah, setSurah] = useState<SurahDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAyat, setCurrentAyat] = useState<number | null>(null);

  useEffect(() => {
    fetchSurahDetail();

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [id]);

  const fetchSurahDetail = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://equran.id/apidev/v2/surat/${id}`
      );
      const json: SurahDetailResponse = await response.json();

      if (json.code === 200) {
        setSurah(json.data);
      } else {
        setError('Gagal memuat data surah');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat memuat data');
    } finally {
      setLoading(false);
    }
  };

  const playFullSurah = async () => {
    if (!surah) return;

    if (isPlaying && sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
      return;
    }

    if (sound && !isPlaying) {
      await sound.playAsync();
      setIsPlaying(true);
      return;
    }

    try {
      const audioUrl = surah.audioFull['05'];
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true }
      );

      setSound(newSound);
      setIsPlaying(true);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const playAyat = async (ayat: Ayat) => {
    if (currentAyat === ayat.nomorAyat) {
      if (sound) {
        await sound.pauseAsync();
        await sound.unloadAsync();
      }
      setCurrentAyat(null);
      setSound(null);
      return;
    }

    if (sound) {
      await sound.unloadAsync();
    }

    try {
      const audioUrl = ayat.audio['05'];
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true }
      );

      setSound(newSound);
      setCurrentAyat(ayat.nomorAyat);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          setCurrentAyat(null);
        }
      });
    } catch (error) {
      console.error('Error playing ayat audio:', error);
    }
  };

  const renderAyat = ({ item }: { item: Ayat }) => (
    <View style={styles.ayatCard}>
      <View style={styles.ayatHeader}>
        <View style={styles.ayatNumber}>
          <Text style={styles.ayatNumberText}>{item.nomorAyat}</Text>
        </View>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => playAyat(item)}
        >
          {currentAyat === item.nomorAyat ? (
            <Pause size={16} color="#FFFFFF" />
          ) : (
            <Play size={16} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.arabicText}>{item.teksArab}</Text>
      <Text style={styles.latinText}>{item.teksLatin}</Text>
      <Text style={styles.translationText}>{item.teksIndonesia}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
        <Text style={styles.loadingText}>Memuat surah...</Text>
      </View>
    );
  }

  if (error || !surah) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Surah tidak ditemukan'}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.retryText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>{surah.namaLatin}</Text>
          <Text style={styles.headerSubtitle}>
            {surah.tempatTurun} • {surah.jumlahAyat} Ayat
          </Text>
        </View>
      </View>

      <View style={styles.surahInfoCard}>
        <Text style={styles.surahNameArabic}>{surah.nama}</Text>
        <Text style={styles.surahMeaning}>{surah.arti}</Text>

        <TouchableOpacity style={styles.audioButton} onPress={playFullSurah}>
          {isPlaying ? (
            <Pause size={20} color="#FFFFFF" />
          ) : (
            <Play size={20} color="#FFFFFF" />
          )}
          <Text style={styles.audioButtonText}>
            {isPlaying ? 'Jeda Audio' : 'Putar Audio Surah'}
          </Text>
          <Volume2 size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={surah.ayat}
        renderItem={renderAyat}
        keyExtractor={(item) => item.nomorAyat.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2E7D32',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#C8E6C9',
    marginTop: 2,
  },
  surahInfoCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  surahNameArabic: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 8,
  },
  surahMeaning: {
    fontSize: 16,
    color: '#757575',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  audioButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  ayatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  ayatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ayatNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ayatNumberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#43A047',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arabicText: {
    fontSize: 24,
    lineHeight: 40,
    textAlign: 'right',
    color: '#212121',
    marginBottom: 12,
  },
  latinText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#616161',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  translationText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#424242',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#757575',
  },
  errorText: {
    fontSize: 16,
    color: '#D32F2F',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 40,
  },
  retryButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
