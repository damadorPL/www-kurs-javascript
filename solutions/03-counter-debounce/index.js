export function createCounter(start = 0) {
  let n = start;
  return {
    inc(by = 1) {
      n += by;
      return n;
    },
    value() {
      return n;
    },
  };
}

export function debounce(fn, delayMs) {
  let timerId = null;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}
