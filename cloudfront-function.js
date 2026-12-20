function handler(event) {
    var request = event.request;
    var uri = request.uri;

    // Normalize only the church commercial route; preserve unrelated routing.
    if (/^\/solutions\/(churches|church-translation)(\/|\/index\.html)?$/.test(uri)) {
        var host = request.headers && request.headers.host && request.headers.host.value;
        if (uri !== '/solutions/church-translation/' || host !== 'www.exbabel.com') {
            var query = [];
            var params = request.querystring || {};
            for (var key in params) {
                var values = params[key].multiValue || [params[key]];
                for (var i = 0; i < values.length; i++) {
                    query.push(key + '=' + values[i].value);
                }
            }
            return {
                statusCode: 301,
                statusDescription: 'Moved Permanently',
                headers: { location: { value: 'https://www.exbabel.com/solutions/church-translation/' + (query.length ? '?' + query.join('&') : '') } }
            };
        }
    }

    // Check if the URI is missing a file name.
    if (uri.endsWith('/')) {
        request.uri += 'index.html';
    }
    // Check if the URI is missing a file extension.
    else if (!uri.includes('.')) {
        request.uri += '/index.html';
    }

    return request;
}
