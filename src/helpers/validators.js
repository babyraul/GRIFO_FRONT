import _ from 'lodash';
import Noty from "noty";

export function isNumber(v) {
    return !_.isNaN(Number(v))
}

export function showErrorMsg(msg, time = 2000) {
    new Noty({
        type: "warning",
        theme: "bootstrap-v4",
        layout: "topCenter",
        text: msg,
        timeout: time
    }).show();
}

export function isNullOrEmpty(str) {
    return _.isNull(str) || _.isEmpty(str);
}
