import _ from 'lodash';

export function convertObjToQueryParams(obj) {
    let query = "";
    let separator = "&";
    if (!isUndefinedOrNull(obj))
        Object.keys(obj).forEach((k, i) => {
            if (!isUndefinedOrNull(obj[k]))
                query += `${k}=${obj[k]}` + (i === Object.keys(obj).length - 1 ? "" : separator)
        });
    return query;
}

export function isUndefinedOrNull(p) {
    return _.isUndefined(p) || _.isEmpty(p) || _.isNull(p);
}
