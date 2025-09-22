/**
 * Wrapper para requisições assíncronas usando XMLHttpRequest
 * Suporta retries, timeout, cancelamento e resposta JSON.
 */

function xhrRequest(options) {
  const {
    method = 'GET',
    url,
    headers = {},
    body = null,
    responseType = 'json',
    timeout = 0,
    withCredentials = false,
    retries = 0,
    retryDelay = 500,
    onProgress = null
  } = options;

  let aborted = false;
  let currentXhr = null;

  function attempt(attemptNo, resolve, reject) {
    if (aborted) return reject(new Error('Request aborted'));
    const xhr = new XMLHttpRequest();
    currentXhr = xhr;

    xhr.open(method, url, true);
    xhr.withCredentials = !!withCredentials;
    xhr.timeout = timeout;

    try { xhr.responseType = responseType; } catch (e) {}

    Object.keys(headers).forEach(k => xhr.setRequestHeader(k, headers[k]));

    xhr.onprogress = ev => { if (typeof onProgress === 'function') onProgress(ev); };

    xhr.onreadystatechange = () => {
      if (xhr.readyState !== 4) return;
      const status = xhr.status === 1223 ? 204 : xhr.status;

      if (status >= 200 && status < 300) {
        let parsed = xhr.response;
        if (responseType === 'json' && typeof parsed === 'string') {
          try { parsed = JSON.parse(parsed); } catch (e) {}
        }
        resolve({ status, body: parsed, raw: xhr });
      } else {
        if (attemptNo < retries) {
          setTimeout(() => attempt(attemptNo + 1, resolve, reject), retryDelay);
        } else {
          reject(new Error(`HTTP ${status}`));
        }
      }
    };

    xhr.onerror = () => {
      if (attemptNo < retries) {
        setTimeout(() => attempt(attemptNo + 1, resolve, reject), retryDelay);
      } else reject(new Error('Network error'));
    };

    xhr.ontimeout = () => reject(new Error('Timeout'));
    xhr.onabort = () => reject(new Error('Aborted'));

    let payload = body;
    if (body && typeof body === 'object' && !(body instanceof FormData)) {
      xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
      payload = JSON.stringify(body);
    }

    xhr.send(payload);
  }

  const promise = new Promise((resolve, reject) => attempt(0, resolve, reject));
  return {
    promise,
    abort: () => {
      aborted = true;
      if (currentXhr) currentXhr.abort();
    }
  };
}

// Exemplo de uso
// xhrRequest({ url: '/api/products' }).promise.then(res => console.log(res));

export default xhrRequest;
