import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  Calendar,
  Check,
  ChevronDown,
  Droplets,
  ShieldAlert,
  ShoppingBag,
  User,
  Wallet,
  X,
  Zap
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

interface PocketTemplate {
  id: string;
  name: string;
  icon: any;
  color: string;
  iconBg: string;
  isAutoBilling?: boolean;
}

interface FamilyMember {
  id: string;
  name: string;
  role: string;
  accountNumber: string;
}

const pocketTemplates: PocketTemplate[] = [
  { id: 'listrik', name: 'Listrik', icon: Zap, color: '#DBEAFE', iconBg: '#3B82F6', isAutoBilling: true },
  { id: 'air', name: 'Air', icon: Droplets, color: '#CFFAFE', iconBg: '#06B6D4', isAutoBilling: true },
  { id: 'belanja', name: 'Belanja', icon: ShoppingBag, color: '#DCFCE7', iconBg: '#4ADE80' },
  { id: 'saku', name: 'Saku', icon: Wallet, color: '#FEF9C3', iconBg: '#FACC15' },
  { id: 'darurat', name: 'Darurat', icon: ShieldAlert, color: '#FEE2E2', iconBg: '#F87171' },
];

export default function AddPocketScreen() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [isCustom, setIsCustom] = useState(false);
  const [pocketName, setPocketName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [isAutoBilling, setIsAutoBilling] = useState(false);
  const [customerNumber, setCustomerNumber] = useState('');
  const [billingDate, setBillingDate] = useState('1');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [giveToMember, setGiveToMember] = useState(false);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [showMemberPicker, setShowMemberPicker] = useState(false);
  const [withdrawDate, setWithdrawDate] = useState('15');
  const [showWithdrawDatePicker, setShowWithdrawDatePicker] = useState(false);
  const [waterProvider, setWaterProvider] = useState('');
  const [showWaterProviderPicker, setShowWaterProviderPicker] = useState(false);

  const waterProviders = ['PDAM Jakarta', 'PDAM Bandung', 'PDAM Surabaya', 'PDAM Medan', 'PDAM Semarang'];

  const familyMembers: FamilyMember[] = [
    { id: '1', name: 'Siti', role: 'Ibu', accountNumber: '9876543210' },
    { id: '2', name: 'Raka', role: 'Anak Pertama', accountNumber: '5555666677' },
    { id: '3', name: 'Rina', role: 'Anak Kedua', accountNumber: '8888999900' },
  ];

  const handleTemplateSelect = (template: PocketTemplate) => {
    setSelectedTemplate(template.id);
    setPocketName(template.name);
    setIsCustom(false);
    setIsAutoBilling(template.isAutoBilling || false);
  };

  const handleCustomMode = () => {
    setIsCustom(true);
    setSelectedTemplate(null);
    setPocketName('');
    setIsAutoBilling(false);
  };

  const handleSubmit = () => {
    // Submit logic here
    router.back();
  };

  const isFormValid = () => {
    if (!pocketName.trim() || !targetAmount.trim()) return false;
    if (isAutoBilling && !customerNumber.trim()) return false;
    if (isAutoBilling && selectedTemplate === 'air' && !waterProvider.trim()) return false;
    if (giveToMember && !selectedMember) return false;
    return true;
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <X size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buat Pocket Baru</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        
        {/* Template Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pilih Template</Text>
          <Text style={styles.sectionDesc}>Atau buat pocket kustom sesuai kebutuhan Anda</Text>
          
          <View style={styles.templateGrid}>
            {pocketTemplates.map((template) => {
              const Icon = template.icon;
              const isSelected = selectedTemplate === template.id;
              return (
                <TouchableOpacity
                  key={template.id}
                  style={[styles.templateCard, isSelected && styles.templateCardActive]}
                  onPress={() => handleTemplateSelect(template)}
                >
                  <View style={[styles.templateIcon, { backgroundColor: template.iconBg }]}>
                    <Icon size={24} color="#FFF" />
                  </View>
                  <Text style={styles.templateName}>{template.name}</Text>
                  {template.isAutoBilling && (
                    <View style={styles.autoTemplateBadge}>
                      <Text style={styles.autoTemplateText}>Auto</Text>
                    </View>
                  )}
                  {isSelected && (
                    <View style={styles.checkMark}>
                      <Check size={14} color="#FFF" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
            
            {/* Custom Option */}
            <TouchableOpacity
              style={[styles.templateCard, styles.customCard, isCustom && styles.templateCardActive]}
              onPress={handleCustomMode}
            >
              <View style={[styles.templateIcon, { backgroundColor: '#94A3B8' }]}>
                <Text style={styles.customIcon}>+</Text>
              </View>
              <Text style={styles.templateName}>Kustom</Text>
              {isCustom && (
                <View style={styles.checkMark}>
                  <Check size={14} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Section */}
        {(selectedTemplate || isCustom) && (
          <View style={styles.formSection}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nama Pocket</Text>
              <TextInput
                style={styles.input}
                placeholder="Misal: Saku Anak"
                placeholderTextColor="#94A3B8"
                value={pocketName}
                onChangeText={setPocketName}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Target Saldo</Text>
              <TextInput
                style={styles.input}
                placeholder="500000"
                placeholderTextColor="#94A3B8"
                value={targetAmount}
                onChangeText={setTargetAmount}
                keyboardType="number-pad"
              />
            </View>

            {/* Auto Billing Toggle - Only for Listrik and Air */}
            {!isCustom && (selectedTemplate === 'listrik' || selectedTemplate === 'air') && (
              <View style={styles.toggleContainer}>
                <View style={styles.toggleInfo}>
                  <Text style={styles.toggleLabel}>Auto-Billing</Text>
                  <Text style={styles.toggleDesc}>Bayar otomatis sesuai jadwal</Text>
                </View>
                <TouchableOpacity
                  style={[styles.toggle, isAutoBilling && styles.toggleActive]}
                  onPress={() => setIsAutoBilling(!isAutoBilling)}
                >
                  <View style={[styles.toggleThumb, isAutoBilling && styles.toggleThumbActive]} />
                </TouchableOpacity>
              </View>
            )}

            {/* Auto Billing Details */}
            {isAutoBilling && (
              <View style={styles.autoBillingSection}>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Nomor Pelanggan</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="123456789"
                    placeholderTextColor="#94A3B8"
                    value={customerNumber}
                    onChangeText={setCustomerNumber}
                    keyboardType="number-pad"
                  />
                  <Text style={styles.inputHint}>Untuk pembayaran otomatis tagihan</Text>
                </View>

                {/* Water Provider Selection - Only for Air */}
                {selectedTemplate === 'air' && (
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Provider Air</Text>
                    <TouchableOpacity
                      style={styles.providerSelector}
                      onPress={() => setShowWaterProviderPicker(true)}
                    >
                      {waterProvider ? (
                        <Text style={styles.providerText}>{waterProvider}</Text>
                      ) : (
                        <Text style={styles.providerPlaceholder}>Pilih provider air</Text>
                      )}
                      <ChevronDown size={18} color="#64748B" />
                    </TouchableOpacity>
                  </View>
                )}

                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Tanggal Pembayaran</Text>
                  <TouchableOpacity
                    style={styles.dateSelector}
                    onPress={() => setShowDatePicker(true)}
                  >
                    <Text style={styles.dateText}>Setiap tanggal {billingDate}</Text>
                    <Calendar size={18} color="#64748B" />
                  </TouchableOpacity>
                </View>

                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>
                    💡 Saldo akan otomatis digunakan untuk membayar tagihan setiap tanggal {billingDate}
                  </Text>
                </View>
              </View>
            )}

            {/* Give to Member Toggle - Not for Listrik and Air */}
            {selectedTemplate !== 'listrik' && selectedTemplate !== 'air' && (
              <View style={styles.toggleContainer}>
                <View style={styles.toggleInfo}>
                  <Text style={styles.toggleLabel}>Berikan ke Anggota Keluarga</Text>
                  <Text style={styles.toggleDesc}>Tunjuk anggota untuk pocket ini</Text>
                </View>
                <TouchableOpacity
                  style={[styles.toggle, giveToMember && styles.toggleActive]}
                  onPress={() => setGiveToMember(!giveToMember)}
                >
                  <View style={[styles.toggleThumb, giveToMember && styles.toggleThumbActive]} />
                </TouchableOpacity>
              </View>
            )}

            {/* Give to Member Details */}
            {giveToMember && (
              <View style={styles.giveMemberSection}>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Pilih Anggota Keluarga</Text>
                  <TouchableOpacity
                    style={styles.memberSelector}
                    onPress={() => setShowMemberPicker(true)}
                  >
                    {selectedMember ? (
                      <View style={styles.selectedMemberInfo}>
                        <User size={18} color="#64748B" />
                        <View style={{ flex: 1 }}>
                          <Text style={styles.selectedMemberName}>{selectedMember.name}</Text>
                          <Text style={styles.selectedMemberAccount}>Rek: {selectedMember.accountNumber}</Text>
                        </View>
                      </View>
                    ) : (
                      <Text style={styles.memberPlaceholder}>Pilih anggota keluarga</Text>
                    )}
                    <ChevronDown size={18} color="#64748B" />
                  </TouchableOpacity>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Tanggal Cair</Text>
                  <TouchableOpacity
                    style={styles.dateSelector}
                    onPress={() => setShowWithdrawDatePicker(true)}
                  >
                    <Text style={styles.dateText}>Tanggal {withdrawDate} setiap bulan</Text>
                    <Calendar size={18} color="#64748B" />
                  </TouchableOpacity>
                </View>

                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>
                    💡 Pocket ini akan diberikan kepada {selectedMember?.name || 'anggota'} dan dapat dicairkan setiap tanggal {withdrawDate}
                  </Text>
                </View>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              disabled={!isFormValid()}
              activeOpacity={isFormValid() ? 0.8 : 1}
            >
              <LinearGradient
                colors={isFormValid() ? ['#F59E0B', '#EAB308'] : ['#E2E8F0', '#CBD5E1']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.submitBtnGradient}
              >
                <Text style={[styles.submitBtnText, !isFormValid() && { color: '#94A3B8' }]}>
                  Buat Pocket
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowDatePicker(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.datePickerContainer}>
              <View style={styles.datePickerHeader}>
                <Text style={styles.datePickerTitle}>Pilih Tanggal</Text>
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <X size={20} color="#64748B" />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.dateList}>
                {Array.from({ length: 28 }, (_, i) => i + 1).map((date) => (
                  <TouchableOpacity
                    key={date}
                    style={styles.dateItem}
                    onPress={() => {
                      setBillingDate(date.toString());
                      setShowDatePicker(false);
                    }}
                  >
                    <Text style={[styles.dateItemText, billingDate === date.toString() && styles.dateItemTextActive]}>
                      Tanggal {date}
                    </Text>
                    {billingDate === date.toString() && (
                      <Check size={18} color="#F59E0B" />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Member Picker Modal */}
      <Modal
        visible={showMemberPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMemberPicker(false)}
      >
        <View style={styles.centeredModalOverlay}>
          <View style={styles.memberPickerContainer}>
            <View style={styles.modalPickerHeader}>
              <Text style={styles.modalPickerTitle}>Pilih Anggota Keluarga</Text>
              <TouchableOpacity onPress={() => setShowMemberPicker(false)}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.memberList} showsVerticalScrollIndicator={false}>
              {familyMembers.map((member) => (
                <TouchableOpacity
                  key={member.id}
                  style={styles.memberItem}
                  onPress={() => {
                    setSelectedMember(member);
                    setShowMemberPicker(false);
                  }}
                >
                  <View style={styles.memberItemLeft}>
                    <View style={styles.memberAvatar}>
                      <Text style={styles.memberInitial}>{member.name[0]}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.memberItemName}>{member.name}</Text>
                      <Text style={styles.memberItemRole}>{member.role}</Text>
                      <Text style={styles.memberItemAccount}>Rek: {member.accountNumber}</Text>
                    </View>
                  </View>
                  {selectedMember?.id === member.id && (
                    <Check size={20} color="#F59E0B" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Withdraw Date Picker Modal */}
      <Modal
        visible={showWithdrawDatePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowWithdrawDatePicker(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowWithdrawDatePicker(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.datePickerContainer}>
              <View style={styles.datePickerHeader}>
                <Text style={styles.datePickerTitle}>Pilih Tanggal Cair</Text>
                <TouchableOpacity onPress={() => setShowWithdrawDatePicker(false)}>
                  <X size={20} color="#64748B" />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.dateList}>
                {Array.from({ length: 28 }, (_, i) => i + 1).map((date) => (
                  <TouchableOpacity
                    key={date}
                    style={styles.dateItem}
                    onPress={() => {
                      setWithdrawDate(date.toString());
                      setShowWithdrawDatePicker(false);
                    }}
                  >
                    <Text style={[styles.dateItemText, withdrawDate === date.toString() && styles.dateItemTextActive]}>
                      Tanggal {date}
                    </Text>
                    {withdrawDate === date.toString() && (
                      <Check size={18} color="#F59E0B" />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Water Provider Picker Modal */}
      <Modal
        visible={showWaterProviderPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowWaterProviderPicker(false)}
      >
        <View style={styles.centeredModalOverlay}>
          <View style={styles.memberPickerContainer}>
            <View style={styles.modalPickerHeader}>
              <Text style={styles.modalPickerTitle}>Pilih Provider Air</Text>
              <TouchableOpacity onPress={() => setShowWaterProviderPicker(false)}>
                <X size={24} color="#64748B" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.memberList} showsVerticalScrollIndicator={false}>
              {waterProviders.map((provider, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.providerItem}
                  onPress={() => {
                    setWaterProvider(provider);
                    setShowWaterProviderPicker(false);
                  }}
                >
                  <Text style={styles.providerItemName}>{provider}</Text>
                  {waterProvider === provider && (
                    <Check size={20} color="#F59E0B" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 50,
    paddingBottom: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  scrollContent: {
    padding: 20,
  },

  // Template Section
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },
  sectionDesc: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 16,
  },
  templateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  templateCard: {
    width: '31%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F1F5F9',
    position: 'relative',
  },
  templateCardActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#FFFBEB',
  },
  templateIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  templateName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    textAlign: 'center',
  },
  autoTemplateBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  autoTemplateText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#10B981',
  },
  checkMark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  customCard: {
    borderStyle: 'dashed',
  },
  customIcon: {
    fontSize: 28,
    color: '#FFF',
    fontWeight: 'bold',
  },

  // Form Section
  formSection: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  inputHint: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 4,
  },

  // Toggle
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 16,
  },
  toggleInfo: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  toggleDesc: {
    fontSize: 12,
    color: '#64748B',
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
    padding: 2,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: '#10B981',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  toggleThumbActive: {
    transform: [{ translateX: 22 }],
  },

  // Auto Billing Section
  autoBillingSection: {
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    marginBottom: 16,
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dateText: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '500',
  },
  infoBox: {
    backgroundColor: '#FEF9C3',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#FDE047',
  },
  infoText: {
    fontSize: 12,
    color: '#854D0E',
    lineHeight: 18,
  },

  // Submit Button
  submitBtn: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },

  // Date Picker Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
  },
  datePickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    marginBottom: 20,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
    maxHeight: '60%',
    overflow: 'hidden',
  },
  datePickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  datePickerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  dateList: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  dateItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  dateItemText: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  dateItemTextActive: {
    color: '#F59E0B',
    fontWeight: '600',
  },

  // Give to Member Section
  giveMemberSection: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginBottom: 16,
  },
  memberSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedMemberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  selectedMemberName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  selectedMemberAccount: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  memberPlaceholder: {
    fontSize: 14,
    color: '#94A3B8',
  },

  // Member Picker Modal
  centeredModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  memberPickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    width: '100%',
    maxWidth: 400,
    maxHeight: '70%',
    overflow: 'hidden',
  },
  modalPickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalPickerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  memberList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  memberItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  memberItemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  memberItemRole: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 2,
  },
  memberItemAccount: {
    fontSize: 12,
    color: '#94A3B8',
  },

  // Water Provider Selector
  providerSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  providerText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E293B',
  },
  providerPlaceholder: {
    fontSize: 14,
    color: '#94A3B8',
  },
  providerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  providerItemName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1E293B',
  },
});
