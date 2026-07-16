function normalizeCommunity(value) {
  return String(value || '').trim().toLowerCase();
}

function getTaskMatch(order, user) {
  const userCommunity = normalizeCommunity(user?.community);
  const taskCommunity = normalizeCommunity(order?.community);
  const sameCommunity = Boolean(userCommunity && taskCommunity && userCommunity === taskCommunity);
  const distanceKm = Number(order?.distanceKm);
  const hasDistance = Number.isFinite(distanceKm) && distanceKm >= 0;
  const radiusKm = Number(user?.serviceRadiusKm);
  const hasRadius = Number.isFinite(radiusKm) && radiusKm > 0;
  const outOfRange = hasDistance && hasRadius && distanceKm > radiusKm;

  return {
    sameCommunity,
    outOfRange,
    priority: outOfRange ? 2 : sameCommunity ? 0 : 1,
    matchLabel: outOfRange ? '超出服务范围' : sameCommunity ? '同社区推荐' : '其他社区'
  };
}

function sortTasksForUser(orders, user) {
  return orders
    .map((order) => ({ ...order, ...getTaskMatch(order, user) }))
    .sort((left, right) => left.priority - right.priority);
}

module.exports = { normalizeCommunity, getTaskMatch, sortTasksForUser };
