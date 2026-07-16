const assert = require('assert');
const { getTaskMatch, sortTasksForUser } = require('../miniprogram/utils/matching');

const user = { community: '春风社区', serviceRadiusKm: 3 };
const sameCommunity = { id: 'same', community: '春风社区' };
const otherCommunity = { id: 'other', community: '阳光社区' };
const outOfRange = { id: 'far', community: '阳光社区', distanceKm: 8 };

assert.strictEqual(getTaskMatch(sameCommunity, user).matchLabel, '同社区推荐');
assert.strictEqual(getTaskMatch(otherCommunity, user).matchLabel, '其他社区');
assert.strictEqual(getTaskMatch(outOfRange, user).matchLabel, '超出服务范围');
assert.deepStrictEqual(sortTasksForUser([otherCommunity, sameCommunity], user).map((task) => task.id), ['same', 'other']);

console.log('matching logic validation passed');
