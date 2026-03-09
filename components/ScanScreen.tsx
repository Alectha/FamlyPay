import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import {
    AlertCircle,
    ArrowDownLeft,
    ArrowUpRight,
    CheckCircle,
    ChevronLeft,
    Download,
    Flashlight,
    Image as ImageIcon,
    Info,
    QrCode,
    Share2,
    Sparkles,
    X
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    ToastAndroid,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

interface RecentScan {
  id: string;
  type: string;
  name: string;
  time: string;
  amount?: string;
  status?: string;
  date?: string;
}

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [flashOn, setFlashOn] = useState(false);
  const [scanType, setScanType] = useState<'payment' | 'receive'>('payment');
  const [scanned, setScanned] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<RecentScan | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Toast notification helper
  const showToast = (message: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('Info', message);
    }
  };

  // Data Dummy
  const recentScans: RecentScan[] = [
    { id: '1', type: 'payment', name: 'Toko Sejahtera', time: '2 jam lalu', amount: 'Rp 125.000', status: 'Berhasil', date: '12 Feb 2026, 14:30' },
    { id: '2', type: 'receive', name: 'Ahmad Rizki', time: 'Kemarin', amount: 'Rp 50.000', status: 'Berhasil', date: '11 Feb 2026, 09:15' },
    { id: '3', type: 'payment', name: 'Indomaret', time: '2 hari lalu', amount: 'Rp 35.500', status: 'Berhasil', date: '10 Feb 2026, 19:45' },
  ];

  const handleDownloadQR = () => {
    showToast('QR Code berhasil disimpan ke galeri');
  };

  const handleShareQR = () => {
    showToast('Berbagi QR Code');
  };

  const handleViewHistory = (item: RecentScan) => {
    setSelectedHistory(item);
    setShowDetailModal(true);
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <View style={styles.permissionCard}>
            <AlertCircle size={48} color="#2563EB" style={{ marginBottom: 16 }} />
            <Text style={styles.permissionTitle}>Akses Kamera Diperlukan</Text>
            <Text style={styles.permissionDesc}>
                FamlyPay membutuhkan akses kamera untuk memindai QR Code pembayaran.
            </Text>
            <TouchableOpacity style={styles.btnPrimary} onPress={requestPermission}>
                <Text style={styles.btnTextPrimary}>Izinkan Kamera</Text>
            </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    setScanned(true);
    Alert.alert(
        "QR Code Terdeteksi",
        `Data: ${data}`,
        [{ text: "Scan Lagi", onPress: () => setScanned(false) }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Detail Modal */}
      <Modal
        visible={showDetailModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowDetailModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Detail Transaksi</Text>
              <TouchableOpacity onPress={() => setShowDetailModal(false)} activeOpacity={0.7}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            {selectedHistory && (
              <View style={styles.modalBody}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Tipe</Text>
                  <View style={[styles.statusBadge, { backgroundColor: selectedHistory.type === 'payment' ? '#FEF2F2' : '#F0FDF4' }]}>
                    <Text style={[styles.statusText, { color: selectedHistory.type === 'payment' ? '#EF4444' : '#16A34A' }]}>
                      {selectedHistory.type === 'payment' ? 'Pembayaran' : 'Penerimaan'}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Nama</Text>
                  <Text style={styles.detailValue}>{selectedHistory.name}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Jumlah</Text>
                  <Text style={[styles.detailValue, styles.detailAmount, { color: selectedHistory.type === 'payment' ? '#EF4444' : '#16A34A' }]}>
                    {selectedHistory.type === 'payment' ? '-' : '+'} {selectedHistory.amount}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Waktu</Text>
                  <Text style={styles.detailValue}>{selectedHistory.date}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Status</Text>
                  <View style={styles.successBadge}>
                    <CheckCircle size={14} color="#16A34A" />
                    <Text style={styles.successText}>{selectedHistory.status}</Text>
                  </View>
                </View>
              </View>
            )}

            <TouchableOpacity 
              style={styles.modalCloseBtn}
              onPress={() => setShowDetailModal(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.modalCloseBtnText}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan {scanType === 'payment' ? 'Bayar' : 'Terima'}</Text>
        <TouchableOpacity style={styles.helpButton} activeOpacity={0.7} onPress={() => showToast('Bantuan Scan QR')}>
           <Info size={20} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <View style={styles.tabBg}>
            <TouchableOpacity 
                style={[styles.tabItem, scanType === 'payment' && styles.tabItemActive]}
                onPress={() => setScanType('payment')}
                activeOpacity={0.7}>
                <Text style={[styles.tabText, scanType === 'payment' && styles.tabTextActive]}>Bayar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                style={[styles.tabItem, scanType === 'receive' && styles.tabItemActive]}
                onPress={() => setScanType('receive')}
                activeOpacity={0.7}>
                <Text style={[styles.tabText, scanType === 'receive' && styles.tabTextActive]}>Terima</Text>
            </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {scanType === 'payment' ? (
            <View style={styles.cameraWrapper}>
                <View style={styles.cameraFrame}>
                    <CameraView
                        style={styles.camera}
                        facing="back"
                        enableTorch={flashOn}
                        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                        barcodeScannerSettings={{
                            barcodeTypes: ["qr"],
                        }}
                    >
                        <View style={styles.scanOverlay}>
                            <View style={[styles.corner, styles.tl]} />
                            <View style={[styles.corner, styles.tr]} />
                            <View style={[styles.corner, styles.bl]} />
                            <View style={[styles.corner, styles.br]} />
                        </View>
                    </CameraView>
                    
                    {scanned && (
                        <View style={styles.scannedOverlay}>
                           <CheckCircle size={40} color="#fff" />
                           <Text style={styles.scannedText}>Berhasil Terbaca</Text>
                        </View>
                    )}
                </View>

                {/* Controls */}
                <View style={styles.controlParams}>
                    <TouchableOpacity 
                        style={[styles.paramBtn, flashOn && styles.paramBtnActive]} 
                        onPress={() => {
                          setFlashOn(!flashOn);
                          showToast(flashOn ? 'Flash dimatikan' : 'Flash dinyalakan');
                        }}
                        activeOpacity={0.7}>
                        <Flashlight size={20} color={flashOn ? "#FFF" : "#475569"} />
                        <Text style={[styles.paramLabel, flashOn && { color: "#FFF" }]}>Flash</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.paramBtn}
                      onPress={() => showToast('Pilih dari galeri')}
                      activeOpacity={0.7}>
                        <ImageIcon size={20} color="#475569" />
                        <Text style={styles.paramLabel}>Galeri</Text>
                    </TouchableOpacity>
                </View>
                
                {/* Hint Card */}
                <View style={styles.hintCard}>
                  <Sparkles size={16} color="#F59E0B" />
                  <Text style={styles.hintText}>Arahkan kamera ke QR Code Merchant atau Teman</Text>
                </View>
            </View>
        ) : (
            <View>
             <LinearGradient colors={['#2563EB', '#3B82F6']} style={styles.myQrCard}>
                <View style={styles.qrHeader}>
                    <Text style={styles.qrLabel}>QR Code Saya</Text>
                    <View style={styles.userBadge}>
                        <Text style={styles.userBadgeText}>Budi (Ayah)</Text>
                    </View>
                </View>
                <View style={styles.qrBox}>
                    <QrCode size={160} color="#000" />
                </View>
                <View style={styles.qrFooter}>
                    <Text style={styles.qrInstruction}>Tunjukkan QR ini ke kasir atau teman untuk menerima saldo FamlyPay</Text>
                </View>
             </LinearGradient>

             {/* QR Actions */}
             <View style={styles.qrActions}>
                <TouchableOpacity 
                  style={styles.qrActionBtn}
                  onPress={handleDownloadQR}
                  activeOpacity={0.7}>
                  <Download size={20} color="#2563EB" />
                  <Text style={styles.qrActionText}>Simpan</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.qrActionBtn}
                  onPress={handleShareQR}
                  activeOpacity={0.7}>
                  <Share2 size={20} color="#2563EB" />
                  <Text style={styles.qrActionText}>Bagikan</Text>
                </TouchableOpacity>
             </View>

             {/* Info Card */}
             <View style={styles.infoCard}>
                <View style={styles.infoIconContainer}>
                  <Sparkles size={18} color="#F59E0B" />
                </View>
                <Text style={styles.infoText}>
                  <Text style={styles.infoTextBold}>Tips: </Text>
                  QR Code kamu bisa di-scan untuk menerima transfer dari anggota keluarga atau merchant
                </Text>
             </View>
            </View>
        )}
      </View>

      {/* Recent History */}
      <View style={styles.recentSection}>
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Riwayat Terakhir</Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => showToast('Lihat semua riwayat')}>
                <Text style={styles.seeAllText}>Lihat Semua</Text>
            </TouchableOpacity>
        </View>
        
        {recentScans.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.historyItem}
              onPress={() => handleViewHistory(item)}
              activeOpacity={0.7}>
                <View style={[
                    styles.historyIcon, 
                    { backgroundColor: item.type === 'payment' ? '#FEF2F2' : '#F0FDF4' }
                ]}>
                    {item.type === 'payment' ? 
                        <ArrowUpRight size={20} color="#EF4444" /> : 
                        <ArrowDownLeft size={20} color="#16A34A" />
                    }
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.historyName}>{item.name}</Text>
                    <Text style={styles.historyTime}>{item.time}</Text>
                </View>
                <Text style={[
                    styles.historyAmount,
                    { color: item.type === 'payment' ? '#EF4444' : '#16A34A' }
                ]}>
                    {item.type === 'payment' ? '-' : '+'} {item.amount}
                </Text>
            </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  centerContent: { justifyContent: 'center', alignItems: 'center', padding: 24, flex: 1 },
  permissionCard: { alignItems: 'center', backgroundColor: '#fff', padding: 24, borderRadius: 20, width: '100%', elevation: 2 },
  permissionTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 8 },
  permissionDesc: { fontSize: 14, color: '#64748B', textAlign: 'center', marginBottom: 24, lineHeight: 20 },
  btnPrimary: { backgroundColor: '#2563EB', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 12 },
  btnTextPrimary: { color: '#fff', fontWeight: '600', fontSize: 14 },
  
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#1E293B' },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#F1F5F9' },
  helpButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  
  tabContainer: { paddingHorizontal: 20, marginBottom: 24 },
  tabBg: { flexDirection: 'row', backgroundColor: '#E2E8F0', borderRadius: 12, padding: 4 },
  tabItem: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabItemActive: { backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  tabText: { fontWeight: '500', color: '#64748B' },
  tabTextActive: { fontWeight: '600', color: '#0F172A' },
  
  content: { paddingHorizontal: 20, marginBottom: 32 },
  
  cameraWrapper: { alignItems: 'center' },
  cameraFrame: { width: width - 40, height: width - 40, borderRadius: 24, overflow: 'hidden', backgroundColor: '#000', marginBottom: 20, position: 'relative' },
  camera: { flex: 1, width: '100%', height: '100%' },
  scanOverlay: { flex: 1, margin: 20, position: 'relative' },
  corner: { position: 'absolute', width: 30, height: 30, borderColor: '#FACC15', borderWidth: 4, borderRadius: 4 },
  tl: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  tr: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bl: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  br: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  
  scannedOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  scannedText: { color: '#fff', fontWeight: '600', marginTop: 10 },
  
  controlParams: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  paramBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#F1F5F9' },
  paramBtnActive: { backgroundColor: '#F59E0B' },
  paramLabel: { fontSize: 13, fontWeight: '500', color: '#475569' },
  
  hintCard: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FEF3C7', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, marginTop: 4 },
  hintText: { fontSize: 13, color: '#92400E', flex: 1, lineHeight: 18 },
  
  myQrCard: { borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 20, shadowColor: '#2563EB', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 6 },
  qrHeader: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: 24 },
  qrLabel: { fontSize: 16, fontWeight: '700', color: '#fff' },
  userBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 },
  userBadgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  qrBox: { width: 200, height: 200, backgroundColor: '#fff', borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 24, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)' },
  qrFooter: { alignItems: 'center' },
  qrInstruction: { color: '#DBEAFE', textAlign: 'center', fontSize: 13, lineHeight: 20 },
  
  qrActions: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  qrActionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#EFF6FF', paddingVertical: 14, borderRadius: 16, borderWidth: 1, borderColor: '#BFDBFE' },
  qrActionText: { fontSize: 14, fontWeight: '600', color: '#2563EB' },
  
  infoCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: '#FFFBEB', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#FEF3C7' },
  infoIconContainer: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#FEF3C7', alignItems: 'center', justifyContent: 'center' },
  infoText: { flex: 1, fontSize: 13, color: '#92400E', lineHeight: 20 },
  infoTextBold: { fontWeight: '700', color: '#78350F' },
  
  recentSection: { paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
  seeAllText: { fontSize: 13, fontWeight: '600', color: '#2563EB' },
  
  historyItem: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  historyIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  historyName: { fontSize: 14, fontWeight: '600', color: '#1E293B', marginBottom: 2 },
  historyTime: { fontSize: 12, color: '#94A3B8' },
  historyAmount: { fontSize: 14, fontWeight: '700' },
  
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
  modalBody: { marginBottom: 24 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F8FAFC' },
  detailLabel: { fontSize: 14, color: '#64748B', fontWeight: '500' },
  detailValue: { fontSize: 14, color: '#1E293B', fontWeight: '600' },
  detailAmount: { fontSize: 16, fontWeight: '700' },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 12, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: '600' },
  successBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#F0FDF4', paddingVertical: 4, paddingHorizontal: 12, borderRadius: 12 },
  successText: { fontSize: 12, fontWeight: '600', color: '#16A34A' },
  modalCloseBtn: { backgroundColor: '#2563EB', paddingVertical: 14, borderRadius: 16, alignItems: 'center' },
  modalCloseBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' }
});
