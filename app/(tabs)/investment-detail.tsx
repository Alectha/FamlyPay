import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Coins,
  Landmark,
  LightbulbIcon,
  Plus,
  QrCode,
  Shield,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet
} from 'lucide-react-native';
import React from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
  Alert
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

const NavItem = ({ id, icon: Icon, label, activeTab, onPress }: { id: string, icon: any, label: string, activeTab: string, onPress: () => void }) => {
  const isActive = activeTab === id;
  return (
    <TouchableOpacity onPress={onPress} style={styles.navItem}>
      <Icon size={24} color={isActive ? '#2563EB' : '#94A3B8'} />
      {label && <Text style={[styles.navLabel, { color: isActive ? '#2563EB' : '#94A3B8' }]}>{label}</Text>}
    </TouchableOpacity>
  );
};

export default function InvestmentDetailScreen() {
  const params = useLocalSearchParams();
  const investmentId = params.id as string;

  const showToast = (message: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('Info', message);
    }
  };

  // Data investasi
  const investments = {
    '1': {
      id: '1',
      name: 'Emas Digital',
      type: 'emas',
      icon: Coins,
      color: '#F59E0B',
      bgColor: '#FEF3C7',
      totalAmount: 'Rp 12.500.000',
      contributors: 5,
      maturityDate: undefined,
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
      buyers: [
        { id: '1', name: 'Budi', role: 'Ayah', avatar: require('@/assets/images/ayah.jpeg'), amount: 'Rp 4.200.000', weight: '7.2 gram', purchaseDate: '15 Jan 2026' },
        { id: '2', name: 'Siti', role: 'Ibu', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka', amount: 'Rp 3.100.000', weight: '5.3 gram', purchaseDate: '18 Jan 2026' },
        { id: '3', name: 'Raka', role: 'Anak Pertama', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka', amount: 'Rp 2.800.000', weight: '4.8 gram', purchaseDate: '20 Jan 2026' },
        { id: '4', name: 'Rina', role: 'Anak Kedua', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Lola', amount: 'Rp 2.400.000', weight: '4.1 gram', purchaseDate: '22 Jan 2026' },
      ],
    },
    '2': {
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
      growthHistory: undefined,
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
    '3': {
      id: '3',
      name: 'Reksadana Pasar Uang',
      type: 'reksadana',
      icon: Shield,
      color: '#10B981',
      bgColor: '#D1FAE5',
      totalAmount: 'Rp 6.250.000',
      contributors: 5,
      maturityDate: undefined,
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
      buyers: [
        { id: '1', name: 'Budi', role: 'Ayah', avatar: require('@/assets/images/ayah.jpeg'), amount: 'Rp 2.100.000', purchaseDate: '10 Jan 2026' },
        { id: '2', name: 'Siti', role: 'Ibu', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka', amount: 'Rp 1.500.000', purchaseDate: '12 Jan 2026' },
        { id: '3', name: 'Raka', role: 'Anak Pertama', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka', amount: 'Rp 1.300.000', purchaseDate: '15 Jan 2026' },
        { id: '4', name: 'Rina', role: 'Anak Kedua', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Lola', amount: 'Rp 1.350.000', purchaseDate: '18 Jan 2026' },
      ],
    },
  };

  const investment = investments[investmentId as keyof typeof investments];

  if (!investment) {
    return (
      <View style={styles.container}>
        <Text>Investment not found</Text>
      </View>
    );
  }

  const IconComponent = investment.icon;

  return (
    <View style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <ArrowLeft size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Investasi</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.investmentIcon, { backgroundColor: investment.bgColor, alignSelf: 'center', marginBottom: 16, width: 60, height: 60 }]}>
          <IconComponent size={32} color={investment.color} />
        </View>
        
        <Text style={styles.investmentName}>{investment.name}</Text>
        <Text style={styles.investmentDesc}>{investment.description}</Text>
        
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Total Investasi Keluarga</Text>
          <Text style={styles.amountValue}>{investment.totalAmount}</Text>
          <View style={styles.returnRate}>
            <TrendingUp size={16} color={investment.color} />
            <Text style={[styles.returnRateText, { color: investment.color }]}>Return: {investment.returnRate}</Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoGridItem}>
            <Text style={styles.infoLabel}>Risiko</Text>
            <Text style={styles.infoValue}>{investment.riskLevel}</Text>
          </View>
          <View style={styles.infoGridItem}>
            <Text style={styles.infoLabel}>Likuiditas</Text>
            <Text style={styles.infoValue}>{investment.liquiditas}</Text>
          </View>
          <View style={styles.infoGridItem}>
            <Text style={styles.infoLabel}>Min. Investasi</Text>
            <Text style={styles.infoValue}>{investment.minInvest}</Text>
          </View>
          <View style={styles.infoGridItem}>
            <Text style={styles.infoLabel}>Kontributor</Text>
            <Text style={styles.infoValue}>{investment.contributors} orang</Text>
          </View>
        </View>

        {'maturityDate' in investment && investment.maturityDate ? (
          <View style={styles.maturityInfo}>
            <Calendar size={16} color="#F59E0B" />
            <Text style={styles.maturityText}>Jatuh tempo: {investment.maturityDate}</Text>
          </View>
        ) : null}

        {/* Growth Chart - Only for Gold and RDPU */}
        {'growthHistory' in investment && investment.growthHistory ? (
          <View style={styles.chartSection}>
            <View style={styles.chartHeader}>
              <TrendingUp size={18} color={investment.color} />
              <Text style={styles.chartTitle}>Performa 12 Bulan Terakhir</Text>
            </View>
            <Text style={styles.chartSubtitle}>Nilai investasi dari bulan ke bulan</Text>
            
            {/* Performance Summary */}
            <View style={styles.performanceSummary}>
              <View style={styles.perfItem}>
                <Text style={styles.perfLabel}>Nilai Awal</Text>
                <Text style={styles.perfValue}>
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(investment.growthHistory[0].value)}
                </Text>
              </View>
              <View style={styles.perfItem}>
                <Text style={styles.perfLabel}>Nilai Saat Ini</Text>
                <Text style={[styles.perfValue, { color: investment.color }]}>
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(investment.growthHistory[investment.growthHistory.length - 1].value)}
                </Text>
              </View>
              <View style={styles.perfItem}>
                <Text style={styles.perfLabel}>Pertumbuhan</Text>
                <Text style={[styles.perfValue, { color: '#10B981' }]}>
                  +{(((investment.growthHistory[investment.growthHistory.length - 1].value - investment.growthHistory[0].value) / investment.growthHistory[0].value) * 100).toFixed(2)}%
                </Text>
              </View>
            </View>

            {/* Line Chart */}
            <View style={styles.lineChartContainer}>
              <View style={styles.lineChartCanvas}>
                {/* Grid Lines */}
                {[0, 1, 2, 3, 4].map((index) => (
                  <View key={index} style={[styles.gridLine, { top: `${index * 25}%` }]} />
                ))}
                
                {/* SVG Chart Line */}
                <Svg style={StyleSheet.absoluteFill} viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Draw connected line path */}
                  <Path
                    d={(() => {
                      const maxValue = Math.max(...investment.growthHistory!.map((d: { value: number }) => d.value));
                      const minValue = Math.min(...investment.growthHistory!.map((d: { value: number }) => d.value));
                      const range = maxValue - minValue;
                      
                      return investment.growthHistory!.map((data: { month: string; value: number }, index: number) => {
                        const x = (index / (investment.growthHistory!.length - 1)) * 100;
                        const y = 100 - (range > 0 ? ((data.value - minValue) / range) * 100 : 50);
                        return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                      }).join(' ');
                    })()}
                    stroke={investment.color}
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  
                  {/* Draw data points */}
                  {investment.growthHistory!.map((data: { month: string; value: number }, index: number) => {
                    const maxValue = Math.max(...investment.growthHistory!.map((d: { value: number }) => d.value));
                    const minValue = Math.min(...investment.growthHistory!.map((d: { value: number }) => d.value));
                    const range = maxValue - minValue;
                    const x = (index / (investment.growthHistory!.length - 1)) * 100;
                    const y = 100 - (range > 0 ? ((data.value - minValue) / range) * 100 : 50);
                    
                    return (
                      <Circle
                        key={index}
                        cx={x}
                        cy={y}
                        r="2"
                        fill={investment.color}
                        stroke="#FFF"
                        strokeWidth="1"
                      />
                    );
                  })}
                </Svg>
              </View>
              
              {/* X-axis labels */}
              <View style={styles.xAxisLabels}>
                {investment.growthHistory.filter((_: any, i: number) => i % 2 === 0).map((data: { month: string }, index: number) => (
                  <Text key={index} style={styles.xAxisLabel}>{data.month}</Text>
                ))}
              </View>
            </View>

            {/* Buyers List Section */}
            {investment.buyers && (
              <View style={styles.buyersSection}>
                <View style={styles.buyersHeader}>
                  <Users size={18} color={investment.color} />
                  <Text style={styles.buyersTitle}>Pemegang Aset</Text>
                </View>
                <Text style={styles.buyersSubtitle}>{investment.buyers.length} anggota memiliki {investment.name.toLowerCase()}</Text>
                
                <View style={styles.buyersList}>
                  {investment.buyers.map((buyer: any) => (
                    <View key={buyer.id} style={styles.buyerCard}>
                      <Image 
                        source={typeof buyer.avatar === 'string' ? { uri: buyer.avatar } : buyer.avatar} 
                        style={styles.buyerAvatar} 
                      />
                      <View style={styles.buyerInfo}>
                        <Text style={styles.buyerName}>{buyer.name}</Text>
                        <Text style={styles.buyerRole}>{buyer.role}</Text>
                      </View>
                      <View style={styles.buyerAmountContainer}>
                        <Text style={styles.buyerAmount}>{buyer.amount}</Text>
                        {buyer.weight && <Text style={styles.buyerWeight}>{buyer.weight}</Text>}
                        <Text style={styles.buyerDate}>{buyer.purchaseDate}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        ) : null}

        {/* Education Section */}
        <View style={styles.educationSection}>
          <View style={styles.educationHeader}>
            <LightbulbIcon size={20} color="#F59E0B" />
            <Text style={styles.educationTitle}>{investment.educationContent.title}</Text>
          </View>
          <Text style={styles.educationDesc}>{investment.educationContent.description}</Text>
          
          <View style={styles.educationSubsection}>
            <Text style={styles.educationSubtitle}>✓ Keuntungan:</Text>
            {investment.educationContent.advantages.map((advantage, index) => (
              <Text key={index} style={styles.educationPoint}>• {advantage}</Text>
            ))}
          </View>

          <View style={styles.educationSubsection}>
            <Text style={styles.educationSubtitle}>⚠ Risiko:</Text>
            {investment.educationContent.risks.map((risk, index) => (
              <Text key={index} style={styles.educationPoint}>• {risk}</Text>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.actionBtn}
            onPress={() => {
              showToast('Tambah kontribusi');
              router.back();
            }}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={[investment.color, investment.color]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.actionBtnGradient}
            >
              <Plus size={18} color="#FFF" />
              <Text style={styles.actionText}>Tambah Kontribusi</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            onPress={() => {
              showToast('Lihat riwayat');
            }}
            activeOpacity={0.7}
          >
            <Clock size={18} color="#64748B" />
            <Text style={styles.actionTextSecondary}>Riwayat</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* --- BOTTOM NAV --- */}
      <View style={styles.bottomNav}>
        <NavItem id="home" icon={Wallet} label="Pay" activeTab="invest" onPress={() => router.push('/(tabs)')} />
        <NavItem id="wise" icon={ShieldCheck} label="Wise" activeTab="invest" onPress={() => router.push('/(tabs)')} />
        
        {/* Spacer untuk scan button */}
        <View style={styles.scanSpacer} />
        
        <NavItem id="invest" icon={TrendingUp} label="Invest" activeTab="invest" onPress={() => router.back()} />
        <NavItem id="profile" icon={Users} label="Profile" activeTab="invest" onPress={() => router.push('/(tabs)')} />
        
        {/* Scan button positioned absolutely in center */}
        <TouchableOpacity 
          onPress={() => router.push('/(tabs)')} 
          style={styles.scanBtn}
          activeOpacity={0.9}
        >
          <QrCode size={32} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 50,
    paddingBottom: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  investmentIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  investmentName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  investmentDesc: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 20,
  },
  amountCard: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
  },
  amountValue: {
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
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  infoGridItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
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
  buyersSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  buyersHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  buyersTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  buyersSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 12,
  },
  buyersList: {
    gap: 10,
  },
  buyerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  buyerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    backgroundColor: '#F1F5F9',
  },
  buyerInfo: {
    flex: 1,
  },
  buyerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  buyerRole: {
    fontSize: 11,
    color: '#64748B',
  },
  buyerAmountContainer: {
    alignItems: 'flex-end',
  },
  buyerAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  buyerWeight: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F59E0B',
    marginBottom: 2,
  },
  buyerDate: {
    fontSize: 10,
    color: '#94A3B8',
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
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  actionBtnSecondary: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  actionTextSecondary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  // Bottom Nav
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    flex: 1,
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  scanSpacer: {
    width: 80,
  },
  scanBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#94A3B8',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    left: '57%',
    marginLeft: -32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
});
