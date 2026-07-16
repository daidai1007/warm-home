Page({
  data: {
    categories: [
      { name: '养老陪护', icon: '❤️', services: ['聊天陪伴', '陪同就医', '日常散步'] },
      { name: '宠物照护', icon: '🐾', services: ['喂猫', '遛狗'] },
      { name: '家庭服务', icon: '🍳', services: ['上门做菜', '家务帮助'] },
      { name: '社区跑腿', icon: '📦', services: ['快递代拿', '代购'] }
    ]
  },
  chooseService(event) {
    const serviceType = event.currentTarget.dataset.service;
    wx.navigateTo({ url: `/pages/publish-form/publish-form?serviceType=${encodeURIComponent(serviceType)}` });
  }
});
