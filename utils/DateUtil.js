/*
* 日期工具类
* Author：LK
* */
import moment from 'moment';

const FULL_DATE_TIME = 'YYYY-MM-DD HH:mm:ss'

const DateUtil = {

    /*
    * 获取当前时间日期
    * */
    getDefaultCurrrentDateTimeString(){
        return moment().format(FULL_DATE_TIME);
    },


}

export default DateUtil


// WEBPACK FOOTER //
// ./src/utils/DateUtil.js