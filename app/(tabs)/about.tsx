import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { User, School, Hash, MapPin, Mail, Phone } from 'lucide-react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tentang Aplikasi</Text>
        <Text style={styles.headerSubtitle}>Profil Developer</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <User size={60} color="#2E7D32" strokeWidth={2} />
          </View>

          <Text style={styles.appName}>Al-Quran Elektronik</Text>
          <Text style={styles.appDescription}>
            Aplikasi untuk membaca dan mendengarkan Al-Quran dengan terjemahan
            Bahasa Indonesia
          </Text>
        </View>

        <View style={styles.developerCard}>
          <Text style={styles.sectionTitle}>Informasi Developer</Text>

          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <User size={20} color="#2E7D32" />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Nama Developer</Text>
              <Text style={styles.infoValue}>[Masukkan Nama Anda]</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <Hash size={20} color="#2E7D32" />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>NPM</Text>
              <Text style={styles.infoValue}>[Masukkan NPM Anda]</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <School size={20} color="#2E7D32" />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Kelas</Text>
              <Text style={styles.infoValue}>[Masukkan Kelas Anda]</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <Mail size={20} color="#2E7D32" />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>developer@example.com</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <Phone size={20} color="#2E7D32" />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Kontak</Text>
              <Text style={styles.infoValue}>+62 812-3456-7890</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <MapPin size={20} color="#2E7D32" />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Alamat</Text>
              <Text style={styles.infoValue}>Jakarta, Indonesia</Text>
            </View>
          </View>
        </View>

        <View style={styles.apiCard}>
          <Text style={styles.sectionTitle}>Data Source</Text>
          <Text style={styles.apiText}>
            Data Al-Quran diambil dari API equran.id
          </Text>
          <Text style={styles.apiUrl}>https://equran.id/apidev/v2</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Versi 1.0.0</Text>
          <Text style={styles.footerText}>© 2024 Al-Quran Elektronik</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2E7D32',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#C8E6C9',
    marginTop: 4,
  },
  content: {
    padding: 16,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 8,
  },
  appDescription: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
    lineHeight: 20,
  },
  developerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#9E9E9E',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '600',
  },
  apiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  apiText: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 8,
  },
  apiUrl: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#9E9E9E',
    marginBottom: 4,
  },
});
