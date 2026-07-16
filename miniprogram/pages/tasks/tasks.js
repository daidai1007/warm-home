const { getCurrentUser } = require('../../utils/user');
const { sortTasksForUser } = require('../../utils/matching');

Page({
  data: { tasks: [], community: '' },
  onShow() {
    const user = getCurrentUser();
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const pending = orders.filter((order) => order.status === 'pending');
    this.setData({
      tasks: sortTasksForUser(pending, user),
      community: user?.community || ''
    });
  },
  openTask(event) {
    wx.navigateTo({ url: `/pages/task-detail/task-detail?id=${event.currentTarget.dataset.id}` });
  }
});
