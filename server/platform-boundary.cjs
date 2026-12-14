'use strict';
// 研发实验：仅可信服务端调用；不包含真实认证、连接或支付。
const fail = code => { throw Object.assign(new Error(code), {code}); };
const validId = v => typeof v === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(v);
const record = v => v !== null && typeof v === 'object' && !Array.isArray(v);
function loadPublicConfig(raw, expectedPlatformId) {
  if (!record(raw) || raw.schemaVersion !== 1 || !record(raw.identity) ||
      !validId(expectedPlatformId) || raw.identity.platformId !== expectedPlatformId ||
      raw.configurationStatus !== 'approved-lab') fail('BAD_CONFIG');
  const pick = (obj,key,max,required=false) => {
    if (!record(obj) || !Object.hasOwn(obj,key) || typeof obj[key] !== 'string' ||
        obj[key].length > max || (required && !obj[key].trim()) ||
        /[\u0000-\u001f\u007f]/.test(obj[key])) fail('BAD_CONFIG_FIELD');
    return obj[key];
  };
  if (!record(raw.features) || raw.features.realPaymentEnabled !== false ||
      raw.features.productionMigrationEnabled !== false) fail('UNSAFE_FEATURE');
  return Object.freeze({
    schemaVersion:1, platformId:expectedPlatformId,
    companyName:pick(raw.identity,'companyName',200),
    brandName:pick(raw.identity,'brandName',80,true),
    miniProgramName:pick(raw.identity,'miniProgramName',80,true),
    guardianName:pick(raw.identity,'guardianName',80,true),
    theme:pick(raw.appearance,'theme',80,true),
    realPaymentEnabled:false, productionMigrationEnabled:false
  });
}
// readGrant 必须来自可信身份服务，每次调用重新查询。
// registry 为服务器内部 Map；返回逻辑连接别名而非凭据，不直接暴露给客户端。
function createTenantResolver({readGrant, registry}) {
  if (typeof readGrant !== 'function' || !(registry instanceof Map)) fail('BAD_ROUTER');
  const routes = new Map(), used = new Set();
  for (const [tenantId, entry] of registry) {
    if (!validId(tenantId) || !record(entry) || !validId(entry.databaseAlias) ||
        used.has(entry.databaseAlias)) fail('BAD_REGISTRY');
    used.add(entry.databaseAlias);
    routes.set(tenantId,Object.freeze({databaseAlias:entry.databaseAlias}));
  }
  return async function resolve({sessionId, tenantId, permission} = {}) {
    if (!validId(sessionId) || !validId(tenantId) || !validId(permission)) fail('ACCESS_DENIED');
    const grant = await readGrant({sessionId,tenantId});
    if (!record(grant) || grant.active !== true || !validId(grant.userId) ||
        grant.tenantId !== tenantId || !Array.isArray(grant.permissions) ||
        !grant.permissions.includes(permission)) fail('ACCESS_DENIED');
    const route = routes.get(tenantId);
    if (!route) fail('TENANT_UNAVAILABLE');
    return Object.freeze({tenantId,userId:grant.userId,databaseAlias:route.databaseAlias});
  };
}
module.exports = {loadPublicConfig,createTenantResolver};
