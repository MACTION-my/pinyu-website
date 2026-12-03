const checks = {
  "organisation": [
    "组织交接",
    "选一项最近需要跨部门配合的工作来回答。",
    "/resources/role/",
    "打开岗位责任与交接表",
    [
      [
        "每一步都明确谁对最终交付负责吗？",
        "选一笔订单，从接单到交付逐步写下每一步的负责人。"
      ],
      [
        "接收方知道什么条件下可以接手吗？",
        "为一个交接点写下必需资料与验收标准。"
      ],
      [
        "遇到延期或变更，谁决定、谁通知说得清楚吗？",
        "约定哪些异常要升级、找谁判断，以及由谁对外回复。"
      ],
      [
        "交接记录能在固定位置查到吗？",
        "为一个流程指定共用记录位置及更新人。"
      ],
      [
        "有人复盘最近的延误或重复返工吗？",
        "抽查一次延误，记录断点、补救动作和完成日期。"
      ]
    ]
  ],
  "performance": [
    "绩效考核",
    "用一个实际岗位及最近一期的评分记录来回答。",
    "/resources/performance/",
    "打开绩效指标定义表",
    [
      [
        "岗位指标能对应具体的经营或交付结果吗？",
        "用一个岗位写下最重要的三项交付结果。"
      ],
      [
        "每项指标都有明确的计算口径与数据来源吗？",
        "先补齐一个常争议指标的公式、取数位置和统计周期。"
      ],
      [
        "两位主管用同一份证据能给出接近的评价吗？",
        "让两位主管独立评分，然后对齐差异最大的标准。"
      ],
      [
        "员工能在评估期内看到进度并获得反馈吗？",
        "安排一次短复盘，确认差距、支持需求和下次检查时间。"
      ],
      [
        "考核还会检查品质或交期等制衡指标吗？",
        "给最重视的数量指标加一项品质或交期观察项。"
      ]
    ]
  ],
  "rewards": [
    "薪酬激励",
    "选一条在用的奖金或提成规则，用近期实际记录来回答。",
    "/resources/rewards/",
    "打开薪酬激励自查表",
    [
      [
        "员工知道什么贡献可触发奖励吗？",
        "用一笔真实、去识别的交易说明奖金如何产生。"
      ],
      [
        "主管和财务按同样规则可以算出相同金额吗？",
        "让主管和财务各自试算一笔，再记录差异及原因。"
      ],
      [
        "规则会同时关注毛利、品质或回款等关键结果吗？",
        "选一项必须守住的结果，与奖励触发条件并排检查。"
      ],
      [
        "公司有追踪奖励实际带动了哪些行为吗？",
        "比较最近数笔高奖励与低奖励记录，看看行为差别。"
      ],
      [
        "调整前曾用历史数据试算成本与结果吗？",
        "取一个完整月份，比较旧规则与候选规则的总成本和分布。"
      ]
    ]
  ],
  "retention": [
    "人才留任",
    "选一个难招、难交接或对交付影响大的岗位来回答。",
    "/solutions/#development",
    "查看成长与留人方案",
    [
      [
        "关键岗位和离职后的交付影响有明确记录吗？",
        "列出一个关键岗位，并记录缺位会影响哪些交付。"
      ],
      [
        "关键工作有可接手的人和可复用的记录吗？",
        "指定一位备份人员，安排一次真实任务的交接演练。"
      ],
      [
        "骨干员工知道下一阶段需要达到的标准吗？",
        "与一位骨干定义下一岗位的具体责任和可观察能力。"
      ],
      [
        "主管最近有和关键员工讨论成长与工作卡点吗？",
        "安排一次一对一，约定一个行动和跟进日期。"
      ],
      [
        "过去的离职原因有汇总并用于调整管理安排吗？",
        "把近期离职原因按岗位整理，选择一个可改善的问题复盘。"
      ]
    ]
  ]
};

export function assess(answers) {
  if (answers.length !== 5 || answers.some(value => ![0,1,2].includes(value))) return null;
  const score = answers.reduce((total, value) => total + value, 0);
  const gaps = answers.map((value, index) => ({ value, index }))
    .filter(item => item.value < 2)
    .sort((a, b) => a.value - b.value);
  return { score, gaps };
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('#business-check');
  const result = document.querySelector('#check-result');
  const questions = document.querySelector('#check-questions');
  const prompts = ['没有可核对的记录', '部分做到', '已做到且有记录'];
  const saved = new Map();
  let topic;
  function render() {
    const key = location.hash.slice(1);
    topic = Object.hasOwn(checks, key) ? key : 'organisation';
    const [title, intro, , , entries] = checks[topic];
    document.querySelector('#check-title').textContent = title + '检查';
    document.querySelector('#check-intro').textContent = intro;
    document.querySelectorAll('[data-topic]').forEach(link => {
      if (link.dataset.topic === topic) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    questions.replaceChildren(...entries.map(([question], index) => {
      const row = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = (index + 1) + '. ' + question;
      row.append(legend);
      prompts.forEach((prompt, value) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        Object.assign(input, { type: 'radio', name: 'q' + index, value, required: true });
        input.checked = saved.get(topic)?.[index] === value;
        label.append(input, prompt);
        row.append(label);
      });
      return row;
    }));
    result.hidden = true;
    form.hidden = false;
  }
  function readAnswers() {
    const values = new FormData(form);
    return Array.from({ length: 5 }, (_, index) => {
      const value = values.get('q' + index);
      return value === null ? null : Number(value);
    });
  }
  form.addEventListener('change', () => {
    saved.set(topic, readAnswers());
    result.hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const outcome = assess(readAnswers());
    if (!outcome) return;
    const [, , href, linkLabel, entries] = checks[topic];
    document.querySelector('#check-score').textContent = outcome.score + ' / 10 分';
    document.querySelector('#check-summary').textContent = outcome.gaps.length
      ? '按你填写的情况，建议先从以下项目开始。' : '本次五项均有记录。下次可选另一个岗位或流程复查。';
    document.querySelector('#check-actions').replaceChildren(...outcome.gaps.slice(0, 3).map(({ index }) => {
      const li = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = entries[index][0];
      const description = document.createElement('p');
      description.textContent = entries[index][1];
      li.append(title, description);
      return li;
    }));
    const link = document.querySelector('#check-guide');
    link.href = href;
    link.textContent = linkLabel + ' ↗';
    result.hidden = false;
    result.focus();
  });
  window.addEventListener('hashchange', render);
  render();
}
