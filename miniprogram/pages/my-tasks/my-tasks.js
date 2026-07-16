const { getCurrentUser } = require('../../utils/user');
const STATUS_LABELS = { accepted: '已接单', servicing: '服务中', completed: '已完成' };

Page({
  data: { tasks: [] },

  onShow() {
    const receiverId = getCurrentUser()?.userId;
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const tasks = receiverId
      ? orders.filter((order) => order.receiverId === receiverId && order.status !== 'pending')
        .map((order) => ({ ...order, statusLabel: STATUS_LABELS[order.status] || order.status }))
      : [];
    this.setData({ tasks });
  },

  updateOrder(orderId, status, timeField) {
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const updated = orders.map((order) => (
      order.id === orderId ? { ...order, status, [timeField]: new Date().toISOString() } : order
    ));
    wx.setStorageSync('warmHomeOrders', updated);
    this.onShow();
  },

  startService(event) {
    this.updateOrder(event.currentTarget.dataset.id, 'servicing', 'startTime');
    wx.showToast({ title: '已开始服务', icon: 'success' });
  },

  completeService(event) {
    this.updateOrder(event.currentTarget.dataset.id, 'completed', 'completedTime');
    wx.showToast({ title: '服务已完成', icon: 'success' });
  }
});
