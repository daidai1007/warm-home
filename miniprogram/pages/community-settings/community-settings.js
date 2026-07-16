const { getCurrentUser, updateCommunity, updateServiceRadius } = require('../../utils/user');

Page({
  data: { user: null, community: '', serviceRadiusKm: 3 },
  onShow() {
    const user = getCurrentUser();
    this.setData({ user, community: user?.community || '', serviceRadiusKm: user?.serviceRadiusKm || 3 });
  },
  onCommunityInput(event) { this.setData({ community: event.detail.value }); },
  saveCommunity() {
    const user = updateCommunity(this.data.community);
    this.setData({ user, community: user.community });
    wx.showToast({ title: '社区已保存', icon: 'success' });
  },
  onRadiusInput(event) { this.setData({ serviceRadiusKm: event.detail.value }); },
  saveServiceRadius() {
    const user = updateServiceRadius(this.data.serviceRadiusKm);
    this.setData({ user, serviceRadiusKm: user.serviceRadiusKm });
    wx.showToast({ title: '范围已保存', icon: 'success' });
  }
});
