import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
    Check,
    CheckCircle,
    ChevronDown,
    ChevronRight,
    UserPlus,
    X,
    XCircle
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Image,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

interface FamilyMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bankAccount?: string;
  status: 'active' | 'pending';
}

export default function ManageFamilyScreen() {
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [selectedRole, setSelectedRole] = useState('Ayah');
  const [showRolePicker, setShowRolePicker] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState<'success' | 'error'>('success');
  const [alertMessage, setAlertMessage] = useState('');
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [showEditRoleModal, setShowEditRoleModal] = useState(false);
  const [newMemberRole, setNewMemberRole] = useState('');
  
  const roles = ['Ayah', 'Ibu', 'Anak Pertama', 'Anak Kedua', 'Anak Ketiga', 'Kakek', 'Nenek', 'Lainnya'];

  // Data Dummy
  const familyMembers: FamilyMember[] = [
    { id: '1', name: 'Budi (Saya)', role: 'Ayah', avatar: require('@/assets/images/ayah.jpeg'), bankAccount: '1234567890', status: 'active' },
    { id: '2', name: 'Siti', role: 'Ibu', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Aneka', bankAccount: '9876543210', status: 'active' },
    { id: '3', name: 'Raka', role: 'Anak Pertama', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Raka', bankAccount: '5555666677', status: 'active' },
    { id: '4', name: 'Rina', role: 'Anak Kedua', avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Lola', bankAccount: '8888999900', status: 'active' },
  ];

  const handleInvite = () => {
    if (bankAccountNumber.trim()) {
      // Validasi nomor rekening spesifik
      const validAccounts = ['237007032', '237007040', '237007050'];
      const isValid = validAccounts.includes(bankAccountNumber.trim());
      
      if (isValid) {
        setAlertType('success');
        setAlertMessage('Undangan berhasil dikirim ke anggota keluarga!');
        setShowAlert(true);
        setTimeout(() => {
          setShowAlert(false);
          setBankAccountNumber('');
          setSelectedRole('Ayah');
        }, 2500);
      } else {
        setAlertType('error');
        setAlertMessage('Nomor rekening tidak terdaftar atau tidak valid!');
        setShowAlert(true);
        setTimeout(() => {
          setShowAlert(false);
        }, 2500);
      }
    }
  };

  const handleEditRole = (member: FamilyMember) => {
    setEditingMember(member);
    setNewMemberRole(member.role);
    setShowEditRoleModal(true);
  };

  const handleSaveRole = () => {
    if (editingMember) {
      setAlertType('success');
      setAlertMessage(`Peran ${editingMember.name} berhasil diubah!`);
      setShowAlert(true);
      setShowEditRoleModal(false);
      setTimeout(() => {
        setShowAlert(false);
      }, 2000);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <X size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Atur Anggota Keluarga</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Invite Section */}
        <View style={styles.inviteSection}>
          <Text style={styles.sectionTitle}>Undang Anggota Baru</Text>
          <Text style={styles.sectionDesc}>Masukkan nomor rekening bank untuk mengundang anggota keluarga</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Nomor Rekening Bank</Text>
            <TextInput
              style={styles.input}
              placeholder="1234567890"
              placeholderTextColor="#94A3B8"
              value={bankAccountNumber}
              onChangeText={setBankAccountNumber}
              keyboardType="number-pad"
              maxLength={16}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Peran dalam Keluarga</Text>
            <TouchableOpacity 
              style={styles.roleSelector}
              onPress={() => setShowRolePicker(true)}
            >
              <Text style={styles.roleText}>{selectedRole}</Text>
              <ChevronDown size={20} color="#64748B" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.inviteBtn}
            onPress={handleInvite}
            disabled={!bankAccountNumber.trim()}
            activeOpacity={bankAccountNumber.trim() ? 0.8 : 1}
          >
            <LinearGradient
              colors={bankAccountNumber.trim() ? ['#2563EB', '#06B6D4'] : ['#E2E8F0', '#CBD5E1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.inviteBtnGradient}
            >
              <UserPlus size={18} color="#fff" />
              <Text style={[styles.inviteBtnText, !bankAccountNumber.trim() && { color: '#94A3B8' }]}>Kirim Undangan</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Members List */}
        <View style={styles.membersSection}>
          <Text style={styles.sectionTitle}>Anggota Saat Ini ({familyMembers.length})</Text>
          
          <View style={styles.membersList}>
            {familyMembers.map((member) => (
              <View key={member.id} style={styles.memberCard}>
                <View style={styles.memberLeft}>
                  <View style={styles.avatarContainer}>
                    <Image source={typeof member.avatar === 'string' ? { uri: member.avatar } : member.avatar} style={styles.avatar} />
                    {member.status === 'active' && (
                      <View style={styles.activeIndicator} />
                    )}
                  </View>
                  <View style={styles.memberInfo}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <Text style={styles.memberRole}>{member.role}</Text>
                    <Text style={styles.memberBank}>{member.bankAccount}</Text>
                  </View>
                </View>
                
                {member.id !== '1' && (
                  <TouchableOpacity 
                    style={styles.manageBtn}
                    onPress={() => handleEditRole(member)}
                  >
                    <ChevronRight size={18} color="#64748B" />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Informasi</Text>
          <Text style={styles.infoText}>
            • Anggota yang diundang akan menerima notifikasi{"\n"}
            • Mereka perlu menyetujui undangan terlebih dahulu{"\n"}
            • Setelah disetujui, mereka dapat mengakses FamlyPay{"\n"}
            • Anda dapat mengubah peran anggota keluarga
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Role Picker Modal */}
      <Modal
        visible={showRolePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowRolePicker(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowRolePicker(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.rolePickerContainer}>
              <View style={styles.rolePickerHeader}>
                <Text style={styles.rolePickerTitle}>Pilih Peran</Text>
                <TouchableOpacity onPress={() => setShowRolePicker(false)}>
                  <X size={20} color="#64748B" />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.roleList}>
                {roles.map((role) => (
                  <TouchableOpacity
                    key={role}
                    style={styles.roleItem}
                    onPress={() => {
                      setSelectedRole(role);
                      setShowRolePicker(false);
                    }}
                  >
                    <Text style={[styles.roleItemText, selectedRole === role && styles.roleItemTextActive]}>
                      {role}
                    </Text>
                    {selectedRole === role && (
                      <Check size={18} color="#2563EB" />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Edit Member Role Modal */}
      <Modal
        visible={showEditRoleModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowEditRoleModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowEditRoleModal(false)}
        >
          <TouchableOpacity activeOpacity={1}>
            <View style={styles.editRoleContainer}>
              <View style={styles.editRoleHeader}>
                <Text style={styles.editRoleTitle}>Ubah Peran</Text>
                <TouchableOpacity onPress={() => setShowEditRoleModal(false)}>
                  <X size={20} color="#64748B" />
                </TouchableOpacity>
              </View>
              
              {editingMember && (
                <View style={styles.editMemberInfo}>
                  <Image source={typeof editingMember.avatar === 'string' ? { uri: editingMember.avatar } : editingMember.avatar} style={styles.editAvatar} />
                  <Text style={styles.editMemberName}>{editingMember.name}</Text>
                </View>
              )}

              <ScrollView style={styles.roleList}>
                {roles.map((role) => (
                  <TouchableOpacity
                    key={role}
                    style={styles.roleItem}
                    onPress={() => setNewMemberRole(role)}
                  >
                    <Text style={[styles.roleItemText, newMemberRole === role && styles.roleItemTextActive]}>
                      {role}
                    </Text>
                    {newMemberRole === role && (
                      <Check size={18} color="#2563EB" />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TouchableOpacity 
                style={styles.saveRoleBtn}
                onPress={handleSaveRole}
              >
                <LinearGradient
                  colors={['#2563EB', '#06B6D4']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.saveRoleBtnGradient}
                >
                  <Text style={styles.saveRoleBtnText}>Simpan Perubahan</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Custom Alert Modal */}
      <Modal
        visible={showAlert}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAlert(false)}
      >
        <View style={styles.alertOverlay}>
          <View style={styles.alertContainer}>
            {/* Icon */}
            <View style={[styles.alertIconContainer, {
              backgroundColor: alertType === 'success' ? '#ECFDF5' : '#FEF2F2'
            }]}>
              {alertType === 'success' ? (
                <CheckCircle size={32} color="#10B981" strokeWidth={2.5} />
              ) : (
                <XCircle size={32} color="#EF4444" strokeWidth={2.5} />
              )}
            </View>
            
            <Text style={styles.alertTitle}>
              {alertType === 'success' ? 'Berhasil!' : 'Gagal!'}
            </Text>
            <Text style={styles.alertText}>{alertMessage}</Text>
          </View>
        </View>
      </Modal>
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

  // Invite Section
  inviteSection: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },
  sectionDesc: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 20,
    lineHeight: 18,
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
  inviteBtn: {
    borderRadius: 12,
    overflow: 'hidden',
  },

  inviteBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  inviteBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
  roleSelector: {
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
  roleText: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '500',
  },

  // Members Section
  membersSection: {
    marginBottom: 20,
  },
  membersList: {
    marginTop: 12,
    gap: 12,
  },
  memberCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  memberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F1F5F9',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  memberRole: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  memberBank: {
    fontSize: 11,
    color: '#94A3B8',
  },
  manageBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Info Card
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#1E40AF',
    lineHeight: 18,
  },

  // Role Picker Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
  },
  rolePickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    marginBottom: 20,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
    maxHeight: '70%',
    overflow: 'hidden',
  },
  rolePickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  rolePickerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  roleList: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  roleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  roleItemText: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  roleItemTextActive: {
    color: '#2563EB',
    fontWeight: '600',
  },

  // Edit Role Modal
  editRoleContainer: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    marginBottom: 20,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
    maxHeight: '78%',
    overflow: 'hidden',
  },
  editRoleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  editRoleTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  editMemberInfo: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  editAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 10,
    backgroundColor: '#F1F5F9',
  },
  editMemberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  saveRoleBtn: {
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveRoleBtnGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveRoleBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },

  // Custom Alert Modal
  alertOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  alertContainer: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  alertIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  alertTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  alertText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
});
