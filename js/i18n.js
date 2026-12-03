/* 激战太平洋 · 多语言（中文 / 日本語 / English）
 * 语言优先级：URL ?lang= → 本地记忆 → 浏览器语言 → English
 * 内容翻译在 js/i18n/*.js（window.PW_I18N[lang]），此文件负责界面文字、日期格式，并在 app.js 运行前把译文套用到数据上。
 */
(function () {
  const LANGS = ['zh', 'ja', 'en'];
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  function detect() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return { lang: q, fromURL: true };
    const saved = store.get('pw-lang');
    if (LANGS.includes(saved)) return { lang: saved };
    for (const l of navigator.languages || [navigator.language || '']) {
      const s = String(l).toLowerCase();
      if (s.startsWith('zh')) return { lang: 'zh' };
      if (s.startsWith('ja')) return { lang: 'ja' };
      if (s.startsWith('en')) return { lang: 'en' };
    }
    return { lang: 'en' };
  }
  const { lang, fromURL } = detect();

  /* ---------- 界面文字 ---------- */
  const UI = {
    zh: {
      title: '激战太平洋 · 太平洋战争互动地图 1941—1945', desc: '拖动时间轴，逐日查看1941—1945年太平洋战争的态势演变、海战流程、战役地点与人物足迹。',
      logo: '激战太平洋', sub: 'Atlas of the Pacific War · 1941—1945',
      searchPh: '搜索人物、地点、战役……（/）', battlesBtn: '⚓ 海战', battlesBtnTitle: '美日舰队海战与战役流程',
      narrate: '🔈 解说', narrateTitle: '语音解说', layers: '图层 ▾',
      l_perimeter: '日本控制圈', l_ghost: '上一阶段控制圈（虚线）', l_events: '战事标记', l_places: '地点', l_labels: '地名与海域', l_graticule: '经纬网',
      legendTitle: '势力', legendHint: '悬停高亮 · 点击查看', k_perim: '日本控制圈', k_ghost: '上一阶段', k_ev: '近期战事', legendNote: '边界为示意性近似',
      reset: '⟲ 复位', play: '播放', pause: '暂停', prevEv: '上一事件（←）', nextEv: '下一事件（→）', speed: '播放速度', jumpDate: '跳转日期', mapAria: '太平洋战争态势地图', sheet: '展开面板',
      sunk: '沉没', hit: '受创', occupied: '日军占领区', contested: '争夺中：{0} / {1}', fighting: '激战中', legendContested: '争夺中 / 激战',
      kind_air: '空袭', kind_naval: '海战', kind_land: '陆战', kind_landing: '登陆', kind_politics: '政局',
      kp_base: '基地·要塞', kp_island: '岛屿', kp_city: '城市', kp_sea: '海域',
      battleLink: '⚓ 战役流程', back: '← 返回战局', backAll: '← 全部海战',
      battlesKicker: '美日舰队海战', battlesTitle: '海战与战役流程', battlesSpan: '{0} 场主要海战 · 点击查看逐步复盘',
      battlesIntro: '从珍珠港到冲绳，美日两国海军在太平洋上的较量决定了战争走向。每场海战按时间分为若干步骤，地图会显示双方舰队航迹（{us}为美军/盟军，{jp}为日军）、空袭方向和沉没舰船。', blue: '蓝', red: '红',
      battleKicker: '海战 · {0}', prevStep: '上一步', nextStep: '下一步', autoDemo: '▶ 自动演示', pauseDemo: '❚❚ 暂停',
      sideUS: '美军 / 盟军', sideJP: '日军', rowCmd: '指挥', rowForce: '兵力', rowLoss: '损失', flow: '战役流程', steps: '{0} 步',
      lg_us: '美军航迹', lg_jp: '日军航迹', lg_strike: '✈ 空袭/攻击', lg_sunk: '沉没', lg_hit: '受创', meaning: '意义', oob: '舰艇编成', oobNote: '✝ 为沉没/损失',
      eraKicker: '战争阶段 {0} / {1}', situation: '态势 · {0}', eraBattles: '本阶段海战', chronicle: '大事记',
      placeKicker: '地点溯源 · {0}', ctlHistory: '控制权变迁', atStart: '开战时', battleBegins: '战斗打响', surrendered: '日本投降，守军待命受降',
      happenedHere: '此地发生', nEvents: '{0} 件', noEvents: '暂无收录的大事。', battleReview: '海战复盘', visitedBy: '足迹经过',
      personKicker: '人物足迹 · {0}', tourPlay: '▶ 沿足迹播放', factionKicker: '势力', mainFigures: '主要人物', personTracks: '人物足迹',
      snapMark: '态势：{0}', fightingShort: '激战',
      t_battle: '海战', t_person: '人物', t_place: '地点', t_event: '事件', t_faction: '势力', searchHint: '人物足迹', notFound: '没有找到',
      langLabel: '语言'
    },
    ja: {
      title: '激闘太平洋 · 太平洋戦争インタラクティブ地図 1941—1945', desc: 'タイムラインをドラッグして、1941〜1945年の太平洋戦争の戦況、海戦の経過、戦場と人物の足跡を一日ごとにたどる。',
      logo: '激闘太平洋', sub: 'Atlas of the Pacific War · 1941—1945',
      searchPh: '人物・地名・戦いを検索…（/）', battlesBtn: '⚓ 海戦', battlesBtnTitle: '日米艦隊の海戦と戦闘の経過',
      narrate: '🔈 音声', narrateTitle: '音声ナレーション', layers: 'レイヤー ▾',
      l_perimeter: '日本の勢力圏', l_ghost: '前段階の勢力圏（破線）', l_events: '戦闘マーカー', l_places: '地点', l_labels: '地名・海域名', l_graticule: '経緯線',
      legendTitle: '勢力', legendHint: 'ホバーで強調・クリックで詳細', k_perim: '日本の勢力圏', k_ghost: '前段階', k_ev: '最近の戦闘', legendNote: '境界は概略です',
      reset: '⟲ リセット', play: '再生', pause: '一時停止', prevEv: '前の出来事（←）', nextEv: '次の出来事（→）', speed: '再生速度', jumpDate: '日付へ移動', mapAria: '太平洋戦争の戦況地図', sheet: 'パネルを開く',
      sunk: '沈没', hit: '損傷', occupied: '日本軍占領地', contested: '争奪中：{0} / {1}', fighting: '激戦中', legendContested: '争奪中 / 激戦',
      kind_air: '空襲', kind_naval: '海戦', kind_land: '陸戦', kind_landing: '上陸', kind_politics: '政治',
      kp_base: '基地・要塞', kp_island: '島', kp_city: '都市', kp_sea: '海域',
      battleLink: '⚓ 戦闘の経過', back: '← 戦況に戻る', backAll: '← 海戦一覧',
      battlesKicker: '日米艦隊の海戦', battlesTitle: '海戦と戦闘の経過', battlesSpan: '主要海戦 {0} 件 · クリックで段階ごとに再現',
      battlesIntro: '真珠湾から沖縄まで、太平洋での日米海軍の戦いが戦争の行方を決めた。各海戦を時刻ごとの段階に分け、地図に両軍艦隊の航跡（{us}＝米軍・連合軍、{jp}＝日本軍）、攻撃方向、沈没艦を表示する。', blue: '青', red: '赤',
      battleKicker: '海戦 · {0}', prevStep: '前の段階', nextStep: '次の段階', autoDemo: '▶ 自動再生', pauseDemo: '❚❚ 一時停止',
      sideUS: '米軍・連合軍', sideJP: '日本軍', rowCmd: '指揮官', rowForce: '兵力', rowLoss: '損害', flow: '戦闘の経過', steps: '{0} 段階',
      lg_us: '米軍の航跡', lg_jp: '日本軍の航跡', lg_strike: '✈ 空襲・攻撃', lg_sunk: '沈没', lg_hit: '損傷', meaning: '意義', oob: '参加艦艇', oobNote: '✝ は沈没・喪失',
      eraKicker: '戦争の段階 {0} / {1}', situation: '戦況 · {0}', eraBattles: 'この段階の海戦', chronicle: '主な出来事',
      placeKicker: '地点の歴史 · {0}', ctlHistory: '支配の移り変わり', atStart: '開戦時', battleBegins: '戦闘開始', surrendered: '日本降伏、守備隊は降伏受理を待つ',
      happenedHere: 'この地の出来事', nEvents: '{0} 件', noEvents: '収録された出来事はありません。', battleReview: '海戦の再現', visitedBy: '訪れた人物',
      personKicker: '人物の足跡 · {0}', tourPlay: '▶ 足跡を再生', factionKicker: '勢力', mainFigures: '主な人物', personTracks: '人物の足跡',
      snapMark: '戦況：{0}', fightingShort: '激戦',
      t_battle: '海戦', t_person: '人物', t_place: '地点', t_event: '出来事', t_faction: '勢力', searchHint: '人物の足跡', notFound: '見つかりません',
      langLabel: '言語'
    },
    en: {
      title: 'Battle for the Pacific · Interactive Atlas of the Pacific War 1941–1945', desc: 'Drag the timeline to follow the Pacific War day by day: the shifting front, step-by-step naval battles, key places and the paths of commanders.',
      logo: 'Battle for the Pacific', sub: 'Atlas of the Pacific War · 1941–1945',
      searchPh: 'Search people, places, battles… (/)', battlesBtn: '⚓ Battles', battlesBtnTitle: 'US–Japan fleet actions, step by step',
      narrate: '🔈 Narrate', narrateTitle: 'Voice narration', layers: 'Layers ▾',
      l_perimeter: 'Japanese perimeter', l_ghost: 'Previous perimeter (dashed)', l_events: 'Battle markers', l_places: 'Places', l_labels: 'Names & seas', l_graticule: 'Graticule',
      legendTitle: 'Powers', legendHint: 'hover to highlight · click for details', k_perim: 'Japanese perimeter', k_ghost: 'Previous', k_ev: 'Recent action', legendNote: 'Boundaries are approximate',
      reset: '⟲ Reset', play: 'Play', pause: 'Pause', prevEv: 'Previous event (←)', nextEv: 'Next event (→)', speed: 'Playback speed', jumpDate: 'Go to date', mapAria: 'Map of the Pacific War', sheet: 'Open panel',
      sunk: 'Sunk', hit: 'Damaged', occupied: 'Japanese-occupied', contested: 'Contested: {0} / {1}', fighting: 'Fighting', legendContested: 'Contested / fighting',
      kind_air: 'Air', kind_naval: 'Naval', kind_land: 'Land', kind_landing: 'Landing', kind_politics: 'Politics',
      kp_base: 'Base / fortress', kp_island: 'Island', kp_city: 'City', kp_sea: 'Sea area',
      battleLink: '⚓ Battle replay', back: '← Back to overview', backAll: '← All battles',
      battlesKicker: 'US–Japan fleet actions', battlesTitle: 'Naval Battles, Step by Step', battlesSpan: '{0} major battles · click to replay',
      battlesIntro: 'From Pearl Harbor to Okinawa, the clash of the American and Japanese navies decided the war. Each battle is broken into timed steps; the map shows fleet tracks ({us} for US/Allied, {jp} for Japanese), strikes and ships sunk.', blue: 'blue', red: 'red',
      battleKicker: 'Naval battle · {0}', prevStep: 'Previous step', nextStep: 'Next step', autoDemo: '▶ Play through', pauseDemo: '❚❚ Pause',
      sideUS: 'US / Allied', sideJP: 'Japanese', rowCmd: 'Command', rowForce: 'Forces', rowLoss: 'Losses', flow: 'How it unfolded', steps: '{0} steps',
      lg_us: 'US track', lg_jp: 'Japanese track', lg_strike: '✈ Air strike / attack', lg_sunk: 'Sunk', lg_hit: 'Damaged', meaning: 'Significance', oob: 'Order of battle', oobNote: '✝ sunk / lost',
      eraKicker: 'Phase {0} of {1}', situation: 'Situation · {0}', eraBattles: 'Naval battles in this phase', chronicle: 'Chronology',
      placeKicker: 'Place history · {0}', ctlHistory: 'Control over time', atStart: 'At outbreak', battleBegins: 'Fighting begins', surrendered: 'Japan surrenders; garrison awaits surrender terms',
      happenedHere: 'What happened here', nEvents: '{0}', noEvents: 'No recorded events yet.', battleReview: 'Battle replay', visitedBy: 'Visited by',
      personKicker: 'Personal path · {0}', tourPlay: '▶ Follow the path', factionKicker: 'Power', mainFigures: 'Key figures', personTracks: 'Personal paths',
      snapMark: 'Situation: {0}', fightingShort: 'Fighting',
      t_battle: 'Battle', t_person: 'Person', t_place: 'Place', t_event: 'Event', t_faction: 'Power', searchHint: 'Personal paths', notFound: 'No results',
      langLabel: 'Language'
    }
  };
  const dict = UI[lang];
  const t = (k, ...a) => {
    let s = dict[k] ?? UI.zh[k] ?? k;
    a.forEach((v, i) => { s = s.replace(`{${i}}`, v); });
    return s;
  };

  /* ---------- 日期 ---------- */
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = ({ y, m, d }) => (lang === 'en' ? `${MON[m - 1]} ${d}, ${y}` : `${y}年${m}月${d}日`);
  const fmtShort = ({ m, d }) => (lang === 'en' ? `${MON[m - 1]} ${d}` : `${m}月${d}日`);
  const fmtNum = ({ y, m, d }) => (lang === 'en' ? `${MON[m - 1]} ${d}, ${y}` : `${y}.${m}.${d}`);

  /* ---------- 国名（悬停提示） ---------- */
  const COUNTRY = {
    zh: { 'Japan':'日本','China':'中国','Russia':'苏联','Mongolia':'蒙古','Vietnam':'越南（法属印度支那）','Laos':'老挝（法属印度支那）','Cambodia':'柬埔寨（法属印度支那）','Thailand':'泰国','Myanmar':'缅甸','Malaysia':'马来亚 / 北婆罗洲','Singapore':'新加坡','Brunei':'文莱','India':'英属印度','Bangladesh':'英属印度（孟加拉）','Pakistan':'英属印度','Sri Lanka':'锡兰','Australia':'澳大利亚','New Zealand':'新西兰','Papua New Guinea':'新几内亚 / 巴布亚','Solomon Is.':'所罗门群岛','Indonesia':'荷属东印度','Philippines':'菲律宾','Guam':'关岛','United States of America':'美国','North Korea':'朝鲜（北部）','South Korea':'朝鲜（南部）','Taiwan':'台湾','Hong Kong':'香港','Palau':'帕劳','Micronesia':'加罗林群岛','Marshall Is.':'马绍尔群岛','N. Mariana Is.':'北马里亚纳群岛','Kiribati':'吉尔伯特群岛','Nauru':'瑙鲁','Timor-Leste':'葡属帝汶','New Caledonia':'新喀里多尼亚','Fiji':'斐济','Vanuatu':'新赫布里底','Samoa':'萨摩亚','Canada':'加拿大','Nepal':'尼泊尔','Bhutan':'不丹','Macao':'澳门','Tonga':'汤加','American Samoa':'美属萨摩亚' },
    ja: { 'Japan':'日本','China':'中国','Russia':'ソ連','Mongolia':'モンゴル','Vietnam':'ベトナム（仏印）','Laos':'ラオス（仏印）','Cambodia':'カンボジア（仏印）','Thailand':'タイ','Myanmar':'ビルマ','Malaysia':'マレー / 北ボルネオ','Singapore':'シンガポール','Brunei':'ブルネイ','India':'英領インド','Bangladesh':'英領インド（ベンガル）','Pakistan':'英領インド','Sri Lanka':'セイロン','Australia':'オーストラリア','New Zealand':'ニュージーランド','Papua New Guinea':'ニューギニア / パプア','Solomon Is.':'ソロモン諸島','Indonesia':'蘭領東インド','Philippines':'フィリピン','Guam':'グアム','United States of America':'アメリカ','North Korea':'朝鮮（北部）','South Korea':'朝鮮（南部）','Taiwan':'台湾','Hong Kong':'香港','Palau':'パラオ','Micronesia':'カロリン諸島','Marshall Is.':'マーシャル諸島','N. Mariana Is.':'北マリアナ諸島','Kiribati':'ギルバート諸島','Nauru':'ナウル','Timor-Leste':'ポルトガル領ティモール','New Caledonia':'ニューカレドニア','Fiji':'フィジー','Vanuatu':'ニューヘブリディーズ','Samoa':'サモア','Canada':'カナダ','Nepal':'ネパール','Bhutan':'ブータン','Macao':'マカオ','Tonga':'トンガ','American Samoa':'米領サモア' },
    en: { 'Russia':'Soviet Union','Vietnam':'Vietnam (French Indochina)','Laos':'Laos (French Indochina)','Cambodia':'Cambodia (French Indochina)','Myanmar':'Burma','Malaysia':'Malaya / North Borneo','India':'British India','Bangladesh':'British India (Bengal)','Pakistan':'British India','Sri Lanka':'Ceylon','Papua New Guinea':'New Guinea / Papua','Indonesia':'Netherlands East Indies','North Korea':'Korea (north)','South Korea':'Korea (south)','Micronesia':'Caroline Islands','Kiribati':'Gilbert Islands','Timor-Leste':'Portuguese Timor','Vanuatu':'New Hebrides','United States of America':'United States' }
  };
  const country = (n) => COUNTRY[lang][n] || n;

  /* ---------- 套用内容译文 ---------- */
  const O = (window.PW_I18N || {})[lang];
  const L = (O && O.labels) || {};
  const tr = (s) => (s && L[s]) || s;

  function apply(PW) {
    if (lang === 'zh' || !O) return;
    const pick = (a, b) => (a != null && a !== '' ? a : b);
    Object.entries(PW.FACTIONS).forEach(([k, f]) => {
      const v = O.factions?.[k] || [];
      f._zh = f.name;
      f.name = pick(v[0], lang === 'en' ? f.en : f.name);
      if (lang === 'en') f.en = '';
      f.desc = pick(v[1], f.desc); f.leaders = pick(v[2], f.leaders);
    });
    PW.ERAS.forEach((e) => { const v = O.eras?.[e.key]; if (v) { e.title = v[0]; e.summary = v[1]; } });
    PW.LEADERS.forEach((l, i) => { l.role = O.roles?.[i] || l.role; l.list.forEach((x) => { x[1] = tr(x[1]); }); });
    PW.SNAPSHOTS.forEach((s) => { const v = O.snaps?.[s.from]; if (v) { s.title = v[0]; s.overview = v[1]; } });
    Object.values(PW.OVERLAY_SHAPES).forEach((o) => { o.label = tr(o.label); });
    PW.PLACES.forEach((p) => {
      p._zh = p.zh;
      const v = O.places?.[p.id];
      if (lang === 'en') { p.zh = p.en; p.en = ''; } else if (v && v[0]) p.zh = v[0];
      if (v && v[1]) p.desc = v[1];
    });
    PW.EVENTS.forEach((e) => { const v = O.events?.[`${e.d}|${e.p}`]; if (v) { e._zh = e.t; e.t = v[0]; e.s = v[1]; } });
    PW.PERSONS.forEach((p) => {
      const v = O.persons?.[p.id];
      p._zh = p.zh;
      if (lang === 'en') { p.zh = p.en; p.en = ''; } else if (v?.n) p.zh = v.n;
      if (v?.bio) p.bio = v.bio;
      if (v?.stops) p.stops.forEach((s, i) => { if (v.stops[i]) s[2] = v.stops[i]; });
    });
    (PW.BATTLES || []).forEach((b) => {
      const v = O.battles?.[b.id];
      b._zh = b.zh;
      if (lang === 'en') { b.zh = b.en; b.en = ''; } else if (v?.n) b.zh = v.n;
      if (v) {
        ['result', 'tag', 'summary', 'meaning'].forEach((k) => { if (v[k]) b[k] = v[k]; });
        ['cmd', 'force', 'loss'].forEach((k) => { if (v[k]) b[k] = { us: v[k][0], jp: v[k][1] }; });
        if (v.oob) b.oob = v.oob;
        (v.phases || []).forEach((ph, i) => { if (b.phases[i] && ph) { b.phases[i].t = ph[0]; b.phases[i].x = ph[1]; } });
      }
      b.phases.forEach((ph) => {
        (ph.moves || []).forEach((m) => { m.n = tr(m.n); m.path.forEach((pt) => { if (pt[2]) pt[2] = tr(pt[2]); }); });
        (ph.strikes || []).forEach((s) => { s.n = tr(s.n); });
        (ph.marks || []).forEach((m) => { m.n = tr(m.n); });
      });
      (b.decor || []).forEach((d) => { d.n = tr(d.n); (d.labels || []).forEach((l) => { l[0] = tr(l[0]); }); });
    });
  }

  /* ---------- 静态页面文字 ---------- */
  function applyDOM() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.documentElement.dataset.lang = lang;
    document.title = t('title');
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = t('desc');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => { const [attr, key] = pair.split(':'); el.setAttribute(attr, t(key)); });
    });
    if (lang === 'ja') {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;600;700&family=Noto+Sans+JP:wght@400;500;700&display=swap';
      document.head.appendChild(link);
    }
    const sel = document.getElementById('lang-select');
    if (sel) {
      sel.value = lang;
      sel.addEventListener('change', () => {
        store.set('pw-lang', sel.value);
        const u = new URLSearchParams(location.search);
        u.set('lang', sel.value);
        location.search = u.toString();
      });
    }
  }

  window.I18N = { lang, fromURL, t, tr, country, fmtDate, fmtShort, fmtNum, speechLang: { zh: 'zh-CN', ja: 'ja-JP', en: 'en-US' }[lang] };
  apply(window.PW);
  applyDOM();
})();
