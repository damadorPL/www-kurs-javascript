export function simulatedStep(label, ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve(`${label} done`);
    }, ms);
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

export async function runWithTimeout(taskFn, timeoutMs) {
  const signal = AbortSignal.timeout(timeoutMs);
  return taskFn(signal);
}
