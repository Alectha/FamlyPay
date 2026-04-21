import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft, ChartSpline, CircleCheck, Rocket, Shield, Sparkles, Trophy, TrendingUp, Wallet, Clock3 } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';

type FocusMode = 'wow' | 'growth' | 'safety';
type Period = '3B' | '6B' | '12B';
type LeaderboardMode = 'invest' | 'withdraw';
type HarmonyTheme = 'iris' | 'mint' | 'sun';

export default function FamReportScreen() {
  const screenWidth = Dimensions.get('window').width;
  const [focusMode, setFocusMode] = useState<FocusMode>('wow');
  const [period, setPeriod] = useState<Period>('6B');
  const [activeInsight, setActiveInsight] = useState<'tempo' | 'runway' | 'return'>('tempo');
  const [leaderboardMode, setLeaderboardMode] = useState<LeaderboardMode>('invest');
  const [harmonyTheme, setHarmonyTheme] = useState<HarmonyTheme>('iris');
  const [doneMission, setDoneMission] = useState<string[]>([]);

  const harmonyPalettes: Record<
    HarmonyTheme,
    {
      label: string;
      bg: [string, string, string];
      blobOne: string;
      blobTwo: string;
      accent: string;
      accentSoft: string;
      accentStrong: string;
    }
  > = {
    iris: {
      label: 'Iris',
      bg: ['#F5F3FF', '#EEF2FF', '#E0E7FF'],
      blobOne: 'rgba(167,139,250,0.20)',
      blobTwo: 'rgba(129,140,248,0.16)',
      accent: '#6366F1',
      accentSoft: '#E0E7FF',
      accentStrong: '#4338CA',
    },
    mint: {
      label: 'Mint',
      bg: ['#ECFDF5', '#F0FDFA', '#CCFBF1'],
      blobOne: 'rgba(45,212,191,0.20)',
      blobTwo: 'rgba(110,231,183,0.16)',
      accent: '#14B8A6',
      accentSoft: '#CCFBF1',
      accentStrong: '#0F766E',
    },
    sun: {
      label: 'Sunset',
      bg: ['#FFFBEB', '#FFF7ED', '#FEF3C7'],
      blobOne: 'rgba(251,191,36,0.20)',
      blobTwo: 'rgba(251,146,60,0.16)',
      accent: '#F59E0B',
      accentSoft: '#FEF3C7',
      accentStrong: '#B45309',
    },
  };

  const pocketAllocations = [
    { name: 'Tagihan Rutin', amount: 7500000 },
    { name: 'Kebutuhan Keluarga', amount: 4900000 },
    { name: 'Dana Darurat', amount: 5000000 },
    { name: 'Tabungan Anak', amount: 1600000 },
  ];

  const investmentPortfolio = [
    { name: 'Emas Digital', amount: 12500000, annualReturn: 10.4 },
    { name: 'Deposito', amount: 10000000, annualReturn: 5.6 },
    { name: 'Reksadana Pasar Uang', amount: 6250000, annualReturn: 6.8 },
  ];

  const plannedPayments = 18;
  const onTimePayments = 15;
  const consistencyTempo = Math.round((onTimePayments / plannedPayments) * 100);

  const totalPocketFunds = pocketAllocations.reduce((acc, item) => acc + item.amount, 0);
  const totalInvestmentFunds = investmentPortfolio.reduce((acc, item) => acc + item.amount, 0);
  const weightedReturn =
    investmentPortfolio.reduce((acc, item) => acc + item.amount * item.annualReturn, 0) /
    totalInvestmentFunds;

  const emergencyFundAmount = pocketAllocations.find((item) => item.name === 'Dana Darurat')?.amount ?? 0;
  const monthlyEssentialExpense =
    (pocketAllocations.find((item) => item.name === 'Tagihan Rutin')?.amount ?? 0) +
    (pocketAllocations.find((item) => item.name === 'Kebutuhan Keluarga')?.amount ?? 0);
  const runwayMonths = monthlyEssentialExpense > 0 ? emergencyFundAmount / monthlyEssentialExpense : 0;
  const emergencyRatio = Math.round((emergencyFundAmount / totalPocketFunds) * 100);

  const healthScore = Math.min(
    100,
    Math.round(consistencyTempo * 0.45 + weightedReturn * 4 + emergencyRatio * 0.25)
  );

  const focusConfig: Record<FocusMode, { label: string; icon: React.ReactNode; colors: [string, string]; note: string }> = {
    wow: {
      label: 'Mood Cerah',
      icon: <Sparkles size={14} color="#334155" />,
      colors: ['#EDE9FE', '#DBEAFE'],
      note: 'Semua insight ditampilkan ringan, fun, dan mudah dicerna.',
    },
    growth: {
      label: 'Boost Growth',
      icon: <Rocket size={14} color="#115E59" />,
      colors: ['#D1FAE5', '#CCFBF1'],
      note: `Fokus mengejar return ${weightedReturn.toFixed(1)}% ke level > 9.5%.`,
    },
    safety: {
      label: 'Safe Mode',
      icon: <Shield size={14} color="#92400E" />,
      colors: ['#FEF3C7', '#FFEDD5'],
      note: `Runway ${runwayMonths.toFixed(1)} bulan perlu dijaga menuju target 6 bulan.`,
    },
  };

  const trendByPeriod = useMemo(
    () => ({
      '3B': {
        months: ['Feb', 'Mar', 'Apr'],
        values: [79, 83, healthScore],
      },
      '6B': {
        months: ['Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr'],
        values: [72, 76, 74, 79, 83, healthScore],
      },
      '12B': {
        months: ['Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr'],
        values: [66, 69, 68, 70, 73, 71, 72, 76, 74, 79, 83, healthScore],
      },
    }),
    [healthScore]
  );

  const trendValues = trendByPeriod[period].values;
  const trendMonths = trendByPeriod[period].months;
  const trendWidth = Math.max(230, screenWidth - 72);
  const trendHeight = 118;
  const trendMin = Math.min(...trendValues);
  const trendMax = Math.max(...trendValues);
  const trendRange = Math.max(1, trendMax - trendMin);
  const trendPoints = trendValues
    .map((value, index) => {
      const x = index * (trendWidth / (trendValues.length - 1));
      const y = trendHeight - ((value - trendMin) / trendRange) * trendHeight;
      return `${x},${y}`;
    })
    .join(' ');

  const gaugeSize = 118;
  const gaugeStroke = 11;
  const gaugeRadius = (gaugeSize - gaugeStroke) / 2;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCirc * (1 - healthScore / 100);

  const topInvestment = [...investmentPortfolio].sort((a, b) => b.amount - a.amount)[0];
  const concentration = Math.round((topInvestment.amount / totalInvestmentFunds) * 100);

  const missions = [
    {
      id: 'm1',
      title: 'Aktifkan auto-reminder tagihan',
      detail: 'Targetkan ketepatan pembayaran naik ke 92% bulan ini.',
      color: ['#E0E7FF', '#DBEAFE'] as [string, string],
    },
    {
      id: 'm2',
      title: 'Tambah dana darurat mingguan',
      detail: 'Setor rutin Rp300.000 tiap minggu selama 8 minggu.',
      color: ['#D1FAE5', '#CCFBF1'] as [string, string],
    },
    {
      id: 'm3',
      title: 'Kurangi konsentrasi portofolio',
      detail: `Turunkan porsi ${topInvestment.name} ke bawah 45%.`,
      color: ['#FEF3C7', '#FFEDD5'] as [string, string],
    },
  ];

  const familyLeague = [
    {
      name: 'Budi',
      role: 'Ayah',
      avatar: 'B',
      investCount: 18,
      withdrawCount: 4,
      fastestWithdraw: 2.4,
      color: ['#C7D2FE', '#DBEAFE'] as [string, string],
    },
    {
      name: 'Siti',
      role: 'Ibu',
      avatar: 'S',
      investCount: 14,
      withdrawCount: 6,
      fastestWithdraw: 1.8,
      color: ['#A7F3D0', '#CCFBF1'] as [string, string],
    },
    {
      name: 'Raka',
      role: 'Anak Pertama',
      avatar: 'R',
      investCount: 9,
      withdrawCount: 3,
      fastestWithdraw: 3.1,
      color: ['#FDE68A', '#FEF3C7'] as [string, string],
    },
    {
      name: 'Rina',
      role: 'Anak Kedua',
      avatar: 'R',
      investCount: 7,
      withdrawCount: 8,
      fastestWithdraw: 1.2,
      color: ['#E9D5FF', '#DDD6FE'] as [string, string],
    },
  ];

  const topInvestor = [...familyLeague].sort((a, b) => b.investCount - a.investCount)[0];
  const topWithdrawRequest = [...familyLeague].sort((a, b) => b.withdrawCount - a.withdrawCount)[0];
  const fastestWithdrawer = [...familyLeague].sort((a, b) => a.fastestWithdraw - b.fastestWithdraw)[0];

  const insightCards = {
    tempo: {
      title: 'Tempo Radar',
      headline: `${consistencyTempo}% On-Time`,
      body: `Dari ${plannedPayments} transaksi, ${onTimePayments} tepat waktu. Tinggal sedikit lagi ke zona hijau premium.`,
      colors: ['#DCFCE7', '#D1FAE5'] as [string, string],
    },
    runway: {
      title: 'Runway Pulse',
      headline: `${runwayMonths.toFixed(1)} Bulan`,
      body: 'Ketahanan kas sudah bagus untuk ritme saat ini, namun idealnya dorong menuju 6 bulan.',
      colors: ['#E0E7FF', '#DBEAFE'] as [string, string],
    },
    return: {
      title: 'Return Booster',
      headline: `${weightedReturn.toFixed(1)}% / Tahun`,
      body: 'Portofolio cukup sehat. Rebalancing ringan bisa meningkatkan rasio risiko vs imbal hasil.',
      colors: ['#EDE9FE', '#DDD6FE'] as [string, string],
    },
  };

  const formatIdr = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(value);

  const toggleMission = (id: string) => {
    setDoneMission((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const active = focusConfig[focusMode];
  const palette = harmonyPalettes[harmonyTheme];
  const leaderboardList =
    leaderboardMode === 'invest'
      ? [...familyLeague].sort((a, b) => b.investCount - a.investCount)
      : [...familyLeague].sort((a, b) => b.withdrawCount - a.withdrawCount);

  const evaluationSuggestions = [
    {
      title: 'Rencana 30 Hari: Disiplin Tempo',
      priority: 'Prioritas Tinggi',
      detail: `Targetkan on-time payment naik dari ${consistencyTempo}% ke minimal 92% dengan auto-reminder dan auto-debit untuk tagihan rutin.`,
    },
    {
      title: 'Rencana 60 Hari: Stabilitas Dana',
      priority: 'Prioritas Menengah',
      detail: `Runway saat ini ${runwayMonths.toFixed(1)} bulan. Dorong setoran dana darurat bertahap hingga mencapai target 6 bulan kebutuhan pokok.`,
    },
    {
      title: 'Rencana 90 Hari: Pola Keluarga',
      priority: 'Prioritas Menengah',
      detail: `${topInvestor.name} bisa jadi role model investasi, sementara pola pencairan ${topWithdrawRequest.name} perlu dibahas agar kas keluarga tetap sehat.`,
    },
  ];

  const focusMood =
    focusMode === 'wow'
      ? 'Fun mode aktif, cocok buat review santai.'
      : focusMode === 'growth'
        ? 'Growth mode aktif, fokus dorong performa.'
        : 'Safe mode aktif, prioritas kestabilan keluarga.';

  const handleSurprise = () => {
    const nextTheme: Record<HarmonyTheme, HarmonyTheme> = {
      iris: 'mint',
      mint: 'sun',
      sun: 'iris',
    };
    const nextFocus: Record<FocusMode, FocusMode> = {
      wow: 'growth',
      growth: 'safety',
      safety: 'wow',
    };
    setHarmonyTheme((prev) => nextTheme[prev]);
    setFocusMode((prev) => nextFocus[prev]);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={palette.bg} style={styles.bgGradient} />
      <View style={[styles.blobOne, { backgroundColor: palette.blobOne }]} />
      <View style={[styles.blobTwo, { backgroundColor: palette.blobTwo }]} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>FamReport Studio</Text>
          <Text style={styles.headerSubTitle}>Modern, color-harmony, playful</Text>
        </View>
        <TouchableOpacity onPress={handleSurprise} style={[styles.headerAction, { borderColor: palette.accent }]}> 
          <Sparkles size={16} color={palette.accentStrong} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.themeRow}>
          {(Object.keys(harmonyPalettes) as HarmonyTheme[]).map((themeKey) => {
            const isActiveTheme = harmonyTheme === themeKey;
            const themePalette = harmonyPalettes[themeKey];

            return (
              <TouchableOpacity
                key={themeKey}
                style={[
                  styles.themeChip,
                  isActiveTheme && {
                    backgroundColor: themePalette.accentSoft,
                    borderColor: themePalette.accent,
                  },
                ]}
                onPress={() => setHarmonyTheme(themeKey)}
                activeOpacity={0.85}
              >
                <View style={[styles.themeDot, { backgroundColor: themePalette.accent }]} />
                <Text
                  style={[
                    styles.themeChipText,
                    isActiveTheme && { color: themePalette.accentStrong },
                  ]}
                >
                  {themePalette.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <LinearGradient
          colors={active.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.heroCard, { borderColor: palette.accent, shadowColor: palette.accentStrong }]}
        >
          <View style={styles.heroTop}>
            <View style={[styles.badgePill, { backgroundColor: '#FFFFFFCC' }]}>
              {active.icon}
              <Text style={styles.badgeText}>{active.label}</Text>
            </View>
            <View style={[styles.heroMiniBadge, { backgroundColor: palette.accentSoft }]}>
              <Text style={[styles.heroMiniBadgeText, { color: palette.accentStrong }]}>Fresh</Text>
            </View>
          </View>

          <View style={styles.heroMainRow}>
            <View
              style={[
                styles.gaugeWrap,
                {
                  backgroundColor: palette.accentSoft,
                  borderColor: palette.accent,
                },
              ]}
            >
              <Svg width={gaugeSize} height={gaugeSize}>
                <Circle
                  cx={gaugeSize / 2}
                  cy={gaugeSize / 2}
                  r={gaugeRadius}
                  stroke="#CBD5E1"
                  strokeWidth={gaugeStroke}
                  fill="transparent"
                />
                <Circle
                  cx={gaugeSize / 2}
                  cy={gaugeSize / 2}
                  r={gaugeRadius}
                  stroke={palette.accentStrong}
                  strokeWidth={gaugeStroke}
                  fill="transparent"
                  strokeDasharray={`${gaugeCirc} ${gaugeCirc}`}
                  strokeDashoffset={gaugeOffset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${gaugeSize / 2} ${gaugeSize / 2})`}
                />
              </Svg>
              <View style={[styles.gaugeCenter, { backgroundColor: '#FFFFFFE6' }]}>
                <Text style={styles.gaugeValue}>{healthScore}</Text>
                <Text style={[styles.gaugeSmall, { color: palette.accentStrong }]}>Skor</Text>
              </View>
            </View>

            <View style={styles.heroTextWrap}>
              <Text style={styles.heroTitle}>Laporan keluarga kamu lagi naik tren</Text>
              <Text style={styles.heroBody}>{active.note}</Text>
            </View>
          </View>

          <View style={[styles.heroFunRow, { borderColor: `${palette.accent}55` }]}>
            <Text style={styles.heroFunText}>{focusMood}</Text>
            <TouchableOpacity
              style={[styles.heroFunButton, { backgroundColor: palette.accentSoft }]}
              onPress={handleSurprise}
              activeOpacity={0.85}
            >
              <Text style={[styles.heroFunButtonText, { color: palette.accentStrong }]}>Surprise Me</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.focusRow}>
          <TouchableOpacity
            style={[styles.focusChip, focusMode === 'wow' && styles.focusChipBlue]}
            onPress={() => setFocusMode('wow')}
          >
            <Sparkles size={13} color={focusMode === 'wow' ? palette.accentStrong : '#64748B'} />
            <Text style={[styles.focusChipText, focusMode === 'wow' && styles.focusChipTextBlue]}>Play</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.focusChip, focusMode === 'growth' && styles.focusChipGreen]}
            onPress={() => setFocusMode('growth')}
          >
            <Rocket size={13} color={focusMode === 'growth' ? '#047857' : '#64748B'} />
            <Text style={[styles.focusChipText, focusMode === 'growth' && styles.focusChipTextGreen]}>Grow</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.focusChip, focusMode === 'safety' && styles.focusChipOrange]}
            onPress={() => setFocusMode('safety')}
          >
            <Shield size={13} color={focusMode === 'safety' ? '#B45309' : '#64748B'} />
            <Text style={[styles.focusChipText, focusMode === 'safety' && styles.focusChipTextOrange]}>Protect</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statRow}>
          <View style={[styles.statCardSoft, { backgroundColor: '#FFFFFFD9', borderColor: `${palette.accent}40` }]}>
            <Text style={styles.statLabel}>Pocket</Text>
            <Text style={styles.statValue}>{formatIdr(totalPocketFunds)}</Text>
          </View>
          <View style={[styles.statCardSoft, { backgroundColor: '#FFFFFFD9', borderColor: `${palette.accent}40` }]}>
            <Text style={styles.statLabel}>Invest</Text>
            <Text style={styles.statValue}>{formatIdr(totalInvestmentFunds)}</Text>
          </View>
        </View>

        <View style={styles.heroStrip}>
          <View style={[styles.heroStripItem, { borderColor: `${palette.accent}35`, backgroundColor: '#FFFFFFD9' }]}>
            <Wallet size={14} color={palette.accentStrong} />
            <Text style={styles.heroStripText}>Dana darurat</Text>
            <Text style={styles.heroStripValue}>{runwayMonths.toFixed(1)} bln</Text>
          </View>
          <View style={[styles.heroStripItem, { borderColor: `${palette.accent}35`, backgroundColor: '#FFFFFFD9' }]}>
            <TrendingUp size={14} color={palette.accentStrong} />
            <Text style={styles.heroStripText}>Return</Text>
            <Text style={styles.heroStripValue}>{weightedReturn.toFixed(1)}%</Text>
          </View>
          <View style={[styles.heroStripItem, { borderColor: `${palette.accent}35`, backgroundColor: '#FFFFFFD9' }]}>
            <Clock3 size={14} color={palette.accentStrong} />
            <Text style={styles.heroStripText}>Tempo</Text>
            <Text style={styles.heroStripValue}>{consistencyTempo}%</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Tap Insight</Text>
        <View style={styles.insightSwitchRow}>
          <TouchableOpacity
            style={[
              styles.insightMiniChip,
              activeInsight === 'tempo' && [styles.insightMiniChipActive, { backgroundColor: palette.accentSoft }],
            ]}
            onPress={() => setActiveInsight('tempo')}
          >
            <Text
              style={[
                styles.insightMiniChipText,
                activeInsight === 'tempo' && [styles.insightMiniChipTextActive, { color: palette.accentStrong }],
              ]}
            >
              Tempo
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.insightMiniChip,
              activeInsight === 'runway' && [styles.insightMiniChipActive, { backgroundColor: palette.accentSoft }],
            ]}
            onPress={() => setActiveInsight('runway')}
          >
            <Text
              style={[
                styles.insightMiniChipText,
                activeInsight === 'runway' && [styles.insightMiniChipTextActive, { color: palette.accentStrong }],
              ]}
            >
              Runway
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.insightMiniChip,
              activeInsight === 'return' && [styles.insightMiniChipActive, { backgroundColor: palette.accentSoft }],
            ]}
            onPress={() => setActiveInsight('return')}
          >
            <Text
              style={[
                styles.insightMiniChipText,
                activeInsight === 'return' && [styles.insightMiniChipTextActive, { color: palette.accentStrong }],
              ]}
            >
              Return
            </Text>
          </TouchableOpacity>
        </View>
        <LinearGradient
          colors={insightCards[activeInsight].colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.insightCard}
        >
          <Text style={styles.insightTitle}>{insightCards[activeInsight].title}</Text>
          <Text style={styles.insightHeadline}>{insightCards[activeInsight].headline}</Text>
          <Text style={styles.insightBody}>{insightCards[activeInsight].body}</Text>
        </LinearGradient>

        <View style={[styles.trendCard, { borderColor: `${palette.accent}40`, backgroundColor: '#FFFFFFDE' }]}>
          <View style={styles.trendHeader}>
            <View style={styles.trendTitleRow}>
              <ChartSpline size={14} color={palette.accent} />
              <Text style={styles.trendTitle}>Trend Board</Text>
            </View>
            <View style={styles.periodRow}>
              {(['3B', '6B', '12B'] as const).map((p) => (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.periodChip,
                    period === p && [styles.periodChipActive, { backgroundColor: palette.accentSoft, borderColor: `${palette.accent}45` }],
                  ]}
                  onPress={() => setPeriod(p)}
                >
                  <Text
                    style={[
                      styles.periodChipText,
                      period === p && [styles.periodChipTextActive, { color: palette.accentStrong }],
                    ]}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View>
              <Svg width={trendWidth} height={trendHeight + 10}>
                <Polyline
                  points={trendPoints}
                  fill="none"
                  stroke={palette.accent}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <View style={styles.monthRow}>
                {trendMonths.map((month) => (
                  <Text key={month} style={styles.monthText}>{month}</Text>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        <Text style={styles.sectionTitle}>Pocket Playground</Text>
        <View style={styles.pocketGrid}>
          {pocketAllocations.map((item, index) => {
            const ratio = Math.round((item.amount / totalPocketFunds) * 100);
            const gradients: [string, string][] = [
              ['#DBEAFE', '#E0E7FF'],
              ['#CCFBF1', '#D1FAE5'],
              ['#FFEDD5', '#FEF3C7'],
              ['#EDE9FE', '#DDD6FE'],
            ];

            return (
              <LinearGradient
                key={item.name}
                colors={gradients[index % gradients.length]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.pocketTile}
              >
                <Text style={styles.pocketTileName}>{item.name}</Text>
                <Text style={styles.pocketTileAmount}>{formatIdr(item.amount)}</Text>
                <View style={styles.pocketRatioBadge}>
                  <Text style={styles.pocketRatioText}>{ratio}%</Text>
                </View>
              </LinearGradient>
            );
          })}
        </View>

        <View style={[styles.missionCard, { borderColor: `${palette.accent}35`, backgroundColor: '#FFFFFFE0' }]}>
          <Text style={styles.missionTitle}>Mission Tracker</Text>
          <Text style={styles.missionSub}>Tap mission untuk tandai progres mingguan.</Text>
          {missions.map((mission) => {
            const done = doneMission.includes(mission.id);
            return (
              <TouchableOpacity
                key={mission.id}
                style={styles.missionItem}
                onPress={() => toggleMission(mission.id)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={mission.color}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.missionDot}
                >
                  {done && <CircleCheck size={12} color="#334155" />}
                </LinearGradient>
                <View style={styles.missionTextWrap}>
                  <Text style={[styles.missionItemTitle, done && styles.missionDone]}>{mission.title}</Text>
                  <Text style={styles.missionItemDetail}>{mission.detail}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={[styles.leaderboardCard, { borderColor: `${palette.accent}35`, backgroundColor: '#FFFFFFE0' }]}>
          <View style={styles.leaderboardHeader}>
            <View>
              <Text style={styles.missionTitle}>Family League</Text>
              <Text style={styles.missionSub}>Siapa paling aktif investasi dan siapa paling duluan minta cair?</Text>
            </View>
            <Trophy size={18} color={palette.accentStrong} />
          </View>

          <View style={styles.leagueSwitchRow}>
            <TouchableOpacity
              style={[
                styles.leagueChip,
                leaderboardMode === 'invest' && [styles.leagueChipActiveBlue, { backgroundColor: palette.accentSoft, borderColor: `${palette.accent}45` }],
              ]}
              onPress={() => setLeaderboardMode('invest')}
            >
              <Text
                style={[
                  styles.leagueChipText,
                  leaderboardMode === 'invest' && [styles.leagueChipTextActiveBlue, { color: palette.accentStrong }],
                ]}
              >
                Paling Sering Invest
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.leagueChip,
                leaderboardMode === 'withdraw' && [styles.leagueChipActiveOrange, { backgroundColor: palette.accentSoft, borderColor: `${palette.accent}45` }],
              ]}
              onPress={() => setLeaderboardMode('withdraw')}
            >
              <Text
                style={[
                  styles.leagueChipText,
                  leaderboardMode === 'withdraw' && [styles.leagueChipTextActiveOrange, { color: palette.accentStrong }],
                ]}
              >
                Paling Sering Cair
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.leagueStatsRow}>
            <View style={[styles.leagueStatsCard, { backgroundColor: palette.accentSoft }]}>
              <Text style={styles.leagueStatsLabel}>Juara Mode Ini</Text>
              <Text style={styles.leagueStatsValue}>{leaderboardList[0]?.name}</Text>
            </View>
            <View style={[styles.leagueStatsCard, { backgroundColor: '#F8FAFC' }]}>
              <Text style={styles.leagueStatsLabel}>Paling Ramai</Text>
              <Text style={styles.leagueStatsValue}>
                {leaderboardMode === 'invest' ? `${topInvestor.investCount}x invest` : `${topWithdrawRequest.withdrawCount}x cair`}
              </Text>
            </View>
          </View>

          {leaderboardList.map((member, index) => {
            const metricValue = leaderboardMode === 'invest' ? member.investCount : member.withdrawCount;
            const metricLabel = leaderboardMode === 'invest' ? 'transaksi invest' : 'permintaan cair';
            const rankColor = index === 0 ? '#F59E0B' : index === 1 ? '#94A3B8' : '#B45309';
            const medalText = index === 0 ? 'Gold' : index === 1 ? 'Silver' : 'Bronze';
            const medalBg = index === 0 ? '#FEF3C7' : index === 1 ? '#E2E8F0' : '#FDE68A';

            return (
              <View key={member.name} style={styles.leagueRow}>
                <LinearGradient colors={member.color} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.leagueAvatar}>
                  <Text style={styles.leagueAvatarText}>{member.avatar}</Text>
                </LinearGradient>
                <View style={styles.leagueInfo}>
                  <View style={styles.leagueInfoTop}>
                    <Text style={styles.leagueName}>{member.name}</Text>
                    <View style={[styles.rankPill, { backgroundColor: medalBg }]}>
                      <Text style={[styles.rankPillText, { color: rankColor }]}>{medalText}</Text>
                    </View>
                  </View>
                  <Text style={styles.leagueRole}>{member.role}</Text>
                  <Text style={styles.leagueMetric}>{metricValue} {metricLabel}</Text>
                </View>
              </View>
            );
          })}

          <View style={styles.leagueHighlightRow}>
            <View style={[styles.leagueHighlightCard, { backgroundColor: '#DBEAFE' }]}>
              <Text style={styles.leagueHighlightLabel}>Top Investor</Text>
              <Text style={styles.leagueHighlightValue}>{topInvestor.name}</Text>
              <Text style={styles.leagueHighlightNote}>{topInvestor.investCount} kali invest</Text>
            </View>
            <View style={[styles.leagueHighlightCard, { backgroundColor: '#FEF3C7' }]}>
              <Text style={styles.leagueHighlightLabel}>Pencairan Tercepat</Text>
              <Text style={styles.leagueHighlightValue}>{fastestWithdrawer.name}</Text>
              <Text style={styles.leagueHighlightNote}>{fastestWithdrawer.fastestWithdraw.toFixed(1)} hari rata-rata cair</Text>
            </View>
          </View>

          <View style={styles.leagueCallout}>
            <Text style={styles.leagueCalloutText}>
              {leaderboardMode === 'invest'
                ? `${topInvestor.name} adalah bintang investasi keluarga saat ini. ${leaderboardList[1]?.name} mengikuti di posisi kedua.`
                : `${topWithdrawRequest.name} paling sering mengajukan pencairan dana duluan, sementara ${fastestWithdrawer.name} paling cepat proses cairnya.`}
            </Text>
          </View>
        </View>

        <View style={[styles.evaluationCard, { borderColor: `${palette.accent}35`, backgroundColor: '#FFFFFFE5' }]}>
          <View style={styles.evaluationHeader}>
            <Text style={styles.evaluationTitle}>Saran Evaluasi Kedepan</Text>
            <View style={[styles.evaluationBadge, { backgroundColor: palette.accentSoft }]}> 
              <Text style={[styles.evaluationBadgeText, { color: palette.accentStrong }]}>Next 3 Months</Text>
            </View>
          </View>

          {evaluationSuggestions.map((item, index) => (
            <View key={item.title} style={[styles.evaluationItem, { borderColor: `${palette.accent}30` }]}>
              <View style={styles.evaluationItemHeader}>
                <View style={[styles.evaluationIndexPill, { backgroundColor: palette.accentSoft }]}> 
                  <Text style={[styles.evaluationIndexText, { color: palette.accentStrong }]}>{index + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.evaluationItemTitle}>{item.title}</Text>
                  <Text style={styles.evaluationPriority}>{item.priority}</Text>
                </View>
              </View>
              <Text style={styles.evaluationDetail}>{item.detail}</Text>
            </View>
          ))}
        </View>

        <LinearGradient colors={[palette.accentSoft, '#FFFFFF']} style={[styles.footerCard, { borderColor: `${palette.accent}35` }]}>
          <Text style={styles.footerText}>
            Snapshot cepat: tempo {consistencyTempo}%, runway {runwayMonths.toFixed(1)} bulan, return {weightedReturn.toFixed(1)}%,
            konsentrasi {concentration}% di {topInvestment.name}.
          </Text>
        </LinearGradient>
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
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  blobOne: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 999,
    backgroundColor: 'rgba(167,139,250,0.12)',
    top: -40,
    right: -30,
  },
  blobTwo: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 999,
    backgroundColor: 'rgba(186,230,253,0.18)',
    bottom: 40,
    left: -25,
  },
  header: {
    marginTop: 52,
    marginHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D6E4FF',
    backgroundColor: '#FFFFFF',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerSubTitle: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 1,
  },
  headerAction: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    backgroundColor: '#FFFFFFE6',
  },
  content: {
    paddingHorizontal: 18,
    paddingBottom: 34,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  themeChip: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 7,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  themeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  themeChipText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '700',
  },
  heroCard: {
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 4,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badgePill: {
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.55)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  badgeText: {
    color: '#334155',
    fontSize: 11,
    fontWeight: '700',
  },
  heroMiniBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  heroMiniBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  heroMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  gaugeWrap: {
    width: 118,
    height: 118,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderRadius: 59,
    borderWidth: 1,
  },
  gaugeCenter: {
    position: 'absolute',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  gaugeValue: {
    color: '#1E293B',
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 29,
  },
  gaugeSmall: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '700',
  },
  heroTextWrap: {
    flex: 1,
  },
  heroTitle: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  heroBody: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 18,
  },
  heroFunRow: {
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 14,
    backgroundColor: '#FFFFFFB8',
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  heroFunText: {
    flex: 1,
    fontSize: 11,
    color: '#334155',
    fontWeight: '600',
  },
  heroFunButton: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  heroFunButtonText: {
    fontSize: 10,
    fontWeight: '800',
  },
  focusRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  focusChip: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  focusChipBlue: {
    backgroundColor: '#DBEAFE',
    borderColor: '#93C5FD',
  },
  focusChipGreen: {
    backgroundColor: '#CCFBF1',
    borderColor: '#5EEAD4',
  },
  focusChipOrange: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FCD34D',
  },
  focusChipText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
  },
  focusChipTextBlue: {
    color: '#1D4ED8',
  },
  focusChipTextGreen: {
    color: '#047857',
  },
  focusChipTextOrange: {
    color: '#B45309',
  },
  statRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  statCardSoft: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  statLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 3,
  },
  statValue: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '800',
    marginBottom: 7,
    letterSpacing: 0.5,
  },
  insightSwitchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  insightMiniChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#F1F5F9',
  },
  insightMiniChipActive: {
    backgroundColor: '#E2E8F0',
  },
  insightMiniChipText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
  },
  insightMiniChipTextActive: {
    color: '#334155',
  },
  insightCard: {
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  insightTitle: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
    marginBottom: 4,
  },
  insightHeadline: {
    fontSize: 19,
    color: '#1E293B',
    fontWeight: '800',
    marginBottom: 5,
  },
  insightBody: {
    fontSize: 12,
    lineHeight: 18,
    color: '#475569',
  },
  trendCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FCFDFF',
    padding: 12,
    marginBottom: 12,
  },
  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  trendTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trendTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E293B',
  },
  periodRow: {
    flexDirection: 'row',
    gap: 5,
  },
  periodChip: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  periodChipActive: {
    backgroundColor: '#E2E8F0',
  },
  periodChipText: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '700',
  },
  periodChipTextActive: {
    color: '#334155',
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 1,
    marginBottom: 3,
  },
  monthText: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
  },
  pocketGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  pocketTile: {
    width: '48.8%',
    minHeight: 102,
    borderRadius: 14,
    padding: 10,
    justifyContent: 'space-between',
  },
  pocketTileName: {
    color: '#334155',
    fontSize: 11,
    fontWeight: '700',
  },
  pocketTileAmount: {
    color: '#1E293B',
    fontSize: 12,
    fontWeight: '800',
  },
  pocketRatioBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pocketRatioText: {
    color: '#334155',
    fontSize: 10,
    fontWeight: '700',
  },
  missionCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FCFDFF',
    padding: 12,
    marginBottom: 12,
  },
  missionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 2,
  },
  missionSub: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 8,
  },
  heroStrip: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  heroStripItem: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 2,
  },
  heroStripText: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '700',
  },
  heroStripValue: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '800',
  },
  missionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  missionDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  missionTextWrap: {
    flex: 1,
  },
  missionItemTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 1,
  },
  missionDone: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  missionItemDetail: {
    fontSize: 11,
    lineHeight: 16,
    color: '#64748B',
  },
  leaderboardCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FCFDFF',
    padding: 12,
    marginBottom: 12,
  },
  leaderboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  leagueSwitchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  leagueStatsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  leagueStatsCard: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  leagueStatsLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '700',
    marginBottom: 3,
  },
  leagueStatsValue: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '800',
  },
  leagueChip: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 8,
    alignItems: 'center',
  },
  leagueChipActiveBlue: {
    backgroundColor: '#E2E8F0',
    borderColor: '#CBD5E1',
  },
  leagueChipActiveOrange: {
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
  },
  leagueChipText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
  },
  leagueChipTextActiveBlue: {
    color: '#334155',
  },
  leagueChipTextActiveOrange: {
    color: '#334155',
  },
  leagueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  leagueAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leagueAvatarText: {
    color: '#334155',
    fontWeight: '800',
    fontSize: 13,
  },
  leagueInfo: {
    flex: 1,
  },
  leagueInfoTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  leagueName: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  leagueRole: {
    fontSize: 10,
    color: '#64748B',
    marginBottom: 2,
  },
  leagueMetric: {
    fontSize: 11,
    color: '#334155',
    fontWeight: '700',
  },
  rankPill: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  rankPillText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  leagueHighlightRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  leagueHighlightCard: {
    flex: 1,
    borderRadius: 14,
    padding: 10,
  },
  leagueHighlightLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '700',
    marginBottom: 4,
  },
  leagueHighlightValue: {
    fontSize: 13,
    color: '#0F172A',
    fontWeight: '800',
    marginBottom: 2,
  },
  leagueHighlightNote: {
    fontSize: 10,
    color: '#475569',
    fontWeight: '600',
  },
  leagueCallout: {
    marginTop: 10,
    borderRadius: 12,
    padding: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  leagueCalloutText: {
    fontSize: 11,
    color: '#334155',
    lineHeight: 16,
    fontWeight: '600',
  },
  evaluationCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FCFDFF',
    padding: 12,
    marginBottom: 12,
  },
  evaluationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  evaluationTitle: {
    flex: 1,
    fontSize: 13,
    color: '#1E293B',
    fontWeight: '800',
  },
  evaluationBadge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  evaluationBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  evaluationItem: {
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginBottom: 8,
  },
  evaluationItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  evaluationIndexPill: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  evaluationIndexText: {
    fontSize: 11,
    fontWeight: '800',
  },
  evaluationItemTitle: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '800',
  },
  evaluationPriority: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '700',
  },
  evaluationDetail: {
    fontSize: 11,
    color: '#475569',
    lineHeight: 17,
  },
  footerCard: {
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  footerText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#334155',
    fontWeight: '600',
  },
});
