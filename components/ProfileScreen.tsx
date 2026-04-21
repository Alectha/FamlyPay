import { AsyncStorage } from '@/utils/storage';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
    AlertCircle,
    ArrowLeft,
    Bell,
    Camera,
    CheckCircle,
    ChevronRight,
    CreditCard,
    FileText,
    Fingerprint,
    Globe,
    HelpCircle,
    Lock,
    LogOut,
    ShieldAlert,
    User,
    X
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function ProfileScreen() {
  const FAMGUARD_STORAGE_KEY = 'famlypay_famguard_setting';
  const [permission, requestPermission] = useCameraPermissions();
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [famGuardEnabled, setFamGuardEnabled] = useState(false);
  const [showFamGuardPicker, setShowFamGuardPicker] = useState(false);
  const [famGuardBeneficiaryId, setFamGuardBeneficiaryId] = useState<string | null>(null);
  
  // KYC State
  const [showKYC, setShowKYC] = useState(false);
  const [kycStep, setKycStep] = useState<'scan_ktp' | 'review' | 'scan_face' | 'processing' | 'complete'>('scan_ktp');
  const [scannedKTP, setScannedKTP] = useState(false);
  const [scannedFace, setScannedFace] = useState(false);
  const [ktpData, setKtpData] = useState({
    nik: '',
    nama: '',
    tglLahir: '',
    alamat: ''
  });

  const userProfile = {
    name: 'Budi',
    role: 'Ayah',
    email: 'budisudidid@gmail.com',
    avatar: require('@/assets/images/ayah.jpeg'),
    isVerified: false,
  };

  const familyMembers = [
    { id: '1', name: 'Budi (Saya)', role: 'Ayah', avatar: require('@/assets/images/ayah.jpeg') },
    { id: '2', name: 'Siti', role: 'Ibu', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka' },
    { id: '3', name: 'Raka', role: 'Anak Pertama', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka' },
    { id: '4', name: 'Rina', role: 'Anak Kedua', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Lola' },
  ];

  const eligibleFamGuardMembers = familyMembers.filter((member) => member.id !== '1');
  const selectedBeneficiary = eligibleFamGuardMembers.find((member) => member.id === famGuardBeneficiaryId);

  useEffect(() => {
    const hydrateFamGuardSetting = async () => {
      try {
        const raw = await AsyncStorage.getItem(FAMGUARD_STORAGE_KEY);
        if (!raw) {
          return;
        }

        const parsed = JSON.parse(raw) as {
          enabled: boolean;
          beneficiaryId: string | null;
        };

        setFamGuardEnabled(parsed.enabled);
        setFamGuardBeneficiaryId(parsed.beneficiaryId);
      } catch (error) {
        console.warn('Failed to load FamGuard setting', error);
      }
    };

    hydrateFamGuardSetting();
  }, []);

  const saveFamGuardSetting = async (enabled: boolean, beneficiaryId: string | null) => {
    try {
      await AsyncStorage.setItem(
        FAMGUARD_STORAGE_KEY,
        JSON.stringify({
          enabled,
          beneficiaryId,
        })
      );
    } catch (error) {
      console.warn('Failed to save FamGuard setting', error);
    }
  };

  const handleToggleFamGuard = async (nextValue: boolean) => {
    if (nextValue && !famGuardBeneficiaryId) {
      setFamGuardEnabled(true);
      await saveFamGuardSetting(true, famGuardBeneficiaryId);
      setShowFamGuardPicker(true);
      return;
    }

    setFamGuardEnabled(nextValue);
    await saveFamGuardSetting(nextValue, famGuardBeneficiaryId);
  };

  const handleSelectFamGuardBeneficiary = async (memberId: string) => {
    setFamGuardBeneficiaryId(memberId);
    await saveFamGuardSetting(famGuardEnabled, memberId);
    setShowFamGuardPicker(false);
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

  // KYC Functions
  const startKYC = () => {
    setKycStep('scan_ktp');
    setShowKYC(true);
    setScannedKTP(false);
  };

  const closeKYC = () => {
    if (kycStep === 'complete' || kycStep === 'scan_ktp') {
      setShowKYC(false);
    } else {
      Alert.alert(
        'Batalkan Verifikasi?', 
        'Proses verifikasi akan dibatalkan dan data tidak tersimpan.',
        [
          { text: 'Lanjut Verifikasi', style: 'cancel' },
          { text: 'Batalkan', style: 'destructive', onPress: () => setShowKYC(false) }
        ]
      );
    }
  };

  const handleKTPScanned = () => {
    setScannedKTP(true);
    // Simulate OCR processing
    setTimeout(() => {
      setKtpData({
        nik: '3276012305880006',
        nama: 'BUDI SANTOSO',
        tglLahir: '15-05-1988',
        alamat: 'JL. MELATI NO. 24, RT 05 RW 02, KEBAYORAN LAMA, JAKARTA SELATAN'
      });
      setKycStep('review');
      setScannedKTP(false);
    }, 1000);
  };

  const handleConfirmData = () => {
    setKycStep('scan_face');
    setScannedFace(false);
  };

  const handleFaceScanned = () => {
    setScannedFace(true);
    setTimeout(() => {
      setKycStep('processing');
      // Simulate verification processing
      setTimeout(() => {
        setKycStep('complete');
        setScannedFace(false);
      }, 2000);
    }, 1000);
  };

  const renderKYCModal = () => (
    <Modal
      visible={showKYC}
      animationType="slide"
      transparent={false}
      onRequestClose={closeKYC}
    >
      <View style={styles.kycContainer}>
        {/* KYC Header */}
        <View style={styles.kycHeader}>
          <TouchableOpacity onPress={closeKYC} style={styles.kycCloseBtn}>
            {kycStep === 'complete' ? <X size={24} color="#1E293B" /> : <ArrowLeft size={24} color="#1E293B" />}
          </TouchableOpacity>
          <Text style={styles.kycTitle}>
            {kycStep === 'scan_ktp' && 'Scan KTP'}
            {kycStep === 'review' && 'Konfirmasi Data'}
            {kycStep === 'scan_face' && 'Verifikasi Wajah'}
            {(kycStep === 'processing' || kycStep === 'complete') && 'Selesai'}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        {/* KYC Content */}
        <ScrollView contentContainerStyle={styles.kycContent}>
          
          {/* STEP 1: SCAN KTP */}
          {kycStep === 'scan_ktp' && (
            <View style={styles.stepContainer}>
              <Text style={styles.stepTitle}>Foto e-KTP Kamu</Text>
              <Text style={styles.stepDesc}>
                Pastikan foto KTP terlihat jelas, tidak buram, dan masuk dalam bingkai area foto.
              </Text>

              {!permission?.granted ? (
                <View style={styles.permissionContainer}>
                  <AlertCircle size={48} color="#2563EB" style={{ marginBottom: 16 }} />
                  <Text style={styles.permissionTitle}>Akses Kamera Diperlukan</Text>
                  <Text style={styles.permissionDesc}>
                    FamlyPay membutuhkan akses kamera untuk memindai KTP Anda.
                  </Text>
                  <LinearGradient
                    colors={['#2563EB', '#06B6D4']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.primaryButton}
                  >
                    <TouchableOpacity 
                      style={styles.primaryButtonInner}
                      onPress={() => {
                        requestPermission();
                      }}
                    >
                      <Camera size={20} color="#FFF" />
                      <Text style={styles.primaryButtonText}>Izinkan Kamera</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              ) : (
                <View style={styles.scanFrame}>
                  <CameraView
                    style={styles.cameraView}
                    facing="back"
                  >
                    <View style={styles.scanOverlay}>
                      <View style={[styles.corner, { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4 }]} />
                      <View style={[styles.corner, { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4 }]} />
                      <View style={[styles.corner, { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4 }]} />
                      <View style={[styles.corner, { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4 }]} />
                    </View>
                    {scannedKTP && (
                      <View style={styles.scannedOverlay}>
                        <CheckCircle size={40} color="#fff" />
                        <Text style={styles.scannedText}>KTP Berhasil Terbaca</Text>
                      </View>
                    )}
                  </CameraView>
                </View>
              )}

              <LinearGradient
                colors={['#2563EB', '#06B6D4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.primaryButton}
              >
                <TouchableOpacity 
                  style={styles.primaryButtonInner}
                  onPress={handleKTPScanned}
                >
                  <Camera size={20} color="#FFF" />
                  <Text style={styles.primaryButtonText}>Konfirmasi Foto</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          )}

          {/* STEP 2: REVIEW DATA */}
          {kycStep === 'review' && (
            <View style={styles.stepContainer}>
              <Text style={styles.stepTitle}>Cek Data Diri</Text>
              <Text style={styles.stepDesc}>
                Data di bawah diambil otomatis dari foto KTP. Mohon koreksi jika ada kesalahan penulisan.
              </Text>

              <View style={styles.formContainer}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>NIK</Text>
                  <TextInput 
                    style={styles.inputField} 
                    value={ktpData.nik} 
                    onChangeText={(text) => setKtpData({...ktpData, nik: text})}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Nama Lengkap</Text>
                  <TextInput 
                    style={styles.inputField} 
                    value={ktpData.nama} 
                    onChangeText={(text) => setKtpData({...ktpData, nama: text})}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Tanggal Lahir</Text>
                  <TextInput 
                    style={styles.inputField} 
                    value={ktpData.tglLahir} 
                    onChangeText={(text) => setKtpData({...ktpData, tglLahir: text})}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Alamat</Text>
                  <TextInput 
                    style={[styles.inputField, { height: 80, textAlignVertical: 'top' }]} 
                    value={ktpData.alamat} 
                    onChangeText={(text) => setKtpData({...ktpData, alamat: text})}
                    multiline
                  />
                </View>
              </View>

              <LinearGradient
                colors={['#2563EB', '#06B6D4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.primaryButton}
              >
                <TouchableOpacity style={styles.primaryButtonInner} onPress={handleConfirmData}>
                  <Text style={styles.primaryButtonText}>Data Sudah Benar</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          )}

          {/* STEP 3: SCAN FACE */}
          {kycStep === 'scan_face' && (
            <View style={styles.stepContainer}>
              <Text style={styles.stepTitle}>Verifikasi Wajah</Text>
              <Text style={styles.stepDesc}>
                Posisikan wajahmu di dalam lingkaran. Jangan pakai masker, kacamata hitam, atau topi.
              </Text>

              {!permission?.granted ? (
                <View style={styles.permissionContainer}>
                  <AlertCircle size={48} color="#2563EB" style={{ marginBottom: 16 }} />
                  <Text style={styles.permissionTitle}>Akses Kamera Diperlukan</Text>
                  <Text style={styles.permissionDesc}>
                    FamlyPay membutuhkan akses kamera untuk verifikasi wajah.
                  </Text>
                  <LinearGradient
                    colors={['#2563EB', '#06B6D4']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.primaryButton}
                  >
                    <TouchableOpacity 
                      style={styles.primaryButtonInner}
                      onPress={() => {
                        requestPermission();
                      }}
                    >
                      <Camera size={20} color="#FFF" />
                      <Text style={styles.primaryButtonText}>Izinkan Kamera</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              ) : (
                <View style={styles.faceScanFrame}>
                  <CameraView
                    style={styles.cameraView}
                    facing="front"
                  >
                    <View style={styles.faceOverlayContainer}>
                      <View style={styles.faceOutline} />
                    </View>
                    {scannedFace && (
                      <View style={styles.scannedOverlay}>
                        <CheckCircle size={40} color="#fff" />
                        <Text style={styles.scannedText}>Wajah Berhasil Terbaca</Text>
                      </View>
                    )}
                  </CameraView>
                </View>
              )}

              <LinearGradient
                colors={['#2563EB', '#06B6D4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.primaryButton}
              >
                <TouchableOpacity 
                  style={styles.primaryButtonInner}
                  onPress={handleFaceScanned}
                >
                  <Camera size={20} color="#FFF" />
                  <Text style={styles.primaryButtonText}>Konfirmasi Wajah</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          )}

          {/* STEP 4: PROCESSING / COMPLETE */}
          {(kycStep === 'processing' || kycStep === 'complete') && (
            <View style={styles.successContainer}>
              <View style={styles.successContent}>
                {kycStep === 'processing' ? (
                  <View style={styles.processingIconContainer}>
                    <ActivityIndicator size="large" color="#2563EB" />
                  </View>
                ) : (
                  <LinearGradient
                    colors={['#10B981', '#34D399']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.successIconGradient}
                  >
                    <CheckCircle size={56} color="#FFF" strokeWidth={2.5} />
                  </LinearGradient>
                )}
                
                <Text style={styles.successTitle}>
                  {kycStep === 'processing' ? 'Memverifikasi Data...' : 'Yeay, Berhasil! 🎉'}
                </Text>
                
                <Text style={styles.successDesc}>
                  {kycStep === 'processing' 
                    ? 'Sistem sedang memvalidasi identitasmu'
                    : 'Data kamu sudah kami terima dan sedang dalam proses verifikasi. Kami akan kabari kamu dalam 1x24 jam ya!'}
                </Text>
              </View>

              {kycStep === 'complete' && (
                <LinearGradient
                  colors={['#2563EB', '#06B6D4']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.successButton}
                >
                  <TouchableOpacity style={styles.successButtonInner} onPress={() => setShowKYC(false)}>
                    <Text style={styles.successButtonText}>Kembali ke Profil</Text>
                  </TouchableOpacity>
                </LinearGradient>
              )}
            </View>
          )}

        </ScrollView>
      </View>
    </Modal>
  );

  const renderFamGuardPickerModal = () => (
    <Modal
      visible={showFamGuardPicker}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowFamGuardPicker(false)}
    >
      <View style={styles.centeredModalOverlay}>
        <View style={styles.memberPickerContainer}>
          <View style={styles.modalPickerHeader}>
            <Text style={styles.modalPickerTitle}>Pilih Penerima Dana FamGuard</Text>
            <TouchableOpacity onPress={() => setShowFamGuardPicker(false)}>
              <X size={24} color="#64748B" />
            </TouchableOpacity>
          </View>
          <Text style={styles.famGuardPickerSubtext}>
            Dana akan dialihkan ke anggota ini jika akun Anda tidak aktif selama 3 bulan.
          </Text>
          <ScrollView style={styles.memberList} showsVerticalScrollIndicator={false}>
            {eligibleFamGuardMembers.map((member) => (
              <TouchableOpacity
                key={member.id}
                style={styles.memberItem}
                onPress={() => {
                  void handleSelectFamGuardBeneficiary(member.id);
                }}
              >
                <View style={styles.memberItemLeft}>
                  <Image
                    source={typeof member.avatar === 'string' ? { uri: member.avatar } : member.avatar}
                    style={styles.memberPhoto}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.memberItemName}>{member.name}</Text>
                    <Text style={styles.memberItemRole}>{member.role}</Text>
                  </View>
                </View>
                {famGuardBeneficiaryId === member.id && <CheckCircle size={20} color="#10B981" />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      {renderKYCModal()}
      {renderFamGuardPickerModal()}
      
      {/* Background with Theme Gradient */}
      <LinearGradient colors={['#EFF6FF', '#F8FAFC']} style={styles.bgGradient} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Main Profile Card with Header */}
        <LinearGradient
          colors={['#2563EB', '#06B6D4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileCard}
        >
          {/* Decorative Circles */}
          <View style={[styles.decorCircle, { top: -20, right: -20, width: 100, height: 100, opacity: 0.1 }]} />
          
          {/* Unified Profile Content */}
          <View style={styles.profileRow}>
            <Image source={typeof userProfile.avatar === 'string' ? { uri: userProfile.avatar } : userProfile.avatar} style={styles.avatar} />
            
            <View style={styles.profileInfo}>
              <Text style={styles.cardLabel}>PROFIL SAYA</Text>
              <View style={styles.nameRow}>
                <Text style={styles.profileName}>{userProfile.name}</Text>
                <View style={styles.roleContainer}>
                  <Text style={styles.profileRole}>{userProfile.role}</Text>
                </View>
              </View>
              <Text style={styles.profileEmail}>{userProfile.email}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Menu Sections */}
        <View style={styles.content}>
          {/* Family Members Section */}
          <View style={styles.menuSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>ANGGOTA KELUARGA</Text>
              <TouchableOpacity onPress={() => router.push('/manage-family')}>
                <Text style={styles.manageFamilyText}>Atur</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.card}>
              <View style={styles.familyGrid}>
                {familyMembers.map((member) => (
                  <TouchableOpacity key={member.id} style={styles.familyItem} activeOpacity={0.8}>
                    <Image
                      source={typeof member.avatar === 'string' ? { uri: member.avatar } : member.avatar}
                      style={styles.familyAvatar}
                    />
                    <Text style={styles.familyName} numberOfLines={1}>{member.name}</Text>
                    <Text style={styles.familyRole}>{member.role}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Account Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>AKUN</Text>
            <View style={styles.card}>
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
                    <User size={20} color="#3B82F6" />
                  </View>
                  <Text style={styles.menuText}>Edit Profil</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
              
              <View style={styles.divider} />
              
              <TouchableOpacity style={styles.menuItem} onPress={startKYC}>
                <View style={styles.menuLeft}>
                  {userProfile.isVerified ? (
                    <View style={[styles.iconContainer, { backgroundColor: '#DCFCE7' }]}>
                      <CreditCard size={20} color="#10B981" />
                    </View>
                  ) : (
                    <LinearGradient
                      colors={['#2563EB', '#06B6D4']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.iconContainer}
                    >
                      <CreditCard size={20} color="#FFFFFF" />
                    </LinearGradient>
                  )}
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuText}>Konfirmasi Identitas</Text>
                    <Text style={styles.menuSubtext}>
                      {userProfile.isVerified ? 'Identitas kamu sudah terverifikasi' : 'Yuk, lengkapi verifikasimu sekarang!'}
                    </Text>
                  </View>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Security Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>KEAMANAN</Text>
            <View style={styles.card}>
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#FEF3C7' }]}>
                    <Lock size={20} color="#F59E0B" />
                  </View>
                  <Text style={styles.menuText}>Ubah PIN</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
              
              <View style={styles.divider} />
              
              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
                    <Fingerprint size={20} color="#3B82F6" />
                  </View>
                  <Text style={styles.menuText}>Login Biometrik</Text>
                </View>
                <Switch
                  value={biometricEnabled}
                  onValueChange={setBiometricEnabled}
                  trackColor={{ false: '#E2E8F0', true: '#BFDBFE' }}
                  thumbColor={biometricEnabled ? '#3B82F6' : '#F1F5F9'}
                  ios_backgroundColor="#E2E8F0"
                />
              </View>
            </View>
          </View>

          {/* FamGuard Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>FAMGUARD</Text>
            <View style={styles.card}>
              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#FEF3C7' }]}>
                    <ShieldAlert size={20} color="#D97706" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuText}>Pengalihan Dana Darurat</Text>
                    <Text style={styles.menuSubtext}>Aktif bila akun tidak aktif selama 3 bulan</Text>
                  </View>
                </View>
                <Switch
                  value={famGuardEnabled}
                  onValueChange={(value) => {
                    void handleToggleFamGuard(value);
                  }}
                  trackColor={{ false: '#E2E8F0', true: '#FDE68A' }}
                  thumbColor={famGuardEnabled ? '#D97706' : '#F1F5F9'}
                  ios_backgroundColor="#E2E8F0"
                />
              </View>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => setShowFamGuardPicker(true)}
                disabled={!famGuardEnabled}
                activeOpacity={0.8}
              >
                <View style={styles.menuLeft}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: famGuardEnabled ? '#DCFCE7' : '#E2E8F0' },
                    ]}
                  >
                    <User size={20} color={famGuardEnabled ? '#16A34A' : '#94A3B8'} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.menuText, !famGuardEnabled && styles.disabledText]}>Penerima Dana</Text>
                    <Text style={styles.menuSubtext}>
                      {selectedBeneficiary
                        ? `${selectedBeneficiary.name} (${selectedBeneficiary.role})`
                        : 'Pilih anggota keluarga penerima dana'}
                    </Text>
                  </View>
                </View>
                <ChevronRight size={20} color={famGuardEnabled ? '#94A3B8' : '#CBD5E1'} />
              </TouchableOpacity>
            </View>
          </View>

          {/* FamReport Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>FAMREPORT</Text>
            <View style={styles.card}>
              <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/fam-report')}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
                    <FileText size={20} color="#2563EB" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuText}>Lihat Analisis FamReport</Text>
                    <Text style={styles.menuSubtext}>Ringkasan kesehatan finansial dan rekomendasi keluarga</Text>
                  </View>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          </View>

          {/* General Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>UMUM</Text>
            <View style={styles.card}>
              <View style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#DCFCE7' }]}>
                    <Bell size={20} color="#10B981" />
                  </View>
                  <Text style={styles.menuText}>Notifikasi</Text>
                </View>
                <Switch
                  value={notificationEnabled}
                  onValueChange={setNotificationEnabled}
                  trackColor={{ false: '#E2E8F0', true: '#BBF7D0' }}
                  thumbColor={notificationEnabled ? '#10B981' : '#F1F5F9'}
                  ios_backgroundColor="#E2E8F0"
                />
              </View>
              
              <View style={styles.divider} />
              
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#E0E7FF' }]}>
                    <Globe size={20} color="#6366F1" />
                  </View>
                  <Text style={styles.menuText}>Bahasa</Text>
                </View>
                <View style={styles.menuRight}>
                  <Text style={styles.menuValue}>Indonesia</Text>
                  <ChevronRight size={20} color="#94A3B8" />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Support Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>BANTUAN & INFO</Text>
            <View style={styles.card}>
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#FEE2E2' }]}>
                    <HelpCircle size={20} color="#EF4444" />
                  </View>
                  <Text style={styles.menuText}>Bantuan</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
              
              <View style={styles.divider} />
              
              <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: '#F3E8FF' }]}>
                    <FileText size={20} color="#A855F7" />
                  </View>
                  <Text style={styles.menuText}>Syarat & Kebijakan</Text>
                </View>
                <ChevronRight size={20} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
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
  bgGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  profileCard: {
    marginHorizontal: 24,
    marginTop: 50,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 1.2,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    gap: 8,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  roleContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  profileRole: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileEmail: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  content: {
    paddingHorizontal: 20,
  },
  menuSection: {
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  manageFamilyText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 8,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  familyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 14,
  },
  familyItem: {
    width: '25%',
    alignItems: 'center',
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  familyAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginBottom: 6,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  familyName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
  },
  familyRole: {
    fontSize: 10,
    color: '#64748B',
    textAlign: 'center',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  menuSubtext: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  disabledText: {
    color: '#94A3B8',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  menuValue: {
    fontSize: 14,
    color: '#64748B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 61,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    marginTop: 6,
    marginBottom: 20,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#EF4444',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 40,
  },

  // FamGuard Picker Modal
  centeredModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  memberPickerContainer: {
    width: '100%',
    maxHeight: '75%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  modalPickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalPickerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  famGuardPickerSubtext: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
  },
  memberList: {
    paddingHorizontal: 12,
    paddingBottom: 14,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  memberItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  memberPhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  memberItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  memberItemRole: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  
  // KYC Styles
  kycContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  kycHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  kycCloseBtn: {
    padding: 4,
  },
  kycContent: {
    flexGrow: 1,
  },
  kycTitleContainer: {
    gap: 4,
  },
  kycTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  kycSubtitle: {
    fontSize: 13,
    color: '#64748B',
  },
  closeButton: {
    padding: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },
  stepContainer: {
    padding: 24,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  stepDesc: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  scanFrame: {
    height: 240,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    marginBottom: 40,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  scanPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  corner: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderColor: '#2563EB',
  },
  primaryButton: {
    borderRadius: 12,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonInner: {
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  permissionContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  permissionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  permissionDesc: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  cameraView: {
    width: '100%',
    height: '100%',
  },
  scanOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  scannedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(37, 99, 235, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  scannedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  faceOutline: {
    width: 200,
    height: 260,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderStyle: 'dashed',
    backgroundColor: 'transparent',
  },
  formContainer: {
    gap: 20,
    marginBottom: 32,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  inputField: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1E293B',
  },
  faceScanFrame: {
    height: 400,
    marginBottom: 40,
    borderRadius: 12,
    overflow: 'hidden',
  },
  faceOverlayContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  successContent: {
    alignItems: 'center',
    maxWidth: 400,
    width: '100%',
  },
  processingIconContainer: {
    marginBottom: 32,
  },
  successIconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
    textAlign: 'center',
  },
  successDesc: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  successButton: {
    borderRadius: 12,
    paddingHorizontal: 32,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  successButtonInner: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
