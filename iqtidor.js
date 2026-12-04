/* PsixoLab — Qobiliyatlarni aniqlash testlari (foydalanuvchi yuborgan metodik to'plam, 2 ta test × 80 savol):
   1) "Iqtidor xaritasi" — A. de Haan va G. Kaff metodikasi (A. I. Savenkov moslashtirishi) asosida, 10 soha × 8 savol, har soha 0–24.
   2) "Ko'p intellekt" so'rovnomasi — H. Gardner nazariyasi asosida, 8 tur × 10 savol, har tur 0–30.
   Javob shkalasi: 3 — to'liq mos, 2 — ko'pincha mos, 1 — ba'zan mos, 0 — umuman mos emas.
   Savol i (0 dan) — 1-testda i % 10 sohaga, 2-testda i % 8 turga tegishli (kalit varaqasi bo'yicha).
   Ikkala test topshirilganda yakuniy "Qobiliyatlar profili" (testlar o'rtasidagi bog'liqlik jadvali) chiqadi. */
(function () {
  const L = (uz, ru) => (lang === 'ru' ? ru : uz);
  const $ = id => document.getElementById(id);
  const IT = window.IQ_ITEMS;

  const A = [ // 1-test sohalari: [kalit, uz, ru, rang, yuqori ball ma'nosi uz/ru, rivojlantirish uz/ru, kasblar uz/ru]
    ['int', 'Intellektual', 'Интеллектуальная', '#5B47E0',
      "Tez fikrlaysiz, ma'lumotni tahlil qilib, mustaqil xulosa chiqarasiz.", 'Вы быстро мыслите, анализируете информацию и делаете самостоятельные выводы.',
      "Mantiqiy boshqotirmalar, shaxmat, fan olimpiadalari, loyiha ishlari.", 'Логические головоломки, шахматы, предметные олимпиады, проектная работа.',
      'Olim, tahlilchi, muhandis, shifokor, huquqshunos', 'Учёный, аналитик, инженер, врач, юрист'],
    ['ijo', 'Ijodiy (kreativ)', 'Творческая (креативная)', '#E0466B',
      "Nostandart fikrlaysiz, yangi g'oya va yechimlarni oson topasiz.", 'Вы мыслите нестандартно и легко находите новые идеи и решения.',
      "Ijodiy tanlovlar, ixtirochilik to'garaklari, \"aqliy hujum\" mashqlari.", 'Творческие конкурсы, кружки изобретательства, упражнения «мозговой штурм».',
      'Dizayner, ixtirochi, reklama mutaxassisi, tadbirkor', 'Дизайнер, изобретатель, специалист по рекламе, предприниматель'],
    ['aka', "Akademik (o'qish)", 'Академическая (учебная)', '#2F6FD6',
      "Bilimni tizimli o'zlashtirasiz, o'qish jarayoni sizga yoqadi.", 'Вы системно усваиваете знания, вам нравится сам процесс учёбы.',
      "Sevimli fanni chuqurlashtirish, fan to'garaklari, mustaqil o'qish rejasi.", 'Углублённое изучение любимого предмета, предметные кружки, план самостоятельного чтения.',
      "O'qituvchi, tadqiqotchi, tarjimon, iqtisodchi", 'Учитель, исследователь, переводчик, экономист'],
    ['bad', 'Badiiy-tasviriy', 'Художественно-изобразительная', '#D98E04',
      "Rang, shakl va go'zallikni nozik his qilasiz.", 'Вы тонко чувствуете цвет, форму и красоту.',
      "Tasviriy san'at to'garagi, muzeylarga borish, eskiz daftari yuritish.", 'Кружок изобразительного искусства, посещение музеев, скетчбук.',
      "Rassom, dizayner, me'mor, fotograf, kosmetolog", 'Художник, дизайнер, архитектор, фотограф, косметолог'],
    ['mus', 'Musiqiy', 'Музыкальная', '#9B51E0',
      "Eshitish qobiliyatingiz va ritm hissingiz yaxshi rivojlangan.", 'У вас хорошо развиты слух и чувство ритма.',
      "Musiqa maktabi, xor, cholg'u o'rganish, musiqiy tanlovlar.", 'Музыкальная школа, хор, обучение игре на инструменте, музыкальные конкурсы.',
      "Musiqachi, bastakor, ovoz rejissyori, musiqa o'qituvchisi", 'Музыкант, композитор, звукорежиссёр, учитель музыки'],
    ['ada', 'Adabiy', 'Литературная', '#0E8C9E',
      "So'zni his qilasiz, fikrni yozma va og'zaki chiroyli ifodalaysiz.", 'Вы чувствуете слово и красиво выражаете мысли устно и письменно.',
      "Adabiy to'garak, maktab gazetasi, blog yuritish, insho tanlovlari.", 'Литературный кружок, школьная газета, ведение блога, конкурсы сочинений.',
      'Yozuvchi, jurnalist, muharrir, ssenariynavis, filolog', 'Писатель, журналист, редактор, сценарист, филолог'],
    ['art', 'Artistlik (sahna)', 'Артистическая (сценическая)', '#F06A3B',
      "Ifodali, emotsional, tomoshabin bilan oson aloqa o'rnatasiz.", 'Вы выразительны, эмоциональны, легко устанавливаете контакт со зрителем.',
      "Teatr to'garagi, notiqlik mashg'ulotlari, maktab tadbirlarida boshlovchilik.", 'Театральный кружок, занятия ораторским искусством, роль ведущего на мероприятиях.',
      'Aktyor, boshlovchi, rejissyor, notiq, bloger', 'Актёр, ведущий, режиссёр, оратор, блогер'],
    ['tex', 'Texnik', 'Техническая', '#4A5A73',
      "Texnik tafakkuringiz, qo'l mahoratingiz va konstruktorlik qobiliyatingiz kuchli.", 'У вас сильны техническое мышление, ловкость рук и конструкторские способности.',
      "Robototexnika, dasturlash kurslari, texnik ijodkorlik to'garaklari.", 'Робототехника, курсы программирования, кружки технического творчества.',
      'Muhandis, dasturchi, mexanik, elektronchi, IT mutaxassisi', 'Инженер, программист, механик, электронщик, IT-специалист'],
    ['yet', 'Yetakchilik (ijtimoiy)', 'Лидерская (социальная)', '#1F9D7A',
      "Odamlarni birlashtira olasiz, mas'uliyatdan qochmaysiz.", 'Вы умеете объединять людей и не уклоняетесь от ответственности.',
      "Maktab parlamenti, ko'ngillilik, tadbirlar tashkil qilish, debat klubi.", 'Школьный парламент, волонтёрство, организация мероприятий, дебатный клуб.',
      'Rahbar, menejer, psixolog, siyosatchi, tadbirkor', 'Руководитель, менеджер, психолог, политик, предприниматель'],
    ['spo', 'Sport (harakat)', 'Спортивная (двигательная)', '#C2410C',
      "Jismoniy chidamlilik, chaqqonlik va g'alabaga intilish yuqori.", 'У вас высокие выносливость, ловкость и стремление к победе.',
      "Sport seksiyasi, kundalik mashq rejimi, jamoaviy sport turlari.", 'Спортивная секция, ежедневный режим тренировок, командные виды спорта.',
      "Sportchi, murabbiy, jismoniy tarbiya o'qituvchisi, qutqaruvchi", 'Спортсмен, тренер, учитель физкультуры, спасатель']
  ];
  const B = [ // 2-test intellekt turlari: [kalit, uz, ru, rang, ma'nosi, qanday o'qish qulay, kasblar]
    ['lin', "Lingvistik (so'z)", 'Лингвистический (словесный)', '#0E8C9E',
      "So'z, til va nutq orqali fikrlaysiz.", 'Вы мыслите через слова, язык и речь.',
      "O'qish, yozish, gapirib berish, munozara orqali.", 'Через чтение, письмо, пересказ, дискуссию.',
      "Jurnalist, yozuvchi, tarjimon, o'qituvchi, huquqshunos", 'Журналист, писатель, переводчик, учитель, юрист'],
    ['mat', 'Mantiqiy-matematik', 'Логико-математический', '#5B47E0',
      "Mantiq, son va qonuniyatlar orqali fikrlaysiz.", 'Вы мыслите через логику, числа и закономерности.',
      "Masalalar, tajribalar, sxema va jadvallar orqali.", 'Через задачи, опыты, схемы и таблицы.',
      'Dasturchi, muhandis, iqtisodchi, buxgalter, olim', 'Программист, инженер, экономист, бухгалтер, учёный'],
    ['faz', "Fazoviy (ko'rish)", 'Пространственный (визуальный)', '#D98E04',
      "Tasvir, rang va shakllar orqali fikrlaysiz.", 'Вы мыслите образами, цветом и формами.',
      "Rasm, sxema, video, aqliy xaritalar orqali.", 'Через рисунки, схемы, видео, интеллект-карты.',
      "Me'mor, dizayner, rassom, uchuvchi, operator", 'Архитектор, дизайнер, художник, пилот, оператор'],
    ['mus', 'Musiqiy', 'Музыкальный', '#9B51E0',
      "Ohang, ritm va tovushlar orqali his qilasiz va eslab qolasiz.", 'Вы чувствуете и запоминаете через мелодию, ритм и звуки.',
      "Qo'shiq, ritm, fon musiqasi orqali.", 'Через песни, ритм, фоновую музыку.',
      'Musiqachi, bastakor, ovoz muhandisi, dirijyor', 'Музыкант, композитор, звукоинженер, дирижёр'],
    ['tan', 'Tana-harakat', 'Телесно-кинестетический', '#C2410C',
      "Tana harakati va qo'l mahorati orqali o'rganasiz.", 'Вы учитесь через движение тела и работу руками.',
      "Amaliy mashg'ulot, rolli o'yin, tajriba orqali.", 'Через практические занятия, ролевые игры, опыт.',
      'Sportchi, jarroh, raqqos, aktyor, hunarmand, quruvchi', 'Спортсмен, хирург, танцор, актёр, ремесленник, строитель'],
    ['sha', 'Shaxslararo', 'Межличностный', '#1F9D7A',
      "Odamlarni tushunasiz, muloqotda kuchlisiz.", 'Вы понимаете людей и сильны в общении.',
      "Guruhda ishlash, muhokama, boshqalarga o'rgatish orqali.", 'Через работу в группе, обсуждение, обучение других.',
      "Psixolog, o'qituvchi, menejer, shifokor, diplomat", 'Психолог, учитель, менеджер, врач, дипломат'],
    ['ich', "Ichki (o'zini anglash)", 'Внутриличностный (самопознание)', '#2F6FD6',
      "O'zingizni yaxshi anglaysiz, mustaqil va maqsadlisiz.", 'Вы хорошо понимаете себя, самостоятельны и целеустремлённы.',
      "Mustaqil ish, kundalik, o'z maqsadini qo'yish orqali.", 'Через самостоятельную работу, дневник, постановку собственных целей.',
      'Tadqiqotchi, faylasuf, yozuvchi, tadbirkor, psixolog', 'Исследователь, философ, писатель, предприниматель, психолог'],
    ['tab', 'Tabiiy', 'Натуралистический', '#3F8F3A',
      "Tabiatni kuzatasiz, tirik olamni yaxshi tushunasiz.", 'Вы наблюдаете природу и хорошо понимаете живой мир.',
      "Kuzatish, tasniflash, tabiatdagi tajribalar orqali.", 'Через наблюдение, классификацию, опыты на природе.',
      'Biolog, ekolog, veterinar, agronom, geolog', 'Биолог, эколог, ветеринар, агроном, геолог']
  ];
  // Testlar o'rtasidagi bog'liqlik (metodik to'plamdagi jadval)
  const LINK = [
    [['int', 'aka'], ['mat', 'lin'], "Ilm-fan, ta'lim", 'Наука, образование'],
    [['ijo', 'bad'], ['faz'], "San'at, dizayn", 'Искусство, дизайн'],
    [['mus'], ['mus'], "Musiqa san'ati", 'Музыкальное искусство'],
    [['ada'], ['lin'], 'Adabiyot, jurnalistika', 'Литература, журналистика'],
    [['art'], ['tan', 'sha'], 'Sahna, media', 'Сцена, медиа'],
    [['tex'], ['mat', 'faz'], 'Texnika, IT', 'Техника, IT'],
    [['yet'], ['sha', 'ich'], 'Boshqaruv, ijtimoiy soha', 'Управление, социальная сфера'],
    [['spo'], ['tan'], 'Sport, faol kasblar', 'Спорт, активные профессии']
  ];

  const CFG = {
    iqtidor: { D: A, per: 8, max: 24, items: IT.iqtidor,
      name: { uz: 'Iqtidor xaritasi (10 soha)', ru: 'Карта одарённости (10 сфер)' },
      desc: { uz: "80 ta fikr orqali 10 ta iqtidor sohasini aniqlaydi: intellektual, ijodiy, akademik, badiiy, musiqiy, adabiy, artistlik, texnik, yetakchilik va sport.", ru: '80 утверждений определяют 10 сфер одарённости: интеллектуальную, творческую, академическую, художественную, музыкальную, литературную, артистическую, техническую, лидерскую и спортивную.' },
      basis: { uz: 'A. de Haan va G. Kaff metodikasi (A. I. Savenkov moslashtirishi) asosida', ru: 'На основе методики А. де Хаана и Г. Каффа (адаптация А. И. Савенкова)' },
      lv: s => s >= 19 ? 2 : s >= 12 ? 1 : 0,
      LV: () => [[L('Past', 'Низкий'), L("Hozircha kam namoyon bo'lgan soha. Bu \"qobiliyat yo'q\" degani emas: ehtimol, bu sohani hali sinab ko'rmagansiz.", 'Пока мало проявленная сфера. Это не значит «способностей нет»: возможно, вы её ещё не пробовали.')],
        [L("O'rtacha", 'Средний'), L('Qobiliyat bor, mashq va qiziqish bilan yuqori darajaga chiqishi mumkin.', 'Способности есть; при упражнениях и интересе могут выйти на высокий уровень.')],
        [L('Yuqori', 'Высокий'), L("Bu sohada aniq iqtidor belgilari bor. Uni maxsus to'garak va mashg'ulotlar orqali rivojlantirish tavsiya etiladi.", 'В этой сфере есть явные признаки одарённости. Рекомендуется развивать её в кружках и на специальных занятиях.')]] },
    gardner: { D: B, per: 10, max: 30, items: IT.gardner,
      name: { uz: "Ko'p intellekt so'rovnomasi (H. Gardner)", ru: 'Опросник множественного интеллекта (Г. Гарднер)' },
      desc: { uz: "Gardner nazariyasiga ko'ra har bir odamda 8 xil intellekt bor. 80 ta fikr orqali qaysi intellektlaringiz yetakchi ekani va qanday o'qish sizga qulayligi aniqlanadi.", ru: 'По теории Гарднера у каждого человека 8 видов интеллекта. 80 утверждений покажут, какие из них ведущие и как вам удобнее учиться.' },
      basis: { uz: "H. Gardnerning ko'p intellekt nazariyasi asosida", ru: 'На основе теории множественного интеллекта Г. Гарднера' },
      lv: s => s >= 24 ? 2 : s >= 15 ? 1 : 0,
      LV: () => [[L('Rivojlantirish kerak', 'Требует развития'), L("Bu sohada kichik, muntazam mashqlar bilan sezilarli o'sish mumkin.", 'Небольшие регулярные упражнения дадут здесь заметный рост.')],
        [L('Rivojlangan', 'Развит'), L("Yaxshi rivojlangan, yetakchi intellektlarni qo'llab-quvvatlaydi.", 'Хорошо развит и поддерживает ведущие виды интеллекта.')],
        [L('Yetakchi', 'Ведущий'), L("Bu intellekt sizning eng kuchli tomoningiz. O'qish va kasb tanlashda unga tayaning.", 'Это ваша самая сильная сторона. Опирайтесь на неё в учёбе и выборе профессии.')]] }
  };
  const OPTS = () => [[3, L("To'liq mos", 'Полностью')], [2, L("Ko'pincha", 'Часто')], [1, L('Ba\'zan', 'Иногда')], [0, L('Mos emas', 'Не про меня')]];
  const nmD = d => (lang === 'ru' ? d[2] : d[1]);

  Object.keys(CFG).forEach(id => {
    const c = CFG[id];
    TESTS[id] = { name: c.name, desc: c.desc, instr: { uz: '', ru: '' }, minutes: 20,
      items: { uz: c.items.map(x => x[0]), ru: c.items.map(x => x[1]) },
      options: { uz: ['3', '2', '1', '0'], ru: ['3', '2', '1', '0'] }, bands: [], reverse: [], source: c.basis.uz };
  });

  function viewQ(id) {
    const c = CFG[id];
    app.innerHTML = `
      <a href="#tests">← ${t('back')}</a>
      <h1>${esc(c.name[lang])}</h1>
      <p><strong>${t('instructionPrefix')}</strong> ${esc(id === 'iqtidor'
        ? L("Quyida qiziqishlaringiz va qobiliyatlaringiz haqida 80 ta fikr berilgan. Har bir fikr sizga qanchalik mos kelishini belgilang. To'g'ri yoki noto'g'ri javob yo'q. Uzoq o'ylamang, birinchi kelgan javobni belgilang.", 'Ниже 80 утверждений о ваших интересах и способностях. Отметьте, насколько каждое подходит вам. Правильных и неправильных ответов нет. Не раздумывайте долго, отмечайте первый пришедший ответ.')
        : L("Har bir fikrni o'qing va u sizga qanchalik mos kelishini belgilang. To'g'ri yoki noto'g'ri javob yo'q. Uzoq o'ylamang, birinchi kelgan javobni belgilang.", 'Прочитайте каждое утверждение и отметьте, насколько оно вам подходит. Правильных и неправильных ответов нет. Не раздумывайте долго.'))}</p>
      <div class="card iq-scale"><b>3</b> — ${L("to'liq mos keladi, bu men haqimda", 'полностью подходит, это про меня')}; <b>2</b> — ${L("ko'pincha mos keladi", 'чаще подходит')}; <b>1</b> — ${L('ba\'zan, kam mos keladi', 'иногда, мало подходит')}; <b>0</b> — ${L('umuman mos kelmaydi', 'совсем не подходит')}</div>
      <div class="progress iq-prog"><div id="prog" style="width:0%"></div></div>
      <form id="iqform">
        ${c.items.map((it, i) => `<div class="question" data-i="${i}"><p>${i + 1}. ${esc(lang === 'ru' ? it[1] : it[0])}</p>
          <div class="options iq-opts">${OPTS().map(([v, l]) => `<label><input type="radio" name="q${i}" value="${v}"><b>${v}</b> ${esc(l)}</label>`).join('')}</div></div>`).join('')}
        <p id="iqerr" class="notice danger" hidden>${esc(t('answerAll'))}</p>
        <button class="btn" type="submit">${t('submit')}</button>
      </form>
      <p class="meta">${esc(c.basis[lang])}. ${esc(L("Savollar trening va to'garak mashg'ulotlari uchun o'zbek tiliga moslashtirib tuzilgan, asl metodikaning rasmiy tarjimasi emas.", 'Вопросы составлены на узбекском языке для тренингов и кружков и не являются официальным переводом оригинальной методики.'))}</p>`;
    const form = $('iqform'), t0 = Date.now();
    form.addEventListener('change', e => {
      const n = c.items.filter((_, i) => form.querySelector(`input[name=q${i}]:checked`)).length;
      $('prog').style.width = (n / c.items.length * 100) + '%';
      const q = e.target.closest('.question'); if (q) q.classList.remove('miss');
    });
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const ans = c.items.map((_, i) => { const x = form.querySelector(`input[name=q${i}]:checked`); return x ? +x.value : null; });
      const miss = ans.map((a, i) => a === null ? i : -1).filter(i => i >= 0);
      if (miss.length) { $('iqerr').hidden = false; miss.forEach(i => form.querySelector(`.question[data-i="${i}"]`).classList.add('miss')); form.querySelector(`.question[data-i="${miss[0]}"]`).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      const s = {}; c.D.forEach(d => s[d[0]] = 0);
      ans.forEach((a, i) => { s[c.D[i % c.D.length][0]] += a; });
      const sec = Math.round((Date.now() - t0) / 1000);
      const cnt = [0, 1, 2, 3].map(v => ans.filter(a => a === v).length);
      const flags = []; if (Math.max(...cnt) >= ans.length * 0.85) flags.push('flat'); if (sec < 150) flags.push('fast');
      const vals = Object.values(s), score = vals.reduce((a, b) => a + b, 0);
      saveResult({ type: 'test', id, s, score, max: c.max * c.D.length, valid: flags.length ? 0 : 1, flags: flags.join(','), time: sec, a: ans.join('') });
      showQ(id, s, flags);
    });
  }

  const latest = id => { const r = loadResults().filter(x => x.type === 'test' && x.id === id && x.s); return r.length ? r[r.length - 1] : null; };

  function profileHTML() {
    const r1 = latest('iqtidor'), r2 = latest('gardner');
    if (!r1 || !r2) {
      const other = !r1 ? 'iqtidor' : 'gardner';
      return `<div class="card iq-next"><h2>${L('Yakuniy qobiliyatlar profili', 'Итоговый профиль способностей')}</h2><p>${esc(L("Ikkala test natijasini solishtirish qobiliyatlar profilini to'liqroq ochadi: bir-birini tasdiqlagan sohalar eng ishonchli kuchli tomonlaringizdir.", 'Сравнение результатов двух тестов полнее раскрывает профиль способностей: сферы, подтверждённые обоими тестами, — ваши самые надёжные сильные стороны.'))}</p><a class="btn" href="#test/${other}">${esc(TESTS[other].name[lang])}</a></div>`;
    }
    const pA = k => r1.s[k] / 24 * 100, pB = k => r2.s[k] / 30 * 100;
    const nA = k => nmD(A.find(d => d[0] === k)), nB = k => nmD(B.find(d => d[0] === k));
    const rows = LINK.map(([a, b, uz, ru]) => {
      const ma = Math.max(...a.map(pA)), mb = Math.max(...b.map(pB));
      return { a, b, dir: L(uz, ru), p: Math.round((ma + mb) / 2), ok: ma >= 70 && mb >= 70, ma, mb };
    }).sort((x, y) => y.p - x.p);
    const conf = rows.filter(r => r.ok);
    return `<div class="card iq-prof"><h2>${L('Yakuniy qobiliyatlar profili', 'Итоговый профиль способностей')}</h2>
      <p class="meta">${esc(L("Ikkala test natijasi umumiy yo'nalishlar bo'yicha birlashtirildi (har yo'nalishda ikkala testdagi mos soha va intellektning eng yuqori foizlari o'rtachasi).", 'Результаты двух тестов объединены по общим направлениям (среднее наибольших процентов соответствующих сфер и видов интеллекта).'))}</p>
      <div class="iq-bars">${rows.map((r, i) => `<div class="iq-row"><span>${esc(r.dir)}${r.ok ? ' <em class="iq-ok">✓ ' + L('tasdiqlangan', 'подтверждено') + '</em>' : ''}</span>
        <div class="iq-bar"><i style="width:${Math.max(2, r.p)}%;background:${i < 2 ? '#1F9D7A' : '#9C93D8'}"></i></div><b>${r.p}%</b>
        <small>${r.a.map(k => esc(nA(k))).join(', ')} ${Math.round(r.ma)}% · ${r.b.map(k => esc(nB(k))).join(', ')} ${Math.round(r.mb)}%</small></div>`).join('')}</div>
      <p>${conf.length
        ? esc(L(`Ikkala testda bir-birini tasdiqlagan yo'nalish${conf.length > 1 ? 'lar' : ''}: ${conf.map(r => r.dir).join('; ')}. Bular sizning eng ishonchli kuchli tomonlaringiz — kasb va to'garak tanlashda ularga tayaning.`, `Направления, подтверждённые обоими тестами: ${conf.map(r => r.dir).join('; ')}. Это ваши самые надёжные сильные стороны — опирайтесь на них при выборе профессии и кружков.`))
        : esc(L(`Eng yuqori umumiy yo'nalish: ${rows[0].dir} (${rows[0].p}%). Ikkala testda ham yuqori (70% dan ortiq) bo'lgan yo'nalish hozircha yo'q — qiziqishlaringiz hali shakllanmoqda yoki keng. Turli to'garaklarni sinab ko'ring.`, `Наиболее выраженное направление: ${rows[0].dir} (${rows[0].p}%). Направления, высокого (более 70%) в обоих тестах, пока нет — интересы ещё формируются или широки. Попробуйте разные кружки.`))}</p>
      <div class="iq-plan"><h3>${L("O'zingiz uchun reja", 'План для себя')}</h3><ul>
        <li>${L('Menga mos kasblar', 'Подходящие мне профессии')}: <i>${esc((d => lang === 'ru' ? d[9] : d[8])(A.find(d => d[0] === rows[0].a[0])))}</i></li>
        <li>${L("Rivojlantirmoqchi bo'lgan 1 ta qobiliyatim", 'Одна способность, которую хочу развить')}: ______</li>
        <li>${L('Bir oy ichida qiladigan birinchi qadamim', 'Мой первый шаг в течение месяца')}: ______</li></ul></div></div>`;
  }

  function showQ(id, s, flags) {
    const c = CFG[id], LV = c.LV();
    const order = c.D.slice().sort((x, y) => s[y[0]] - s[x[0]]);
    const top = order.slice(0, 3);
    const spread = s[order[0][0]] - s[order[order.length - 1][0]];
    const warn = flags.length ? `<div class="notice warn">${flags.map(f => ({
      flat: L("Deyarli barcha savollarga bir xil javob berilgan — natija ishonchsiz bo'lishi mumkin.", 'Почти на все вопросы дан одинаковый ответ — результат может быть недостоверным.'),
      fast: L("So'rovnoma juda tez to'ldirildi.", 'Опросник заполнен слишком быстро.')
    }[f])).join(' ')} ${L("Shoshilmasdan qayta topshirib ko'ring.", 'Попробуйте пройти ещё раз, не торопясь.')}</div>` : '';
    app.innerHTML = `
      <h1>${esc(c.name[lang])}</h1>
      ${warn}
      <div class="card">
        <div class="iq-bars">${order.map((d, i) => { const v = s[d[0]], l = c.lv(v); return `
          <div class="iq-row"><span>${esc(nmD(d))}</span>
            <div class="iq-bar"><i style="width:${Math.max(2, v / c.max * 100)}%;background:${i < 3 ? d[3] : '#C9C2EE'}"></i></div>
            <b>${v}<small>/${c.max}</small></b><em class="lv${l}">${esc(LV[l][0])}</em></div>`; }).join('')}</div>
        <p class="meta">${esc(id === 'iqtidor' ? L("Daraja: 19–24 yuqori, 12–18 o'rtacha, 0–11 past.", 'Уровень: 19–24 высокий, 12–18 средний, 0–11 низкий.') : L("Daraja: 24–30 yetakchi, 15–23 rivojlangan, 0–14 rivojlantirish kerak.", 'Уровень: 24–30 ведущий, 15–23 развит, 0–14 требует развития.'))}</p>
      </div>
      <div class="conclusion">
        <h2>${L('Xulosa', 'Заключение')}</h2>
        <p>${spread <= 4
          ? esc(L("Barcha sohalar bo'yicha ballaringiz bir-biriga yaqin — bu har tomonlama rivojlangan, qiziqishlari keng shaxsdan dalolat beradi.", 'Баллы по всем сферам близки — это говорит о разносторонне развитой личности с широкими интересами.'))
          : esc(L(`Eng yuqori ball to'plangan sohalar — ${top.map(nmD).join(', ')} — sizning yetakchi ${id === 'iqtidor' ? 'iqtidor yo\'nalishingizni' : 'intellekt turlaringizni'} ko'rsatadi.`, `Сферы с наибольшими баллами — ${top.map(nmD).join(', ')} — показывают ваше ведущее ${id === 'iqtidor' ? 'направление одарённости' : 'сочетание видов интеллекта'}.`))}</p>
        ${top.map(d => `<div class="trait"><h3 style="color:${d[3]}">${esc(nmD(d))} — ${s[d[0]]}/${c.max} (${esc(LV[c.lv(s[d[0]])][0].toLowerCase())})</h3>
          <p>${esc(L(d[4], d[5]))}</p>
          <p><strong>${id === 'iqtidor' ? L("Rivojlantirish yo'llari", 'Пути развития') : L("Qanday o'qish qulay", 'Как удобнее учиться')}:</strong> ${esc(L(d[6], d[7]))}</p>
          <p><strong>${L('Mos kasblar', 'Подходящие профессии')}:</strong> ${esc(L(d[8], d[9]))}</p></div>`).join('')}
        ${(() => { const low = order.filter(d => c.lv(s[d[0]]) === 0); return low.length ? `<p><strong>${L('Hozircha kam namoyon bo\'lgan', 'Пока мало проявлены')}:</strong> ${low.map(nmD).map(esc).join(', ')}. ${esc(LV[0][1])}</p>` : ''; })()}
        <p class="meta">${esc(L("Natijalarni \"yaxshi\" yoki \"yomon\" deb baholamang: har bir profil o'ziga xos. Bu o'z-o'zini baholash testi bo'lib, o'zingiz haqingizdagi tasavvuringizni ko'rsatadi; o'smirlarda qiziqish va qobiliyatlar tez o'zgaradi, testni 6–12 oydan keyin qayta topshirish foydali. Natija rasmiy psixodiagnostik xulosa o'rnini bosmaydi.", 'Не оценивайте результаты как «хорошие» или «плохие»: каждый профиль своеобразен. Это тест самооценки, он отражает ваше представление о себе; у подростков интересы и способности быстро меняются, полезно повторить тест через 6–12 месяцев. Результат не заменяет официального психодиагностического заключения.'))}</p>
      </div>
      ${profileHTML()}
      <div class="row-actions"><a class="btn" href="#test/${id}" onclick="setTimeout(route,0)">${t('retake')}</a><button class="btn secondary" onclick="window.print()">${L('Chop etish / PDF', 'Печать / PDF')}</button><a class="btn secondary" href="#results">${t('toResults')}</a></div>`;
    window.scrollTo(0, 0);
  }

  window.PL_IQ = { A, B, CFG, nmD };

  const _desc = describe;
  describe = function (r) {
    if (r.type === 'test' && CFG[r.id] && r.s) {
      const c = CFG[r.id], top = c.D.slice().sort((x, y) => r.s[y[0]] - r.s[x[0]]).slice(0, 3);
      return { name: c.name[lang], result: top.map(d => `${nmD(d)} ${r.s[d[0]]}`).join(', '), note: L(`maks. ${c.max}`, `макс. ${c.max}`) + (r.valid ? '' : ' · ' + L('ishonchliligi past', 'низкая достоверность')) };
    }
    return _desc(r);
  };

  const css = document.createElement('style');
  css.textContent = `
  .card.iq-scale{display:block;font-size:.95rem;line-height:1.7}
  .iq-prog{position:sticky;top:0;z-index:5}
  .iq-opts{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem}
  .iq-opts label{justify-content:center;text-align:center;font-size:.9rem}.iq-opts label b{margin-right:.3rem}
  .question.miss{outline:2px solid #FF6F91;outline-offset:4px;border-radius:12px}
  .iq-bars{display:flex;flex-direction:column;gap:.65rem;margin-bottom:.8rem}
  .iq-row{display:grid;grid-template-columns:210px 1fr 64px 150px;gap:.8rem;align-items:center}
  .iq-row>span{font-weight:700;color:var(--text)}.iq-row b{font:800 1.1rem var(--display);color:var(--text)}.iq-row b small{font-weight:600;font-size:.75rem;color:var(--muted)}
  .iq-row em{font-style:normal;font-size:.82rem;font-weight:700;padding:.15rem .55rem;border-radius:999px;justify-self:start}
  .iq-row em.lv2{background:#DDF5EC;color:#137A5C}.iq-row em.lv1{background:#EEEAFB;color:#4B3EB8}.iq-row em.lv0{background:#F4F1F8;color:#7A7596}
  .iq-row em.iq-ok{background:#DDF5EC;color:#137A5C;margin-left:.3rem;font-size:.75rem}
  .iq-prof .iq-row{grid-template-columns:260px 1fr 56px}.iq-prof .iq-row small{grid-column:1/4;margin-top:-.45rem;color:var(--muted);font-size:.8rem}
  .iq-bar{height:16px;border-radius:8px;background:#EEEAFB;overflow:hidden}.iq-bar i{display:block;height:100%;border-radius:8px}
  .iq-prof,.iq-next{margin:1.2rem 0}.iq-plan{border-top:1px solid #EEEAFB;margin-top:1rem;padding-top:.6rem}
  @media (max-width:700px){.iq-opts{grid-template-columns:repeat(2,1fr)}.iq-row,.iq-prof .iq-row{grid-template-columns:1fr 56px}.iq-row .iq-bar{grid-column:1/3;grid-row:2}.iq-row em:not(.iq-ok){grid-column:1/3}.iq-prof .iq-row small{grid-column:1/3}}`;
  document.head.appendChild(css);

  const _route = route;
  window.removeEventListener('hashchange', _route);
  route = function () {
    _route();
    const [pg, arg] = (location.hash || '#home').slice(1).split('/');
    if (pg === 'test' && CFG[arg]) { viewQ(arg); window.scrollTo(0, 0); }
  };
  window.addEventListener('hashchange', route);
  route();
})();
