const USER_KEY = 'warmHomeUser';
const FAMILY_KEY = 'warmHomeFamilyMembers';
const ACTIVE_MEMBER_KEY = 'warmHomeActiveMemberId';
const ROLE_NAMES = { publisher: '发布者', receiver: '接单者' };
const FAMILY_ROLE_NAMES = { father: '父亲', mother: '母亲', child: '子女', provider: '服务者' };

function createUser(role) {
  const legacyReceiverId = wx.getStorageSync('warmHomeReceiverId');
  return {
    userId: legacyReceiverId || `user-${Date.now()}`,
    name: '暖心用户',
    avatar: '🏠',
    phone: '',
    community: '',
    serviceRadiusKm: 3,
    roles: ['publisher', 'receiver'],
    currentRole: role,
    familyRole: role === 'receiver' ? 'provider' : 'child'
  };
}

function getCurrentUser() {
  const stored = wx.getStorageSync(USER_KEY);
  if (!stored) return null;
  if (!stored.currentRole) {
    const migrated = {
      ...stored,
      community: stored.community || '',
      serviceRadiusKm: Number(stored.serviceRadiusKm) || 3,
      roles: ['publisher', 'receiver'],
      currentRole: wx.getStorageSync('warmHomeRole') || 'publisher',
      familyRole: stored.familyRole || (stored.currentRole === 'receiver' ? 'provider' : 'child')
    };
    wx.setStorageSync(USER_KEY, migrated);
    return migrated;
  }
  if (typeof stored.community !== 'string' || !Number(stored.serviceRadiusKm) || !stored.familyRole) {
    const normalized = { ...stored, community: stored.community || '', serviceRadiusKm: Number(stored.serviceRadiusKm) || 3, familyRole: stored.familyRole || (stored.currentRole === 'receiver' ? 'provider' : 'child') };
    wx.setStorageSync(USER_KEY, normalized);
    return normalized;
  }
  return stored;
}

function setCurrentRole(role) {
  const current = getCurrentUser() || createUser(role);
  const user = { ...current, roles: ['publisher', 'receiver'], currentRole: role, familyRole: current.familyRole || (role === 'receiver' ? 'provider' : 'child') };
  wx.setStorageSync(USER_KEY, user);
  const activeMember = getActiveFamilyMember();
  if (activeMember) {
    saveFamilyMembers(getFamilyMembers().map((member) => (
      member.memberId === activeMember.memberId ? { ...member, serviceRole: role } : member
    )));
  }
  return user;
}

function updateCommunity(community) {
  const current = getCurrentUser() || createUser('publisher');
  const user = { ...current, community: String(community || '').trim() };
  wx.setStorageSync(USER_KEY, user);
  return user;
}

function updateServiceRadius(serviceRadiusKm) {
  const current = getCurrentUser() || createUser('publisher');
  const radius = Math.max(0, Number(serviceRadiusKm) || 0);
  const user = { ...current, serviceRadiusKm: radius };
  wx.setStorageSync(USER_KEY, user);
  return user;
}

function getFamilyMembers() {
  const members = wx.getStorageSync(FAMILY_KEY);
  return Array.isArray(members) ? members : [];
}

function saveFamilyMembers(members) {
  wx.setStorageSync(FAMILY_KEY, members);
  return members;
}

function addFamilyMember({ name, familyRole, serviceRole = 'publisher', phone = '', avatar = '👤' }) {
  const member = {
    memberId: `member-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    userId: `family-user-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: String(name || '').trim(),
    avatar,
    phone: String(phone || '').trim(),
    familyRole,
    serviceRole,
    createdAt: new Date().toISOString()
  };
  if (!member.name || !FAMILY_ROLE_NAMES[familyRole]) return null;
  saveFamilyMembers([...getFamilyMembers(), member]);
  return member;
}

function selectFamilyMember(memberId) {
  const member = getFamilyMembers().find((item) => item.memberId === memberId);
  if (!member) return null;
  wx.setStorageSync(ACTIVE_MEMBER_KEY, member.memberId);
  const current = getCurrentUser() || createUser(member.serviceRole);
  const user = {
    ...current,
    userId: member.userId,
    name: member.name,
    avatar: member.avatar,
    phone: member.phone,
    familyRole: member.familyRole,
    currentRole: member.serviceRole,
    roles: ['publisher', 'receiver']
  };
  wx.setStorageSync(USER_KEY, user);
  return user;
}

function getActiveFamilyMember() {
  const activeId = wx.getStorageSync(ACTIVE_MEMBER_KEY);
  return getFamilyMembers().find((member) => member.memberId === activeId) || null;
}

function removeFamilyMember(memberId) {
  const remaining = getFamilyMembers().filter((member) => member.memberId !== memberId);
  saveFamilyMembers(remaining);
  if (wx.getStorageSync(ACTIVE_MEMBER_KEY) === memberId) wx.removeStorageSync(ACTIVE_MEMBER_KEY);
  return remaining;
}

function exportLocalBackup() {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    user: getCurrentUser(),
    familyMembers: getFamilyMembers(),
    orders: wx.getStorageSync('warmHomeOrders') || []
  };
}

function copyLocalBackup() {
  const backup = JSON.stringify(exportLocalBackup(), null, 2);
  wx.setClipboardData({ data: backup, success: () => wx.showToast({ title: '备份已复制', icon: 'success' }) });
  return backup;
}

function getCurrentRole() { return getCurrentUser()?.currentRole || wx.getStorageSync('warmHomeRole') || 'publisher'; }
function getRoleName(role) { return ROLE_NAMES[role] || role; }
function getDisplayProfile(user, role) {
  const fallback = role === 'receiver' ? { name: '暖心服务者', avatar: '🙋' } : { name: '暖心用户', avatar: '🏠' };
  return {
    name: user?.name && user.name !== '暖心用户' ? user.name : fallback.name,
    avatar: user?.avatar && user.avatar !== '🏠' ? user.avatar : fallback.avatar
  };
}

function getServiceCount(userId, role) {
  const orders = wx.getStorageSync('warmHomeOrders') || [];
  return role === 'receiver'
    ? orders.filter((order) => order.receiverId === userId && order.status === 'completed').length
    : orders.filter((order) => order.publisherId === userId).length;
}

function getCreditStats(userId) {
  const orders = wx.getStorageSync('warmHomeOrders') || [];
  const completed = orders.filter((order) => order.receiverId === userId && order.status === 'completed');
  const rated = completed.filter((order) => Number(order.rating) > 0);
  const averageRating = rated.length ? Number((rated.reduce((sum, order) => sum + Number(order.rating), 0) / rated.length).toFixed(1)) : 0;
  const praiseRate = rated.length ? Math.round((rated.filter((order) => Number(order.rating) >= 4).length / rated.length) * 100) : 0;
  return { completedCount: completed.length, ratingCount: rated.length, averageRating, praiseRate };
}

module.exports = {
  getCurrentUser,
  setCurrentRole,
  getCurrentRole,
  getRoleName,
  getDisplayProfile,
  getServiceCount,
  getCreditStats,
  updateCommunity,
  updateServiceRadius,
  getFamilyMembers,
  saveFamilyMembers,
  addFamilyMember,
  selectFamilyMember,
  getActiveFamilyMember,
  removeFamilyMember,
  exportLocalBackup,
  copyLocalBackup,
  FAMILY_ROLE_NAMES
};
