const assert = require("node:assert/strict");
const {
  calculateUsageEstimate,
  formatCurrency,
  formatUses,
  parsePositiveNumber
} = require("./app.js");

function near(actual, expected, epsilon = 0.0000001) {
  assert.ok(Math.abs(actual - expected) < epsilon, `${actual} should be near ${expected}`);
}

const ordinary = calculateUsageEstimate({
  amountRmb: "1",
  inputPrice: "7",
  outputPrice: "35",
  scenario: "ordinary_chat"
});
near(ordinary.inputCostPerUse, 0.0035);
near(ordinary.outputCostPerUse, 0.028);
near(ordinary.totalCostPerUse, 0.0315);
near(ordinary.estimatedUses, 31.746031746);

const coding = calculateUsageEstimate({
  amountRmb: "10",
  inputPrice: "7",
  outputPrice: "35",
  scenario: "ai_coding"
});
near(coding.totalCostPerUse, 0.154);
near(coding.estimatedUses, 64.935064935);

const summary = calculateUsageEstimate({
  amountRmb: "50",
  inputPrice: "7",
  outputPrice: "35",
  scenario: "agent_task"
});
near(summary.totalCostPerUse, 0.364);
near(summary.estimatedUses, 137.362637362);

assert.equal(parsePositiveNumber(" 1.25 ", "充值金额"), 1.25);
assert.throws(() => parsePositiveNumber("", "充值金额"), /请填写充值金额/);
assert.throws(() => parsePositiveNumber("一块钱", "充值金额"), /请输入数字/);
assert.throws(() => parsePositiveNumber("0", "输入 token 单价"), /必须大于 0/);
assert.throws(() => parsePositiveNumber("-1", "输出 token 单价"), /必须大于 0/);
assert.throws(
  () =>
    calculateUsageEstimate({
      amountRmb: "1",
      inputPrice: "7",
      outputPrice: "35",
      scenario: "unknown"
    }),
  /请选择使用场景/
);

assert.equal(formatCurrency(0.00001), "低于 ¥0.0001");
assert.equal(formatCurrency(0.003456), "¥0.0035");
assert.equal(formatCurrency(0.1256), "¥0.126");
assert.equal(formatCurrency(3), "¥3.00");
assert.equal(formatCurrency(Number.NaN), "无法计算");

assert.equal(formatUses(0.6), "不到 1 次");
assert.equal(formatUses(4.444), "约 4.4 次");
assert.equal(formatUses(31.746), "约 31 次");
assert.equal(formatUses(Number.POSITIVE_INFINITY), "无法计算");

console.log("app.test.js: all assertions passed");
