const {
  getCurrentUser,
  getCurrentRole,
  getRoleName,
  getDisplayProfile,
  getServiceCount,
  getCreditStats,
  copyLocalBackup,
  setCurrentRole
} = require('../../utils/user');

Page({
  data: {
    user: null,
    displayProfile: null,
    roleName: '',
    serviceCount: 0,
    credit: null,
    publishCount: 0,
    completedOrders: 0
  },
  onShow() {
    const user = getCurrentUser();
    const role = getCurrentRole();
    const credit = user ? getCreditStats(user.userId) : null;
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const publishCount = user ? orders.filter((order) => order.publisherId === user.userId).length : 0;
    const completedOrders = user ? orders.filter((order) => order.publisherId === user.userId && order.status === 'completed').length : 0;
    this.setData({
      user,
      displayProfile: user ? getDisplayProfile(user, role) : null,
      roleName: getRoleName(role),
      serviceCount: user ? getServiceCount(user.userId, role) : 0,
      credit,
      publishCount,
      completedOrders
    });
  },
  manageCommunity() { wx.navigateTo({ url: '/pages/community-settings/community-settings' }); },
  manageFamily() { wx.navigateTo({ url: '/pages/family/family' }); },
  exportBackup() { copyLocalBackup(); },
  switchServiceRole() {
    const currentRole = getCurrentRole();
    wx.showActionSheet({
      itemList: ['切换为发布者', '切换为服务者'],
      success: (result) => {
        const nextRole = result.tapIndex === 0 ? 'publisher' : 'receiver';
        if (nextRole === currentRole) return;
        const user = setCurrentRole(nextRole);
        const app = getApp();
        app.globalData.user = user;
        app.globalData.role = user.currentRole;
        this.onShow();
        const tabBar = this.getTabBar();
        if (tabBar) tabBar.refresh();
        wx.showToast({ title: `已切换为${nextRole === 'publisher' ? '发布者' : '服务者'}`, icon: 'success' });
        setTimeout(() => wx.switchTab({
          url: nextRole === 'receiver' ? '/pages/tasks/tasks' : '/pages/index/index'
        }), 350);
      }
    });
  },
});
