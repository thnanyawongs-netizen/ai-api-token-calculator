(function () {
  const SCENARIOS = {
    ordinary_chat: {
      label: "普通聊天",
      inputTokens: 500,
      outputTokens: 800,
      note: "普通聊天按 500 输入 token、800 输出 token 粗略估算。"
    },
    ai_coding: {
      label: "Cursor / Claude Code 写代码",
      inputTokens: 2000,
      outputTokens: 4000,
      note: "AI 写代码通常要读代码上下文，按 2000 输入 token、4000 输出 token 粗略估算。"
    },
    agent_task: {
      label: "Agent 自动任务",
      inputTokens: 12000,
      outputTokens: 8000,
      note: "Agent 自动任务可能多轮调用，按 12000 输入 token、8000 输出 token 粗略估算。"
    }
  };

  function parsePositiveNumber(value, label) {
    const raw = String(value == null ? "" : value).trim();
    if (!raw) {
      throw new Error(`请填写${label}`);
    }

    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      throw new Error(`${label}请输入数字，不要带中文单位`);
    }

    if (parsed <= 0) {
      throw new Error(`${label}必须大于 0`);
    }

    return parsed;
  }

  function calculateUsageEstimate(params) {
    const scenario = SCENARIOS[params.scenario];
    if (!scenario) {
      throw new Error("请选择使用场景");
    }

    const amountRmb = parsePositiveNumber(params.amountRmb, "充值金额");
    const inputPrice = parsePositiveNumber(params.inputPrice, "输入 token 单价");
    const outputPrice = parsePositiveNumber(params.outputPrice, "输出 token 单价");

    const inputCostPerUse = (scenario.inputTokens / 1000000) * inputPrice;
    const outputCostPerUse = (scenario.outputTokens / 1000000) * outputPrice;
    const totalCostPerUse = inputCostPerUse + outputCostPerUse;
    const estimatedUses = amountRmb / totalCostPerUse;

    return {
      scenario: scenario.label,
      scenarioNote: scenario.note,
      inputTokens: scenario.inputTokens,
      outputTokens: scenario.outputTokens,
      inputCostPerUse,
      outputCostPerUse,
      totalCostPerUse,
      estimatedUses
    };
  }

  function formatCurrency(value) {
    if (!Number.isFinite(value)) {
      return "无法计算";
    }

    if (value < 0.0001) {
      return "低于 ¥0.0001";
    }

    if (value < 0.01) {
      return `¥${value.toFixed(4)}`;
    }

    if (value < 1) {
      return `¥${value.toFixed(3)}`;
    }

    return `¥${value.toFixed(2)}`;
  }

  function formatUses(value) {
    if (!Number.isFinite(value)) {
      return "无法计算";
    }

    if (value < 1) {
      return "不到 1 次";
    }

    if (value < 10) {
      return `约 ${value.toFixed(1)} 次`;
    }

    return `约 ${Math.floor(value).toLocaleString("zh-CN")} 次`;
  }

  function getFormValues(form) {
    const data = new FormData(form);
    return {
      amountRmb: data.get("amountRmb"),
      inputPrice: data.get("inputPrice"),
      outputPrice: data.get("outputPrice"),
      scenario: data.get("scenario")
    };
  }

  function setError(message) {
    const error = document.getElementById("form-error");
    error.textContent = message;
    error.hidden = false;
  }

  function clearError() {
    const error = document.getElementById("form-error");
    error.textContent = "";
    error.hidden = true;
  }

  function renderResult(result) {
    document.getElementById("result-empty").hidden = true;
    document.getElementById("result-content").hidden = false;
    document.getElementById("estimated-uses").textContent = formatUses(result.estimatedUses);
    document.getElementById("total-cost").textContent = formatCurrency(result.totalCostPerUse);
    document.getElementById("input-cost").textContent = formatCurrency(result.inputCostPerUse);
    document.getElementById("output-cost").textContent = formatCurrency(result.outputCostPerUse);
    document.getElementById("scenario-note").textContent = result.scenarioNote;
  }

  function setupCalculator() {
    const form = document.getElementById("calculator-form");
    if (!form) {
      return;
    }

    const helperButton = document.getElementById("show-copy-template");
    const copyTemplate = document.getElementById("copy-template");

    if (helperButton && copyTemplate) {
      helperButton.addEventListener("click", function () {
        copyTemplate.hidden = !copyTemplate.hidden;
        helperButton.textContent = copyTemplate.hidden ? "去哪找价格？" : "收起找价方法";
      });
    }

    document.querySelectorAll("[data-entry]").forEach(function (button) {
      button.addEventListener("click", function () {
        const entry = button.getAttribute("data-entry");
        if (entry === "pricing") {
          document.getElementById("input-price").focus();
          return;
        }

        if (entry === "log") {
          document.getElementById("checklist-title").scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }

        if (copyTemplate && copyTemplate.hidden) {
          copyTemplate.hidden = false;
          if (helperButton) {
            helperButton.textContent = "收起找价方法";
          }
        }
        document.getElementById("beginner-help").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearError();

      try {
        renderResult(calculateUsageEstimate(getFormValues(form)));
      } catch (error) {
        setError(error.message);
      }
    });
  }

  function setupScrollReveal() {
    const items = Array.from(document.querySelectorAll(".reveal-item"));
    if (!items.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.14
      }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  if (typeof document !== "undefined") {
    setupCalculator();
    setupScrollReveal();
  }

  if (typeof module !== "undefined") {
    module.exports = {
      SCENARIOS,
      parsePositiveNumber,
      calculateUsageEstimate,
      formatCurrency,
      formatUses
    };
  }
})();
