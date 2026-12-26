// 颜色 / 多语言 / Data 单位图片 — uiDataToProjectData 抽离

// base64检测是否有bmp格式图片
export function isBmpBase64 (base64String) {
  if (typeof base64String != 'string') return;
  // BMP 图片的 Base64 前缀
  const bmpPrefix = 'data:image/bmp;base64,';

  // 检查 Base64 字符串是否以 BMP 前缀开头
  return base64String.startsWith(bmpPrefix);
}

// 多语言图片处理
export function handelLanguageImgs (languageImgs, type) {
  const languages = [...new Set(languageImgs.map(el => el.language))];
  const languagesImgeGroup = languages.map(el => {
    return languageImgs.filter(item => item.language == el);
  });
  let newImgs = [];
  let month = [];
  let week = [];
  switch (type) {
    case 'apm':
      languagesImgeGroup.forEach(el => {
        el.forEach((item, _item) => {
          newImgs.push({
            ...item,
            name: item.language +
              '_' +
              (_item ? 'pm' : 'am') +
              '.' +
              item.format
          });
        });
      });
      break;
    case 'month':
      //{"en_jan","en_feb","en_mar","en_apr","en_may","en_june","en_july","en_aug","en_sept","en_oct","en_nov","en_dec"}
      month = [
        'jan',
        'feb',
        'mar',
        'apr',
        'may',
        'june',
        'july',
        'aug',
        'sept',
        'oct',
        'nov',
        'dec'
      ];
      languagesImgeGroup.forEach(el => {
        el.forEach((item, _item) => {
          let format = item.format || item.name.split('.')[1];
          newImgs.push({
            ...item,
            name: item.language + '_' + month[_item] + '.' + format
          });
        });
      });
      break;
    case 'combine_widget_yue':
      //{"en_jan","en_feb","en_mar","en_apr","en_may","en_june","en_july","en_aug","en_sept","en_oct","en_nov","en_dec"}
      month = [
        'jan',
        'feb',
        'mar',
        'apr',
        'may',
        'june',
        'july',
        'aug',
        'sept',
        'oct',
        'nov',
        'dec'
      ];
      languagesImgeGroup.forEach(el => {
        el.forEach((item, _item) => {
          let format = item.format || item.name.split('.')[1];
          newImgs.push({
            ...item,
            name: item.language + '_' + month[_item] + '.' + format
          });
        });
      });
      break;
    case 'week':
      week = ['sun', 'mon', 'tue', 'wed', 'thur', 'fri', 'sat'];
      languagesImgeGroup.forEach(el => {
        el.forEach((item, _item) => {
          let format = item.format || item.name.split('.')[1];
          newImgs.push({
            ...item,
            name: item.language + '_' + week[_item] + '.' + format
          });
        });
      });
      break;
  }
  return newImgs;
}

// Data控件特殊处理 => 修改图片命名
export function handelDataImgs (config, imgs) {
  return imgs.map((el, index) => {
    let unitName = '';
    if (config.unit === 'km' || config.unit === 'mi') {
      unitName = !index ?
        'unit_km' + '.' + el.format :
        'unit_mi' + '.' + el.format;
    } else {
      unitName = 'unit_' + config.unit + '.' + el.format;
    }
    return {
      ...el,
      name: unitName
    };
  });
}

export function handelColor (color) {
  if (color == '#000000') {
    color = '0xFF000000';
  } else {
    color = color ? color.replace('#', '0xFF') : '0xFFFFFFFF';
  }
  return color;
}



// WEBPACK FOOTER //
// ./src/service/uiProject/transformUtils.js