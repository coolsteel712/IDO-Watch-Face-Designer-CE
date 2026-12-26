import crossfetch from 'cross-fetch'
/**
 *  Ajax call utils
 *  Author：LK
 * */
const FetchUtil = {
  /**
   * 修饰默认call的header
   * */
  fetch (url, option = {}) {
    let { headers = {} } = option;
    const defaultHeader = {
      'Accept': 'application/json'
    }
    if (!option.isFile) {
      if (option.isJson) {
        defaultHeader['Content-Type'] = 'application/json'
        option.body = JSON.stringify(option.body)
      } else {
        defaultHeader['Content-Type'] = 'application/x-www-form-urlencoded'
        if (option.body) {
          if (option.method === 'POST') {
            if (option.body instanceof FormData) {
              let body2 = {};
              option.body.forEach((value, key) => body2[key] = value);
              option.body = body2
            }
            option.body = this.obj2BodyString(option.body);
          } else {
            url = url + '?' + this.obj2BodyString(option.body)
            option.body = undefined;
          }
        }
      }
    }
    headers = Object.assign({}, headers, defaultHeader)
    option.headers = headers;

    return crossfetch(url, option);
  },

  /**
   * 封装POST
   * */
  fetchPost (url, option = {}) {
    option.method = 'POST';
    return this.fetch(url, option)
  },

  /**
   * 封装GET
   * */
  fetchGET (url, option = {}) {
    option.method = 'GET';
    return this.fetch(url, option)
  },

  /**
   * URL Encord Params
   * */
  obj2BodyString (obj, arr = [], idx = 0) {
    for (let item in obj) {
      arr[idx++] = [item, obj[item]]
    }
    return new URLSearchParams(arr).toString()
  }

}

export default FetchUtil;


// WEBPACK FOOTER //
// ./src/utils/FetchUtil.js