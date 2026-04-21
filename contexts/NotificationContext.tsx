import { APPROVAL, BILLING, SECURITY, STORAGE_KEY, SYSTEM, WALLET } from '@/constants';
import { AsyncStorage } from '@/utils/storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';


export type NotificationType = typeof APPROVAL | typeof WALLET | typeof SECURITY | typeof BILLING | typeof SYSTEM;
export type NotificationSection = 'Hari Ini' | 'Sebelumnya';

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  section: NotificationSection;
  unread: boolean;
}

const defaultNotifications: AppNotification[] = [
  {
    id: 'n1',
    type: 'approval',
    title: 'Persetujuan Dibutuhkan',
    message: 'Raka mengajukan pencairan Rp 50.000 dari pocket Tabungan.',
    time: '10 menit lalu',
    section: 'Hari Ini',
    unread: true,
  },
  {
    id: 'n2',
    type: 'billing',
    title: 'Auto-Billing Berhasil',
    message: 'Tagihan listrik bulan ini berhasil dibayar otomatis.',
    time: '1 jam lalu',
    section: 'Hari Ini',
    unread: true,
  },
  {
    id: 'n3',
    type: 'wallet',
    title: 'Dana Masuk',
    message: 'Top up sebesar Rp 500.000 berhasil masuk ke saldo FamPay.',
    time: '3 jam lalu',
    section: 'Hari Ini',
    unread: false,
  },
  {
    id: 'n4',
    type: 'security',
    title: 'Percobaan Login Baru',
    message: 'Terdeteksi login dari perangkat baru. Pastikan itu Anda.',
    time: 'Kemarin',
    section: 'Sebelumnya',
    unread: true,
  },
  {
    id: 'n5',
    type: 'system',
    title: 'Tips Keuangan Keluarga',
    message: 'Sisihkan minimal 20% alokasi untuk dana darurat bulanan.',
    time: '2 hari lalu',
    section: 'Sebelumnya',
    unread: false,
  },
];

type NotificationContextType = {
  notifications: AppNotification[];
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  addNotification: (input: Omit<AppNotification, 'id' | 'time' | 'section' | 'unread'>) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>(defaultNotifications);

  useEffect(() => {
    const hydrateNotifications = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AppNotification[];
          setNotifications(parsed);
          return;
        }
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultNotifications));
      } catch (error) {
        console.warn('Failed to load notifications', error);
      }
    };

    hydrateNotifications();
  }, []);

  const persist = async (next: AppNotification[]) => {
    setNotifications(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.warn('Failed to persist notifications', error);
    }
  };

  const markAsRead = async (id: string) => {
    const next = notifications.map((item) =>
      item.id === id ? { ...item, unread: false } : item
    );
    await persist(next);
  };

  const markAllAsRead = async () => {
    const next = notifications.map((item) => ({ ...item, unread: false }));
    await persist(next);
  };

  const addNotification: NotificationContextType['addNotification'] = async (input) => {
    const next: AppNotification[] = [
      {
        id: `notif-${Date.now()}`,
        type: input.type,
        title: input.title,
        message: input.message,
        time: 'Baru saja',
        section: 'Hari Ini',
        unread: true,
      },
      ...notifications,
    ];
    await persist(next);
  };

  const value = useMemo(
    () => ({
      notifications,
      markAsRead,
      markAllAsRead,
      addNotification,
    }),
    [notifications]
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}
