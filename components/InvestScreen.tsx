import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  Calendar,
  ChevronRight,
  Clock,
  Coins,
  Eye,
  EyeOff,
  Heart,
  Landmark,
  LightbulbIcon,
  Plus,
  Shield,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  X
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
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

interface FamilyInvestment {
  id: string;
  name: string;
  type: 'emas' | 'deposito' | 'reksadana';
  icon: any;
  color: string;
  bgColor: string;
  totalAmount: string;
  contributors: number;
  target?: string;
  progress?: number;
  maturityDate?: string;
  description: string;
  returnRate: string;
  riskLevel: 'Rendah' | 'Sedang' | 'Tinggi';
  liquiditas: string;
  minInvest: string;
  educationContent: {
    title: string;
    description: string;
    advantages: string[];
    risks: string[];
  };
  growthHistory?: {
    month: string;
    value: number;
  }[];
}

interface FamilyMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  contribution: string;
}

interface SocialFund {
  id: string;
  title: string;
  organizer: string;
  category: string;
  contributors: number;
  daysLeft: number;
}

export default function InvestScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [selectedFund, setSelectedFund] = useState<SocialFund | null>(null);
  const [showFundModal, setShowFundModal] = useState(false);

  // Toast notification helper
  const showToast = (message: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('Info', message);
    }
  };

  const totalFamilyAsset = 'Rp 28.750.000';
  const totalContributors = 4;
  const monthlyGrowth = 8.5;

  const familyInvestments: FamilyInvestment[] = [
    {
      id: '1',
      name: 'Emas Digital',
      type: 'emas',
      icon: Coins,
      color: '#F59E0B',
      bgColor: '#FEF3C7',
      totalAmount: 'Rp 12.500.000',
      contributors: 5,
      description: 'Investasi emas fisik dalam bentuk digital',
      returnRate: '8-12% / tahun',
      riskLevel: 'Sedang',
      liquiditas: 'Tinggi (dapat dicairkan kapan saja)',
      minInvest: 'Mulai dari 0.01 gram',
      educationContent: {
        title: 'Apa itu Emas Digital?',
        description: 'Emas digital adalah investasi emas batangan dalam bentuk digital yang disimpan secara aman. Harga mengikuti harga emas global dan dapat dibeli/dijual kapan saja.',
        advantages: [
          'Lindung nilai terhadap inflasi',
          'Dapat dicairkan kapan saja',
          'Harga cenderung stabil dalam jangka panjang',
          'Tidak ada biaya penyimpanan fisik',
        ],
        risks: [
          'Harga fluktuatif dalam jangka pendek',
          'Return tidak pasti, tergantung harga pasar',
          'Tidak menghasilkan dividen atau bunga',
        ],
      },
      growthHistory: [
        { month: 'Jan', value: 11800000 },
        { month: 'Feb', value: 11950000 },
        { month: 'Mar', value: 12100000 },
        { month: 'Apr', value: 12050000 },
        { month: 'May', value: 12200000 },
        { month: 'Jun', value: 12350000 },
        { month: 'Jul', value: 12280000 },
        { month: 'Aug', value: 12400000 },
        { month: 'Sep', value: 12450000 },
        { month: 'Oct', value: 12500000 },
        { month: 'Nov', value: 12550000 },
        { month: 'Dec', value: 12500000 },
      ],
    },
    {
      id: '2',
      name: 'Deposito Berjangka',
      type: 'deposito',
      icon: Landmark,
      color: '#2563EB',
      bgColor: '#DBEAFE',
      totalAmount: 'Rp 10.000.000',
      contributors: 4,
      maturityDate: '12 Agu 2027',
      description: 'Simpanan berjangka dengan bunga tetap',
      returnRate: '4-6% / tahun',
      riskLevel: 'Rendah',
      liquiditas: 'Rendah (jatuh tempo 1-24 bulan)',
      minInvest: 'Rp 1.000.000',
      educationContent: {
        title: 'Apa itu Deposito?',
        description: 'Deposito adalah produk simpanan di bank dengan jangka waktu tertentu dan suku bunga tetap. Dana tidak dapat diambil sebelum jatuh tempo tanpa penalti.',
        advantages: [
          'Return pasti dan stabil',
          'Dilindungi LPS hingga Rp 2 miliar',
          'Bebas pajak bunga hingga Rp 7,5 juta/bulan',
          'Risiko sangat rendah',
        ],
        risks: [
          'Dana terkunci hingga jatuh tempo',
          'Penalti jika dicairkan lebih awal',
          'Return lebih rendah dari inflasi',
          'Tidak cocok untuk kebutuhan dana darurat',
        ],
      },
    },
    {
      id: '3',
      name: 'Reksadana Pasar Uang',
      type: 'reksadana',
      icon: Shield,
      color: '#10B981',
      bgColor: '#D1FAE5',
      totalAmount: 'Rp 6.250.000',
      contributors: 5,
      description: 'Investasi jangka pendek dengan risiko rendah',
      returnRate: '5-7% / tahun',
      riskLevel: 'Rendah',
      liquiditas: 'Tinggi (T+2 hari kerja)',
      minInvest: 'Rp 10.000',
      educationContent: {
        title: 'Apa itu Reksadana Pasar Uang?',
        description: 'RDPU adalah reksadana yang menginvestasikan 100% dananya pada instrumen pasar uang seperti deposito dan obligasi jangka pendek (kurang dari 1 tahun).',
        advantages: [
          'Risiko sangat rendah',
          'Lebih likuid dari deposito',
          'Return lebih tinggi dari tabungan',
          'Minimal investasi sangat terjangkau',
        ],
        risks: [
          'Return tidak dijamin (walaupun cenderung stabil)',
          'Tidak dijamin LPS',
          'Ada biaya pembelian dan penjualan',
          'Pencairan membutuhkan 1-2 hari kerja',
        ],
      },
      growthHistory: [
        { month: 'Jan', value: 6050000 },
        { month: 'Feb', value: 6080000 },
        { month: 'Mar', value: 6110000 },
        { month: 'Apr', value: 6095000 },
        { month: 'May', value: 6125000 },
        { month: 'Jun', value: 6155000 },
        { month: 'Jul', value: 6180000 },
        { month: 'Aug', value: 6200000 },
        { month: 'Sep', value: 6215000 },
        { month: 'Oct', value: 6230000 },
        { month: 'Nov', value: 6240000 },
        { month: 'Dec', value: 6250000 },
      ],
    },
  ];

  const activeMembers: FamilyMember[] = [
    { id: '1', name: 'Budi', role: 'Ayah', avatar: require('@/assets/images/ayah.jpeg'), contribution: 'Rp 8.5jt' },
    { id: '2', name: 'Siti', role: 'Ibu', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka', contribution: 'Rp 7.2jt' },
    { id: '3', name: 'Raka', role: 'Anak Pertama', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka', contribution: 'Rp 5.8jt' },
    { id: '4', name: 'Rina', role: 'Anak Kedua', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Lola', contribution: 'Rp 4.5jt' },
  ];

  const socialFunds: SocialFund[] = [
    {
      id: '1',
      title: 'Bantuan Korban Banjir Jawa Barat',
      organizer: 'Palang Merah Indonesia',
      category: 'Bencana Alam',
      contributors: 2840,
      daysLeft: 12,
    },
    {
      id: '2',
      title: 'Biaya Pendidikan Anak Panti Asuhan',
      organizer: 'Yayasan Kasih Bunda',
      category: 'Pendidikan',
      contributors: 1247,
      daysLeft: 18,
    },
    {
      id: '3',
      title: 'Operasi Bibir Sumbing Anak-anak',
      organizer: 'Smile Train Indonesia',
      category: 'Kesehatan',
      contributors: 3582,
      daysLeft: 25,
    },
  ];

  const handleViewFund = (fund: SocialFund) => {
    setSelectedFund(fund);
    setShowFundModal(true);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#EFF6FF', '#F8FAFC']} style={styles.headerBg} />
      
      {/* Social Fund Detail Modal */}
      <Modal
        visible={showFundModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowFundModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Detail Donasi</Text>
              <TouchableOpacity onPress={() => setShowFundModal(false)} activeOpacity={0.7}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            {selectedFund && (
              <ScrollView style={styles.modalBody}>
                <View style={[styles.socialIcon, { alignSelf: 'center', marginBottom: 16, width: 60, height: 60 }]}>
                  <Heart size={28} color="#EC4899" />
                </View>
                
                <View style={{ alignItems: 'center', marginBottom: 8 }}>
                  <View style={[styles.categoryBadge, { marginBottom: 8 }]}>
                    <Text style={styles.categoryText}>{selectedFund.category}</Text>
                  </View>
                </View>
                
                <Text style={styles.modalInvestmentName}>{selectedFund.title}</Text>
                <Text style={styles.modalInvestmentDesc}>Penggalangan dana oleh {selectedFund.organizer}</Text>
                
                <View style={styles.modalStats}>
                  <View style={styles.modalStatItem}>
                    <Users size={16} color="#64748B" />
                    <Text style={styles.modalStatText}>{selectedFund.contributors} Donatur</Text>
                  </View>
                  <View style={styles.modalStatItem}>
                    <Calendar size={16} color="#64748B" />
                    <Text style={styles.modalStatText}>{selectedFund.daysLeft} hari lagi</Text>
                  </View>
                </View>

                <LinearGradient
                  colors={['#EC4899', '#DB2777']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.donateButton}
                >
                  <TouchableOpacity 
                    style={styles.donateButtonInner}
                    onPress={() => {
                      showToast('Donasi sekarang');
                      setShowFundModal(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <Heart size={18} color="#FFF" />
                    <Text style={styles.donateButtonText}>Donasi Sekarang</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingText}>FamInvest</Text>
          <Text style={styles.dateText}>Collaborative Asset</Text>
        </View>
        <TouchableOpacity 
          style={styles.notifButton}
          onPress={() => showToast('Anggota keluarga')}
          activeOpacity={0.7}
        >
          <Users size={24} color="#1E293B" />
        </TouchableOpacity>
      </View>

      {/* Balance Card */}
      <LinearGradient
        colors={['#3B82F6', '#2563EB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.balanceCard}
      >
        <View style={styles.balanceHeader}>
          <Text style={styles.balanceLabel}>Total Aset Keluarga</Text>
          <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)}>
            {balanceVisible ? (
              <Eye size={20} color="#FFFFFF" />
            ) : (
              <EyeOff size={20} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>
        <Text style={styles.balanceAmount}>
          {balanceVisible ? totalFamilyAsset : 'Rp ••••••••'}
        </Text>
        <View style={styles.returnRow}>
          <View style={styles.balanceReturnBadge}>
            <Users size={14} color="#FFFFFF" />
            <Text style={styles.returnText}>
              {totalContributors} Anggota Keluarga
            </Text>
          </View>
          <View style={styles.growthBadge}>
            <TrendingUp size={12} color="#FFFFFF" />
            <Text style={styles.growthText}>+{monthlyGrowth}%/bulan</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => showToast('Tambah kontribusi')}
            activeOpacity={0.7}
          >
            <View style={styles.actionIcon}>
              <Plus size={20} color="#6366F1" />
            </View>
            <Text style={styles.actionText}>Kontribusi</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => showToast('Buat target baru')}
            activeOpacity={0.7}
          >
            <View style={styles.actionIcon}>
              <Target size={20} color="#6366F1" />
            </View>
            <Text style={styles.actionText}>Buat Target</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Family Members - Compact */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Anggota Aktif</Text>
          <TouchableOpacity 
            style={styles.addMemberButton}
            onPress={() => showToast('Undang anggota keluarga')}
            activeOpacity={0.7}
          >
            <UserPlus size={14} color="#2563EB" />
            <Text style={styles.addMemberText}>Undang</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.membersScroll}>
          {activeMembers.map((member) => (
            <TouchableOpacity 
              key={member.id} 
              style={styles.memberCard}
              onPress={() => showToast(`${member.name} - ${member.contribution}`)}
              activeOpacity={0.7}
            >
              <View style={styles.memberAvatarContainer}>
                <Image source={typeof member.avatar === 'string' ? { uri: member.avatar } : member.avatar} style={styles.memberAvatar} />
              </View>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRole}>{member.role}</Text>
              <Text style={styles.memberContribution}>{member.contribution}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Family Investments - Compact */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Investasi Keluarga</Text>
          <TouchableOpacity 
            onPress={() => showToast('Lihat semua investasi')}
            activeOpacity={0.7}
          >
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {familyInvestments.map((investment) => (
          <TouchableOpacity 
            key={investment.id} 
            style={styles.investmentCard}
            onPress={() => router.push(`/(tabs)/investment-detail?id=${investment.id}`)}
            activeOpacity={0.7}
          >
            <View style={[styles.investmentIcon, { backgroundColor: investment.bgColor }]}>
              <investment.icon size={24} color={investment.color} />
            </View>
            <View style={styles.investmentInfo}>
              <Text style={styles.investmentName}>{investment.name}</Text>
              <View style={styles.investmentBadgesRow}>
                <View style={[styles.returnBadge, { backgroundColor: investment.bgColor }]}>
                  <TrendingUp size={10} color={investment.color} />
                  <Text style={[styles.returnBadgeText, { color: investment.color }]}>{investment.returnRate}</Text>
                </View>
                <View style={styles.riskBadge}>
                  <Text style={styles.riskText}>{investment.riskLevel}</Text>
                </View>
              </View>
              <Text style={styles.investmentDesc} numberOfLines={1}>{investment.description}</Text>
              <View style={styles.contributorsInfo}>
                <Users size={11} color="#94A3B8" />
                <Text style={styles.contributorsText}>{investment.contributors} anggota berkontribusi</Text>
              </View>
            </View>
            <View style={styles.investmentAmount}>
              <Text style={styles.amountValue}>{investment.totalAmount}</Text>
              <ChevronRight size={18} color="#CBD5E1" />
            </View>
          </TouchableOpacity>
        ))}

        {/* Add New Investment - Compact */}
        <TouchableOpacity 
          style={styles.addInvestmentCard}
          onPress={() => showToast('Buat investasi baru')}
          activeOpacity={0.7}
        >
          <Plus size={20} color="#2563EB" />
          <Text style={styles.addInvestmentText}>Buat Investasi Baru</Text>
        </TouchableOpacity>
      </View>

      {/* Social Fund - Compact */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.socialHeader}>
            <Heart size={18} color="#EC4899" />
            <Text style={styles.sectionTitle}>Social Fund</Text>
          </View>
          <TouchableOpacity 
            onPress={() => showToast('Lihat semua social fund')}
            activeOpacity={0.7}
          >
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.socialSubtitle}>Berdonasi bersama untuk kebaikan yang lebih luas</Text>

        {socialFunds.map((fund) => (
          <TouchableOpacity 
            key={fund.id} 
            style={styles.socialCard}
            onPress={() => handleViewFund(fund)}
            activeOpacity={0.7}
          >
            <View style={styles.socialIcon}>
              <Heart size={18} color="#EC4899" />
            </View>
            <View style={styles.socialInfo}>
              <View style={styles.socialTitleRow}>
                <Text style={styles.socialTitle}>{fund.title}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{fund.category}</Text>
                </View>
              </View>
              <Text style={styles.socialOrganizer}>{fund.organizer}</Text>
              
              <View style={styles.socialMeta}>
                <View style={styles.socialStats}>
                  <View style={styles.socialStatItem}>
                    <Users size={11} color="#64748B" />
                    <Text style={styles.socialStatText}>{fund.contributors} donatur</Text>
                  </View>
                  <View style={styles.socialStatItem}>
                    <Calendar size={11} color="#64748B" />
                    <Text style={styles.socialStatText}>{fund.daysLeft} hari lagi</Text>
                  </View>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Investment Tips */}
      <View style={styles.tipsCard}>
        <View style={styles.tipsHeader}>
          <Shield size={24} color="#2563EB" />
          <Text style={styles.tipsTitle}>Kenapa FamInvest?</Text>
        </View>
        <Text style={styles.tipsText}>
          • Investasi kolaboratif dengan keluarga{'\n'}
          • Instrumen aman dan stabil{'\n'}
          • Dana bisa diakses bersama sesuai kesepakatan{'\n'}
          • Transparansi kontribusi setiap anggota
        </Text>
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
    height: 300,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 13,
    color: '#64748B',
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  balanceCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  returnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  balanceReturnBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  returnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },
  growthText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  socialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  socialSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 12,
    marginTop: -8,
  },
  seeAllText: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '500',
  },
  addMemberButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  addMemberText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2563EB',
  },
  membersScroll: {
    gap: 10,
    paddingRight: 20,
  },
  memberCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    width: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  memberAvatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F1F5F9',
    marginBottom: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  memberAvatar: {
    width: '100%',
    height: '100%',
  },
  memberName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
    textAlign: 'center',
  },
  memberRole: {
    fontSize: 9,
    color: '#64748B',
    marginBottom: 4,
    textAlign: 'center',
  },
  memberContribution: {
    fontSize: 11,
    color: '#F59E0B',
    fontWeight: '700',
    textAlign: 'center',
  },
  investmentCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    gap: 12,
  },
  investmentIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  investmentInfo: {
    flex: 1,
    gap: 6,
  },
  investmentName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  investmentBadgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  returnBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  returnBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  investmentDesc: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16,
  },
  riskBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  riskText: {
    fontSize: 10,
    color: '#475569',
    fontWeight: '600',
  },
  contributorsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  contributorsText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  investmentMeta: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: '#64748B',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 5,
    backgroundColor: '#F1F5F9',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 3,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 11,
    color: '#64748B',
  },
  investmentAmount: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 4,
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  addInvestmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#DBEAFE',
    borderStyle: 'dashed',
    gap: 8,
  },
  addInvestmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  socialCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  socialInfo: {
    flex: 1,
  },
  socialTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 3,
    gap: 8,
  },
  socialTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  categoryText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#0284C7',
    textTransform: 'uppercase',
  },
  socialOrganizer: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 8,
  },
  socialMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  socialStats: {
    flexDirection: 'row',
    gap: 12,
  },
  socialStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  socialStatText: {
    fontSize: 11,
    color: '#64748B',
  },
  tipsCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  tipsText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
  },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  modalBody: {
    marginBottom: 20,
  },
  modalInvestmentName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalInvestmentDesc: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalAmount: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  modalAmountLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
  },
  modalAmountValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  returnRate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  returnRateText: {
    fontSize: 13,
    fontWeight: '700',
  },
  modalAmountTarget: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  modalInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  infoGridItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
  },
  infoLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  maturityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  maturityText: {
    fontSize: 13,
    color: '#92400E',
    fontWeight: '600',
  },
  chartSection: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  chartSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 16,
  },
  performanceSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  perfItem: {
    flex: 1,
    alignItems: 'center',
  },
  perfLabel: {
    fontSize: 10,
    color: '#64748B',
    marginBottom: 4,
  },
  perfValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
  },
  lineChartContainer: {
    marginTop: 8,
  },
  lineChartCanvas: {
    height: 160,
    position: 'relative',
    marginBottom: 8,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  chartLineWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  chartPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#FFF',
    marginLeft: -4,
    marginBottom: -4,
    zIndex: 2,
  },
  chartLine: {
    position: 'absolute',
    height: 2,
    left: 0,
    top: 3,
    transformOrigin: 'left center',
    zIndex: 1,
  },
  xAxisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  xAxisLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
  },
  educationSection: {
    backgroundColor: '#F0F9FF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  educationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  educationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  educationDesc: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  educationSubsection: {
    marginBottom: 12,
  },
  educationSubtitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  educationPoint: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginBottom: 4,
    paddingLeft: 8,
  },
  modalStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 16,
  },
  modalStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  modalStatText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  modalProgress: {
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  modalActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#DBEAFE',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  modalActionBtnSecondary: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
  },
  modalActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  modalActionTextSecondary: {
    color: '#64748B',
  },
  donateButton: {
    borderRadius: 12,
    marginTop: 20,
  },
  donateButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  donateButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
});
