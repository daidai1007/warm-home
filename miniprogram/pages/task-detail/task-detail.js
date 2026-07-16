const { getCurrentUser } = require('../../utils/user');

Page({
  data: { task: null },
  onLoad(options) {
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    this.setData({ task: orders.find((order) => order.id === options.id) || null });
  },
  acceptTask() {
    const { task } = this.data;
    if (!task || task.status !== 'pending') return;
    const user = getCurrentUser();
    const receiverId = user?.userId || '';
    const receiverName = user?.name || '暖心服务者';
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const updated = orders.map((order) => (order.id === task.id
      ? { ...order, status: 'accepted', receiverId, receiverName, acceptTime: new Date().toISOString() }
      : order));
    wx.setStorageSync('warmHomeOrders', updated);
    this.setData({ task: updated.find((order) => order.id === task.id) });
    wx.showToast({ title: '接单成功', icon: 'success' });
  }
});
