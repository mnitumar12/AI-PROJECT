
(() => {
  const rules = [
    {
      id: "verification_code",
      weight: 5,
      words: [
        "sms код", "смс код", "смс-код", "кодты жібер",
        "кодты айт", "бір реттік код", "код подтверждения",
        "сообщите код", "код из смс", "verification code",
        "one-time code", "send me the code"
      ],
      reason: {
        kk: "Бір реттік кодты сұрау аккаунтқа рұқсатсыз кіру әрекеті болуы мүмкін.",
        ru: "Запрос одноразового кода может быть попыткой получить доступ к аккаунту.",
        en: "Requesting a one-time code may be an attempt to access an account."
      }
    },
    {
      id: "password",
      weight: 5,
      words: [
        "құпиясөзіңді жібер", "пароліңді айт",
        "пароль отправьте", "сообщите пароль",
        "введите пароль", "enter your password",
        "share your password", "send your password"
      ],
      reason: {
        kk: "Құпиясөзді сұрау — өте маңызды қауіп белгісі.",
        ru: "Запрос пароля — серьёзный признак риска.",
        en: "A request for a password is a serious risk indicator."
      }
    },
    {
      id: "bank",
      weight: 3,
      words: [
        "картаңыз бұғаттал", "карта заблокирована",
        "счёт заблокирован", "служба безопасности банка",
        "банк қауіпсіздік", "представитель банка",
        "account blocked", "card blocked", "bank security"
      ],
      reason: {
        kk: "Банк атынан қорқыту немесе жалған өкіл ретінде әрекет ету белгісі болуы мүмкін.",
        ru: "Возможно, сообщение выдаёт себя за представителя банка.",
        en: "The message may be impersonating a bank representative."
      }
    },
    {
      id: "urgency",
      weight: 2,
      words: [
        "дереу", "қазір төле", "шұғыл",
        "соңғы мүмкіндік", "срочно",
        "немедленно", "последний шанс",
        "действуйте сейчас", "urgent",
        "immediately", "act now", "final warning"
      ],
      reason: {
        kk: "Асығыс шешім қабылдауға қысым жасалып жатыр.",
        ru: "На пользователя оказывается давление с требованием срочно действовать.",
        en: "The message pressures the recipient to act immediately."
      }
    },
    {
      id: "prize",
      weight: 2,
      words: [
        "ұтып алдың", "сыйлық ұтып",
        "жүлде", "тегін сыйлық",
        "вы выиграли", "получите приз",
        "бесплатный подарок", "you won",
        "claim your prize", "free reward"
      ],
      reason: {
        kk: "Күтпеген сыйлық немесе ұтыс туралы уәде алдау тәсілі болуы мүмкін.",
        ru: "Неожиданный выигрыш или подарок может быть приманкой.",
        en: "An unexpected prize or gift may be a scam lure."
      }
    },
    {
      id: "money",
      weight: 4,
      words: [
        "ақша аудар", "ақша жібер",
        "төлем жаса", "комиссия төле",
        "переведите деньги", "оплатите комиссию",
        "предоплата", "перевод средств",
        "transfer money", "pay a fee",
        "send money", "advance payment"
      ],
      reason: {
        kk: "Ақша аударуды немесе алдын ала төлем жасауды талап етуі мүмкін.",
        ru: "Сообщение может требовать перевода денег или предоплаты.",
        en: "The message may request a money transfer or advance payment."
      }
    },
    {
      id: "card_data",
      weight: 5,
      words: [
        "карта нөмірі", "карта деректері",
        "cvv", "cvc", "пин-код",
        "номер карты", "данные карты",
        "card number", "card details",
        "security code", "pin code"
      ],
      reason: {
        kk: "Банк картасының құпия деректерін сұрау белгісі анықталды.",
        ru: "Обнаружен запрос конфиденциальных данных банковской карты.",
        en: "A request for confidential bank card details was detected."
      }
    },
    {
      id: "remote_access",
      weight: 5,
      words: [
        "удаленный доступ", "удалённый доступ",
        "установите приложение для доступа",
        "подключитесь к вашему устройству",
        "қашықтан қосылу", "қашықтан басқару",
        "anydesk", "teamviewer",
        "remote access", "screen sharing"
      ],
      reason: {
        kk: "Құрылғыға қашықтан қол жеткізу сұралып жатыр. Бұл деректерді ұрлау қаупін тудыруы мүмкін.",
        ru: "Запрашивается удалённый доступ к устройству. Это может привести к краже данных.",
        en: "Remote access is being requested, which may expose personal information."
      }
    },
    {
      id: "threat",
      weight: 3,
      words: [
        "аккаунтыңыз жойылады", "шотыңыз жабылады",
        "айыппұл салынады", "сотқа береміз",
        "аккаунт будет удален", "ваш счёт закроют",
        "штраф", "вас арестуют",
        "account will be deleted", "legal action",
        "your account will be suspended"
      ],
      reason: {
        kk: "Қорқыту немесе аккаунтты бұғаттаймыз деп қысым жасау байқалды.",
        ru: "Обнаружены угрозы или давление блокировкой аккаунта.",
        en: "Threats or pressure involving account suspension were detected."
      }
    },
    {
      id: "suspicious_link",
      weight: 2,
      words: [
        "сілтемені бас", "сілтемеге өт",
        "ссылке перейдите", "нажмите ссылку",
        "перейдите по ссылке", "click this link",
        "open this link", "verify your account"
      ],
      reason: {
        kk: "Пайдаланушыны күмәнді сілтемеге өтуге шақыру байқалды.",
        ru: "Пользователя пытаются направить по ссылке.",
        en: "The message encourages the recipient to follow a link."
      }
    }
  ];

  const labels = {
    kk: {
      high: "Жоғары қауіп деңгейі",
      medium: "Орташа қауіп деңгейі",
      low: "Төмен қауіп деңгейі",
      advice: "Сілтемелерді ашпа, ақша аударма және кодтар мен құпиясөздерді берме. Ақпаратты ұйымның ресми арнасынан тексер.",
      none: "Қолданылған ережелер бойынша белгілі қауіп индикаторлары табылмады. Бұл хабарламаның қауіпсіз екенін дәлелдемейді.",
      empty: "Талдау үшін мәтін енгіз.",
      invalid: "Мәтін тым ұзын. Қысқартып қайта енгіз."
    },
    ru: {
      high: "Высокий уровень риска",
      medium: "Средний уровень риска",
      low: "Низкий уровень риска",
      advice: "Не открывай ссылки, не переводи деньги и не сообщай коды или пароли. Проверь информацию через официальный канал организации.",
      none: "По заданным правилам известные индикаторы риска не найдены. Это не доказывает безопасность сообщения.",
      empty: "Введи текст для анализа.",
      invalid: "Текст слишком длинный. Сократи его и попробуй снова."
    },
    en: {
      high: "High risk level",
      medium: "Medium risk level",
      low: "Low risk level",
      advice: "Do not open suspicious links, transfer money, or share codes and passwords. Verify information through official channels.",
      none: "No known risk indicators were found by these rules. This does not prove the message is safe.",
      empty: "Enter text to analyze.",
      invalid: "The text is too long. Shorten it and try again."
    }
  };

  window.QALQAN_SCAN = function(text, lang = "kk") {
    const language = labels[lang] ? lang : "kk";

    if (typeof text !== "string" || !text.trim()) {
      return {
        level: "medium",
        title: labels[language].medium,
        count: 0,
        reasons: [],
        advice: labels[language].empty
      };
    }

    if (text.length > 20000) {
      return {
        level: "medium",
        title: labels[language].medium,
        count: 0,
        reasons: [],
        advice: labels[language].invalid
      };
    }

    const normalized = text
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

    const found = rules.filter(rule =>
      rule.words.some(word =>
        normalized.includes(word.toLowerCase())
      )
    );

    const score = found.reduce(
      (total, rule) => total + rule.weight, 0
    );

    let level = "low";

    if (score >= 7) {
      level = "high";
    } else if (score >= 3) {
      level = "medium";
    }

    return {
      level,
      score,
      count: found.length,
      title: labels[language][level],
      reasons: found.map(rule => rule.reason[language]),
      advice: found.length
        ? labels[language].advice
        : labels[language].none
    };
  };
})();
