const { getCurrentRole } = require('../utils/user');

Component({
  data: { role: 'publisher', tabs: [] },
  lifetimes: { attached() { this.refresh(); } },
  pageLifetimes: { show() { this.refresh(); } },
  methods: {
    refresh() {
      const role = getCurrentRole();
      const currentPage = getCurrentPages().slice(-1)[0]?.route || '';
      const baseTabs = role === 'receiver' ? [{ text: '任务大厅', icon: '📋', page: '/pages/tasks/tasks' }, { text: '我的接单', icon: '🤝', page: '/pages/my-tasks/my-tasks' }, { text: '我的', icon: '👤', page: '/pages/profile/profile' }] : [{ text: '首页', icon: '⌂', page: '/pages/index/index' }, { text: '发布', icon: '＋', page: '/pages/publish/publish' }, { text: '订单', icon: '🧾', page: '/pages/orders/orders' }, { text: '我的', icon: '👤', page: '/pages/profile/profile' }];
      const tabs = baseTabs.map((tab) => ({ ...tab, active: tab.page.slice(1) === currentPage }));
      this.setData({ role, tabs });
    },
    switchTab(event) {
      const page = event.currentTarget.dataset.page;
      this.setData({ tabs: this.data.tabs.map((tab) => ({ ...tab, active: tab.page === page })) });
      wx.switchTab({ url: page });
    }
  }
});
