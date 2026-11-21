const profileStorageKey = 'wegnachde.profile';
const roadmapStorageKey = 'wegnachde.roadmap';

const profileFields = [
  'goalSelect',
  'languageSelect',
  'educationSelect',
  'experienceSelect',
  'fieldInput',
  'budgetInput',
  'stateSelect',
  'startSelect',
  'passportSelect',
  'applicationSelect'
];

const goals = {
  studium: {
    label: 'Studium',
    tasks: [
      ['Сформулировать направление и подобрать программы', 'Исследование'],
      ['Проверить требования и признание образования у выбранной программы', 'До подачи'],
      ['Составить список документов и уточнить необходимость переводов', 'Подготовка'],
      ['Сверить актуальный способ и срок подачи на сайте выбранного вуза', 'Перед подачей'],
      ['Подготовить черновик мотивационного письма и CV', 'Перед отправкой'],
      ['После ответа отдельно проверить вопросы проживания и разрешения на пребывание', 'После ответа']
    ]
  },
  ausbildung: {
    label: 'Ausbildung',
    tasks: [
      ['Выбрать профессию и уточнить требования работодателей', 'Исследование'],
      ['Проверить, какие документы об образовании нужны для отклика', 'Подготовка'],
      ['Собрать CV и черновик Anschreiben на основе подтверждённых данных', 'До отклика'],
      ['Потренироваться отвечать на вопросы собеседования', 'Подготовка'],
      ['Сверить язык, сроки и условия непосредственно с работодателем', 'Перед отправкой'],
      ['При предложении проверить дальнейшие шаги по официальным источникам', 'После предложения']
    ]
  },
  work: {
    label: 'Работа',
    tasks: [
      ['Определить желаемую сферу и требования к квалификации', 'Исследование'],
      ['Проверить признание квалификации, если оно требуется для цели', 'До отклика'],
      ['Подготовить CV и персональный черновик Anschreiben', 'Подготовка'],
      ['Найти работодателей и сверить требования каждой вакансии', 'Поиск'],
      ['Подготовиться к интервью и собрать вопросы работодателю', 'Подготовка'],
      ['После предложения отдельно проверить визовые шаги на официальном сайте', 'После предложения']
    ]
  }
};

const interviewScenarios = {
  studium: [
    ['Warum haben Sie dieses Studienfach gewählt?', 'Почему вы выбрали это направление обучения?'],
    ['Welche Erfahrungen haben Sie auf diesem Gebiet?', 'Какой опыт в этой области у вас есть?'],
    ['Was möchten Sie während des Studiums erreichen?', 'Чего вы хотели бы достичь во время учёбы?']
  ],
  ausbildung: [
    ['Warum interessieren Sie sich für diese Ausbildung?', 'Почему вас интересует это профессиональное обучение?'],
    ['Welche Stärken bringen Sie für diesen Beruf mit?', 'Какие сильные стороны вы можете привнести в эту профессию?'],
    ['Wie gehen Sie mit einer neuen Aufgabe um?', 'Как вы подходите к новой задаче?']
  ],
  work: [
    ['Können Sie sich bitte kurz vorstellen?', 'Представьтесь, пожалуйста, кратко.'],
    ['Welche Erfahrungen und Fähigkeiten bringen Sie mit?', 'Какой опыт и навыки вы можете предложить?'],
    ['Was erwarten Sie von Ihrer nächsten beruflichen Aufgabe?', 'Чего вы ожидаете от следующей работы?']
  ]
};

const catalogEntries = [
  { type: 'studium', title: 'Пример записи: программа бакалавриата', region: 'Берлин', detail: 'Демо-карточка для проверки фильтров. Организация и требования не указаны.' },
  { type: 'studium', title: 'Пример записи: магистерское направление', region: 'Бавария', detail: 'Условный пример; проверьте реальные программы и условия на сайте учреждения.' },
  { type: 'ausbildung', title: 'Пример записи: профессиональное обучение', region: 'Гамбург', detail: 'Демо-карточка профессии без работодателя, срока или обещания трудоустройства.' },
  { type: 'work', title: 'Пример записи: вакансия в выбранной сфере', region: 'Берлин', detail: 'Вымышленная запись для демонстрации каталога и фильтра по региону.' }
];

const knowledgeItems = [
  ['Поступление и признание образования', 'Порядок зависит от уровня образования, страны выдачи документа и конкретной программы. Запрашивайте требования у выбранного учреждения.'],
  ['Ausbildung и работа', 'Требования к кандидатам, языку и документам устанавливает конкретный работодатель и применимые правила.'],
  ['Виза и пребывание', 'Цель поездки влияет на процедуру. Сверяйте актуальные списки документов и порядок действий с официальными ведомствами.'],
  ['Бюджет и жильё', 'Расходы зависят от города и личной ситуации. Используйте калькулятор ниже только для собственного сценария, не как норматив или прогноз.'],
  ['Документы и переводы', 'Не отправляйте оригиналы и не оплачивайте услуги, пока не проверили запрос и поставщика. Не загружайте личные документы в этот прототип.']
];

const byId = (id) => document.getElementById(id);
const goalSelect = byId('goalSelect');
const roadmapList = byId('roadmapList');
let currentQuestion = 0;
let generatedCvText = '';
let documentNames = [];

function setStatus(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle('error', isError);
}

function loadProfile() {
  try {
    const saved = localStorage.getItem(profileStorageKey);
    if (!saved) return;
    const profile = JSON.parse(saved);
    if (!profile || typeof profile !== 'object' || Array.isArray(profile)) {
      throw new Error('Invalid profile');
    }
    profileFields.forEach((id) => {
      if (typeof profile[id] === 'string') byId(id).value = profile[id];
    });
  } catch {
    setStatus(byId('profileStatus'), 'Сохранённые ответы не удалось прочитать. Заполните анкету заново.', true);
  }
}

function collectProfile() {
  return Object.fromEntries(profileFields.map((id) => [id, byId(id).value.trim()]));
}

function saveProfile() {
  const budget = byId('budgetInput').value;
  if (budget !== '' && (!Number.isFinite(Number(budget)) || Number(budget) < 0)) {
    setStatus(byId('profileStatus'), 'Бюджет должен быть числом не меньше 0.', true);
    byId('budgetInput').focus();
    return false;
  }
  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(collectProfile()));
    setStatus(byId('profileStatus'), 'Ответы профиля сохранены в этом браузере.');
    return true;
  } catch {
    setStatus(byId('profileStatus'), 'Не удалось сохранить ответы. Проверьте настройки хранилища браузера.', true);
    return false;
  }
}

function readProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(roadmapStorageKey) || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    setStatus(byId('profileStatus'), 'Не удалось прочитать сохранённый Roadmap. Прогресс можно отметить заново.', true);
    return {};
  }
}

function renderRoadmap() {
  const goal = goals[goalSelect.value] || goals.studium;
  const tasks = goal.tasks;
  const progress = readProgress();
  const checked = Array.isArray(progress[goalSelect.value]) ? progress[goalSelect.value] : [];
  const completed = tasks.reduce((count, _, index) => count + (checked[index] ? 1 : 0), 0);

  roadmapList.replaceChildren();
  tasks.forEach(([title, timing], index) => {
    const label = document.createElement('label');
    label.className = 'task-item';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(checked[index]);
    checkbox.setAttribute('aria-label', `Отметить выполненным: ${title}`);
    checkbox.addEventListener('change', () => {
      const updated = readProgress();
      const goalProgress = Array.isArray(updated[goalSelect.value]) ? updated[goalSelect.value] : [];
      goalProgress[index] = checkbox.checked;
      updated[goalSelect.value] = goalProgress;
      try {
        localStorage.setItem(roadmapStorageKey, JSON.stringify(updated));
        renderRoadmap();
      } catch {
        checkbox.checked = !checkbox.checked;
        setStatus(byId('profileStatus'), 'Не удалось сохранить прогресс Roadmap.', true);
      }
    });
    const copy = document.createElement('span');
    copy.className = 'task-copy';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const hint = document.createElement('span');
    hint.className = 'task-timing';
    hint.textContent = `Этап: ${timing}`;
    copy.append(strong, hint);
    label.append(checkbox, copy);
    roadmapList.append(label);
  });
  byId('goalBadge').textContent = goal.label;
  byId('roadmapSummary').textContent = `${completed} из ${tasks.length} выполнено`;
  byId('progressBar').style.width = `${Math.round((completed / tasks.length) * 100)}%`;
}

function updateRole() {
  const role = byId('roleSelect').value;
  const adminPanel = byId('adminPanel');
  adminPanel.hidden = role !== 'admin';
  const roleLabels = {
    guest: 'Гость: обзорные разделы доступны; функции Premium в этой демонстрации ограничены.',
    basic: 'Basic: доступны профиль, Roadmap, каталог и база знаний. CV и интервью доступны в режиме просмотра.',
    premium: 'Premium (демо): открыты шаблоны CV и интервью. Это не оплата и не серверная подписка.',
    admin: 'Администратор (демо): отображён макет панели. Ролевой доступ не защищён сервером.'
  };
  byId('roleStatus').textContent = roleLabels[role];
  const isPremium = role === 'premium' || role === 'admin';
  ['generateCvBtn', 'nextQuestionBtn', 'submitAnswerBtn'].forEach((id) => {
    byId(id).disabled = !isPremium;
  });
  byId('downloadCvBtn').disabled = !isPremium || !generatedCvText;
  byId('roleStatus').classList.toggle('gated', !isPremium);
}

function showInterviewQuestion() {
  const scenario = byId('interviewScenario').value;
  const questions = interviewScenarios[scenario];
  const [germanText, russianText] = questions[currentQuestion % questions.length];
  const german = document.createElement('strong');
  german.textContent = germanText;
  const russian = document.createElement('span');
  russian.textContent = russianText;
  const counter = document.createElement('small');
  counter.textContent = `Вопрос ${currentQuestion % questions.length + 1} из ${questions.length}`;
  const box = byId('questionBox');
  box.replaceChildren(german, russian, counter);
  byId('answerInput').value = '';
  byId('feedbackBox').textContent = '';
}

function renderCatalog() {
  const type = byId('catalogGoal').value;
  const region = byId('catalogRegion').value;
  const entries = catalogEntries.filter((entry) =>
    (type === 'all' || entry.type === type) && (region === 'all' || entry.region === region)
  );
  const list = byId('catalogList');
  list.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Для выбранных фильтров демо-записей нет.';
    list.append(empty);
    return;
  }
  entries.forEach((entry) => {
    const article = document.createElement('article');
    article.className = 'catalog-item';
    const title = document.createElement('strong');
    title.textContent = entry.title;
    const badge = document.createElement('span');
    badge.className = 'chip';
    badge.textContent = `${entry.region} · демо`;
    const detail = document.createElement('p');
    detail.textContent = entry.detail;
    article.append(title, badge, detail);
    list.append(article);
  });
}

function renderKnowledge() {
  const list = byId('knowledgeList');
  list.replaceChildren();
  knowledgeItems.forEach(([titleText, bodyText]) => {
    const article = document.createElement('article');
    article.className = 'knowledge-item';
    const title = document.createElement('strong');
    title.textContent = titleText;
    const body = document.createElement('span');
    body.textContent = bodyText;
    article.append(title, body);
    list.append(article);
  });
}

function generateCv() {
  const name = byId('nameInput').value.trim() || '[Имя]';
  const experience = byId('experienceInput').value.trim() || '[Подтверждённый опыт и образование]';
  const motivation = byId('letterInput').value.trim() || '[Ваши тезисы о мотивации]';
  const profile = collectProfile();
  const german = profile.languageSelect === 'unknown' ? '[укажите уровень]' : profile.languageSelect;
  generatedCvText = [
    'LEBENSLAUF — УЧЕБНЫЙ ЧЕРНОВИК',
    '',
    name,
    '',
    'Ziel / Цель:',
    goals[profile.goalSelect].label,
    profile.fieldInput ? `Направление: ${profile.fieldInput}` : '',
    '',
    'Sprachkenntnisse / Языки:',
    `Deutsch: ${german}`,
    '',
    'Erfahrung und Ausbildung / Опыт и образование:',
    experience,
    '',
    'ANSCHREIBEN — ТЕЗИСЫ ДЛЯ ЧЕРНОВИКА',
    '',
    motivation,
    '',
    'Это шаблонный текст, не AI-генерация. Проверьте каждое утверждение и адаптируйте документ самостоятельно.'
  ].filter((line, index, lines) => !(line === '' && lines[index - 1] === '')).join('\n');
  byId('cvResult').textContent = generatedCvText;
  byId('downloadCvBtn').disabled = false;
  setStatus(byId('cvStatus'), 'Черновик готов. Экспорт доступен только как обычный текстовый файл.');
}

function downloadCv() {
  if (!generatedCvText) return;
  const blob = new Blob([generatedCvText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'wegnachde-entwurf.txt';
  link.click();
  URL.revokeObjectURL(url);
}

function calculateScenario() {
  const ids = ['grossInput', 'deductionInput', 'rentInput', 'foodInput', 'transportInput', 'otherInput'];
  const values = ids.map((id) => byId(id).value.trim());
  const result = byId('calculatorResult');
  if (values.some((value) => value === '' || !Number.isFinite(Number(value)) || Number(value) < 0)) {
    setStatus(result, 'Заполните все поля числами не меньше 0. Процент вычетов — только ваше условное допущение.', true);
    return;
  }
  const [gross, deductionPercent, rent, food, transport, other] = values.map(Number);
  if (deductionPercent > 100) {
    setStatus(result, 'Условный процент вычетов должен быть от 0 до 100.', true);
    return;
  }
  const afterAssumedDeductions = gross * (1 - deductionPercent / 100);
  const expenses = rent + food + transport + other;
  const balance = afterAssumedDeductions - expenses;
  setStatus(
    result,
    `Демо-сценарий в месяц\nДоход после заданных вами условных вычетов: ${afterAssumedDeductions.toFixed(2)} €\nСумма введённых расходов: ${expenses.toFixed(2)} €\nРазница: ${balance.toFixed(2)} €\n\nРасчёт — только арифметика введённых значений, не прогноз фактического дохода или расходов.`
  );
}

function showOcrDemo() {
  setStatus(byId('ocrStatus'), 'Демо-результат (вымышленный): «Имя документа: подтверждение образования». Выбранный файл не анализировался; OCR, извлечение данных и защищённое хранилище не подключены.');
}

function handleFiles(event) {
  documentNames = [...documentNames, ...Array.from(event.target.files, (file) => file.name)];
  renderDocumentNames();
  event.target.value = '';
}

function renderDocumentNames() {
  const list = byId('documentList');
  list.replaceChildren();
  documentNames.forEach((name, index) => {
    const item = document.createElement('li');
    const filename = document.createElement('span');
    filename.textContent = name;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-file';
    remove.textContent = 'Убрать';
    remove.setAttribute('aria-label', `Убрать ${name} из списка`);
    remove.addEventListener('click', () => {
      documentNames.splice(index, 1);
      renderDocumentNames();
    });
    item.append(filename, remove);
    list.append(item);
  });
}

byId('saveProfileBtn').addEventListener('click', saveProfile);
byId('generatePlanBtn').addEventListener('click', () => {
  if (saveProfile()) {
    renderRoadmap();
    byId('roadmapHeading').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
goalSelect.addEventListener('change', renderRoadmap);
byId('roleSelect').addEventListener('change', updateRole);
byId('interviewScenario').addEventListener('change', () => {
  currentQuestion = 0;
  showInterviewQuestion();
});
byId('nextQuestionBtn').addEventListener('click', () => {
  currentQuestion += 1;
  showInterviewQuestion();
});
byId('submitAnswerBtn').addEventListener('click', () => {
  const answerLength = byId('answerInput').value.trim().length;
  if (!answerLength) {
    setStatus(byId('feedbackBox'), 'Сначала напишите ответ.', true);
  } else if (answerLength < 60) {
    setStatus(byId('feedbackBox'), `Ответ содержит ${answerLength} символов. Для упражнения можно добавить пример. Это не проверка немецкого языка.`);
  } else {
    setStatus(byId('feedbackBox'), `Ответ содержит ${answerLength} символов. Демо-отклик: попробуйте привести конкретный пример. Грамматика и содержание не анализировались.`);
  }
});
byId('generateCvBtn').addEventListener('click', generateCv);
byId('downloadCvBtn').addEventListener('click', downloadCv);
byId('pdfExportBtn').addEventListener('click', () => setStatus(byId('cvStatus'), 'Экспорт PDF не реализован: потребуется серверный генератор документа.'));
byId('docxExportBtn').addEventListener('click', () => setStatus(byId('cvStatus'), 'Экспорт DOCX не реализован: потребуется серверный генератор документа.'));
byId('documentInput').addEventListener('change', handleFiles);
byId('ocrDemoBtn').addEventListener('click', showOcrDemo);
byId('catalogGoal').addEventListener('change', renderCatalog);
byId('catalogRegion').addEventListener('change', renderCatalog);
byId('calculateBtn').addEventListener('click', calculateScenario);

loadProfile();
renderRoadmap();
renderKnowledge();
renderCatalog();
showInterviewQuestion();
updateRole();
