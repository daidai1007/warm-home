const { getCurrentRole, getCurrentUser } = require('./utils/user');

App({
  globalData: {
    role: null,
    user: null
  },

  onLaunch() {
    this.globalData.role = getCurrentRole();
    this.globalData.user = getCurrentUser();
  }
});
