import InvestScreen from '@/components/InvestScreen';
import PayScreen from '@/components/PayScreen';
import ProfileScreen from '@/components/ProfileScreen';
import ScanScreen from '@/components/ScanScreen';
import WiseScreen from '@/components/WiseScreen';
import {
  QrCode,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const NavItem = ({ id, icon: Icon, label, activeTab, onPress }: { id: string, icon: any, label: string, activeTab: string, onPress: () => void }) => {
  const isActive = activeTab === id;
  return (
    <TouchableOpacity onPress={onPress} style={styles.navItem}>
      <Icon size={24} color={isActive ? '#2563EB' : '#94A3B8'} />
      {label && <Text style={[styles.navLabel, { color: isActive ? '#2563EB' : '#94A3B8' }]}>{label}</Text>}
    </TouchableOpacity>
  );
};

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      {/* --- CONTENT --- */}
      {activeTab === 'home' && <PayScreen onNavigateToWise={() => setActiveTab('wise')} />}
      {activeTab === 'wise' && <WiseScreen />}
      {activeTab === 'scan' && <ScanScreen />}
      {activeTab === 'invest' && <InvestScreen />}
      {activeTab === 'profile' && <ProfileScreen />}

      {/* --- BOTTOM NAV --- */}
      <View style={styles.bottomNav}>
        <NavItem id="home" icon={Wallet} label="Pay" activeTab={activeTab} onPress={() => setActiveTab('home')} />
        <NavItem id="wise" icon={ShieldCheck} label="Wise" activeTab={activeTab} onPress={() => setActiveTab('wise')} />
        
        {/* Spacer untuk scan button */}
        <View style={styles.scanSpacer} />
        
        <NavItem id="invest" icon={TrendingUp} label="Invest" activeTab={activeTab} onPress={() => setActiveTab('invest')} />
        <NavItem id="profile" icon={Users} label="Profile" activeTab={activeTab} onPress={() => setActiveTab('profile')} />
        
        {/* Scan button positioned absolutely in center */}
        <TouchableOpacity 
          onPress={() => setActiveTab('scan')} 
          style={[styles.scanBtn, activeTab === 'scan' && styles.scanBtnActive]}
          activeOpacity={0.9}
        >
          <QrCode size={32} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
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
  scanBtnActive: {
    backgroundColor: '#EAB308',
    shadowColor: '#EAB308',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
});
