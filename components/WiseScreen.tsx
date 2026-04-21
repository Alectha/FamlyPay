import { usePocket } from '@/contexts/PocketContext';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
    AlertTriangle,
    ArrowDownCircle,
    Bell,
    Calendar,
    CheckCircle,
    Clock,
    Droplets,
    Eye,
    EyeOff,
    LightbulbIcon,
    PieChart,
    Plus,
    RefreshCw,
    TrendingUp,
    Wallet,
    X,
    XCircle,
    Zap
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    ToastAndroid,
    TouchableOpacity,
    View
} from 'react-native';
import { useBalanceVisibility } from '../contexts/BalanceVisibilityContext';

export default function WiseScreen() {
  const { showBalance, toggleBalance } = useBalanceVisibility();
  const { customPockets, updatePocket, deletePocket, hasPocketName } = usePocket();
  const [activeTab, setActiveTab] = useState<'all' | 'auto' | 'forMe'>('all');
  const [selectedPocket, setSelectedPocket] = useState<any>(null);
  const [showPocketDetail, setShowPocketDetail] = useState(false);
  const [showEditPocketModal, setShowEditPocketModal] = useState(false);
  const [editPocketName, setEditPocketName] = useState('');
  const [selectedApproval, setSelectedApproval] = useState<any>(null);
  const [showApprovalDetail, setShowApprovalDetail] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showRejectReason, setShowRejectReason] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [currentUserId] = useState('user1'); // ID user yang sedang login (hardcoded untuk demo)
  const [showWithdrawRequest, setShowWithdrawRequest] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawReason, setWithdrawReason] = useState('');
  
  // Data Dummy
  const baseWisePockets = [
    { id: 1, name: 'Saku Adik', owner: 'Raka', balance: 150000, color: '#FEF9C3', textColor: '#A16207', iconBg: '#FACC15', autoBilling: false, forMe: false, createdBy: 'Ibu', contributors: [{ name: 'Ibu', amount: 150000, avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka' }] },
    { id: 2, name: 'Belanja Ibu', owner: 'Ibu', balance: 2400000, color: '#DCFCE7', textColor: '#15803D', iconBg: '#4ADE80', autoBilling: false, forMe: false, createdBy: 'Ayah', contributors: [{ name: 'Ayah', amount: 1500000, avatar: require('@/assets/images/ayah.jpeg') }, { name: 'Ibu', amount: 900000, avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka' }] },
    { id: 3, name: 'Tagihan Listrik', owner: 'PLN', balance: 500000, color: '#DBEAFE', textColor: '#1D4ED8', iconBg: '#3B82F6', autoBilling: true, billingDate: 'Setiap tanggal 1', nextBilling: '1 Feb 2026', forMe: false, createdBy: 'Ayah', contributors: [{ name: 'Ayah', amount: 500000, avatar: require('@/assets/images/ayah.jpeg') }] },
    { id: 4, name: 'Tagihan Air', owner: 'PDAM', balance: 250000, color: '#CFFAFE', textColor: '#0E7490', iconBg: '#06B6D4', autoBilling: true, billingDate: 'Setiap tanggal 5', nextBilling: '5 Feb 2026', forMe: false, createdBy: 'Ibu', contributors: [{ name: 'Ibu', amount: 250000, avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka' }] },
    { id: 5, name: 'Darurat', owner: 'Ayah', balance: 5000000, color: '#FEE2E2', textColor: '#B91C1C', iconBg: '#F87171', autoBilling: false, forMe: false, createdBy: 'Ayah', contributors: [{ name: 'Ayah', amount: 3000000, avatar: require('@/assets/images/ayah.jpeg') }, { name: 'Raka', amount: 2000000, avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka' }] },
    { id: 6, name: 'Tabungan dari Raka', owner: 'Raka', balance: 800000, color: '#E0E7FF', textColor: '#4338CA', iconBg: '#818CF8', autoBilling: false, forMe: true, withdrawDate: '15 Feb 2026', givenBy: 'Raka (Anak Pertama)', createdBy: 'Raka', contributors: [{ name: 'Raka', amount: 800000, avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka' }] },
  ];

  const wisePockets = [...customPockets, ...baseWisePockets];

  // Filter pockets based on active tab
  const filteredPockets = wisePockets.filter(pocket => {
    if (activeTab === 'auto') return pocket.autoBilling;
    if (activeTab === 'forMe') return pocket.forMe;
    return true; // 'all'
  });

  const totalAllocated = wisePockets.reduce((acc, curr) => acc + curr.balance, 0);
  const autoCount = wisePockets.filter(p => p.autoBilling).length;
  const forMeCount = wisePockets.filter(p => p.forMe).length;

  const pendingApprovals = [
    { 
      id: 1, 
      reqBy: 'Raka', 
      reqById: 'user3',
      avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka',
      amount: 50000, 
      desc: 'Beli Buku Paket', 
      pocketName: 'Tabungan dari Raka',
      withdrawDate: '15 Feb 2026',
      time: '10 Menit lalu',
      createdAt: new Date('2026-02-12T08:00:00'), // untuk hitung expiry 3 hari
      expiresAt: new Date('2026-02-15T08:00:00'), // 3 hari dari created
      familyVotes: [
        { userId: 'user1', name: 'Ayah', status: 'approved', reason: null, votedAt: '2026-02-12T09:00:00' },
        { userId: 'user2', name: 'Ibu', status: 'pending', reason: null, votedAt: null },
        { userId: 'user3', name: 'Raka', status: 'pending', reason: null, votedAt: null },
      ],
      approvedCount: 1, 
      totalRequired: 3,
    },
    { 
      id: 2, 
      reqBy: 'Ibu', 
      reqById: 'user2',
      avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka',
      amount: 250000, 
      desc: 'Tambahan Belanja', 
      pocketName: 'Belanja Ibu',
      withdrawDate: '20 Feb 2026',
      time: '1 Jam lalu',
      createdAt: new Date('2026-02-12T06:00:00'),
      expiresAt: new Date('2026-02-15T06:00:00'),
      familyVotes: [
        { userId: 'user1', name: 'Ayah', status: 'pending', reason: null, votedAt: null },
        { userId: 'user2', name: 'Ibu', status: 'pending', reason: null, votedAt: null },
        { userId: 'user3', name: 'Raka', status: 'rejected', reason: 'Budget untuk bulan ini sudah tidak cukup', votedAt: '2026-02-12T07:00:00' },
      ],
      approvedCount: 0, 
      totalRequired: 3,
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
  };

  const handlePocketClick = (pocket: any) => {
    setSelectedPocket(pocket);
    setShowPocketDetail(true);
  };

  const isCustomPocket = Boolean(selectedPocket?.id?.toString().startsWith('custom-'));

  const openEditPocketModal = () => {
    if (!selectedPocket) {
      return;
    }
    setEditPocketName(selectedPocket.name);
    setShowEditPocketModal(true);
  };

  const handleSavePocketName = async () => {
    if (!selectedPocket) {
      return;
    }

    const nextName = editPocketName.trim();
    if (!nextName) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('Nama pocket tidak boleh kosong', ToastAndroid.SHORT);
      } else {
        Alert.alert('Gagal', 'Nama pocket tidak boleh kosong');
      }
      return;
    }

    if (hasPocketName(nextName, selectedPocket.id)) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('Nama pocket sudah digunakan', ToastAndroid.SHORT);
      } else {
        Alert.alert('Gagal', 'Nama pocket sudah digunakan');
      }
      return;
    }

    await updatePocket(selectedPocket.id, { name: nextName });
    setSelectedPocket((prev: any) => (prev ? { ...prev, name: nextName } : prev));
    setShowEditPocketModal(false);

    if (Platform.OS === 'android') {
      ToastAndroid.show('Nama pocket berhasil diubah', ToastAndroid.SHORT);
    } else {
      Alert.alert('Berhasil', 'Nama pocket berhasil diubah');
    }
  };

  const handleDeletePocket = () => {
    if (!selectedPocket) {
      return;
    }

    Alert.alert(
      'Hapus Pocket?',
      `Pocket ${selectedPocket.name} akan dihapus permanen.`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            await deletePocket(selectedPocket.id);
            setShowPocketDetail(false);
            setSelectedPocket(null);
          },
        },
      ]
    );
  };

  const handleApprovalClick = (approval: any) => {
    setSelectedApproval(approval);
    setShowApprovalDetail(true);
  };

  const getCurrentUserVote = () => {
    if (!selectedApproval) return null;
    return selectedApproval.familyVotes.find((vote: any) => vote.userId === currentUserId);
  };

  const getTimeRemaining = (expiresAt: Date) => {
    const now = new Date();
    const diff = expiresAt.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    
    if (days > 0) {
      return `${days} hari ${remainingHours} jam lagi`;
    }
    return `${hours} jam lagi`;
  };

  const handleApprove = () => {
    // Logic untuk approve - update vote status
    console.log('Approved by user:', currentUserId);
    // Di implementasi real, kirim ke backend/update state
    setShowApprovalDetail(false);
  };

  const handleRejectClick = () => {
    // Show rejection reason modal
    setShowRejectReason(true);
  };

  const handleRejectConfirm = () => {
    if (!rejectReason.trim()) {
      // Validation: reason is required
      return;
    }
    // Logic untuk reject dengan alasan
    console.log('Rejected by user:', currentUserId, 'Reason:', rejectReason);
    // Di implementasi real, kirim ke backend/update state
    setRejectReason('');
    setShowRejectReason(false);
    setShowApprovalDetail(false);
  };

  const handleWithdrawRequest = () => {
    if (!withdrawAmount.trim() || !withdrawReason.trim()) {
      // Validation: both fields are required
      if (Platform.OS === 'android') {
        ToastAndroid.show('Jumlah dan alasan harus diisi', ToastAndroid.SHORT);
      }
      return;
    }

    const amount = parseFloat(withdrawAmount.replace(/[^0-9]/g, ''));
    if (!selectedPocket || amount <= 0 || amount > selectedPocket.balance) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('Jumlah tidak valid', ToastAndroid.SHORT);
      }
      return;
    }

    // Logic untuk create withdrawal request
    console.log('Withdrawal request:', {
      pocketId: selectedPocket.id,
      pocketName: selectedPocket.name,
      amount: amount,
      reason: withdrawReason,
      requestBy: currentUserId,
      createdAt: new Date(),
    });

    // Show success message
    if (Platform.OS === 'android') {
      ToastAndroid.show('Permintaan pencairan berhasil diajukan', ToastAndroid.LONG);
    }

    // Reset form and close modals
    setWithdrawAmount('');
    setWithdrawReason('');
    setShowWithdrawRequest(false);
    setShowPocketDetail(false);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Background Decor */}
      <View style={[styles.headerBg, { backgroundColor: '#FEFCE8' }]} />

      {/* --- CONTENT SCROLL --- */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        
        {/* HEADER TOP */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Mode Pengawasan</Text>
            <Text style={styles.userName}>FamWise</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn} onPress={() => router.push('/notifications')}>
            <Bell size={20} color="#475569" />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.contentContainer}>
           
           {/* Total Allocated Card */}
           <LinearGradient
              colors={['#F59E0B', '#EAB308']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.wiseCard}
           >
              {/* Decor Circles */}
              <View style={[styles.decorCircle, { top: -40, right: -40, opacity: 0.15 }]} />
              <View style={[styles.decorCircle, { bottom: -20, left: -20, width: 80, height: 80, backgroundColor: '#FEF08A', opacity: 0.25 }]} />
              
              <View style={styles.cardHeader}>
                <View>
                  <View style={styles.labelContainer}>
                    <Wallet size={12} color="#FEF9C3" />
                    <Text style={styles.wiseCardLabel}>Total Dana Terlokasi</Text>
                  </View>
                  <Text style={styles.wiseCardAmount}>{showBalance ? formatCurrency(totalAllocated) : 'Rp ••••••••'}</Text>
                </View>
                <TouchableOpacity style={styles.wiseBadgeIcon} onPress={toggleBalance}>
                  {showBalance ? <Eye size={18} color="#fff" /> : <EyeOff size={18} color="#fff" />}
                </TouchableOpacity>
              </View>
              
              <View style={styles.wiseBtnRow}>
                 <TouchableOpacity 
                   style={styles.wiseBtnPrimary} 
                   onPress={() => router.push('/add-pocket')}
                   activeOpacity={0.7}
                 >
                    <Plus size={16} color="#fff" />
                    <Text style={styles.wiseBtnTextPri}>Buat Pocket</Text>
                 </TouchableOpacity>
                 <TouchableOpacity 
                   style={styles.wiseBtnSecondary}
                   onPress={() => setShowAnalysis(true)}
                   activeOpacity={0.7}
                 >
                    <TrendingUp size={16} color="#854D0E" />
                    <Text style={styles.wiseBtnTextSec}>Analisis</Text>
                 </TouchableOpacity>
              </View>
           </LinearGradient>

           {/* Approvals */}
           <View style={styles.sectionHeader}>
             <View style={styles.sectionTitleContainer}>
               <Text style={styles.sectionTitle}>Permintaan Persetujuan</Text>
               <View style={styles.badge}>
                  <Text style={styles.badgeText}>{pendingApprovals.length}</Text>
               </View>
             </View>
           </View>

           <View style={{ gap: 10 }}>
              {pendingApprovals.map((req) => (
                 <TouchableOpacity 
                   key={req.id} 
                   style={styles.reqCard}
                   onPress={() => handleApprovalClick(req)}
                   activeOpacity={0.7}
                 >
                    <View style={styles.reqMainRow}>
                       <Image 
                         source={typeof req.avatar === 'string' ? { uri: req.avatar } : req.avatar}
                         style={styles.reqAvatar}
                       />
                       <View style={styles.reqContent}>
                          <View style={styles.reqTopLine}>
                             <Text style={styles.reqName}>{req.reqBy}</Text>
                             <Text style={styles.reqAmount}>{formatCurrency(req.amount)}</Text>
                          </View>
                          <Text style={styles.reqDesc}>{req.desc}</Text>
                          <View style={styles.reqBottomLine}>
                             <Text style={styles.reqTime}>{req.time}</Text>
                             <View style={styles.reqStatusBadge}>
                                <Text style={styles.reqStatusText}>{req.approvedCount}/{req.totalRequired} setuju</Text>
                             </View>
                          </View>
                       </View>
                    </View>
                 </TouchableOpacity>
              ))}
           </View>

           {/* Tab Filter */}
           <View style={styles.tabContainer}>
             <TouchableOpacity 
               style={[styles.tabBtn, activeTab === 'all' && styles.tabBtnActive]}
               onPress={() => setActiveTab('all')}
             >
               <Text style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>Semua</Text>
               <View style={[styles.tabBadge, activeTab === 'all' && styles.tabBadgeActive]}>
                 <Text style={[styles.tabBadgeText, activeTab === 'all' && styles.tabBadgeTextActive]}>{wisePockets.length}</Text>
               </View>
             </TouchableOpacity>
             
             <TouchableOpacity 
               style={[styles.tabBtn, activeTab === 'auto' && styles.tabBtnActive]}
               onPress={() => setActiveTab('auto')}
             >
               <Text style={[styles.tabText, activeTab === 'auto' && styles.tabTextActive]}>Auto</Text>
               <View style={[styles.tabBadge, activeTab === 'auto' && styles.tabBadgeActive]}>
                 <Text style={[styles.tabBadgeText, activeTab === 'auto' && styles.tabBadgeTextActive]}>{autoCount}</Text>
               </View>
             </TouchableOpacity>
             
             <TouchableOpacity 
               style={[styles.tabBtn, activeTab === 'forMe' && styles.tabBtnActive]}
               onPress={() => setActiveTab('forMe')}
             >
               <Text style={[styles.tabText, activeTab === 'forMe' && styles.tabTextActive]}>Untuk Saya</Text>
               <View style={[styles.tabBadge, activeTab === 'forMe' && styles.tabBadgeActive]}>
                 <Text style={[styles.tabBadgeText, activeTab === 'forMe' && styles.tabBadgeTextActive]}>{forMeCount}</Text>
               </View>
             </TouchableOpacity>
           </View>

           {/* Pockets Grid */}
           <Text style={[styles.sectionTitle, { marginTop: 24, marginBottom: 12 }]}>Pocket Keluarga</Text>
           <View style={styles.pocketGrid}>
              {filteredPockets.map((pocket) => {
                 const isElectric = pocket.name.toLowerCase().includes('listrik');
                 const isWater = pocket.name.toLowerCase().includes('air');
                 return (
                 <TouchableOpacity 
                   key={pocket.id} 
                   style={styles.pocketCard}
                   onPress={() => handlePocketClick(pocket)}
                   activeOpacity={0.7}
                 >
                    <View style={styles.pocketHeader}>
                       <View style={[styles.pocketIcon, { backgroundColor: pocket.iconBg }]}>
                            {isElectric ? (
                                <Zap size={20} color="#fff" />
                            ) : isWater ? (
                                <Droplets size={20} color="#fff" />
                            ) : (
                                <Text style={styles.pocketInit}>{pocket.owner[0]}</Text>
                            )}
                       </View>
                       {pocket.autoBilling && (
                         <View style={styles.autoChipBadge}>
                           <RefreshCw size={10} color="#10B981" />
                           <Text style={styles.autoChipText}>Auto</Text>
                         </View>
                       )}
                    </View>
                    <Text style={styles.pocketName}>{pocket.name}</Text>
                    <Text style={styles.pocketBal}>{showBalance ? formatCurrency(pocket.balance) : 'Rp ••••••'}</Text>
                    {pocket.autoBilling && (
                      <View style={styles.billingInfoContainer}>
                        <View style={styles.billingInfo}>
                          <Clock size={11} color="#10B981" />
                          <Text style={styles.billingText}>{pocket.billingDate}</Text>
                        </View>
                        <View style={styles.nextBillingBadge}>
                          <Text style={styles.nextBillingText}>Berikutnya: {pocket.nextBilling}</Text>
                        </View>
                      </View>
                    )}
                 </TouchableOpacity>
                 );
              })}
              
              {/* Add Pocket Button */}
              <TouchableOpacity style={styles.addPocketBtn} onPress={() => router.push('/add-pocket')}>
                 <View style={styles.addPocketIcon}>
                    <Plus size={20} color="#94A3B8" />
                 </View>
                 <Text style={styles.addPocketText}>Tambah Pocket</Text>
              </TouchableOpacity>
           </View>
        </View>
        
        {/* Padding Bottom for Nav Bar */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Rejection Reason Modal */}
      <Modal
        visible={showRejectReason}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowRejectReason(false)}
      >
        <View style={styles.centeredModalOverlay}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.rejectReasonContainer}
          >
            <View style={styles.rejectReasonCard}>
              {/* Header */}
              <View style={styles.rejectReasonHeader}>
                <AlertTriangle size={24} color="#F59E0B" />
                <Text style={styles.rejectReasonTitle}>Alasan Penolakan</Text>
              </View>

              {/* Message */}
              <Text style={styles.rejectReasonMessage}>
                Mohon berikan alasan mengapa Anda tidak menyetujui permintaan ini:
              </Text>

              {/* Input */}
              <TextInput
                style={styles.rejectReasonInput}
                placeholder="Contoh: Budget untuk bulan ini sudah tidak cukup"
                placeholderTextColor="#94A3B8"
                value={rejectReason}
                onChangeText={setRejectReason}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />

              {/* Action Buttons */}
              <View style={styles.rejectReasonActions}>
                <TouchableOpacity 
                  style={styles.rejectCancelBtn}
                  onPress={() => {
                    setRejectReason('');
                    setShowRejectReason(false);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={styles.rejectCancelBtnText}>Batal</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    styles.rejectConfirmBtn,
                    !rejectReason.trim() && styles.rejectConfirmBtnDisabled
                  ]}
                  onPress={handleRejectConfirm}
                  activeOpacity={0.8}
                  disabled={!rejectReason.trim()}
                >
                  <Text style={styles.rejectConfirmBtnText}>Kirim Penolakan</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      {/* Withdrawal Request Modal */}
      <Modal
        visible={showWithdrawRequest}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowWithdrawRequest(false)}
      >
        <View style={styles.centeredModalOverlay}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.withdrawRequestContainer}
          >
            <View style={styles.withdrawRequestCard}>
              {/* Header */}
              <View style={styles.withdrawRequestHeader}>
                <ArrowDownCircle size={24} color="#10B981" />
                <Text style={styles.withdrawRequestTitle}>Ajukan Pencairan Dana</Text>
              </View>

              {selectedPocket && (
                <>
                  {/* Pocket Info */}
                  <View style={styles.withdrawPocketInfo}>
                    <Text style={styles.withdrawPocketLabel}>Dari Pocket</Text>
                    <Text style={styles.withdrawPocketName}>{selectedPocket.name}</Text>
                    <Text style={styles.withdrawPocketBalance}>
                      Saldo: {formatCurrency(selectedPocket.balance)}
                    </Text>
                  </View>

                  {/* Amount Input */}
                  <View style={styles.withdrawInputGroup}>
                    <Text style={styles.withdrawInputLabel}>Jumlah yang Diminta</Text>
                    <View style={styles.amountInputContainer}>
                      <Text style={styles.currencyPrefix}>Rp</Text>
                      <TextInput
                        style={styles.withdrawAmountInput}
                        placeholder="0"
                        placeholderTextColor="#94A3B8"
                        value={withdrawAmount}
                        onChangeText={(text) => {
                          // Format number input
                          const numeric = text.replace(/[^0-9]/g, '');
                          setWithdrawAmount(numeric ? parseInt(numeric).toLocaleString('id-ID') : '');
                        }}
                        keyboardType="number-pad"
                      />
                    </View>
                    <Text style={styles.withdrawInputHint}>
                      Maksimal: {formatCurrency(selectedPocket.balance)}
                    </Text>
                  </View>

                  {/* Reason Input */}
                  <View style={styles.withdrawInputGroup}>
                    <Text style={styles.withdrawInputLabel}>Alasan Pencairan</Text>
                    <TextInput
                      style={styles.withdrawReasonInput}
                      placeholder="Contoh: Perlu dana untuk keperluan mendesak"
                      placeholderTextColor="#94A3B8"
                      value={withdrawReason}
                      onChangeText={setWithdrawReason}
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                    />
                  </View>

                  {/* Info Note */}
                  <View style={styles.withdrawInfoNote}>
                    <AlertTriangle size={16} color="#F59E0B" />
                    <Text style={styles.withdrawInfoText}>
                      Permintaan ini memerlukan persetujuan dari semua anggota keluarga
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.withdrawRequestActions}>
                    <TouchableOpacity 
                      style={styles.withdrawCancelBtn}
                      onPress={() => {
                        setWithdrawAmount('');
                        setWithdrawReason('');
                        setShowWithdrawRequest(false);
                      }}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.withdrawCancelBtnText}>Batal</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[
                        styles.withdrawSubmitBtn,
                        (!withdrawAmount.trim() || !withdrawReason.trim()) && styles.withdrawSubmitBtnDisabled
                      ]}
                      onPress={handleWithdrawRequest}
                      activeOpacity={0.8}
                      disabled={!withdrawAmount.trim() || !withdrawReason.trim()}
                    >
                      <Text style={styles.withdrawSubmitBtnText}>Ajukan Permintaan</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      {/* Analysis Modal */}
      <Modal
        visible={showAnalysis}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAnalysis(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.analysisContainer}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <View style={styles.analysisHeaderContent}>
                <PieChart size={24} color="#F59E0B" />
                <Text style={styles.modalTitle}>Analisis Alokasi Dana</Text>
              </View>
              <TouchableOpacity onPress={() => setShowAnalysis(false)} activeOpacity={0.7}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView 
              style={styles.analysisContent} 
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 50 }}
            >
              {/* Total Summary */}
              <View style={styles.analysisSummaryCard}>
                <Text style={styles.analysisSummaryLabel}>Total Dana Terlokasi</Text>
                <Text style={styles.analysisSummaryAmount}>{formatCurrency(totalAllocated)}</Text>
                <Text style={styles.analysisSummaryDesc}>Dialokasikan ke {wisePockets.length} pocket keluarga</Text>
              </View>

              {/* Allocation Breakdown */}
              <View style={styles.analysisSection}>
                <Text style={styles.analysisSectionTitle}>Breakdown Alokasi</Text>
                
                {/* Chart Bars */}
                <View style={styles.chartContainer}>
                  {wisePockets.map((pocket, index) => {
                    const percentage = (pocket.balance / totalAllocated) * 100;
                    return (
                      <View key={pocket.id} style={styles.chartBarRow}>
                        <View style={styles.chartLabelContainer}>
                          <View style={[styles.chartDot, { backgroundColor: pocket.iconBg }]} />
                          <Text style={styles.chartLabel}>{pocket.name}</Text>
                        </View>
                        <View style={styles.chartBarContainer}>
                          <View 
                            style={[
                              styles.chartBar, 
                              { 
                                width: `${percentage}%`, 
                                backgroundColor: pocket.iconBg 
                              }
                            ]} 
                          />
                        </View>
                        <Text style={styles.chartPercentage}>{percentage.toFixed(1)}%</Text>
                      </View>
                    );
                  })}
                </View>
              </View>

              {/* Category Analysis */}
              <View style={styles.analysisSection}>
                <Text style={styles.analysisSectionTitle}>Analisis Kategori</Text>
                
                {/* Auto Billing */}
                <View style={styles.categoryCard}>
                  <View style={styles.categoryHeader}>
                    <View style={[styles.categoryIcon, { backgroundColor: '#DBEAFE' }]}>
                      <RefreshCw size={18} color="#3B82F6" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.categoryTitle}>Tagihan Otomatis</Text>
                      <Text style={styles.categoryDesc}>{autoCount} pocket auto-billing</Text>
                    </View>
                    <Text style={styles.categoryAmount}>
                      {formatCurrency(wisePockets.filter(p => p.autoBilling).reduce((acc, p) => acc + p.balance, 0))}
                    </Text>
                  </View>
                  <View style={styles.categoryProgress}>
                    <View 
                      style={[
                        styles.categoryProgressBar,
                        { 
                          width: `${(wisePockets.filter(p => p.autoBilling).reduce((acc, p) => acc + p.balance, 0) / totalAllocated) * 100}%`,
                          backgroundColor: '#3B82F6'
                        }
                      ]} 
                    />
                  </View>
                </View>

                {/* Personal Savings */}
                <View style={styles.categoryCard}>
                  <View style={styles.categoryHeader}>
                    <View style={[styles.categoryIcon, { backgroundColor: '#FEF3C7' }]}>
                      <Wallet size={18} color="#F59E0B" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.categoryTitle}>Tabungan Pribadi</Text>
                      <Text style={styles.categoryDesc}>{wisePockets.filter(p => !p.autoBilling && !p.name.toLowerCase().includes('darurat')).length} pocket</Text>
                    </View>
                    <Text style={styles.categoryAmount}>
                      {formatCurrency(wisePockets.filter(p => !p.autoBilling && !p.name.toLowerCase().includes('darurat')).reduce((acc, p) => acc + p.balance, 0))}
                    </Text>
                  </View>
                  <View style={styles.categoryProgress}>
                    <View 
                      style={[
                        styles.categoryProgressBar,
                        { 
                          width: `${(wisePockets.filter(p => !p.autoBilling && !p.name.toLowerCase().includes('darurat')).reduce((acc, p) => acc + p.balance, 0) / totalAllocated) * 100}%`,
                          backgroundColor: '#F59E0B'
                        }
                      ]} 
                    />
                  </View>
                </View>

                {/* Emergency Fund */}
                <View style={styles.categoryCard}>
                  <View style={styles.categoryHeader}>
                    <View style={[styles.categoryIcon, { backgroundColor: '#FEE2E2' }]}>
                      <AlertTriangle size={18} color="#EF4444" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.categoryTitle}>Dana Darurat</Text>
                      <Text style={styles.categoryDesc}>{wisePockets.filter(p => p.name.toLowerCase().includes('darurat')).length} pocket</Text>
                    </View>
                    <Text style={styles.categoryAmount}>
                      {formatCurrency(wisePockets.filter(p => p.name.toLowerCase().includes('darurat')).reduce((acc, p) => acc + p.balance, 0))}
                    </Text>
                  </View>
                  <View style={styles.categoryProgress}>
                    <View 
                      style={[
                        styles.categoryProgressBar,
                        { 
                          width: `${(wisePockets.filter(p => p.name.toLowerCase().includes('darurat')).reduce((acc, p) => acc + p.balance, 0) / totalAllocated) * 100}%`,
                          backgroundColor: '#EF4444'
                        }
                      ]} 
                    />
                  </View>
                </View>
              </View>

              {/* Recommendations */}
              <View style={styles.analysisSection}>
                <View style={styles.recommendationHeader}>
                  <LightbulbIcon size={20} color="#F59E0B" />
                  <Text style={styles.analysisSectionTitle}>Rekomendasi & Saran</Text>
                </View>
                
                {/* Recommendation Cards */}
                {wisePockets.filter(p => p.name.toLowerCase().includes('darurat')).reduce((acc, p) => acc + p.balance, 0) < totalAllocated * 0.2 && (
                  <View style={[styles.recommendationCard, { borderLeftColor: '#EF4444' }]}>
                    <View style={styles.recommendationIcon}>
                      <AlertTriangle size={16} color="#EF4444" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.recommendationTitle}>Tingkatkan Dana Darurat</Text>
                      <Text style={styles.recommendationText}>
                        Dana darurat Anda saat ini {((wisePockets.filter(p => p.name.toLowerCase().includes('darurat')).reduce((acc, p) => acc + p.balance, 0) / totalAllocated) * 100).toFixed(1)}% dari total. Idealnya minimal 20-30% untuk keamanan finansial keluarga.
                      </Text>
                    </View>
                  </View>
                )}

                <View style={[styles.recommendationCard, { borderLeftColor: '#10B981' }]}>
                  <View style={styles.recommendationIcon}>
                    <CheckCircle size={16} color="#10B981" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.recommendationTitle}>Otomasi Tagihan Berjalan Baik</Text>
                    <Text style={styles.recommendationText}>
                      {autoCount} tagihan auto-billing sudah aktif. Ini membantu menghindari keterlambatan pembayaran dan denda.
                    </Text>
                  </View>
                </View>

                {wisePockets.filter(p => !p.autoBilling && (p.name.toLowerCase().includes('listrik') || p.name.toLowerCase().includes('air') || p.name.toLowerCase().includes('internet'))).length > 0 && (
                  <View style={[styles.recommendationCard, { borderLeftColor: '#F59E0B' }]}>
                    <View style={styles.recommendationIcon}>
                      <TrendingUp size={16} color="#F59E0B" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.recommendationTitle}>Aktifkan Auto-Billing</Text>
                      <Text style={styles.recommendationText}>
                        Beberapa tagihan rutin belum menggunakan auto-billing. Aktifkan fitur ini untuk pembayaran otomatis setiap bulan.
                      </Text>
                    </View>
                  </View>
                )}

                <View style={[styles.recommendationCard, { borderLeftColor: '#3B82F6' }]}>
                  <View style={styles.recommendationIcon}>
                    <LightbulbIcon size={16} color="#3B82F6" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.recommendationTitle}>Diversifikasi Alokasi Dana</Text>
                    <Text style={styles.recommendationText}>
                      Pertimbangkan untuk membagi dana ke lebih banyak pocket dengan tujuan spesifik (pendidikan, liburan, renovasi) agar lebih terkelola.
                    </Text>
                  </View>
                </View>
              </View>

              {/* Action Button */}
              <TouchableOpacity 
                style={styles.analysisActionBtn}
                onPress={() => {
                  setShowAnalysis(false);
                  router.push('/add-pocket');
                }}
                activeOpacity={0.7}
              >
                <Plus size={18} color="#FFF" />
                <Text style={styles.analysisActionText}>Buat Pocket Baru</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Approval Detail Modal */}
      <Modal
        visible={showApprovalDetail}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowApprovalDetail(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.approvalDetailContainer}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Detail Permintaan</Text>
              <TouchableOpacity onPress={() => setShowApprovalDetail(false)}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            {selectedApproval && (
              <ScrollView 
                style={styles.detailContent} 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              >
                {/* Requester Info */}
                <View style={styles.approvalDetailCard}>
                  <View style={styles.approvalDetailHeader}>
                    <Image 
                      source={typeof selectedApproval.avatar === 'string' ? { uri: selectedApproval.avatar } : selectedApproval.avatar}
                      style={styles.approvalAvatar}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.approvalRequester}>{selectedApproval.reqBy}</Text>
                      <Text style={styles.approvalTime}>{selectedApproval.time}</Text>
                    </View>
                  </View>

                  {/* Amount */}
                  <View style={styles.approvalAmountSection}>
                    <Text style={styles.approvalAmountLabel}>Jumlah Permintaan</Text>
                    <Text style={styles.approvalAmount}>{formatCurrency(selectedApproval.amount)}</Text>
                  </View>

                  {/* Description */}
                  <View style={styles.approvalDescSection}>
                    <Text style={styles.approvalDescLabel}>Keperluan</Text>
                    <Text style={styles.approvalDescText}>{selectedApproval.desc}</Text>
                  </View>

                  {/* Approval Progress */}
                  <View style={styles.approvalProgressSection}>
                    <View style={styles.approvalProgressHeader}>
                      <Text style={styles.approvalProgressLabel}>Status Persetujuan</Text>
                      <Text style={styles.approvalProgressCount}>
                        {selectedApproval.approvedCount} dari {selectedApproval.totalRequired} Setuju
                      </Text>
                    </View>
                    <View style={styles.progressBarContainer}>
                      {[...Array(selectedApproval.totalRequired)].map((_, i) => (
                        <View 
                          key={i} 
                          style={[
                            styles.progressBarSegment, 
                            { backgroundColor: i < selectedApproval.approvedCount ? '#10B981' : '#E2E8F0' }
                          ]} 
                        />
                      ))}
                    </View>
                    
                    {/* Approved Members - Green Bar */}
                    {selectedApproval.familyVotes.filter((v: any) => v.status === 'approved').length > 0 && (
                      <View style={styles.approvedSection}>
                        <View style={styles.approvedBar}>
                          <CheckCircle size={14} color="#10B981" />
                          <Text style={styles.approvedBarText}>
                            {selectedApproval.familyVotes
                              .filter((v: any) => v.status === 'approved')
                              .map((v: any) => v.name)
                              .join(', ')}
                          </Text>
                        </View>
                      </View>
                    )}

                    {/* Rejected Members - Compact Format */}
                    {selectedApproval.familyVotes.filter((v: any) => v.status === 'rejected').length > 0 && (
                      <View style={styles.rejectedSection}>
                        {selectedApproval.familyVotes
                          .filter((v: any) => v.status === 'rejected')
                          .map((vote: any, index: number) => (
                            <View key={index} style={styles.rejectedBar}>
                              <XCircle size={14} color="#EF4444" />
                              <Text style={styles.rejectedBarText}>
                                <Text style={styles.rejectedName}>{vote.name}: </Text>
                                {vote.reason || 'Tidak memberikan alasan'}
                              </Text>
                            </View>
                          ))}
                      </View>
                    )}

                    {/* Expiry Countdown */}
                    <View style={styles.expirySection}>
                      <Clock size={14} color="#F59E0B" />
                      <Text style={styles.expiryText}>
                        Permintaan akan berakhir dalam {getTimeRemaining(selectedApproval.expiresAt)}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Action Buttons or User Decision */}
                {(() => {
                  const userVote = getCurrentUserVote();
                  
                  if (userVote?.status === 'approved') {
                    return (
                      <View style={styles.userDecisionCard}>
                        <CheckCircle size={24} color="#10B981" />
                        <Text style={styles.userDecisionText}>
                          Anda telah menyetujui permintaan ini
                        </Text>
                      </View>
                    );
                  } else if (userVote?.status === 'rejected') {
                    return (
                      <View style={styles.userDecisionCard}>
                        <XCircle size={24} color="#EF4444" />
                        <View style={{ flex: 1 }}>
                          <Text style={styles.userDecisionText}>
                            Anda tidak menyetujui permintaan ini
                          </Text>
                          {userVote.reason && (
                            <Text style={styles.userDecisionReason}>
                              Alasan: {userVote.reason}
                            </Text>
                          )}
                        </View>
                      </View>
                    );
                  } else {
                    return (
                      <View style={styles.approvalActions}>
                        <TouchableOpacity 
                          style={styles.rejectBtn}
                          onPress={handleRejectClick}
                          activeOpacity={0.8}
                        >
                          <XCircle size={20} color="#EF4444" />
                          <Text style={styles.rejectBtnText}>Tidak Setuju</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                          style={styles.approveBtn}
                          onPress={handleApprove}
                          activeOpacity={0.8}
                        >
                          <CheckCircle size={20} color="#FFF" />
                          <Text style={styles.approveBtnText}>Setuju</Text>
                        </TouchableOpacity>
                      </View>
                    );
                  }
                })()}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* Pocket Detail Modal */}
      <Modal
        visible={showPocketDetail}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPocketDetail(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.pocketDetailContainer}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Detail Pocket</Text>
              <TouchableOpacity onPress={() => setShowPocketDetail(false)}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            {selectedPocket && (
              <ScrollView 
                style={styles.detailContent} 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              >
                {/* Pocket Info Card */}
                <View style={[styles.detailCard, { backgroundColor: selectedPocket.color }]}>
                  <View style={styles.detailHeader}>
                    <View style={[styles.detailIcon, { backgroundColor: selectedPocket.iconBg }]}>
                      {selectedPocket.name.toLowerCase().includes('listrik') ? (
                        <Zap size={28} color="#fff" />
                      ) : selectedPocket.name.toLowerCase().includes('air') ? (
                        <Droplets size={28} color="#fff" />
                      ) : (
                        <Text style={styles.detailIconText}>{selectedPocket.owner[0]}</Text>
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.detailPocketName}>{selectedPocket.name}</Text>
                      <Text style={styles.detailOwner}>Pemilik: {selectedPocket.owner}</Text>
                    </View>
                    {selectedPocket.autoBilling && (
                      <View style={styles.detailAutoBadge}>
                        <RefreshCw size={12} color="#fff" />
                        <Text style={styles.detailAutoText}>Auto</Text>
                      </View>
                    )}
                  </View>

                  {/* Balance Info */}
                  <View style={styles.balanceSection}>
                    <Text style={styles.balanceLabel}>Saldo Pocket</Text>
                    <Text style={styles.balanceValue}>{showBalance ? formatCurrency(selectedPocket.balance) : 'Rp ••••••••'}</Text>
                  </View>
                </View>

                {/* Contributors Info */}
                <View style={styles.contributorSection}>
                  <View style={styles.contributorHeader}>
                    <Wallet size={18} color="#F59E0B" />
                    <Text style={styles.contributorSectionTitle}>Kontributor Pocket</Text>
                  </View>
                  <View style={styles.contributorList}>
                    {selectedPocket.contributors && selectedPocket.contributors.map((contributor: any, index: number) => (
                      <View key={index} style={styles.contributorItemModern}>
                        <Image 
                          source={typeof contributor.avatar === 'string' ? { uri: contributor.avatar } : contributor.avatar}
                          style={styles.contributorPhoto}
                        />
                        <View style={styles.contributorInfo}>
                          <Text style={styles.contributorNameModern}>{contributor.name}</Text>
                          <Text style={styles.contributorAmountModern}>{formatCurrency(contributor.amount)}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                  <View style={styles.createdByFooter}>
                    <Text style={styles.createdByText}>Dibuat oleh <Text style={styles.createdByName}>{selectedPocket.createdBy}</Text></Text>
                  </View>
                </View>

                {/* Auto Billing Info */}
                {selectedPocket.autoBilling && (
                  <View style={styles.infoSection}>
                    <Text style={styles.infoSectionTitle}>Informasi Auto-Billing</Text>
                    <View style={styles.infoRow}>
                      <Clock size={16} color="#10B981" />
                      <Text style={styles.infoLabel}>Jadwal Pembayaran:</Text>
                      <Text style={styles.infoValue}>{selectedPocket.billingDate}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Calendar size={16} color="#3B82F6" />
                      <Text style={styles.infoLabel}>Pembayaran Berikutnya:</Text>
                      <Text style={styles.infoValue}>{selectedPocket.nextBilling}</Text>
                    </View>
                  </View>
                )}

                {/* For Me Section */}
                {selectedPocket.forMe && (
                  <View style={styles.forMeDetailSection}>
                    <Text style={styles.infoSectionTitle}>Pocket Untuk Saya</Text>
                    <View style={styles.givenByCard}>
                      <Text style={styles.givenByLabel}>Diberikan Oleh</Text>
                      <Text style={styles.givenByName}>{selectedPocket.givenBy}</Text>
                    </View>
                    
                    <View style={styles.withdrawInfoCard}>
                      <Text style={styles.withdrawInfoLabel}>Tanggal Dapat Dicairkan</Text>
                      <Text style={styles.withdrawInfoDate}>{selectedPocket.withdrawDate}</Text>
                    </View>

                    <TouchableOpacity 
                      style={styles.withdrawBtnDetail}
                      onPress={() => setShowWithdrawRequest(true)}
                      activeOpacity={0.8}
                    >
                      <ArrowDownCircle size={18} color="#10B981" strokeWidth={2} />
                      <Text style={styles.withdrawBtnDetailText}>Ajukan Pencairan Dana</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.withdrawNote}>
                      💡 Dana akan ditransfer ke rekening Anda setelah disetujui
                    </Text>
                  </View>
                )}

                {isCustomPocket && (
                  <View style={styles.pocketManageSection}>
                    <Text style={styles.pocketManageTitle}>Kelola Pocket Anda</Text>
                    <TouchableOpacity
                      style={styles.editPocketBtn}
                      onPress={openEditPocketModal}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.editPocketBtnText}>Ubah Nama Pocket</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deletePocketBtn}
                      onPress={handleDeletePocket}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.deletePocketBtnText}>Hapus Pocket</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <View style={{ height: 20 }} />
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <Modal
        visible={showEditPocketModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowEditPocketModal(false)}
      >
        <View style={styles.centeredModalOverlay}>
          <View style={styles.editPocketModalCard}>
            <Text style={styles.editPocketModalTitle}>Ubah Nama Pocket</Text>
            <TextInput
              style={styles.editPocketInput}
              placeholder="Masukkan nama baru"
              placeholderTextColor="#94A3B8"
              value={editPocketName}
              onChangeText={setEditPocketName}
              autoFocus
            />
            <View style={styles.editPocketActions}>
              <TouchableOpacity
                style={styles.editPocketCancelBtn}
                onPress={() => setShowEditPocketModal(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.editPocketCancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.editPocketSaveBtn}
                onPress={handleSavePocketName}
                activeOpacity={0.8}
              >
                <Text style={styles.editPocketSaveText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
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
    height: 250,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 20 : 10,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  userName: {
    fontSize: 18,
    color: '#1E293B',
    fontWeight: 'bold',
  },
  notifBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: '#FFF',
  },
  
  // Content
  contentContainer: {
    paddingHorizontal: 24,
  },

  // --- WISE STYLES ---
  wiseCard: {
    borderRadius: 24,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
    marginBottom: 24,
  },
  decorCircle: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FEF9C3',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  wiseCardLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FEF9C3',
  },
  wiseCardAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  wiseBadgeIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 12,
  },
  wiseBtnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  wiseBtnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  wiseBtnTextPri: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
  },
  wiseBtnSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF9C3',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  wiseBtnTextSec: {
    color: '#854D0E',
    fontSize: 13,
    fontWeight: '600',
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  badge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    minWidth: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },

  // Request Card
  reqCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  reqMainRow: {
    flexDirection: 'row',
    gap: 12,
  },
  reqAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FEF3C7',
  },
  reqContent: {
    flex: 1,
    gap: 6,
  },
  reqTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reqName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  reqAmount: {
    fontSize: 15,
    fontWeight: '800',
    color: '#F59E0B',
  },
  reqDesc: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  reqBottomLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reqTime: {
    fontSize: 11,
    color: '#94A3B8',
  },
  reqStatusBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  reqStatusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
  },

  // Approval Detail Modal
  approvalDetailContainer: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    height: '85%',
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  approvalDetailCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 10,
  },
  approvalDetailHeader: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  approvalAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: '#FEF3C7',
  },
  approvalRequester: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  approvalTime: {
    fontSize: 13,
    color: '#64748B',
  },
  approvalAmountSection: {
    marginBottom: 20,
  },
  approvalAmountLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  approvalAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E293B',
  },
  approvalDescSection: {
    marginBottom: 20,
  },
  approvalDescLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  approvalDescText: {
    fontSize: 15,
    color: '#1E293B',
    lineHeight: 22,
  },
  approvalProgressSection: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
  },
  approvalProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  approvalProgressLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  approvalProgressCount: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '700',
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  progressBarSegment: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  approversList: {
    marginTop: 4,
  },
  approversLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  approversText: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '600',
  },
  approvalActions: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 20,
    marginTop: 20,
  },
  rejectBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    borderWidth: 1.5,
    borderColor: '#EF4444',
  },
  rejectBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
  },
  approveBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#10B981',
  },
  approveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
  approvedSection: {
    marginTop: 12,
  },
  approvedBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ECFDF5',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#10B981',
  },
  approvedBarText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10B981',
    flex: 1,
  },
  rejectedSection: {
    marginTop: 12,
    gap: 6,
  },
  rejectedBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FEF2F2',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#EF4444',
  },
  rejectedBarText: {
    fontSize: 12,
    color: '#64748B',
    flex: 1,
    lineHeight: 18,
  },
  rejectedName: {
    fontWeight: '700',
    color: '#EF4444',
  },
  expirySection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  expiryText: {
    fontSize: 11,
    color: '#F59E0B',
    fontWeight: '600',
    flex: 1,
  },
  userDecisionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  userDecisionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  userDecisionReason: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    fontStyle: 'italic',
  },
  centeredModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  rejectReasonContainer: {
    width: '100%',
    maxWidth: 400,
  },
  rejectReasonCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 24,
  },
  rejectReasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  rejectReasonTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  rejectReasonMessage: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
    lineHeight: 20,
  },
  rejectReasonInput: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 100,
    marginBottom: 20,
  },
  rejectReasonActions: {
    flexDirection: 'row',
    gap: 12,
  },
  rejectCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  rejectCancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  rejectConfirmBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    alignItems: 'center',
  },
  rejectConfirmBtnDisabled: {
    backgroundColor: '#FCA5A5',
    opacity: 0.5,
  },
  rejectConfirmBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
  },

  // Withdrawal Request Modal
  withdrawRequestContainer: {
    width: '100%',
    maxWidth: 420,
  },
  withdrawRequestCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 24,
  },
  withdrawRequestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  withdrawRequestTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  withdrawPocketInfo: {
    backgroundColor: '#F8FAFC',
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 3,
    borderLeftColor: '#10B981',
  },
  withdrawPocketLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  withdrawPocketName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  withdrawPocketBalance: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '600',
  },
  withdrawInputGroup: {
    marginBottom: 16,
  },
  withdrawInputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  currencyPrefix: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
    marginRight: 8,
  },
  withdrawAmountInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    paddingVertical: 14,
  },
  withdrawInputHint: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
  },
  withdrawReasonInput: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 100,
  },
  withdrawInfoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  withdrawInfoText: {
    fontSize: 12,
    color: '#92400E',
    flex: 1,
    lineHeight: 18,
  },
  withdrawRequestActions: {
    flexDirection: 'row',
    gap: 12,
  },
  withdrawCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  withdrawCancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  withdrawSubmitBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#10B981',
    alignItems: 'center',
  },
  withdrawSubmitBtnDisabled: {
    backgroundColor: '#6EE7B7',
    opacity: 0.5,
  },
  withdrawSubmitBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
  },

  // Pocket Grid
  pocketGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 40,
  },
  pocketCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F8FAFC',
    elevation: 1,
  },
  pocketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  iconWithAutoLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconWithBadge: {
    position: 'relative',
  },
  pocketIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  autoIconBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFF',
  },
  autoLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#10B981',
    textTransform: 'uppercase',
  },
  pocketInit: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  pocketBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    height: 20,
    justifyContent: 'center',
  },
  pocketPercent: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  pocketName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  pocketBal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },
  autoChipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    marginLeft: 8,
  },
  autoChipText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#10B981',
  },
  billingInfoContainer: {
    marginBottom: 8,
  },
  billingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  billingText: {
    fontSize: 10,
    color: '#10B981',
    fontWeight: '600',
  },
  nextBillingBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  nextBillingText: {
    fontSize: 9,
    color: '#059669',
    fontWeight: '600',
  },
  pocketBarBg: {
    width: '100%',
    height: 4,
    backgroundColor: '#F1F5F9',
    borderRadius: 2,
    overflow: 'hidden',
  },
  pocketBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  addPocketBtn: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    height: 120,
    backgroundColor: '#F8FAFC',
  },
  addPocketIcon: {
    width: 36,
    height: 36,
    backgroundColor: '#FFF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  addPocketText: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  
  // Tab Filter
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 4,
    gap: 6,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 6,
  },
  tabBtnActive: {
    backgroundColor: '#FEF9C3',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#92400E',
  },
  tabBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },
  tabBadgeActive: {
    backgroundColor: '#FBBF24',
  },
  tabBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#64748B',
  },
  tabBadgeTextActive: {
    color: '#78350F',
  },
  
  // Pocket Detail Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'flex-end',
  },
  pocketDetailContainer: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    height: '90%',
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  detailContent: {
    flex: 1,
  },
  detailCard: {
    margin: 20,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  detailIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailIconText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  detailPocketName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  detailOwner: {
    fontSize: 13,
    color: '#64748B',
  },
  detailAutoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  detailAutoText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFF',
    textTransform: 'uppercase',
  },
  balanceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  balanceTarget: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
  },
  progressContainer: {
    gap: 8,
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'right',
  },
  infoSection: {
    backgroundColor: '#F0FDF4',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  infoSectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 13,
    color: '#64748B',
    flex: 1,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  contributorSection: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  contributorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: '#FFFBEB',
    borderBottomWidth: 1,
    borderBottomColor: '#FEF3C7',
  },
  contributorSectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  contributorList: {
    padding: 16,
    gap: 12,
  },
  contributorItemModern: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  contributorPhoto: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FEF3C7',
  },
  contributorInfo: {
    flex: 1,
  },
  contributorNameModern: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  contributorAmountModern: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F59E0B',
  },
  createdByFooter: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  createdByText: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },
  createdByName: {
    fontWeight: '700',
    color: '#1E293B',
  },
  forMeDetailSection: {
    backgroundColor: '#EFF6FF',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  givenByCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  givenByLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  givenByName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  withdrawInfoCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  withdrawInfoLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  withdrawInfoDate: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3B82F6',
  },
  withdrawBtnDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#10B981',
    backgroundColor: '#FFF',
    marginBottom: 12,
  },
  withdrawBtnDetailText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#10B981',
  },
  withdrawNote: {
    fontSize: 12,
    color: '#3B82F6',
    textAlign: 'center',
    lineHeight: 18,
  },
  pocketManageSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  pocketManageTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  editPocketBtn: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  editPocketBtnText: {
    color: '#1D4ED8',
    fontSize: 14,
    fontWeight: '700',
  },
  deletePocketBtn: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deletePocketBtnText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '700',
  },
  editPocketModalCard: {
    width: '88%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  editPocketModalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  editPocketInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1E293B',
    marginBottom: 14,
  },
  editPocketActions: {
    flexDirection: 'row',
    gap: 10,
  },
  editPocketCancelBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  editPocketCancelText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  editPocketSaveBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: '#F59E0B',
  },
  editPocketSaveText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  
  // Analysis Modal Styles
  analysisContainer: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '92%',
    marginTop: 'auto',
  },
  analysisHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  analysisContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  analysisSummaryCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  analysisSummaryLabel: {
    fontSize: 13,
    color: '#92400E',
    marginBottom: 8,
    fontWeight: '500',
  },
  analysisSummaryAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 6,
  },
  analysisSummaryDesc: {
    fontSize: 13,
    color: '#A16207',
  },
  analysisSection: {
    marginBottom: 24,
  },
  analysisSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
  },
  chartContainer: {
    gap: 14,
  },
  chartBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chartLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: 140,
  },
  chartDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  chartLabel: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '500',
    flex: 1,
  },
  chartBarContainer: {
    flex: 1,
    height: 24,
    backgroundColor: '#F1F5F9',
    borderRadius: 6,
    overflow: 'hidden',
  },
  chartBar: {
    height: '100%',
    borderRadius: 6,
    minWidth: 2,
  },
  chartPercentage: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    width: 45,
    textAlign: 'right',
  },
  categoryCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  categoryDesc: {
    fontSize: 12,
    color: '#64748B',
  },
  categoryAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  categoryProgress: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  categoryProgressBar: {
    height: '100%',
    borderRadius: 3,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  recommendationCard: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    gap: 12,
  },
  recommendationIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 6,
  },
  recommendationText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
  },
  analysisActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  analysisActionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
});
