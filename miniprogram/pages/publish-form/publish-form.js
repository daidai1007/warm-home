const { getCurrentUser } = require('../../utils/user');

Page({
  data: { form: { serviceType: '', time: '', community: '', location: '', description: '', price: '' } },
  onLoad(options) {
    const user = getCurrentUser();
    this.setData({
      'form.serviceType': decodeURIComponent(options.serviceType || ''),
      'form.community': user?.community || ''
    });
  },
  updateField(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({ [`form.${field}`]: event.detail.value });
  },
  onTimeChange(event) {
    this.setData({ 'form.time': event.detail.value });
  },
  submitOrder() {
    const { form } = this.data;
    if (!form.serviceType || !form.time || !form.community || !form.location || !form.description || !form.price) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    const orders = wx.getStorageSync('warmHomeOrders') || [];
    const user = getCurrentUser();
    orders.unshift({
      id: `WH-${Date.now()}`,
      ...form,
      status: 'pending',
      publisherId: user?.userId || ''
    });
    wx.setStorageSync('warmHomeOrders', orders);
    wx.showToast({ title: '需求已发布', icon: 'success' });
    setTimeout(() => wx.switchTab({ url: '/pages/orders/orders' }), 600);
  }
});
