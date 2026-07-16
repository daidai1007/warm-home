const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async () => {
  const checkedAt = new Date().toISOString();
  await db.collection('system_test').doc('health-check').set({
    data: {
      name: 'health-check',
      status: 'ok',
      checkedAt,
      updatedAt: db.serverDate()
    }
  });

  return {
    ok: true,
    function: 'health-check',
    collection: 'system_test',
    checkedAt
  };
};
