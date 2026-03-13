const STORAGE_KEYS = {
  checkedMap: "adhd100things_checked_map",
  todayThreeIds: "adhd100things_today_three_ids",
  shuffledOrder: "adhd100things_shuffled_order",
};

const tasks = [
  "把水杯装满水",
  "吃一口水果",
  "把早上的碗放进水槽或洗掉",
  "把垃圾袋打包一下",
  "看一眼今天的天气",
  "确认手机电量够不够出门",
  "给自己涂一点润唇膏",
  "站起来活动一下肩膀",
  "把床上的衣服叠一下",
  "把药放到看得见的地方",
  "给常用联系人回一条消息",
  "确认钥匙现在在哪",
  "把桌面上的纸屑收一下",
  "洗一下脸",
  "给自己倒一杯热水",
  "检查钱包或门禁卡",
  "把昨天的外卖袋丢掉",
  "把耳机放回固定位置",
  "清一下手机相册里无用截图",
  "给植物浇一点水",
  "把快递拆开的纸箱收好",
  "打开窗户通风五分钟",
  "确认今天有没有预约或会议",
  "看一下有没有未缴的账单",
  "把洗好的衣服晾起来或收下来",
  "擦一下眼镜",
  "给自己准备一个小零食",
  "把包里的旧票据丢掉",
  "检查充电器有没有带上",
  "把常用 APP 的红点清一清",
  "回复一封拖着没回的邮件",
  "把冰箱里快坏掉的食物看一眼",
  "给自己补一点防晒",
  "把鞋子摆回门口位置",
  "确认明天要穿的衣服",
  "擦一下厨房台面",
  "把洗手池边的东西摆整齐",
  "把书桌上的空杯子拿走",
  "给自己换一双干净袜子",
  "看一下身份证或证件放哪了",
  "给家里人报个平安",
  "把浏览器多余标签页关掉几个",
  "清理一下手机桌面的杂乱图标",
  "把背包里没用的东西拿出来",
  "检查一下雨伞要不要带",
  "把待洗衣物放进脏衣篮",
  "整理一下床头柜",
  "给自己做一个深呼吸",
  "确认今天有没有需要带走的文件",
  "把常用药补充到包里",
  "把冰箱门上的便签更新一下",
  "看看今天有没有要还的东西",
  "把洗发水或沐浴露记得补货",
  "去一下洗手间，不要一直憋着",
  "把门口的鞋盒或杂物挪开",
  "把外套挂起来",
  "给自己泡一杯茶",
  "确认耳机盒里耳机还在",
  "把手机调到合适的音量",
  "把常用文件夹整理一下",
  "把下载文件夹里没用的东西删掉",
  "看一下银行卡余额够不够今天用",
  "把明天要带的东西写个小纸条",
  "擦一下手机屏幕",
  "把厨房里过期调料看一眼",
  "补一点护手霜",
  "把抽纸放回顺手的位置",
  "给自己热一点吃的",
  "确认门窗有没有关好",
  "把地上的快递刀或剪刀收起来",
  "翻一下日历，看看最近的安排",
  "把要带出门的口罩准备好",
  "把积着的杯子简单冲洗一下",
  "看一眼家里的存粮够不够",
  "把卫生纸补到厕所里",
  "给朋友发一句近况问候",
  "把沙发上的毛毯叠一下",
  "检查一下有没有忘记交作业或材料",
  "把电动车或自行车钥匙放回原位",
  "把门口的地垫抖一下",
  "清一下输入法里的奇怪词条",
  "确认一下闹钟有没有设好",
  "把今天要穿的袜子和内衣准备好",
  "把长期没看的通知清掉",
  "收一下阳台上的衣架",
  "把水壶重新烧上",
  "确认出门前要不要带纸巾",
  "把药盒补满下一次的量",
  "把镜子前的瓶瓶罐罐摆整齐",
  "检查有没有忘记续费的重要服务",
  "把常用密码或验证码本放回固定位置",
  "把洗衣机里的衣服拿出来",
  "给自己留五分钟什么都不做",
  "把办公桌下的纸袋收一收",
  "确认一下今天有没有人等你回复",
  "把垃圾桶换个新袋子",
  "给常穿的鞋擦一下灰",
  "把家里的备用钥匙确认好位置",
  "把没吃完但还能吃的东西封好",
  "看一眼明天第一件要做的事"
].map((text, index) => ({ id: index + 1, text }));

const taskMap = new Map(tasks.map((task) => [task.id, task]));

const notes = [
  "先做一点点就很好。",
  "能想起来已经很不容易了。",
  "不追求一口气做完。",
  "哪怕只完成一件，也是在往前走。",
  "把难度放低一点，反而更容易开始。",
];

const state = {
  checkedMap: loadCheckedMap(),
  todayThreeIds: loadIdArray(STORAGE_KEYS.todayThreeIds, 3),
  shuffledOrder: loadIdArray(STORAGE_KEYS.shuffledOrder, tasks.length),
  lastRandomId: null,
  currentRandomId: null,
};

if (state.todayThreeIds.length !== 3) {
  state.todayThreeIds = drawUniqueIds(3);
  saveIdArray(STORAGE_KEYS.todayThreeIds, state.todayThreeIds);
}

if (state.shuffledOrder.length !== tasks.length) {
  state.shuffledOrder = shuffleIds(tasks.map((task) => task.id));
  saveIdArray(STORAGE_KEYS.shuffledOrder, state.shuffledOrder);
}

const todayListEl = document.querySelector("#today-list");
const randomCardEl = document.querySelector("#random-card");
const allTasksEl = document.querySelector("#all-tasks");
const completionCountEl = document.querySelector("#completion-count");
const refreshTodayBtn = document.querySelector("#refresh-today-btn");
const randomBtn = document.querySelector("#random-btn");
const shuffleBtn = document.querySelector("#shuffle-btn");

refreshTodayBtn.addEventListener("click", () => {
  state.todayThreeIds = drawUniqueIds(3);
  saveIdArray(STORAGE_KEYS.todayThreeIds, state.todayThreeIds);
  renderTodayList();
});

randomBtn.addEventListener("click", () => {
  renderRandomCard(drawRandomId());
});

shuffleBtn.addEventListener("click", () => {
  state.shuffledOrder = shuffleIds([...state.shuffledOrder]);
  saveIdArray(STORAGE_KEYS.shuffledOrder, state.shuffledOrder);
  renderChecklist();
});

renderTodayList();
renderRandomCard(drawRandomId());
renderChecklist();
updateCompletionCount();

function renderTodayList() {
  todayListEl.innerHTML = "";

  state.todayThreeIds.forEach((id) => {
    const task = taskMap.get(id);
    const checked = Boolean(state.checkedMap[id]);
    const item = document.createElement("label");
    item.className = `task-card${checked ? " is-done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checked;
    checkbox.setAttribute("aria-label", task.text);
    checkbox.addEventListener("change", () => {
      setTaskChecked(id, checkbox.checked);
    });

    const copy = document.createElement("div");
    copy.className = "task-copy";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.text;

    const note = document.createElement("span");
    note.className = "task-note";
    note.textContent = notes[(id + 1) % notes.length];

    copy.append(title, note);
    item.append(checkbox, copy);
    todayListEl.append(item);
  });
}

function renderRandomCard(id) {
  state.currentRandomId = id;
  state.lastRandomId = id;

  const task = taskMap.get(id);
  randomCardEl.innerHTML = "";

  const label = document.createElement("p");
  label.className = "random-label";
  label.textContent = "现在只看这一件就够了";

  const text = document.createElement("p");
  text.className = "random-task";
  text.textContent = task.text;

  const note = document.createElement("p");
  note.className = "task-note";
  note.textContent = notes[id % notes.length];

  randomCardEl.append(label, text, note);
}

function renderChecklist() {
  allTasksEl.innerHTML = "";

  state.shuffledOrder.forEach((id) => {
    const task = taskMap.get(id);
    const checked = Boolean(state.checkedMap[id]);
    const item = document.createElement("label");
    item.className = `checklist-item${checked ? " is-done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checked;
    checkbox.setAttribute("aria-label", task.text);
    checkbox.addEventListener("change", () => {
      setTaskChecked(id, checkbox.checked);
    });

    const copy = document.createElement("div");
    copy.className = "task-copy";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.text;

    copy.append(title);
    item.append(checkbox, copy);
    allTasksEl.append(item);
  });
}

function setTaskChecked(id, checked) {
  state.checkedMap[id] = checked;
  saveCheckedMap();
  renderTodayList();
  renderChecklist();
  updateCompletionCount();
}

function updateCompletionCount() {
  const completed = Object.values(state.checkedMap).filter(Boolean).length;
  completionCountEl.textContent = `已完成 ${completed} / ${tasks.length}`;
}

function drawRandomId() {
  const ids = tasks.map((task) => task.id);
  const options = ids.filter((id) => id !== state.lastRandomId);
  const pool = options.length > 0 ? options : ids;
  return pool[Math.floor(Math.random() * pool.length)];
}

function drawUniqueIds(count) {
  return shuffleIds(tasks.map((task) => task.id)).slice(0, count);
}

function shuffleIds(ids) {
  const shuffled = [...ids];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function loadCheckedMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.checkedMap);
    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed ? parsed : {};
  } catch (error) {
    return {};
  }
}

function saveCheckedMap() {
  localStorage.setItem(STORAGE_KEYS.checkedMap, JSON.stringify(state.checkedMap));
}

function loadIdArray(key, expectedLength) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const validIds = parsed.filter((id) => Number.isInteger(id) && taskMap.has(id));
    return expectedLength ? validIds.slice(0, expectedLength) : validIds;
  } catch (error) {
    return [];
  }
}

function saveIdArray(key, ids) {
  localStorage.setItem(key, JSON.stringify(ids));
}
