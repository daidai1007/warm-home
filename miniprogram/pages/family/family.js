const {
  getFamilyMembers,
  addFamilyMember,
  selectFamilyMember,
  getActiveFamilyMember,
  FAMILY_ROLE_NAMES
} = require('../../utils/user');

Page({
  data: {
    members: [],
    activeMemberId: '',
    familyRoleOptions: Object.keys(FAMILY_ROLE_NAMES).map((value) => ({ value, label: FAMILY_ROLE_NAMES[value] })),
    familyRoleIndex: 0,
    form: { name: '', phone: '' }
  },

  onShow() {
    this.setData({ members: getFamilyMembers(), activeMemberId: getActiveFamilyMember()?.memberId || '' });
  },

  updateField(event) {
    this.setData({ [`form.${event.currentTarget.dataset.field}`]: event.detail.value });
  },

  onFamilyRoleChange(event) {
    this.setData({ familyRoleIndex: Number(event.detail.value) });
  },

  addMember() {
    const role = this.data.familyRoleOptions[this.data.familyRoleIndex];
    const member = addFamilyMember({
      name: this.data.form.name,
      phone: this.data.form.phone,
      familyRole: role.value,
      serviceRole: role.value === 'provider' ? 'receiver' : 'publisher',
      avatar: role.value === 'provider' ? '🙋' : '👪'
    });
    if (!member) {
      wx.showToast({ title: '请填写成员姓名', icon: 'none' });
      return;
    }
    if (!getActiveFamilyMember()) {
      const user = selectFamilyMember(member.memberId);
      const app = getApp();
      app.globalData.user = user;
      app.globalData.role = user.currentRole;
    }
    this.setData({ form: { name: '', phone: '' }, members: getFamilyMembers() });
    wx.showToast({ title: '成员已添加', icon: 'success' });
  },

  selectMember(event) {
    const user = selectFamilyMember(event.currentTarget.dataset.id);
    if (!user) return;
    const app = getApp();
    app.globalData.user = user;
    app.globalData.role = user.currentRole;
    wx.showToast({ title: `已切换为${user.name}`, icon: 'success' });
    setTimeout(() => wx.switchTab({ url: '/pages/index/index' }), 500);
  }
});
