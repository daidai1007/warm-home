const { getCurrentUser } = require('../../utils/user');
const STATUS_LABELS = { pending: '待接单', accepted: '已接单', servicing: '服务中', completed: '已完成' };

Page({
  data: { orders: [] },
  onShow() {
    const userId = getCurrentUser()?.userId;
    const source = wx.getStorageSync('warmHomeOrders') || [];
    const orders = source.filter((order) => !order.publisherId || order.publisherId === userId).map((order) => ({
      ...order,
      statusLabel: STATUS_LABELS[order.status] || order.status,
      evaluated: Number(order.rating) > 0
    }));
    this.setData({ orders });
  },
  evaluateOrder(event) {
    wx.navigateTo({ url: `/pages/evaluate/evaluate?id=${event.currentTarget.dataset.id}` });
  }
});
