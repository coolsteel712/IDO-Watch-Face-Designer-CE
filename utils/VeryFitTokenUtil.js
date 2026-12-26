/*
 * VeryFit 控制台 token 跨 Tab 共享（单点登录：重复请求会使旧 token 失效）
 *
 * 客户端 TTL 仅为「最长缓存时间」；服务端提前失效时，由 AppUtil 在接口 401/403 时清缓存并重新登录。
 */
export const VERYFIT_CONSOLE_CREDENTIALS = {
  username: 'bpsjq',
  password: 'bpsjq123456',
};

const STORAGE_KEY = 'veryFitTokenCache';
// 服务端未返回过期时间时的最长本地缓存（8 小时）；到期后 ensureVeryFitToken 会重新请求
const DEFAULT_TTL_MS = 8 * 60 * 60 * 1000;

const VeryFitTokenUtil = {
  STORAGE_KEY,
  DEFAULT_TTL_MS,

  getCached () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return '';
      }
      const { token, expiresAt } = JSON.parse(raw);
      if (!token) {
        return '';
      }
      if (expiresAt && Date.now() > expiresAt) {
        this.clear();
        return '';
      }
      return token;
    } catch (err) {
      return '';
    }
  },

  isCacheExpired () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return true;
      }
      const { token, expiresAt } = JSON.parse(raw);
      if (!token) {
        return true;
      }
      return !!(expiresAt && Date.now() > expiresAt);
    } catch (err) {
      return true;
    }
  },

  setCached (token, ttlMs = DEFAULT_TTL_MS) {
    if (!token) {
      this.clear();
      return;
    }
    const payload = {
      token,
      expiresAt: ttlMs ? Date.now() + ttlMs : null,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  },

  clear () {
    localStorage.removeItem(STORAGE_KEY);
  },
};

export default VeryFitTokenUtil;



// WEBPACK FOOTER //
// ./src/utils/VeryFitTokenUtil.js