(() => {
  "use strict";

  const PROFILE_KEY = "wegnachde.profile";
  const ROADMAP_KEY = "wegnachde.roadmap";
  const LEGACY_PROFILE_KEY = "wegnachde-profile";
  const LEGACY_ROADMAP_KEY = "wegnachde-roadmap";

  const $ = (id) => document.getElementById(id);
  const rawApiBase = document.querySelector('meta[name="wegnachde-api-base"]')?.content.trim() || "";

  function getApiBaseUrl(value) {
    if (!value) return "";
    try {
      const url = new URL(value, window.location.href);
      const localHttp = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      if (
        !["https:", "http:"].includes(url.protocol) ||
        (url.protocol === "http:" && !localHttp) ||
        url.username ||
        url.password ||
        url.search ||
        url.hash
      ) return null;
      return `${url.origin}${url.pathname.replace(/\/+$/, "")}`;
    } catch {
      return null;
    }
  }

  const API_BASE_URL = getApiBaseUrl(rawApiBase);

  const translations = {
    ru: {
      profileSaved: "Ответы сохранены в этом браузере.",
      profileLoaded: "Профиль загружен.",
      roadmapUpdated: "Roadmap обновлён.",
      completed: "из",
      done: "выполнено",
      docsSelected: "выбран",
      docsSelectedMany: "выбрано",
      ocrReady: "Демо OCR: тип документа нельзя определить без серверной обработки.",
      cvMissing: "Заполните имя и сведения для сборки черновика.",
      cvReady: "Черновики собраны.",
      calcMissing: "Введите все значения от нуля и выше.",
      guestRole: "Гость может просматривать демо-профиль и справочные разделы.",
      basicRole: "Basic: доступны профиль, Roadmap, справочник и каталог.",
      premiumRole: "Premium демо: доступны шаблоны CV/Anschreiben и практика интервью.",
      adminRole: "Администратор: условно показана макет-панель метрик.",
      profileError: "Не удалось загрузить сохранённый профиль.",
      profileSaveError: "Не удалось сохранить ответы. Проверьте настройки хранилища браузера.",
      budgetError: "Бюджет должен быть числом не меньше 0.",
      roadmapError: "Не удалось сохранить прогресс Roadmap.",
      apiNotConfigured: "Экспорт недоступен: на странице не задан адрес API. Данные не отправлялись.",
      apiConfigInvalid: "Адрес API некорректен. Данные не отправлялись.",
      apiPreparing: "Готовим файл…",
      apiUnavailable: "Не удалось подключиться к API экспорта. Данные не сохранены.",
      apiFailed: "Сервер не смог создать документ. Проверьте поля и попробуйте ещё раз.",
      apiWrongType: "Сервер вернул файл неожиданного типа.",
      apiReady: "Файл подготовлен и скачан.",
      quizSelect: "Выберите один ответ, чтобы продолжить.",
      quizCorrect: "Верно! Это лучший ответ.",
      quizIncorrect: "Не совсем. Посмотрите лучший ответ и объяснение.",
      quizBest: "Лучший ответ: ",
      quizWhy: "Почему: ",
      quizComplete: "Практика завершена. Ваш результат: ",
      quizNoLanguageAssessment: "Это учебная оценка по выбору ответа, не оценка уровня языка.",
      quizProgress: "Вопрос",
      quizOf: "из",
      quizScore: "Счёт",
      quizOption: "Вариант",
      calcInvalid: "Заполните все поля числами не меньше 0. Процент вычетов — только ваше условное допущение.",
      calcDeductionError: "Условный процент вычетов должен быть от 0 до 100.",
      ocrDemo: "Демо-результат (вымышленный): «Имя документа: подтверждение образования». Выбранный файл не анализировался; OCR, извлечение данных и защищённое хранилище не подключены.",
      catalogEmpty: "Для выбранных фильтров демо-записей нет.",
      roadmapStage: "Этап: ",
      profileLoad: "Сохранённые ответы не удалось прочитать. Заполните анкету заново.",
      budget: "Бюджет должен быть числом не меньше 0.",
      calculatorIntro: "Демо-сценарий в месяц\n",
      calculatorNet: "Доход после заданных вами условных вычетов: ",
      calculatorExpenses: "Сумма введённых расходов: ",
      calculatorBalance: "Разница: ",
      calculatorDisclaimer: "\n\nРасчёт — только арифметика введённых значений, не прогноз фактического дохода или расходов.",
      correct: "Верно.",
      incorrect: "Не совсем. Лучший ответ:",
      complete: "Практика завершена",
      restart: "Начать заново",
      next: "Следующий вопрос",
      submit: "Проверить ответ",
      catalogEmpty: "Подходящих демо-записей не найдено."
    },
    de: {
      profileSaved: "Antworten wurden in diesem Browser gespeichert.",
      profileLoaded: "Profil geladen.",
      roadmapUpdated: "Roadmap aktualisiert.",
      completed: "von",
      done: "erledigt",
      docsSelected: "ausgewählt",
      docsSelectedMany: "ausgewählt",
      ocrReady: "OCR-Demo: Ohne Server kann der Dokumenttyp nicht geprüft werden.",
      cvMissing: "Bitte Name und Erfahrungsdaten ausfüllen.",
      cvReady: "Entwürfe wurden erstellt.",
      calcMissing: "Bitte alle Werte mit null oder höher eingeben.",
      guestRole: "Gast: Das Demo-Profil und die Wissensbereiche sind sichtbar.",
      basicRole: "Basic: Profil, Roadmap, Wissensbereich und Katalog sind verfügbar.",
      premiumRole: "Premium-Demo: CV-Anschreiben-Vorlagen und Interviewpraxis sind verfügbar.",
      adminRole: "Administrator: Die Demo-Ansicht der Kennzahlen wird angezeigt.",
      profileError: "Das gespeicherte Profil konnte nicht geladen werden.",
      profileSaveError: "Antworten konnten nicht gespeichert werden. Prüfe die Speichereinstellungen des Browsers.",
      budgetError: "Das Budget muss eine Zahl größer oder gleich 0 sein.",
      roadmapError: "Der Roadmap-Fortschritt konnte nicht gespeichert werden.",
      apiNotConfigured: "Export nicht verfügbar: Für diese Seite ist keine API-Adresse konfiguriert. Es wurden keine Daten gesendet.",
      apiConfigInvalid: "Die API-Adresse ist ungültig. Es wurden keine Daten gesendet.",
      apiPreparing: "Datei wird erstellt…",
      apiUnavailable: "Die Export-API ist nicht erreichbar. Es wurden keine Daten gespeichert.",
      apiFailed: "Der Server konnte das Dokument nicht erstellen. Prüfe die Eingaben und versuche es erneut.",
      apiWrongType: "Der Server hat einen unerwarteten Dateityp zurückgegeben.",
      apiReady: "Datei erstellt und heruntergeladen.",
      quizSelect: "Wähle eine Antwort, um fortzufahren.",
      quizCorrect: "Richtig! Das ist die beste Antwort.",
      quizIncorrect: "Nicht ganz. Sieh dir die beste Antwort und die Erklärung an.",
      quizBest: "Beste Antwort: ",
      quizWhy: "Warum: ",
      quizComplete: "Übung abgeschlossen. Dein Ergebnis: ",
      quizNoLanguageAssessment: "Dies ist eine Übungswertung, keine Einstufung deiner Sprachkenntnisse.",
      quizProgress: "Frage",
      quizOf: "von",
      quizScore: "Punkte",
      quizOption: "Antwort",
      calcInvalid: "Fülle alle Felder mit Zahlen größer oder gleich 0 aus. Der Abzugssatz ist nur deine Annahme.",
      calcDeductionError: "Der angenommene Abzugssatz muss zwischen 0 und 100 liegen.",
      ocrDemo: "Demo-Ergebnis (fiktiv): „Dokumentname: Bildungsnachweis“. Die Datei wurde nicht analysiert; OCR, Datenextraktion und ein geschützter Speicher sind nicht verfügbar.",
      catalogEmpty: "Für die ausgewählten Filter gibt es keine Demo-Einträge.",
      roadmapStage: "Phase: ",
      profileLoad: "Gespeicherte Antworten konnten nicht gelesen werden. Fülle das Profil erneut aus.",
      budget: "Das Budget muss eine Zahl größer oder gleich 0 sein.",
      calculatorIntro: "Monatliches Demo-Szenario\n",
      calculatorNet: "Einkommen nach deinen angenommenen Abzügen: ",
      calculatorExpenses: "Summe der eingegebenen Ausgaben: ",
      calculatorBalance: "Differenz: ",
      calculatorDisclaimer: "\n\nDies ist nur eine Berechnung deiner Eingaben, keine Prognose des tatsächlichen Einkommens oder der Ausgaben.",
      correct: "Richtig.",
      incorrect: "Nicht ganz. Die beste Antwort:",
      complete: "Übung abgeschlossen",
      restart: "Neu starten",
      next: "Nächste Frage",
      submit: "Antwort prüfen",
      catalogEmpty: "Keine passenden Demo-Einträge gefunden."
    },
    en: {
      profileSaved: "Answers saved in this browser.",
      profileLoaded: "Profile loaded.",
      roadmapUpdated: "Roadmap updated.",
      completed: "of",
      done: "completed",
      docsSelected: "selected",
      docsSelectedMany: "selected",
      ocrReady: "OCR demo: document type cannot be checked without server processing.",
      cvMissing: "Enter a name and experience details to build drafts.",
      cvReady: "Drafts generated.",
      calcMissing: "Enter zero or higher in every field.",
      guestRole: "Guest: demo profile and knowledge sections are visible.",
      basicRole: "Basic: profile, roadmap, knowledge base and catalog are available.",
      premiumRole: "Premium demo: CV/cover-letter templates and interview practice are available.",
      adminRole: "Administrator: the demo metrics panel is shown.",
      profileError: "The saved profile could not be loaded.",
      profileSaveError: "Answers could not be saved. Check your browser storage settings.",
      budgetError: "The budget must be a number greater than or equal to 0.",
      roadmapError: "Roadmap progress could not be saved.",
      apiNotConfigured: "Export unavailable: no API address is configured on this page. No data was sent.",
      apiConfigInvalid: "The API address is invalid. No data was sent.",
      apiPreparing: "Preparing file…",
      apiUnavailable: "The export API could not be reached. No data was stored.",
      apiFailed: "The server could not create the document. Check the fields and try again.",
      apiWrongType: "The server returned an unexpected file type.",
      apiReady: "File created and downloaded.",
      quizSelect: "Choose one answer to continue.",
      quizCorrect: "Correct! This is the best answer.",
      quizIncorrect: "Not quite. Review the best answer and explanation.",
      quizBest: "Best answer: ",
      quizWhy: "Why: ",
      quizComplete: "Practice complete. Your score: ",
      quizNoLanguageAssessment: "This is a practice score, not a language-level assessment.",
      quizProgress: "Question",
      quizOf: "of",
      quizScore: "Score",
      quizOption: "Option",
      calcInvalid: "Fill in every field with a number greater than or equal to 0. The deduction percentage is only your assumption.",
      calcDeductionError: "The assumed deduction percentage must be between 0 and 100.",
      ocrDemo: "Demo result (fictional): “Document name: proof of education”. The selected file was not analyzed; OCR, data extraction, and secure storage are not connected.",
      catalogEmpty: "There are no demo entries for the selected filters.",
      roadmapStage: "Stage: ",
      profileLoad: "Saved answers could not be read. Please complete the profile again.",
      budget: "The budget must be a number greater than or equal to 0.",
      calculatorIntro: "Monthly demo scenario\n",
      calculatorNet: "Income after your assumed deductions: ",
      calculatorExpenses: "Total entered expenses: ",
      calculatorBalance: "Difference: ",
      calculatorDisclaimer: "\n\nThis is arithmetic using your inputs, not a forecast of actual income or expenses.",
      correct: "Correct.",
      incorrect: "Not quite. The best answer:",
      complete: "Practice complete",
      restart: "Restart",
      next: "Next question",
      submit: "Check answer",
      catalogEmpty: "No matching demo entries found."
    }
  };

  const uiTranslations = {
    "WegNachDE — учебный прототип": ["WegNachDE — Lernprototyp", "WegNachDE — learning prototype"],
    "WegNachDE — к началу": ["WegNachDE — zum Anfang", "WegNachDE — to start"],
    "Путь начинается с плана": ["Der Weg beginnt mit einem Plan", "The journey starts with a plan"],
    "Язык интерфейса": ["Sprache der Benutzeroberfläche", "Interface language"],
    "Демо-роль": ["Demo-Rolle", "Demo role"],
    "Гость": ["Gast", "Guest"],
    "Кандидат Basic": ["Bewerber:in Basic", "Basic candidate"],
    "Кандидат Premium": ["Bewerber:in Premium", "Premium candidate"],
    "Администратор": ["Administrator:in", "Administrator"],
    "Учебная демонстрация, не сервис для подачи документов.": ["Lern-Demo, kein Dienst zur Einreichung von Unterlagen.", "Learning demo, not a document-submission service."],
    "На этой странице API не настроен; AI, OCR, актуальные требования, облачная синхронизация и платежи не подключены. Не вводите паспортные, финансовые или другие чувствительные данные.": ["Auf dieser Seite ist keine API konfiguriert; KI, OCR, aktuelle Anforderungen, Cloud-Synchronisierung und Zahlungen sind nicht angebunden. Gib keine Pass-, Finanz- oder anderen sensiblen Daten ein.", "No API is configured on this page; AI, OCR, current requirements, cloud sync, and payments are not connected. Do not enter passport, financial, or other sensitive information."],
    "Поступление · Ausbildung · работа": ["Studium · Ausbildung · Arbeit", "University · vocational training · work"],
    "Ваш следующий шаг в Германии — понятный план": ["Dein nächster Schritt in Deutschland — ein klarer Plan", "Your next step in Germany — a clear plan"],
    "Демо-путь от анкеты до списка задач, документов и подготовки к интервью.": ["Ein Demo-Weg vom Profil bis zu Aufgaben, Dokumenten und Interview-Vorbereitung.", "A demo journey from profile to tasks, documents, and interview practice."],
    "Составить профиль": ["Profil erstellen", "Build your profile"],
    "Старт": ["Start", "Start"],
    "Профиль кандидата": ["Bewerberprofil", "Candidate profile"],
    "Анкета из 10 демо-вопросов. Ответы профиля хранятся в localStorage этого браузера.": ["Ein Demo-Profil mit 10 Fragen. Die Antworten werden im localStorage dieses Browsers gespeichert.", "A 10-question demo profile. Answers are stored in this browser’s localStorage."],
    "1. Цель": ["1. Ziel", "1. Goal"],
    "Учёба в вузе (Studium)": ["Studium an einer Hochschule", "University studies (Studium)"],
    "Профессиональное обучение (Ausbildung)": ["Berufsausbildung (Ausbildung)", "Vocational training (Ausbildung)"],
    "Работа / релокация": ["Arbeit / Umzug", "Work / relocation"],
    "2. Немецкий": ["2. Deutsch", "2. German"],
    "Пока не знаю": ["Noch nicht bekannt", "Not sure yet"],
    "3. Образование": ["3. Bildung", "3. Education"],
    "Получаю сейчас": ["Zurzeit in Ausbildung", "Currently studying"],
    "Документ есть": ["Nachweis vorhanden", "I have a certificate"],
    "Пока нет": ["Noch nicht vorhanden", "Not yet"],
    "4. Опыт работы": ["4. Berufserfahrung", "4. Work experience"],
    "Есть": ["Vorhanden", "Yes"],
    "5. Направление / профессия": ["5. Fachgebiet / Beruf", "5. Field / profession"],
    "6. Примерный доступный бюджет (€)": ["6. Ungefähres verfügbares Budget (€)", "6. Approximate available budget (€)"],
    "7. Желаемая федеральная земля": ["7. Gewünschtes Bundesland", "7. Preferred federal state"],
    "Пока не выбрана": ["Noch nicht ausgewählt", "Not selected yet"],
    "Берлин": ["Berlin", "Berlin"],
    "Бавария": ["Bayern", "Bavaria"],
    "Гамбург": ["Hamburg", "Hamburg"],
    "Гессен": ["Hessen", "Hesse"],
    "Северный Рейн — Вестфалия": ["Nordrhein-Westfalen", "North Rhine-Westphalia"],
    "Другая / пока не знаю": ["Anderes / noch nicht bekannt", "Other / not sure yet"],
    "8. Планируемый старт": ["8. Geplanter Start", "8. Planned start"],
    "Пока не решил(а)": ["Noch nicht entschieden", "Not decided yet"],
    "В ближайшие 6 месяцев": ["In den nächsten 6 Monaten", "In the next 6 months"],
    "В течение года": ["Innerhalb eines Jahres", "Within a year"],
    "Позже чем через год": ["Später als in einem Jahr", "More than a year from now"],
    "9. Загранпаспорт": ["9. Reisepass", "9. Passport"],
    "Не уверен(а)": ["Nicht sicher", "Not sure"],
    "Действующий есть": ["Gültiger Pass vorhanden", "I have a valid passport"],
    "Нет": ["Nein", "No"],
    "10. Этап подготовки": ["10. Vorbereitungsphase", "10. Preparation stage"],
    "Изучаю варианты": ["Ich informiere mich", "Exploring options"],
    "Собираю документы": ["Ich stelle Unterlagen zusammen", "Gathering documents"],
    "Уже подал(а) заявку": ["Ich habe mich bereits beworben", "Already applied"],
    "Сохранить ответы": ["Antworten speichern", "Save answers"],
    "Обновить Roadmap": ["Roadmap aktualisieren", "Update roadmap"],
    "Персональный маршрут": ["Persönlicher Weg", "Personal roadmap"],
    "Мой Roadmap": ["Meine Roadmap", "My roadmap"],
    "Примерные последовательности без юридически значимых сроков. Проверяйте условия у конкретной организации и официальных ведомств.": ["Ungefähre Schritte ohne verbindliche Fristen. Prüfe Bedingungen bei der jeweiligen Einrichtung und offiziellen Stellen.", "Approximate steps, not legally binding deadlines. Check requirements with the relevant organization and official authorities."],
    "Локальная демонстрация": ["Lokale Demo", "Local demo"],
    "Документы": ["Dokumente", "Documents"],
    "Выберите файлы, чтобы показать их названия в текущей странице. Файлы не читаются и не загружаются; список исчезнет при перезагрузке.": ["Wähle Dateien aus, um ihre Namen auf dieser Seite anzuzeigen. Dateien werden weder gelesen noch hochgeladen; die Liste verschwindet beim Neuladen.", "Select files to show their names on this page. Files are not read or uploaded; the list disappears when you reload."],
    "Выбрать файл(ы)": ["Datei(en) auswählen", "Choose file(s)"],
    "PDF, изображения и другие форматы — только демонстрация выбора": ["PDFs, Bilder und andere Formate — nur eine Auswahl-Demo", "PDFs, images, and other formats — selection only"],
    "Показать пример OCR": ["OCR-Beispiel anzeigen", "Show OCR example"],
    "OCR не подключён: пример ниже не анализирует выбранный файл.": ["OCR ist nicht angebunden: Das Beispiel unten analysiert keine ausgewählte Datei.", "OCR is not connected: the example below does not analyze selected files."],
    "Шаблон": ["Vorlage", "Template"],
    "Lebenslauf и Anschreiben": ["Lebenslauf und Anschreiben", "Lebenslauf and Anschreiben"],
    "Текст собирается только из введённых вами данных. Это не AI-генерация и не проверка соответствия немецким стандартам.": ["Der Text wird nur aus deinen Eingaben erstellt. Es gibt keine KI-Generierung und keine Prüfung nach deutschen Standards.", "Text is assembled only from your input. This is not AI-generated or checked against German standards."],
    "Имя для черновика": ["Name für den Entwurf", "Name for draft"],
    "Опыт, образование и навыки": ["Erfahrung, Bildung und Fähigkeiten", "Experience, education, and skills"],
    "Почему вас интересует эта позиция": ["Warum interessiert dich diese Stelle?", "Why are you interested in this position?"],
    "Собрать черновики": ["Entwürfe erstellen", "Build drafts"],
    "Скачать .txt": [".txt herunterladen", "Download .txt"],
    "Скачать PDF": ["PDF herunterladen", "Download PDF"],
    "Скачать DOCX": ["DOCX herunterladen", "Download DOCX"],
    "Удалить": ["Entfernen", "Remove"],
    "Черновик появится здесь после заполнения формы.": ["Der Entwurf erscheint hier, sobald du das Formular ausgefüllt hast.", "Your draft will appear here after you complete the form."],
    "Практика": ["Übung", "Practice"],
    "Интервью": ["Vorstellungsgespräch", "Interview"],
    "10 вопросов для Studium, Ausbildung и работы. Выберите лучший ответ на немецком уровня B1; перевод и объяснение помогут учиться. Оценка автоматическая, не является проверкой языка или HR-откликом.": ["10 Fragen zu Studium, Ausbildung und Arbeit. Wähle die beste Antwort auf Deutsch (Niveau B1); Übersetzung und Erklärung helfen beim Lernen. Die automatische Auswertung ist keine Sprachprüfung und kein HR-Feedback.", "10 questions about university, vocational training, and work. Choose the best B1-level German answer; translations and explanations help you learn. Scoring is automatic and is not a language test or HR feedback."],
    "Начать заново": ["Neu starten", "Start over"],
    "Следующий вопрос": ["Nächste Frage", "Next question"],
    "Проверить ответ": ["Antwort prüfen", "Check answer"],
    "Примеры без актуальных требований": ["Beispiele ohne aktuelle Anforderungen", "Examples without current requirements"],
    "Каталог направлений": ["Bereichskatalog", "Opportunities catalogue"],
    "Демо-записи не соответствуют конкретным учреждениям, вакансиям или действующим условиям поступления.": ["Demo-Einträge beziehen sich nicht auf konkrete Einrichtungen, Stellen oder aktuelle Zulassungsbedingungen.", "Demo entries do not represent specific institutions, jobs, or current admission requirements."],
    "Тип": ["Typ", "Type"],
    "Все направления": ["Alle Bereiche", "All fields"],
    "Работа": ["Arbeit", "Work"],
    "Регион": ["Region", "Region"],
    "Любой": ["Beliebig", "Any"],
    "Сценарий пользователя": ["Nutzerszenario", "User scenario"],
    "Расходы и доход": ["Ausgaben und Einkommen", "Costs and income"],
    "Простая арифметика ваших вводных. Это не немецкий Brutto-Netto калькулятор: налоговые ставки и взносы не заложены.": ["Einfache Berechnung deiner Angaben. Dies ist kein deutscher Brutto-Netto-Rechner; Steuern und Beiträge werden nicht berücksichtigt.", "Simple arithmetic based on your inputs. This is not a German gross-to-net calculator; taxes and contributions are not included."],
    "Условный доход до вычетов (€ / мес.)": ["Angenommenes Einkommen vor Abzügen (€ / Monat)", "Assumed income before deductions (€ / month)"],
    "Условные вычеты, заданные вами (%)": ["Von dir angenommene Abzüge (%)", "Your assumed deductions (%)"],
    "Жильё (€ / мес.)": ["Wohnen (€ / Monat)", "Housing (€ / month)"],
    "Питание (€ / мес.)": ["Essen (€ / Monat)", "Food (€ / month)"],
    "Транспорт (€ / мес.)": ["Verkehr (€ / Monat)", "Transport (€ / month)"],
    "Другие расходы (€ / мес.)": ["Andere Ausgaben (€ / Monat)", "Other expenses (€ / month)"],
    "Посчитать сценарий": ["Szenario berechnen", "Calculate scenario"],
    "Расчёт появится после заполнения полей. Страховка и прочие статьи можно включить в другие расходы.": ["Die Berechnung erscheint, sobald alle Felder ausgefüllt sind. Versicherung und weitere Posten kannst du unter andere Ausgaben eintragen.", "The calculation appears after you fill in the fields. Add insurance and other items under other expenses."],
    "Справочная навигация": ["Themenübersicht", "Reference guide"],
    "База знаний": ["Wissensbereich", "Knowledge base"],
    "Общие темы для проверки. Здесь нет юридической консультации, утверждений об актуальных суммах или дедлайнах.": ["Allgemeine Themen zum Nachprüfen. Keine Rechtsberatung und keine Angaben zu aktuellen Beträgen oder Fristen.", "General topics to check. No legal advice and no claims about current amounts or deadlines."],
    "Демо Freemium": ["Freemium-Demo", "Freemium demo"],
    "Basic и Premium": ["Basic und Premium", "Basic and Premium"],
    "Переключите роль в шапке, чтобы увидеть условные ограничения интерфейса. Реальных тарифов, цен, платежей и серверной авторизации нет.": ["Wechsle die Rolle oben, um Demo-Einschränkungen zu sehen. Es gibt keine echten Tarife, Preise, Zahlungen oder serverseitige Anmeldung.", "Change the role above to see demo interface limits. There are no real plans, prices, payments, or server-side authentication."],
    "Базовые инструменты": ["Grundfunktionen", "Core tools"],
    "Профиль, Roadmap, справочник и демо-каталог.": ["Profil, Roadmap, Leitfaden und Demo-Katalog.", "Profile, roadmap, guide, and demo catalogue."],
    "Premium · демо": ["Premium · Demo", "Premium · demo"],
    "Расширенные сценарии": ["Erweiterte Szenarien", "Extended scenarios"],
    "Шаблоны CV/Anschreiben и текстовая практика интервью.": ["CV-/Anschreiben-Vorlagen und schriftliche Interview-Übungen.", "CV/cover-letter templates and written interview practice."],
    "Только визуальная демонстрация": ["Nur eine visuelle Demo", "Visual demo only"],
    "Панель администратора": ["Admin-Bereich", "Admin panel"],
    "Макет панели с вымышленными демо-значениями. Нет пользовательской базы, управления правами или реальных метрик.": ["Dashboard-Mockup mit erfundenen Demo-Werten. Es gibt keine Nutzerdatenbank, Rechteverwaltung oder echten Kennzahlen.", "Dashboard mock-up with fictional demo values. There is no user database, access control, or real metrics."],
    "демо-профилей": ["Demo-Profile", "demo profiles"],
    "записи каталога": ["Katalogeinträge", "catalogue entries"],
    "размещённых API": ["bereitgestellte APIs", "deployed APIs"],
    "Администратор может просматривать интерфейс макета. Доступ к данным и реальные административные действия не реализованы.": ["Administratoren können das Mockup ansehen. Datenzugriff und echte Verwaltungsaktionen sind nicht implementiert.", "Administrators can view the mock-up. Data access and real administrative actions are not implemented."],
    "WegNachDE · Учебный прототип · Проверяйте официальные источники самостоятельно.": ["WegNachDE · Lernprototyp · Prüfe offizielle Quellen selbst.", "WegNachDE · Learning prototype · Check official sources yourself."],
    "Например, дизайн или инженерия": ["Zum Beispiel Design oder Ingenieurwesen", "For example, design or engineering"],
    "Необязательно": ["Optional", "Optional"],
    "Имя и фамилия": ["Vor- und Nachname", "First and last name"],
    "Только подтверждённые сведения": ["Nur bestätigte Angaben", "Only verified information"],
    "Тезисы для черновика Anschreiben": ["Stichpunkte für den Anschreiben-Entwurf", "Notes for a cover-letter draft"],
    "Введите сценарий": ["Szenario eingeben", "Enter a scenario"],
    "Не налоговая ставка": ["Kein Steuersatz", "Not a tax rate"],
    "Введите сумму": ["Betrag eingeben", "Enter an amount"],
    "Оценка автоматическая, не является проверкой языка или HR-откликом.": ["Die Auswertung erfolgt automatisch und ist weder Sprachprüfung noch HR-Feedback.", "Scoring is automatic and is not a language test or HR feedback."]
  };

  const contentTranslations = {
    "Сопоставить направления и требования вузов": ["Studienrichtungen und Hochschulanforderungen vergleichen", "Compare fields of study and university requirements"],
    "Найти 3–5 подходящих программ и проверить официальные источники.": ["3–5 passende Studiengänge finden und offizielle Quellen prüfen.", "Find 3–5 suitable programs and check official sources."],
    "Проверить признание образования": ["Anerkennung des Bildungsabschlusses prüfen", "Check recognition of your education"],
    "Уточнить нужную процедуру через официальные и проверяемые организации.": ["Das Verfahren bei offiziellen und überprüfbaren Stellen klären.", "Confirm the process with official and verifiable organizations."],
    "Подготовить языковой сертификат": ["Sprachzertifikat vorbereiten", "Prepare a language certificate"],
    "Определить необходимый уровень для выбранной программы.": ["Das erforderliche Niveau für den gewählten Studiengang ermitteln.", "Find the level required for the selected program."],
    "Собрать академические документы": ["Akademische Unterlagen zusammenstellen", "Gather academic documents"],
    "Паспорта, аттестаты, дипломы и переводы — только актуальные копии.": ["Pässe, Zeugnisse, Diplome und Übersetzungen — nur aktuelle Kopien.", "Passports, certificates, diplomas, and translations — current copies only."],
    "Подготовить мотивационное письмо": ["Motivationsschreiben vorbereiten", "Prepare a motivation letter"],
    "Кратко описать цель, подготовку и связь с направлением.": ["Ziel, Vorbereitung und Bezug zum Fach kurz beschreiben.", "Briefly describe your goal, preparation, and connection to the field."],
    "Проверить финансовые требования": ["Finanzielle Anforderungen prüfen", "Check financial requirements"],
    "Уточнить актуальные правила финансирования и доказательства средств.": ["Aktuelle Finanzierungsregeln und erforderliche Nachweise klären.", "Confirm current funding rules and proof-of-funds requirements."],
    "Определить подходящие профессии": ["Passende Berufe bestimmen", "Identify suitable professions"],
    "Сопоставить образование и опыт с демо-направлениями Ausbildung.": ["Ausbildung-Demo-Bereiche mit Bildung und Erfahrung vergleichen.", "Compare your education and experience with the Ausbildung demo fields."],
    "Подготовить Lebenslauf": ["Lebenslauf vorbereiten", "Prepare a Lebenslauf"],
    "Собрать реальные данные по образованию, стажу и навыкам.": ["Echte Angaben zu Bildung, Berufserfahrung und Fähigkeiten sammeln.", "Gather accurate details about education, work history, and skills."],
    "Составить Anschreiben": ["Anschreiben verfassen", "Write an Anschreiben"],
    "Показать мотивацию и конкретную связь с профессией.": ["Motivation und konkreten Bezug zum Beruf zeigen.", "Show your motivation and specific connection to the profession."],
    "Искать актуальные предложения": ["Aktuelle Angebote suchen", "Search for current opportunities"],
    "Проверять компании и официальные ведомства; не доверять неофициальным агентам.": ["Unternehmen und offizielle Stellen prüfen; inoffiziellen Vermittlern nicht blind vertrauen.", "Check companies and official authorities; do not blindly trust unofficial agents."],
    "Практиковать собеседования": ["Vorstellungsgespräche üben", "Practise interviews"],
    "Использовать вопросы и обратную связь как тренировку уровня B1.": ["Fragen und Feedback als B1-Übung nutzen.", "Use the questions and feedback as B1-level practice."],
    "Проверить визовые шаги": ["Visaschritte prüfen", "Check visa steps"],
    "Уточнять персональные требования в официальной консульской информации.": ["Persönliche Anforderungen in offiziellen Konsulatsinformationen klären.", "Confirm personal requirements using official consular information."],
    "Собрать профессиональный профиль": ["Berufsprofil erstellen", "Build a professional profile"],
    "Описать опыт, технологии, навыки и подтверждающие документы.": ["Erfahrung, Technologien, Fähigkeiten und Nachweise beschreiben.", "Describe experience, technologies, skills, and supporting documents."],
    "Проверить квалификацию": ["Qualifikation prüfen", "Check your qualifications"],
    "Уточнить признание профессии или пригодность высшего образования.": ["Anerkennung des Berufs oder Eignung des Hochschulabschlusses klären.", "Check professional recognition or the suitability of your degree."],
    "Подготовить немецкий резюме": ["Deutschen Lebenslauf vorbereiten", "Prepare a German CV"],
    "Адаптировать Lebenslauf под конкретную отрасль и вакансию.": ["Den Lebenslauf an Branche und Stelle anpassen.", "Tailor your Lebenslauf to the industry and role."],
    "Изучить реальные вакансии": ["Echte Stellenangebote prüfen", "Review real job listings"],
    "Фильтровать по региону и проверять работодателя из официальных источников.": ["Nach Region filtern und Arbeitgeber anhand offizieller Quellen prüfen.", "Filter by region and verify the employer using official sources."],
    "Подготовиться к собеседованию": ["Auf das Gespräch vorbereiten", "Prepare for an interview"],
    "Практиковать объяснение опыта и мотивации на немецком.": ["Erfahrung und Motivation auf Deutsch erklären üben.", "Practise explaining your experience and motivation in German."],
    "Проверить требования к въезду": ["Einreisebestimmungen prüfen", "Check entry requirements"],
    "Различайте поиск работы, трудовой договор и визовый статус.": ["Arbeitssuche, Arbeitsvertrag und Visastatus unterscheiden.", "Distinguish between job searching, an employment contract, and visa status."],
    "IT и вычислительные науки — пример": ["IT und Informatik — Beispiel", "IT and computer science — example"],
    "Демо-профиль направления для сравнения вузовских условий.": ["Demo-Fachprofil zum Vergleich von Hochschulbedingungen.", "Demo field profile for comparing university requirements."],
    "Инженерия и естественные науки — пример": ["Ingenieur- und Naturwissenschaften — Beispiel", "Engineering and natural sciences — example"],
    "Демонстрационная карточка без действующего предложения.": ["Demokarte ohne aktuelles Angebot.", "Demo card with no current opportunity."],
    "Профессия в сфере IT — пример": ["IT-Beruf — Beispiel", "IT profession — example"],
    "Карточка для тренировки отбора; актуальные предложения не указаны.": ["Karte zum Üben der Auswahl; aktuelle Angebote sind nicht angegeben.", "Selection practice card; no current offers are listed."],
    "Digital-специалист — демо-вакансия": ["Digital-Spezialist:in — Demo-Stelle", "Digital specialist — demo vacancy"],
    "Вымышленная роль для демонстрации интерфейса поиска.": ["Fiktive Rolle zur Demonstration der Suche.", "Fictional role to demonstrate the search interface."],
    "Техническая профессия — демо-вакансия": ["Technischer Beruf — Demo-Stelle", "Technical profession — demo vacancy"],
    "Не является реальным работодателем или предложением.": ["Kein realer Arbeitgeber und kein echtes Angebot.", "Not a real employer or job offer."],
    "Подходящих демо-записей не найдено.": ["Keine passenden Demo-Einträge gefunden.", "No matching demo entries found."],
    "Признание образования": ["Anerkennung von Bildungsnachweisen", "Recognition of education"],
    "Проверяйте правила отдельно для Schule, вузов, Ausbildung и профессий.": ["Prüfe die Regeln für Schule, Hochschulen, Ausbildung und Berufe jeweils separat.", "Check requirements separately for schools, universities, vocational training, and professions."],
    "Финансирование": ["Finanzierung", "Funding"],
    "Не путайте блокирующие счета, стипендии и банковские требования: проверяйте актуальные правила.": ["Sperrkonto, Stipendien und Bankanforderungen nicht verwechseln; prüfe die aktuellen Regeln.", "Do not confuse blocked accounts, scholarships, and bank requirements; check current rules."],
    "Язык": ["Sprache", "Language"],
    "Минимальный уровень зависит от программы, профессии и выбранного работодателя.": ["Das Mindestniveau hängt vom Studiengang, Beruf und Arbeitgeber ab.", "The minimum level depends on the program, profession, and employer."],
    "Документы": ["Dokumente", "Documents"],
    "Переводы и заверения могут потребоваться в конкретной форме.": ["Übersetzungen und Beglaubigungen können in einer bestimmten Form erforderlich sein.", "Translations and certifications may be required in a specific format."]
  };

  const quizExplanations = [
    ["Хороший ответ показывает мотивацию и конкретную цель.", "Eine gute Antwort zeigt Motivation und ein konkretes Ziel.", "A good answer shows motivation and a clear goal."],
    ["Ответ связывает выбор профессии с интересом и готовностью учиться.", "Die Antwort verbindet die Berufswahl mit Interesse und Lernbereitschaft.", "The answer connects the career choice to interest and willingness to learn."],
    ["Надёжность и готовность учиться — понятные сильные стороны.", "Zuverlässigkeit und Lernbereitschaft sind klare Stärken.", "Reliability and a willingness to learn are clear strengths."],
    ["Лучше спокойно объяснить ситуацию и назвать конкретный шаг.", "Erkläre die Situation ruhig und nenne einen konkreten Schritt.", "Explain the situation calmly and name a specific step."],
    ["Приоритеты и ясные цели помогают организовать работу.", "Prioritäten und klare Ziele helfen bei der Arbeitsorganisation.", "Priorities and clear goals help organize work."],
    ["Открытость к обратной связи показывает готовность развиваться.", "Offenheit für Feedback zeigt die Bereitschaft, sich weiterzuentwickeln.", "Being open to feedback shows you are ready to improve."],
    ["Ответ показывает интерес к обучению и подходящую основу.", "Die Antwort zeigt Interesse am Lernen und passende Grundlagen.", "The answer shows interest in learning and relevant foundations."],
    ["Конкретная цель развития звучит реалистично и позитивно.", "Ein konkretes Entwicklungsziel klingt realistisch und positiv.", "A specific development goal sounds realistic and positive."],
    ["Вежливый вопрос о задачах показывает интерес к роли.", "Eine höfliche Frage zu den Aufgaben zeigt Interesse an der Stelle.", "A polite question about the tasks shows interest in the role."],
    ["Ответ показывает готовность начать после выполнения необходимых формальностей.", "Die Antwort zeigt Bereitschaft, nach Klärung der Formalitäten zu beginnen.", "The answer shows readiness to start once the formalities are complete."]
  ];

  let currentLanguage = "ru";
  let staticTextNodes = [];
  let staticAttributes = [];
  let quizSubmitted = false;
  let quizFinished = false;
  let calculatorHasResult = false;

  const roadmapTemplates = {
    studium: [
      ["Сопоставить направления и требования вузов", "Найти 3–5 подходящих программ и проверить официальные источники."],
      ["Проверить признание образования", "Уточнить нужную процедуру через официальные и проверяемые организации."],
      ["Подготовить языковой сертификат", "Определить необходимый уровень для выбранной программы."],
      ["Собрать академические документы", "Паспорта, аттестаты, дипломы и переводы — только актуальные копии."],
      ["Подготовить мотивационное письмо", "Кратко описать цель, подготовку и связь с направлением."],
      ["Проверить финансовые требования", "Уточнить актуальные правила финансирования и доказательства средств."]
    ],
    ausbildung: [
      ["Определить подходящие профессии", "Сопоставить образование и опыт с демо-направлениями Ausbildung."],
      ["Подготовить Lebenslauf", "Собрать реальные данные по образованию, стажу и навыкам."],
      ["Составить Anschreiben", "Показать мотивацию и конкретную связь с профессией."],
      ["Искать актуальные предложения", "Проверять компании и официальные ведомства; не доверять неофициальным агентам."],
      ["Практиковать собеседования", "Использовать вопросы и обратную связь как тренировку уровня B1."],
      ["Проверить визовые шаги", "Уточнять персональные требования в официальной консульской информации."]
    ],
    work: [
      ["Собрать профессиональный профиль", "Описать опыт, технологии, навыки и подтверждающие документы."],
      ["Проверить квалификацию", "Уточнить признание профессии или пригодность высшего образования."],
      ["Подготовить немецкий резюме", "Адаптировать Lebenslauf под конкретную отрасль и вакансию."],
      ["Изучить реальные вакансии", "Фильтровать по региону и проверять работодателя из официальных источников."],
      ["Подготовиться к собеседованию", "Практиковать объяснение опыта и мотивации на немецком."],
      ["Проверить требования к въезду", "Различайте поиск работы, трудовой договор и визовый статус."]
    ]
  };

  const catalogItems = [
    { goal: "studium", region: "Берлин", title: "IT и вычислительные науки — пример", description: "Демо-профиль направления для сравнения вузовских условий." },
    { goal: "studium", region: "Бавария", title: "Инженерия и естественные науки — пример", description: "Демонстрационная карточка без действующего предложения." },
    { goal: "ausbildung", region: "Гамбург", title: "Профессия в сфере IT — пример", description: "Карточка для тренировки отбора; актуальные предложения не указаны." },
    { goal: "work", region: "Берлин", title: "Digital-специалист — демо-вакансия", description: "Вымышленная роль для демонстрации интерфейса поиска." },
    { goal: "work", region: "Бавария", title: "Техническая профессия — демо-вакансия", description: "Не является реальным работодателем или предложением." }
  ];

  const quizQuestions = [
    {
      ru: { question: "Расскажите немного о себе.", answers: ["Я хорошо работаю и хочу развиваться.", "Я не знаю, что сказать.", "У меня нет опыта."], correct: 0, feedback: "Хороший ответ кратко связывает опыт и цели развития." },
      de: { question: "Erzähl mir bitte etwas über dich.", answers: ["Ich habe Erfahrung in meinem Bereich und möchte mich weiterentwickeln.", "Ich weiß nicht, was ich sagen soll.", "Ich habe keine Erfahrung."], correct: 0, feedback: "Eine gute Antwort verbindet Erfahrung mit Entwicklungszielen." },
      en: { question: "Please tell me a little about yourself.", answers: ["I have experience in my field and want to keep developing.", "I do not know what to say.", "I have no experience."], correct: 0, feedback: "A strong answer briefly links experience with a growth goal." }
    },
    {
      ru: { question: "Почему вы хотите приехать в Германию?", answers: ["У меня есть конкретные профессиональные цели.", "Потому что так принято.", "Мне просто некуда ехать."], correct: 0, feedback: "Свяжите переезд с конкретной карьерной или учебной целью." },
      de: { question: "Warum möchten Sie nach Deutschland kommen?", answers: ["Ich habe konkrete berufliche Ziele und möchte mich weiterqualifizieren.", "Weil es üblich ist.", "Ich habe keinen anderen Ort."], correct: 0, feedback: "Verbinden Sie den Umzug mit einem konkreten Karriere- oder Studienziel." },
      en: { question: "Why would you like to come to Germany?", answers: ["I have clear career goals and want to continue learning.", "Because it is common.", "I have nowhere else to go."], correct: 0, feedback: "Connect the move with a clear career or study goal." }
    },
    {
      ru: { question: "Какие сильные стороны вы можете предложить?", answers: ["Надёжность и быстрая обучаемость.", "Я считаю себя самым лучшим.", "Я не работаю в команде."], correct: 0, feedback: "Назовите подтверждаемую сильную сторону и подходящий пример." },
      de: { question: "Welche Stärken bringen Sie mit?", answers: ["Zuverlässigkeit und schnelle Lernfähigkeit.", "Ich bin immer der Beste.", "Ich arbeite nicht gern im Team."], correct: 0, feedback: "Nennen Sie eine nachweisbare Stärke und ein passendes Beispiel." },
      en: { question: "What strengths do you bring?", answers: ["Reliability and a strong ability to learn quickly.", "I am the best at everything.", "I do not work in teams."], correct: 0, feedback: "Name a credible strength and support it with a relevant example." }
    },
    {
      ru: { question: "Опишите трудную ситуацию.", answers: ["Проекта не существовало.", "Я распределил задачи и решил проблему в срок.", "Я игнорировал проблему."], correct: 1, feedback: "Расскажите о действии и результате, а не только о проблеме." },
      de: { question: "Beschreiben Sie eine Herausforderung.", answers: ["Es gab kein Projekt.", "Ich habe Aufgaben priorisiert und die Herausforderung rechtzeitig gelöst.", "Ich habe das Problem ignoriert."], correct: 1, feedback: "Beschreiben Sie Ihre konkreten Schritte und das Ergebnis." },
      en: { question: "Describe a challenge you faced.", answers: ["There was no project.", "I prioritized tasks and resolved the issue on time.", "I ignored the problem."], correct: 1, feedback: "Describe your concrete actions and the outcome." }
    },
    {
      ru: { question: "Как вы организуете свою работу?", answers: ["Работаю хаотично.", "Сначала расставляю приоритеты и ставлю сроки.", "Всегда откладываю задачи."], correct: 1, feedback: "Приоритеты и сроки показывают организованность." },
      de: { question: "Wie organisieren Sie Ihre Arbeit?", answers: ["Ich arbeite ohne klare Struktur.", "Ich setze Prioritäten und feste Termine.", "Ich verschiebe Aufgaben ständig."], correct: 1, feedback: "Prioritäten und Termine zeigen eine klare Arbeitsweise." },
      en: { question: "How do you organize your work?", answers: ["I work without structure.", "I set priorities and clear deadlines.", "I always postpone tasks."], correct: 1, feedback: "Priorities and deadlines demonstrate organization." }
    },
    {
      ru: { question: "Как вы реагируете на критику?", answers: ["Я внимательно слушаю и улучшаю работу.", "Я игнорирую замечания.", "Я сразу спорю с коллегами."], correct: 0, feedback: "Позитивная реакция на критику включает слушание и действия." },
      de: { question: "Wie gehen Sie mit Kritik um?", answers: ["Ich höre zu und verbessere meine Arbeit.", "Ich ignoriere Hinweise.", "Ich streite sofort mit Kollegen."], correct: 0, feedback: "Eine gute Kritikreaktion umfasst Zuhören und Verbesserung." },
      en: { question: "How do you handle criticism?", answers: ["I listen carefully and improve my work.", "I ignore feedback.", "I immediately argue with colleagues."], correct: 0, feedback: "A strong response includes listening and improvement." }
    },
    {
      ru: { question: "Почему вы подходите для этого Ausbildung?", answers: ["У меня есть мотивация и подходящие основы.", "Мне всё равно, чему учиться.", "Я хочу получить только документ."], correct: 0, feedback: "Соедините мотивацию с подтверждёнными основами знаний." },
      de: { question: "Warum sind Sie für diese Ausbildung geeignet?", answers: ["Ich habe Motivation und passende Grundlagen.", "Mir ist die Ausbildung egal.", "Ich möchte nur ein Dokument."], correct: 0, feedback: "Verbinden Sie Motivation mit passenden Grundlagen." },
      en: { question: "Why are you suitable for this apprenticeship?", answers: ["I am motivated and have relevant foundations.", "The subject does not matter to me.", "I only want a certificate."], correct: 0, feedback: "Link motivation to relevant prior foundations." }
    },
    {
      ru: { question: "Где вы видите себя через пять лет?", answers: ["Я хочу развивать навыки и брать ответственность.", "Я буду в другом месте без плана.", "Я не думаю о будущем."], correct: 0, feedback: "Краткий план развития звучит реалистично и конкретно." },
      de: { question: "Wo sehen Sie sich in fünf Jahren?", answers: ["Ich möchte meine Fähigkeiten erweitern und Verantwortung übernehmen.", "Ich habe keinen Plan.", "Ich denke nicht über die Zukunft nach."], correct: 0, feedback: "Ein realistischer Entwicklungsplan klingt konkret." },
      en: { question: "Where do you see yourself in five years?", answers: ["I want to develop my skills and take on responsibility.", "I have no plan.", "I do not think about the future."], correct: 0, feedback: "A realistic, specific development plan is most credible." }
    },
    {
      ru: { question: "Есть ли у вас вопросы к работодателю?", answers: ["Да, хочу узнать о задачах и развитии.", "Нет, мне неинтересно.", "Я не хочу задавать вопросы."], correct: 0, feedback: "Хороший вопрос показывает реальный профессиональный интерес." },
      de: { question: "Haben Sie Fragen an uns?", answers: ["Ja, ich möchte Aufgaben und Entwicklungsmöglichkeiten erfahren.", "Nein, ich habe kein Interesse.", "Ich möchte nichts fragen."], correct: 0, feedback: "Eine gute Frage zeigt echtes berufliches Interesse." },
      en: { question: "Do you have any questions for us?", answers: ["Yes, I would like to learn about responsibilities and development.", "No, I am not interested.", "I do not want to ask questions."], correct: 0, feedback: "A good question shows genuine professional interest." }
    },
    {
      ru: { question: "Когда вы можете начать?", answers: ["Когда будут оформлены необходимые формальности.", "Я могу начать только когда захочу.", "Я не знаю и не могу уточнить."], correct: 0, feedback: "Назовите реальный срок или процесс оформления и уточнение." },
      de: { question: "Wann können Sie beginnen?", answers: ["Sobald alle notwendigen Formalitäten geklärt sind.", "Ich beginne nur, wenn ich Lust habe.", "Ich kann das nicht nennen."], correct: 0, feedback: "Nennen Sie einen realistischen Start oder den Klärungsprozess." },
      en: { question: "When can you start?", answers: ["As soon as the necessary formalities are completed.", "Only when I feel like it.", "I cannot provide a start date."], correct: 0, feedback: "Give a realistic start point or explain which formalities remain." }
    }
  ];

  let selectedAnswer = null;
  let quizIndex = 0;
  let quizScore = 0;
  let cvText = "";
  let documents = [];

  function translateText(value) {
    const source = value.trim().replace(/\s+/g, " ");
    const translation = uiTranslations[source] || contentTranslations[source];
    if (!translation || currentLanguage === "ru") return value;
    return translation[currentLanguage === "de" ? 0 : 1];
  }

  function captureStaticLocalization() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    staticTextNodes = [];
    while ((node = walker.nextNode())) {
      const source = node.nodeValue.trim().replace(/\s+/g, " ");
      if (source) staticTextNodes.push({ node, source });
    }
    staticAttributes = [];
    document.querySelectorAll("[placeholder], [aria-label], meta[name='description']").forEach((element) => {
      ["placeholder", "aria-label", "content"].forEach((attribute) => {
        if (element.hasAttribute(attribute)) {
          staticAttributes.push({
            element,
            attribute,
            source: element.getAttribute(attribute).trim().replace(/\s+/g, " ")
          });
        }
      });
    });
  }

  function localizeStaticContent() {
    staticTextNodes.forEach(({ node, source }) => {
      if (!node.isConnected) return;
      const leading = node.nodeValue.match(/^\s*/)[0];
      const trailing = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = `${leading}${translateText(source)}${trailing}`;
    });
    staticAttributes.forEach(({ element, attribute, source }) => {
      if (element.isConnected) element.setAttribute(attribute, translateText(source));
    });
    document.documentElement.lang = currentLanguage;
    document.title = translateText("WegNachDE — учебный прототип");
  }

  function getProfile() {
    try {
      const saved = localStorage.getItem(PROFILE_KEY) || localStorage.getItem(LEGACY_PROFILE_KEY);
      const profile = saved ? JSON.parse(saved) : {};
      if (!profile || typeof profile !== "object" || Array.isArray(profile)) throw new Error("Invalid profile");
      const legacyFields = {
        goal: "goalSelect", language: "languageSelect", education: "educationSelect",
        experience: "experienceSelect", field: "fieldInput", budget: "budgetInput",
        state: "stateSelect", start: "startSelect", passport: "passportSelect",
        application: "applicationSelect"
      };
      Object.entries(legacyFields).forEach(([key, field]) => {
        if (typeof profile[field] === "string" && typeof profile[key] !== "string") profile[key] = profile[field];
      });
      return profile;
    } catch {
      $("profileStatus").textContent = translations[currentLanguage].profileError;
      $("profileStatus").classList.add("error");
      return {};
    }
  }

  function setProfile(profile) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      localStorage.setItem(LEGACY_PROFILE_KEY, JSON.stringify(profile));
      return true;
    } catch {
      $("profileStatus").textContent = translations[currentLanguage].profileSaveError;
      $("profileStatus").classList.add("error");
      return false;
    }
  }

  function readProfileForm() {
    return {
      goal: $("goalSelect").value,
      language: $("languageSelect").value,
      education: $("educationSelect").value,
      experience: $("experienceSelect").value,
      field: $("fieldInput").value.trim(),
      budget: $("budgetInput").value,
      state: $("stateSelect").value,
      start: $("startSelect").value,
      passport: $("passportSelect").value,
      application: $("applicationSelect").value
    };
  }

  function fillProfileForm(profile) {
    if (!profile || !Object.keys(profile).length) return;
    Object.entries(profile).forEach(([key, value]) => {
      const ids = {
        goal: "goalSelect", language: "languageSelect", education: "educationSelect",
        experience: "experienceSelect", field: "fieldInput", budget: "budgetInput",
        state: "stateSelect", start: "startSelect", passport: "passportSelect",
        application: "applicationSelect"
      };
      if (ids[key] && $(ids[key])) $(ids[key]).value = value;
    });
  }

  function renderRoadmap(goal) {
    const key = roadmapTemplates[goal] ? goal : "studium";
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(ROADMAP_KEY) || localStorage.getItem(LEGACY_ROADMAP_KEY) || "{}") || {};
    } catch {
      $("profileStatus").textContent = translations[currentLanguage].roadmapError;
      $("profileStatus").classList.add("error");
    }
    const list = $("roadmapList");
    list.replaceChildren();

    roadmapTemplates[key].forEach((item, index) => {
      const id = `${key}-${index}`;
      const label = document.createElement("label");
      label.className = "task-item";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(saved[id] || (Array.isArray(saved[key]) && saved[key][index]));
      checkbox.setAttribute("aria-label", `${translateText("Отметить выполненным")}: ${translateText(item[0])}`);
      const copy = document.createElement("span");
      copy.className = "task-copy";
      const title = document.createElement("strong");
      title.textContent = translateText(item[0]);
      const timing = document.createElement("span");
      timing.className = "task-timing";
      timing.textContent = `${translations[currentLanguage].roadmapStage}${translateText(item[1])}`;
      copy.append(title, timing);
      label.append(checkbox, copy);
      checkbox.addEventListener("change", () => saveRoadmapProgress(key));
      list.append(label);
    });

    const goalNames = { studium: "Studium", ausbildung: "Ausbildung", work: "Работа" };
    $("goalBadge").textContent = translateText(goalNames[key]);
    const completed = Array.from(list.querySelectorAll('input[type="checkbox"]')).filter((item) => item.checked).length;
    const percent = list.children.length ? (completed / list.children.length) * 100 : 0;
    $("progressBar").style.width = `${percent}%`;
    $("roadmapSummary").textContent = `${completed} ${translations[currentLanguage].completed} ${list.children.length} ${translations[currentLanguage].done}`;
  }

  function saveRoadmapProgress(goal) {
    const checkboxes = Array.from($("roadmapList").querySelectorAll('input[type="checkbox"]'));
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(ROADMAP_KEY) || localStorage.getItem(LEGACY_ROADMAP_KEY) || "{}") || {};
      saved[goal] = checkboxes.map((checkbox) => checkbox.checked);
      checkboxes.forEach((checkbox, index) => { saved[`${goal}-${index}`] = checkbox.checked; });
      localStorage.setItem(ROADMAP_KEY, JSON.stringify(saved));
      localStorage.setItem(LEGACY_ROADMAP_KEY, JSON.stringify(saved));
    } catch {
      $("profileStatus").textContent = translations[currentLanguage].roadmapError;
      $("profileStatus").classList.add("error");
      return;
    }
    const completed = checkboxes.filter((item) => item.checked).length;
    const percent = checkboxes.length ? (completed / checkboxes.length) * 100 : 0;
    $("progressBar").style.width = `${percent}%`;
    $("roadmapSummary").textContent = `${completed} ${translations[currentLanguage].completed} ${checkboxes.length} ${translations[currentLanguage].done}`;
  }

  function updateRole() {
    const role = $("roleSelect").value;
    const t = translations[currentLanguage];
    $("adminPanel").hidden = role !== "admin";
    const cvCard = $("cvHeading").closest(".card");
    const interviewCard = $("interviewHeading").closest(".card");
    const limited = role === "guest" || role === "basic";
    cvCard.classList.toggle("gated", limited);
    interviewCard.classList.toggle("gated", limited);
    $("generateCvBtn").disabled = limited;
    $("downloadCvBtn").disabled = limited || !cvText;
    $("pdfExportBtn").disabled = limited;
    $("docxExportBtn").disabled = limited;
    $("submitAnswerBtn").disabled = limited || selectedAnswer === null || quizSubmitted || quizFinished;
    $("restartQuizBtn").disabled = limited;
    $("nextQuestionBtn").disabled = limited || !quizSubmitted || quizFinished;
    $("answerChoices").querySelectorAll("input").forEach((input) => {
      input.disabled = limited || quizSubmitted || quizFinished;
    });

    if (role === "guest") $("roleStatus").textContent = t.guestRole;
    else if (role === "basic") $("roleStatus").textContent = t.basicRole;
    else if (role === "premium") $("roleStatus").textContent = t.premiumRole;
    else $("roleStatus").textContent = t.adminRole;
  }

  function renderDocuments() {
    const list = $("documentList");
    list.replaceChildren();
    documents.forEach((file, index) => {
      const item = document.createElement("li");
      const name = document.createElement("span");
      name.textContent = file.name;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-file";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `${translateText("Удалить")} ${file.name}`);
      remove.addEventListener("click", () => {
        documents.splice(index, 1);
        renderDocuments();
        updateDocumentStatus();
      });
      item.append(name, remove);
      list.append(item);
    });
  }

  function updateDocumentStatus() {
    $("ocrStatus").textContent = documents.length
      ? `${documents.length} ${translations[currentLanguage].docsSelectedMany}.`
      : translations[currentLanguage].ocrReady;
  }

  function localizeStatus(element) {
    const text = element.textContent.trim();
    if (!text) return;
    for (const [key, translatedText] of Object.entries(translations[currentLanguage])) {
      if (Object.values(translations).some((locale) => locale[key] === text)) {
        element.textContent = translatedText;
        return;
      }
    }
  }

  function readCvData() {
    return {
      name: $("nameInput").value.trim(),
      experience: $("experienceInput").value.trim(),
      letter: $("letterInput").value.trim(),
      goal: $("goalSelect").value,
      field: $("fieldInput").value.trim() || "gewünschte Position",
      german_level: $("languageSelect").value
    };
  }

  function setCvStatus(message, isError = false) {
    $("cvStatus").textContent = message;
    $("cvStatus").classList.toggle("error", isError);
  }

  function buildCv() {
    const data = readCvData();
    if (!data.name || !data.experience) {
      setCvStatus(translations[currentLanguage].cvMissing, true);
      return;
    }
    cvText = `LEBENSLAUF\n\nName: ${data.name}\nZiel: ${data.goal}\nFachrichtung: ${data.field}\nDeutschkenntnisse: ${data.german_level}\n\nErfahrung und Qualifikationen:\n${data.experience}\n\nANSCHREIBEN\n\nSehr geehrte Damen und Herren,\n\nich interessiere mich für eine Gelegenheit im Bereich ${data.field}. ${data.letter || "Meine Motivation und meine Qualifikationen möchte ich gern persönlich vorstellen."}\n\nMit freundlichen Grüßen\n${data.name}`;
    $("cvResult").textContent = cvText;
    setCvStatus(translations[currentLanguage].cvReady);
    $("downloadCvBtn").disabled = false;
  }

  async function exportCv(format) {
    const settings = {
      pdf: { mimeType: "application/pdf", extension: "pdf" },
      docx: {
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        extension: "docx"
      }
    }[format];
    if (!settings) return;

    const data = readCvData();
    if (!data.name || !data.experience) {
      setCvStatus(translations[currentLanguage].cvMissing, true);
      return;
    }
    if (API_BASE_URL === null) {
      setCvStatus(translations[currentLanguage].apiConfigInvalid, true);
      return;
    }
    if (!API_BASE_URL) {
      setCvStatus(translations[currentLanguage].apiNotConfigured, true);
      return;
    }

    const button = $(`${format}ExportBtn`);
    button.disabled = true;
    setCvStatus(translations[currentLanguage].apiPreparing);

    let response;
    try {
      response = await fetch(`${API_BASE_URL}/api/cv/export/${format}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
    } catch {
      setCvStatus(translations[currentLanguage].apiUnavailable, true);
      button.disabled = ["guest", "basic"].includes($("roleSelect").value);
      return;
    }

    try {
      if (!response.ok) {
        setCvStatus(translations[currentLanguage].apiFailed, true);
        return;
      }

      const actualType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      if (actualType !== settings.mimeType) {
        setCvStatus(translations[currentLanguage].apiWrongType, true);
        return;
      }

      const file = await response.blob();
      if (!file.size) {
        setCvStatus(translations[currentLanguage].apiWrongType, true);
        return;
      }

      const disposition = response.headers.get("content-disposition") || "";
      const candidate = disposition.match(/filename="([^"]+)"/i)?.[1] || "";
      const filename = /^[A-Za-z0-9][A-Za-z0-9._-]{0,100}$/.test(candidate) &&
        candidate.toLowerCase().endsWith(`.${settings.extension}`)
        ? candidate
        : `WegNachDE-CV.${settings.extension}`;
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setCvStatus(translations[currentLanguage].apiReady);
    } catch {
      setCvStatus(translations[currentLanguage].apiWrongType, true);
    } finally {
      button.disabled = ["guest", "basic"].includes($("roleSelect").value);
    }
  }

  function downloadCv() {
    if (!cvText) return;
    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "WegNachDE_Lebenslauf_Anschreiben.txt";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function renderQuiz(preserveState = false) {
    if (!preserveState) {
      quizSubmitted = false;
      quizFinished = false;
      selectedAnswer = null;
    }

    if (quizFinished) {
      $("questionBox").replaceChildren();
      const title = document.createElement("strong");
      title.textContent = translations[currentLanguage].quizComplete;
      const summary = document.createElement("span");
      summary.textContent = `${quizScore} / ${quizQuestions.length}. ${translations[currentLanguage].quizNoLanguageAssessment}`;
      $("questionBox").append(title, summary);
      $("answerChoices").replaceChildren();
      $("feedbackBox").textContent = "";
      $("quizProgress").textContent = `${translations[currentLanguage].quizProgress} ${quizQuestions.length} ${translations[currentLanguage].quizOf} ${quizQuestions.length}`;
      $("quizScore").textContent = `${translations[currentLanguage].quizScore}: ${quizScore} / ${quizQuestions.length}`;
      $("quizProgressBar").style.width = "100%";
      document.querySelector(".progress-track[role='progressbar']").setAttribute("aria-valuenow", String(quizQuestions.length));
      updateRole();
      return;
    }

    const item = quizQuestions[quizIndex][currentLanguage];
    $("questionBox").replaceChildren();
    const title = document.createElement("strong");
    title.textContent = `${quizIndex + 1}. ${item.question}`;
    const guidance = document.createElement("span");
    guidance.textContent = translations[currentLanguage].quizSelect;
    $("questionBox").append(title, guidance);

    const fieldset = $("answerChoices");
    const legend = document.createElement("legend");
    legend.className = "sr-only";
    legend.textContent = item.question;
    fieldset.replaceChildren(legend);
    item.answers.forEach((answer, index) => {
      const label = document.createElement("label");
      label.className = "quiz-choice";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "quizAnswer";
      radio.value = String(index);
      radio.checked = selectedAnswer === index;
      radio.addEventListener("change", () => {
        selectedAnswer = index;
        $("submitAnswerBtn").disabled = false;
        $("feedbackBox").textContent = "";
        $("feedbackBox").classList.remove("error");
      });
      const text = document.createElement("span");
      text.textContent = answer;
      label.append(radio, text);
      fieldset.append(label);
    });
    $("feedbackBox").textContent = "";
    $("feedbackBox").classList.remove("error");
    if (quizSubmitted && selectedAnswer !== null) {
      const submittedItem = quizQuestions[quizIndex][currentLanguage];
      if (selectedAnswer === submittedItem.correct) {
        $("feedbackBox").textContent = `${translations[currentLanguage].quizCorrect}\n${translations[currentLanguage].quizWhy}${submittedItem.feedback}`;
      } else {
        $("feedbackBox").textContent = `${translations[currentLanguage].quizIncorrect}\n${translations[currentLanguage].quizBest}${submittedItem.answers[submittedItem.correct]}\n${translations[currentLanguage].quizWhy}${submittedItem.feedback}`;
        $("feedbackBox").classList.add("error");
      }
    }
    $("submitAnswerBtn").textContent = translations[currentLanguage].submit;
    $("nextQuestionBtn").textContent = translations[currentLanguage].next;
    $("restartQuizBtn").textContent = translations[currentLanguage].restart;
    $("quizProgress").textContent = `${translations[currentLanguage].quizProgress} ${quizIndex + 1} ${translations[currentLanguage].quizOf} ${quizQuestions.length}`;
    $("quizScore").textContent = `${translations[currentLanguage].quizScore}: ${quizScore} / ${quizQuestions.length}`;
    const bar = $("quizProgressBar");
    bar.style.width = `${((quizIndex + 1) / quizQuestions.length) * 100}%`;
    document.querySelector(".progress-track[role='progressbar']").setAttribute("aria-valuenow", String(quizIndex + 1));
    updateRole();
  }

  function submitQuizAnswer() {
    if (selectedAnswer === null || quizSubmitted || quizFinished) return;
    const item = quizQuestions[quizIndex][currentLanguage];
    quizSubmitted = true;
    if (selectedAnswer === item.correct) {
      quizScore += 1;
      $("feedbackBox").textContent = `${translations[currentLanguage].quizCorrect}\n${translations[currentLanguage].quizWhy}${item.feedback}`;
      $("feedbackBox").classList.remove("error");
    } else {
      $("feedbackBox").textContent = `${translations[currentLanguage].quizIncorrect}\n${translations[currentLanguage].quizBest}${item.answers[item.correct]}\n${translations[currentLanguage].quizWhy}${item.feedback}`;
      $("feedbackBox").classList.add("error");
    }
    $("quizScore").textContent = `${translations[currentLanguage].quizScore}: ${quizScore} / ${quizQuestions.length}`;
    $("submitAnswerBtn").disabled = true;
    $("nextQuestionBtn").disabled = false;
    $("answerChoices").querySelectorAll("input").forEach((input) => { input.disabled = true; });
    updateRole();
  }

  function nextQuizQuestion() {
    if (!quizSubmitted || quizFinished) return;
    if (quizIndex < quizQuestions.length - 1) {
      quizIndex += 1;
      renderQuiz();
    } else {
      quizFinished = true;
      renderQuiz(true);
    }
  }

  function restartQuiz() {
    quizIndex = 0;
    quizScore = 0;
    selectedAnswer = null;
    quizSubmitted = false;
    quizFinished = false;
    try { localStorage.removeItem(QUIZ_KEY); } catch {}
    renderQuiz();
    $("feedbackBox").textContent = "";
  }

  function renderCatalog() {
    const goal = $("catalogGoal").value;
    const region = $("catalogRegion").value;
    const list = $("catalogList");
    list.replaceChildren();
    const filtered = catalogItems.filter((item) => (goal === "all" || item.goal === goal) && (region === "all" || item.region === region));
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = translations[currentLanguage].catalogEmpty;
      list.append(empty);
      return;
    }
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "catalog-item";
      const title = document.createElement("strong");
      title.textContent = translateText(item.title);
      const goalChip = document.createElement("span");
      goalChip.className = "chip";
      goalChip.textContent = translateText(item.goal);
      const description = document.createElement("p");
      description.textContent = `${translateText(item.region)}. ${translateText(item.description)}`;
      card.append(title, goalChip, description);
      list.append(card);
    });
  }

  function calculateBudget() {
    const ids = ["grossInput", "deductionInput", "rentInput", "foodInput", "transportInput", "otherInput"];
    const values = ids.map((id) => $(id).value.trim() === "" ? NaN : Number($(id).value));
    if (values.some((value) => !Number.isFinite(value) || value < 0)) {
      calculatorHasResult = false;
      $("calculatorResult").textContent = translations[currentLanguage].calcInvalid;
      $("calculatorResult").classList.add("error");
      return;
    }
    const [gross, deduction, rent, food, transport, other] = values;
    if (deduction > 100) {
      calculatorHasResult = false;
      $("calculatorResult").textContent = translations[currentLanguage].calcDeductionError;
      $("calculatorResult").classList.add("error");
      return;
    }
    const net = gross * (1 - deduction / 100);
    const expenses = rent + food + transport + other;
    const balance = net - expenses;
    const t = translations[currentLanguage];
    $("calculatorResult").textContent =
      `${t.calculatorIntro}${t.calculatorNet}${net.toFixed(2)} €\n${t.calculatorExpenses}${expenses.toFixed(2)} €\n${t.calculatorBalance}${balance.toFixed(2)} €${t.calculatorDisclaimer}`;
    $("calculatorResult").classList.toggle("error", balance < 0);
    calculatorHasResult = true;
  }

  function renderKnowledge() {
    const items = [
      ["Признание образования", "Проверяйте правила отдельно для Schule, вузов, Ausbildung и профессий."],
      ["Финансирование", "Не путайте блокирующие счета, стипендии и банковские требования: проверяйте актуальные правила."],
      ["Язык", "Минимальный уровень зависит от программы, профессии и выбранного работодателя."],
      ["Документы", "Переводы и заверения могут потребоваться в конкретной форме."]
    ];
    const list = $("knowledgeList");
    list.replaceChildren();
    items.forEach(([title, text]) => {
      const article = document.createElement("article");
      article.className = "knowledge-item";
      const strong = document.createElement("strong");
      strong.textContent = translateText(title);
      const span = document.createElement("span");
      span.textContent = translateText(text);
      article.append(strong, span);
      list.append(article);
    });
  }

  function setLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    if (!staticTextNodes.length) captureStaticLocalization();
    localizeStaticContent();
    document.documentElement.lang = language === "ru" ? "ru" : language;
    document.querySelectorAll(".language-button").forEach((button) => {
      const active = button.dataset.language === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    localStorage.setItem("wegnachde-language", language);
    renderRoadmap($("goalSelect").value);
    renderCatalog();
    renderKnowledge();
    renderDocuments();
    updateDocumentStatus();
    localizeStatus($("profileStatus"));
    localizeStatus($("cvStatus"));
    if (calculatorHasResult) calculateBudget();
    updateRole();
    saveRoadmapProgress($("goalSelect").value);
    renderQuiz(true);
  }

  function initialize() {
    const savedLanguage = localStorage.getItem("wegnachde-language");
    currentLanguage = translations[savedLanguage] ? savedLanguage : "ru";
    captureStaticLocalization();
    const profile = getProfile();
    fillProfileForm(profile);
    if (Object.keys(profile).length) {
      $("profileStatus").textContent = translations[currentLanguage].profileLoaded;
      renderRoadmap(profile.goal || "studium");
    } else {
      renderRoadmap("studium");
    }

    $("saveProfileBtn").addEventListener("click", () => {
      setProfile(readProfileForm());
      $("profileStatus").textContent = translations[currentLanguage].profileSaved;
    });
    $("generatePlanBtn").addEventListener("click", () => {
      const profile = readProfileForm();
      setProfile(profile);
      renderRoadmap(profile.goal);
      $("profileStatus").textContent = translations[currentLanguage].roadmapUpdated;
    });

    $("documentInput").addEventListener("change", (event) => {
      documents = Array.from(event.target.files || []);
      renderDocuments();
      updateDocumentStatus();
    });
    $("ocrDemoBtn").addEventListener("click", () => {
      $("ocrStatus").textContent = translations[currentLanguage].ocrDemo;
    });

    $("generateCvBtn").addEventListener("click", buildCv);
    $("downloadCvBtn").addEventListener("click", downloadCv);
    $("pdfExportBtn").addEventListener("click", () => exportCv("pdf"));
    $("docxExportBtn").addEventListener("click", () => exportCv("docx"));

    $("submitAnswerBtn").addEventListener("click", submitQuizAnswer);
    $("nextQuestionBtn").addEventListener("click", nextQuizQuestion);
    $("restartQuizBtn").addEventListener("click", restartQuiz);

    $("catalogGoal").addEventListener("change", renderCatalog);
    $("catalogRegion").addEventListener("change", renderCatalog);
    renderCatalog();
    renderKnowledge();

    $("calculateBtn").addEventListener("click", calculateBudget);
    $("roleSelect").addEventListener("change", updateRole);
    document.querySelectorAll(".language-button").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.language));
    });

    setLanguage(currentLanguage);
    renderQuiz();
    updateRole();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
