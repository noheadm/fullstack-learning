/**
 * 1-10 · index.js
 * 统一出口：把 math.js 和 format.js 的内容再导出，并提供一个默认导出。
 *
 * 要求：
 * 1. 再导出 add、mul、formatPrice
 * 2. 默认导出 summarize(nums)，规则见 plan/phase1/day10.md
 */

export { add, mul } from "./math.js";
export { formatPrice } from "./format.js";

import { add } from "./math.js";
import { formatPrice } from "./format.js";
// TODO: 默认导出 summarize(nums)
export default function summarize(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total = add(total, nums[i]);
  }
  return `合计 ${formatPrice(total)}`;
}
