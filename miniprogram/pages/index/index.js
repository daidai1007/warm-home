const { getCurrentRole } = require('../../utils/user');

Page({
  data: { roleLabel: '' },
  onShow() {
    const role = getCurrentRole();
    this.setData({ roleLabel: role === 'publisher' ? '发布者' : '接单者' });
    const tabBar = this.getTabBar();
    if (tabBar) tabBar.refresh();
  },
  chooseRole() { wx.navigateTo({ url: '/pages/family/family' }); }
});
