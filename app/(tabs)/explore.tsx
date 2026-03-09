import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell,
  ChevronRight,
  FileText,
  Fingerprint,
  Globe,
  HelpCircle,
  Lock,
  LogOut,
  User
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function ProfileScreen() {
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(true);

  const userProfile = {
    name: 'Budi',
    role: 'Ayah',
    phone: '+62 812 3456 7890',
    avatar: require('@/assets/images/ayah.jpeg'),
  };

  const handleLogout = () => {
    Alert.alert(
      'Keluar',
      'Apakah Anda yakin ingin keluar dari akun?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Keluar', style: 'destructive', onPress: () => console.log('Logout') },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Decor */}
      <View style={[styles.headerBg, { backgroundColor: '#F8FAFC' }]} />

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header Card */}
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileCard}
        >
          <Image source={typeof userProfile.avatar === 'string' ? { uri: userProfile.avatar } : userProfile.avatar} style={styles.profileAvatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userProfile.name}</Text>
            <Text style={styles.profileRole}>{userProfile.role}</Text>
            <Text style={styles.profilePhone}>{userProfile.phone}</Text>
          </View>
          <TouchableOpacity style={styles.editProfileBtn}>
            <User size={18} color="#FFF" />
            <Text style={styles.editProfileText}>Edit Profil</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Menu Sections */}
        <View style={styles.menuContainer}>
          {/* Security Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>Keamanan</Text>
            <View style={styles.menuList}>
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.menuIcon, { backgroundColor: '#FEF3C7' }]}>
                    <Lock size={20} color="#F59E0B" />
                  </View>
                  <Text style={styles.menuText}>Ubah PIN</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
              
              <View style={styles.menuDivider} />
              
              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.menuIcon, { backgroundColor: '#DBEAFE' }]}>
                    <Fingerprint size={20} color="#3B82F6" />
                  </View>
                  <Text style={styles.menuText}>Login Biometrik</Text>
                </View>
                <Switch
                  value={biometricEnabled}
                  onValueChange={setBiometricEnabled}
                  trackColor={{ false: '#E2E8F0', true: '#BFDBFE' }}
                  thumbColor={biometricEnabled ? '#3B82F6' : '#F1F5F9'}
                />
              </View>
            </View>
          </View>

          {/* General Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>Umum</Text>
            <View style={styles.menuList}>
              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.menuIcon, { backgroundColor: '#DCFCE7' }]}>
                    <Bell size={20} color="#10B981" />
                  </View>
                  <Text style={styles.menuText}>Notifikasi</Text>
                </View>
                <Switch
                  value={notificationEnabled}
                  onValueChange={setNotificationEnabled}
                  trackColor={{ false: '#E2E8F0', true: '#BBF7D0' }}
                  thumbColor={notificationEnabled ? '#10B981' : '#F1F5F9'}
                />
              </View>
              
              <View style={styles.menuDivider} />
              
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.menuIcon, { backgroundColor: '#E0E7FF' }]}>
                    <Globe size={20} color="#6366F1" />
                  </View>
                  <Text style={styles.menuText}>Bahasa</Text>
                </View>
                <View style={styles.languageValue}>
                  <Text style={styles.languageText}>Indonesia</Text>
                  <ChevronRight size={20} color="#94A3B8" />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Support Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>Bantuan & Info</Text>
            <View style={styles.menuList}>
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.menuIcon, { backgroundColor: '#FEE2E2' }]}>
                    <HelpCircle size={20} color="#EF4444" />
                  </View>
                  <Text style={styles.menuText}>Bantuan</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
              
              <View style={styles.menuDivider} />
              
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.menuIcon, { backgroundColor: '#F3E8FF' }]}>
                    <FileText size={20} color="#A855F7" />
                  </View>
                  <Text style={styles.menuText}>Syarat & Kebijakan</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Logout */}
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <LogOut size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Keluar</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>Versi 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  headerBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  content: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 60 : 20,
  },
  profileCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 24,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#FFF',
    marginBottom: 12,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 14,
    color: '#E0E7FF',
    marginBottom: 6,
  },
  profilePhone: {
    fontSize: 13,
    color: '#C7D2FE',
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    paddingLeft: 4,
  },
  menuList: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 68,
  },
  languageValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  languageText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#FFF',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#FEE2E2',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
  },
  versionText: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 8,
  },
});
