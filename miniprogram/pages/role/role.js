const { setCurrentRole } = require('../../utils/user');

Page({
  selectRole(event) {
    const user = setCurrentRole(event.currentTarget.dataset.role);
    const app = getApp();
    app.globalData.role = user.currentRole;
    app.globalData.user = user;
    wx.showToast({ title: '身份已更新', icon: 'success' });
    setTimeout(() => wx.switchTab({ url: '/pages/index/index' }), 500);
  }
});
