export async function cfetch(config) {
    let res = await fetch(config.url, new ConfigBuilder(config).getConfig())
    if (res.ok || res.status === 400)
        return await res.json()
    return null;
}

export function pfetch(conf) {
    conf.before()
    fetch(conf.fetch.url, {...conf.fetch})
        .then(res => [res.json(), res.status])
        .then(res => {
            const [data, status] = res;
            if (status === 200)
                conf.then(data)
            if (status === 422)
                conf.formErrors(data)
            if (status === 500)
                conf.error(data)
        })
        .catch(err => conf.error(err))
        .finally(() => conf.finally())
}

export function defaultGetHeaders() {
    return {
        "Accept": "application/json",
    }
}

class ConfigBuilder {

    constructor(data) {
        this.data = data;
        this.config = {}
    }

    _setHeaders() {
        if (this.data.headers)
            this.config['headers'] = this.data.headers;
        return this;
    }

    _setMethod() {
        if (this.data.method)
            this.config['method'] = this.data.method;
        return this;
    }

    _setBody() {
        if (this.data.body)
            this.config['body'] = this.data.body;
        return this;
    }

    getConfig() {
        this._setHeaders()
            ._setBody()
            ._setMethod()
        return this.config;
    }
}
