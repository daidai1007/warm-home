Page({
  data: { order: null, rating: 0, comment: '', serviceTime: '未记录' },
  onLoad(options) {
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const order = orders.find((item) => item.id === options.id) || null;
    this.setData({ order, serviceTime: this.calculateServiceTime(order) });
  },
  calculateServiceTime(order) {
    if (!order?.startTime || !order?.completedTime) return '未记录';
    const minutes = Math.max(1, Math.round((new Date(order.completedTime) - new Date(order.startTime)) / 60000));
    return `${minutes}分钟`;
  },
  chooseRating(event) { this.setData({ rating: Number(event.currentTarget.dataset.rating) }); },
  onCommentInput(event) { this.setData({ comment: event.detail.value }); },
  submitEvaluation() {
    const { order, rating, comment, serviceTime } = this.data;
    if (!order || order.status !== 'completed' || !rating) { wx.showToast({ title: '请选择评分', icon: 'none' }); return; }
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const updated = orders.map((item) => (item.id === order.id ? { ...item, rating, comment, serviceTime } : item));
    wx.setStorageSync('warmHomeOrders', updated);
    wx.showToast({ title: '评价已提交', icon: 'success' });
    setTimeout(() => wx.switchTab({ url: '/pages/orders/orders' }), 600);
  }
});
