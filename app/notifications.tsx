import { APPROVAL, BILLING, SECURITY, WALLET } from '@/constants';
import { NotificationType, useNotification } from '@/contexts/NotificationContext';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  AlertTriangle,
  ArrowLeft,
  BellRing,
  CheckCheck,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  ShieldAlert,
  Wallet
} from 'lucide-react-native';
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function NotificationsScreen() {
  const { notifications, markAsRead, markAllAsRead } = useNotification();

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications]
  );

  const grouped = useMemo(() => {
    return {
      today: notifications.filter((item) => item.section === 'Hari Ini'),
      previous: notifications.filter((item) => item.section === 'Sebelumnya'),
    };
  }, [notifications]);

  const renderIcon = (type: NotificationType) => {
    if (type === APPROVAL) {
      return (
        <View style={[styles.iconWrap, { backgroundColor: '#FEF3C7' }]}>
          <CheckCheck size={18} color="#B45309" />
        </View>
      );
    }

    if (type === WALLET) {
      return (
        <View style={[styles.iconWrap, { backgroundColor: '#DBEAFE' }]}>
          <Wallet size={18} color="#1D4ED8" />
        </View>
      );
    }

    if (type === SECURITY) {
      return (
        <View style={[styles.iconWrap, { backgroundColor: '#FEE2E2' }]}>
          <ShieldAlert size={18} color="#B91C1C" />
        </View>
      );
    }

    if (type === BILLING) {
      return (
        <View style={[styles.iconWrap, { backgroundColor: '#DCFCE7' }]}>
          <CircleDollarSign size={18} color="#15803D" />
        </View>
      );
    }

    return (
      <View style={[styles.iconWrap, { backgroundColor: '#E2E8F0' }]}>
        <BellRing size={18} color="#334155" />
      </View>
    );
  };

  const NotificationRow = ({ item }: { item: (typeof notifications)[number] }) => (
    <TouchableOpacity
      style={[styles.rowCard, item.unread && styles.rowCardUnread]}
      activeOpacity={0.8}
      onPress={() => {
        void markAsRead(item.id);
      }}
    >
      {renderIcon(item.type)}
      <View style={styles.rowContent}>
        <View style={styles.rowTop}>
          <Text style={styles.rowTitle}>{item.title}</Text>
          {item.unread && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.rowMessage}>{item.message}</Text>
        <View style={styles.rowMeta}>
          <Clock3 size={13} color="#64748B" />
          <Text style={styles.rowTime}>{item.time}</Text>
        </View>
      </View>
      <ChevronRight size={18} color="#94A3B8" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#EFF6FF', '#F8FAFC']} style={styles.headerBg} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={22} color="#1E293B" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Notifikasi</Text>
          <Text style={styles.headerSub}>Ada {unreadCount} belum dibaca</Text>
        </View>

        <TouchableOpacity
          style={[styles.markBtn, unreadCount === 0 && styles.markBtnDisabled]}
          onPress={() => {
            void markAllAsRead();
          }}
          disabled={unreadCount === 0}
        >
          <Text style={styles.markBtnText}>Tandai Semua</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {unreadCount > 0 && (
          <View style={styles.alertBox}>
            <AlertTriangle size={16} color="#B45309" />
            <Text style={styles.alertText}>
              Notifikasi penting ditandai titik biru. Tekan item untuk menandai dibaca.
            </Text>
          </View>
        )}

        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Hari Ini</Text>
          {grouped.today.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>Belum ada notifikasi hari ini</Text>
            </View>
          ) : (
            grouped.today.map((item) => <NotificationRow key={item.id} item={item} />)
          )}
        </View>

        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Sebelumnya</Text>
          {grouped.previous.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>Belum ada notifikasi sebelumnya</Text>
            </View>
          ) : (
            grouped.previous.map((item) => <NotificationRow key={item.id} item={item} />)
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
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
    height: 230,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
    gap: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  headerCenter: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerSub: {
    marginTop: 2,
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  markBtn: {
    paddingHorizontal: 12,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markBtnDisabled: {
    backgroundColor: '#CBD5E1',
  },
  markBtnText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 28,
    gap: 16,
  },
  alertBox: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 12,
    padding: 10,
  },
  alertText: {
    flex: 1,
    fontSize: 12,
    color: '#92400E',
    fontWeight: '500',
  },
  sectionWrap: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  rowCardUnread: {
    borderColor: '#BFDBFE',
    backgroundColor: '#F8FBFF',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowContent: {
    flex: 1,
    gap: 4,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
  },
  rowMessage: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },
  rowMeta: {
    marginTop: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowTime: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
  emptyBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  emptyText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
});
