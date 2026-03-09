import { useBalanceVisibility } from '@/contexts/BalanceVisibilityContext';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  AlertCircle,
  ArrowUpRight,
  Bell,
  ChevronRight,
  Eye,
  EyeOff,
  Gamepad2,
  History,
  Menu,
  Plus,
  Send,
  ShieldCheck,
  Target,
  Users,
  Wallet,
  WalletCards
} from 'lucide-react-native';
import React from 'react';
import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

interface PayScreenProps {
  onNavigateToWise?: () => void;
}

interface FamilyMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export default function PayScreen({ onNavigateToWise }: PayScreenProps) {
  const { showBalance, toggleBalance } = useBalanceVisibility();

  // Data Dummy
  const personalBalance = 4500000;
  
  const familyMembers: FamilyMember[] = [
    { id: '1', name: 'Budi (Saya)', role: 'Ayah', avatar: require('@/assets/images/ayah.jpeg') },
    { id: '2', name: 'Siti', role: 'Ibu', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka' },
    { id: '3', name: 'Raka', role: 'Anak Pertama', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka' },
    { id: '4', name: 'Rina', role: 'Anak Kedua', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Lola' },
  ];
  
  const wisePockets = [
    { id: 1, name: 'Saku Adik', owner: 'Raka', balance: 150000, limit: 500000, color: '#FEF9C3', textColor: '#A16207', iconBg: '#FACC15', percent: 30 },
    { id: 2, name: 'Tagihan Listrik', owner: 'PLN', balance: 500000, limit: 700000, color: '#DBEAFE', textColor: '#1D4ED8', iconBg: '#3B82F6', percent: 75 },
    { id: 3, name: 'Tagihan Air', owner: 'PDAM', balance: 250000, limit: 300000, color: '#CFFAFE', textColor: '#0E7490', iconBg: '#06B6D4', percent: 45 },
    { id: 4, name: 'Belanja Ibu', owner: 'Ibu', balance: 2400000, limit: 3000000, color: '#DCFCE7', textColor: '#15803D', iconBg: '#4ADE80', percent: 80 },
  ];

  const pendingApprovals = [
    { 
      id: 1, 
      reqBy: 'Raka', 
      amount: 50000, 
      desc: 'Beli Buku Paket', 
      time: '10 Menit lalu', 
      approvedCount: 1, 
      totalRequired: 2, 
      approvers: ['Ayah'] 
    },
    { 
      id: 2, 
      reqBy: 'Ibu', 
      amount: 250000, 
      desc: 'Tambahan Belanja', 
      time: '1 Jam lalu', 
      approvedCount: 0, 
      totalRequired: 3, 
      approvers: [] 
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
  };

  // --- Sub Components ---

  const ActionButton = ({ icon: Icon, label }: { icon: any, label: string }) => (
    <TouchableOpacity style={styles.actionBtn}>
      <View style={styles.actionIconContainer}>
        <Icon size={20} color="#FFFFFF" />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  const QuickServiceItem = ({ icon: Icon, bg, color, label }: { icon: any, bg: string, color: string, label: string }) => (
    <TouchableOpacity style={styles.quickServiceItem}>
      <View style={[styles.quickServiceIcon, { backgroundColor: bg }]}>
        <Icon size={20} color={color} />
      </View>
      <Text style={styles.quickServiceLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Background Decor */}
      <LinearGradient colors={['#EFF6FF', '#F8FAFC']} style={styles.headerBg} />

      {/* --- CONTENT SCROLL --- */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* HEADER TOP */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Halo, Budi</Text>
            <Text style={styles.userName}>FamPay</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Bell size={20} color="#475569" />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.contentContainer}>
          
          {/* MAIN CARD */}
          <LinearGradient
            colors={['#2563EB', '#06B6D4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            {/* Decor Circles */}
            <View style={[styles.decorCircle, { top: -40, right: -40, opacity: 0.1 }]} />
            <View style={[styles.decorCircle, { bottom: -20, left: -20, width: 80, height: 80, backgroundColor: '#FDE047', opacity: 0.2 }]} />

            <View style={styles.cardHeader}>
              <View>
                <View style={styles.balanceLabelContainer}>
                   <Wallet size={12} color="#DBEAFE" />
                   <Text style={styles.balanceLabel}>Saldo FamPay Saya</Text>
                </View>
                <Text style={styles.balanceAmount}>
                  {showBalance ? formatCurrency(personalBalance) : 'Rp ••••••••'}
                </Text>
              </View>
              <TouchableOpacity onPress={toggleBalance} style={styles.hideBtn}>
                 {showBalance ? <Eye size={18} color="#fff" /> : <EyeOff size={18} color="#fff" />}
              </TouchableOpacity>
            </View>

            <View style={styles.actionRow}>
              <ActionButton icon={Plus} label="Top Up" />
              <ActionButton icon={ArrowUpRight} label="Kirim" />
              <ActionButton icon={Users} label="Minta" />
              <ActionButton icon={History} label="Riwayat" />
            </View>
          </LinearGradient>

          {/* FAMILY MEMBERS */}
          <View style={{ marginTop: 24, marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <Text style={styles.sectionTitle}>Anggota Keluarga</Text>
              <TouchableOpacity onPress={() => router.push('/manage-family')}>
                 <Text style={styles.seeAllText}>Atur</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
               {familyMembers.map((member) => (
                 <View key={member.id} style={{ width: '25%', alignItems: 'center', marginBottom: 16 }}>
                    <View style={{ 
                        width: 60, 
                        height: 60, 
                        borderRadius: 30, 
                        borderWidth: 2, 
                        borderColor: '#fff', 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        backgroundColor: '#F1F5F9',
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 3,
                        elevation: 2,
                    }}>
                      <Image source={typeof member.avatar === 'string' ? { uri: member.avatar } : member.avatar} style={{ width: 54, height: 54, borderRadius: 27 }} />
                    </View>
                    <Text style={{ marginTop: 8, fontSize: 13, fontWeight: '600', color: '#334155', textAlign: 'center' }} numberOfLines={1}>{member.name}</Text>
                    <Text style={{ fontSize: 11, color: '#64748B', textAlign: 'center' }}>{member.role}</Text>
                 </View>
               ))}
            </View>
          </View>

          {/* SHORTCUT WISE */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Permintaan Persetujuan</Text>
            <TouchableOpacity onPress={onNavigateToWise} style={styles.seeAllBtn}>
              <Text style={styles.seeAllText}>Buka FamWise</Text>
              <ChevronRight size={14} color="#2563EB" />
            </TouchableOpacity>
          </View>

          {/* Alert Widget */}
          {pendingApprovals.length > 0 && (
            <TouchableOpacity onPress={onNavigateToWise} style={styles.alertWidget}>
              <View style={styles.alertIconBg}>
                <AlertCircle size={20} color="#CA8A04" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.alertTitle}>{pendingApprovals.length} Permintaan Baru</Text>
                <Text style={styles.alertDesc}>Menunggu persetujuan Anda</Text>
              </View>
              <ChevronRight size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}

          {/* Quick Services */}
          <View style={styles.quickGrid}>
            <QuickServiceItem icon={Send} bg="#EEF2FF" color="#4F46E5" label="Pulsa" />
            <QuickServiceItem icon={Gamepad2} bg="#FFF7ED" color="#EA580C" label="Topup Game" />
            <QuickServiceItem icon={WalletCards} bg="#F0FDF4" color="#16A34A" label="E-Wallet" />
            <QuickServiceItem icon={Menu} bg="#F8FAFC" color="#475569" label="Lainnya" />
          </View>

        </View>
        
        {/* Padding Bottom for Nav Bar */}
        <View style={{ height: 100 }} /> 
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  familyScroll: {
    paddingRight: 8,
    alignItems: 'center',
    gap: -8, // Overlap effect
  },
  familyMemberItem: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#F8FAFC',
    backgroundColor: '#FFF',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  familyAvatarContainer: {
    width: '100%',
    height: '100%',
  },
  familyAvatar: {
    width: '100%',
    height: '100%',
  },
  addFamilyBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8,
    borderWidth: 2,
    borderColor: '#F8FAFC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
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
  
  // Card
  card: {
    borderRadius: 24,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#2563EB',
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
    backgroundColor: '#FFF',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  balanceLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  balanceLabel: {
    color: '#DBEAFE',
    fontSize: 12,
    fontWeight: '500',
  },
  balanceAmount: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  hideBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 12,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  actionIconContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 10,
    borderRadius: 20,
  },
  actionLabel: {
    color: '#EFF6FF',
    fontSize: 12,
    fontWeight: '500',
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  // Alert Widget
  alertWidget: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  alertIconBg: {
    backgroundColor: '#FEF9C3',
    padding: 8,
    borderRadius: 20,
  },
  alertTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  alertDesc: {
    fontSize: 11,
    color: '#64748B',
  },

  // Mini Pockets
  miniPocketScroll: {
    marginBottom: 20,
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  miniPocket: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    borderRadius: 16,
    padding: 12,
    width: 110,
    height: 90,
    justifyContent: 'space-between',
    marginRight: 12,
  },
  miniPocketIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniPocketInit: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  miniPocketName: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 2,
  },
  miniPocketBal: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  // Quick Services
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  quickServiceItem: {
    alignItems: 'center',
    gap: 6,
    width: '22%',
  },
  quickServiceIcon: {
    width: 50,
    height: 50,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickServiceLabel: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '500',
  },
});
