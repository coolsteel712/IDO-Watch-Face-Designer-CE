import ApiService from './ApiService';
import UIService from './UIService';

/**
 * 提测 / 表盘资源完善相关纯逻辑与接口辅助。
 * 从 Navigation.vue 抽离，供 SubmitTestDialog 调用；行为与原组件内实现一致。
 */
const SubmitTestService = {
  /**
   * 从 Vuex store 解析 waitCompleteInfo（字符串或对象）。
   * 原 Navigation.parseStoreWaitCompleteInfo
   */
  parseStoreWaitCompleteInfo (store) {
    const raw = store.state.waitCompleteInfo;
    if (!raw) {
      return null;
    }
    try {
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch (err) {
      return null;
    }
  },

  /**
   * 批量输入解析：每行「型号:设备ID1,设备ID2…」。
   * 原 Navigation.parseBatchInput
   */
  parseBatchInput (rawData) {
    const result = [];

    const lines = rawData
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const colonRegex = /:|：/;
    const valueSepRegex = /、|‚|，|,/;

    lines.forEach((line) => {
      const parts = line.split(colonRegex, 2);
      if (parts.length !== 2) {
        console.warn('跳过格式不合法的行（无冒号或分割异常）:', line);
        return;
      }

      let [modelName, valueStr] = parts;
      const cleanModelName = modelName.trim();

      if (!cleanModelName) {
        return;
      }

      const cleanValueStr = valueStr.trim();
      if (!cleanValueStr) {
        return;
      }

      const deviceNames = cleanValueStr
        .split(valueSepRegex)
        .map((v) => v.trim())
        .filter((v) => v.length > 0);

      if (deviceNames.length === 0) {
        return;
      }

      result.push({
        modelName: cleanModelName,
        deviceNames: deviceNames
      });
    });

    return result;
  },

  /**
   * 字符串处理：批量输入拆成键数组与值数组。
   * 原 Navigation.parseDataToTwoArrays
   */
  parseDataToTwoArrays (rawData) {
    const keyArray = [];
    const valueArray = [];

    const lines = rawData
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const colonRegex = /:|：/;
    const valueSepRegex = /、|､|，|,/;

    lines.forEach((line) => {
      const parts = line.split(colonRegex, 2);
      if (parts.length !== 2) {
        console.warn('跳过格式不合法的行（无冒号或分割异常）:', line);
        return;
      }

      let [keyPart, valueStr] = parts;
      const cleanKey = keyPart.trim();
      if (cleanKey) {
        keyArray.push(cleanKey);
      }

      const cleanValueStr = valueStr.trim();
      if (!cleanValueStr) {
        return;
      }

      const valueParts = cleanValueStr
        .split(valueSepRegex)
        .map((v) => v.trim())
        .filter((v) => v.length > 0);

      if (valueParts.length === 0) {
        console.warn('跳过没有有效设备ID的行:', line);
        return;
      }

      valueArray.push(...valueParts);
    });

    if (keyArray.length === 0 || valueArray.length === 0) {
      throw new Error('没有有效的设备型号或设备ID');
    }

    return [keyArray, valueArray];
  },

  /**
   * 从 URL 提取文件名。
   * 原 Navigation.extractFileNameFromUrl
   */
  extractFileNameFromUrl (url) {
    const regex = /[^/]*$/;
    const match = url.match(regex);
    return match ? match[0] : null;
  },

  /**
   * 校验 otaFaceI18ns 是否已填写。
   * 原 Navigation.isOtaFaceI18nsFilled
   */
  isOtaFaceI18nsFilled (otaFaceI18ns) {
    if (!otaFaceI18ns) {
      return false;
    }
    const str = JSON.stringify(otaFaceI18ns);
    return str !== '{}' && str !== '[]' && str !== 'null';
  },

  /**
   * 第二步表盘资源必填项缺失字段（用于不完整提测提示）。
   * 原 Navigation.getMissingDialResourceFieldLabels；t 为 i18n 函数 vm.$t
   */
  getMissingDialResourceFieldLabels (form, t) {
    const missing = [];
    if (!form.name || !String(form.name).trim()) {
      missing.push(t('navigation.bpmc'));
    }
    const hasDevice =
      form.deviceModels &&
      form.deviceModels.length > 0 &&
      form.deviceIds &&
      form.deviceIds.length > 0;
    if (!hasDevice) {
      missing.push(t('navigation.zcsbxh'));
    }
    if (!form.categoryId) {
      missing.push(t('navigation.bpfl'));
    }
    if (!form.imageUrl) {
      missing.push(t('navigation.bptp'));
    }
    if (!SubmitTestService.isOtaFaceI18nsFilled(form.otaFaceI18ns)) {
      missing.push(t('navigation.gjhzc'));
    }
    return missing;
  },

  /**
   * 确保 VeryFit Token 可用（跨 Tab 缓存 + 401 刷新）。
   * 原 Navigation.getVeryFitToken
   */
  ensureVeryFitToken () {
    return UIService.ensureVeryFitToken();
  },

  /**
   * 获取提测所属项目下拉列表。
   * 原 Navigation.getProjectList
   */
  getProjectList () {
    return UIService.getAllSubmitTestProjectList();
  },

  /**
   * 获取作者列表。
   * 原 Navigation.getAuthorList
   */
  getAuthorList () {
    return ApiService.getAuthorList();
  },

  /**
   * 获取复用项目（表盘翻译）列表。
   * 原 Navigation.getProjectMineList
   */
  getProjectMineList () {
    return ApiService.getProjectMineList();
  },
};

export default SubmitTestService;



// WEBPACK FOOTER //
// ./src/service/SubmitTestService.js