/**
 * Day 9 · async/await
 * 契约见 plan/phase1/day09.md。
 */

/** 等待 ms 毫秒。 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 超时包装：promise 先落定就透传结果/错误；ms 毫秒内没落定就 reject。
 * 必须清理定时器。
 */
export function withTimeout(promise, ms, message = "timeout") {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(message));
    }, ms);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

/**
 * 失败重试。
 * @param {() => Promise<any>} fn
 * @param {{ times?: number, delay?: number }} options
 */
export async function retry(fn, { times = 3, delay = 10 } = {}) {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    const attempt = async () => {
      try {
        const result = await fn();
        resolve(result);
      } catch (error) {
        attempts++;
        if (attempts < times) {
          setTimeout(attempt, delay);
        } else {
          reject(error);
        }
      }
    };

    attempt();
  });
}

/**
 * 并发受限的 map，结果保序。
 * @param {Array} items
 * @param {number} limit
 * @param {(item: any, index: number) => Promise<any>} fn
 */
export async function mapLimit(items, limit, fn) {
  const results = [];
  let index = 0;

  const worker = async () => {
    while (index < items.length) {
      const currentIndex = index++;
      results[currentIndex] = await fn(items[currentIndex], currentIndex);
    }
  };

  const workers = Array.from({ length: limit }, worker);
  await Promise.all(workers);

  return results;
}
