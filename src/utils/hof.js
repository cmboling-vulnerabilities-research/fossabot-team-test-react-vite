// Higher-order functions wrapped around services, adapters, and renderers.
// They make the call graph indirect: callers hold a wrapped closure, not the
// original function.

const traceLog = [];

export function withTrace(name, fn) {
  return function traced(...args) {
    traceLog.push({ name, at: Date.now() });
    if (traceLog.length > 200) traceLog.shift();
    return fn.apply(this, args);
  };
}

export function withCache(fn, keyFn = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return function cached(...args) {
    const key = keyFn(...args);
    if (cache.has(key)) return cache.get(key);
    const value = fn.apply(this, args);
    cache.set(key, value);
    return value;
  };
}

export function withRetry(fn, { attempts = 3, delayMs = 50 } = {}) {
  return async function retried(...args) {
    let lastError;
    for (let i = 0; i < attempts; i += 1) {
      try {
        return await fn.apply(this, args);
      } catch (err) {
        lastError = err;
        await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
      }
    }
    throw lastError;
  };
}

export function compose(...fns) {
  return (input) => fns.reduceRight((acc, f) => f(acc), input);
}

export function pipe(...fns) {
  return (input) => fns.reduce((acc, f) => f(acc), input);
}

export function getTraceLog() {
  return traceLog.slice();
}
