/* 激战太平洋 · 交互地图 */
(function () {
  const PW = window.PW;
  const I18N = window.I18N;
  const t = I18N.t, tr = I18N.tr, LANG = I18N.lang;
  const sub = (...a) => a.filter(Boolean).join(' · ');
  const { FACTIONS, ERAS, LEADERS, OVERLAY_SHAPES, PERIMETERS, SNAPSHOTS, PLACES, EVENTS, PERSONS } = PW;

  /* ---------- 日期工具 ---------- */
  const toDay = (s) => { const [y, m, d] = s.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };
  const fromDay = (n) => { const dt = new Date(n * 864e5); return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() }; };
  const iso = (n) => { const { y, m, d } = fromDay(n); return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`; };
  const zhDate = (n) => I18N.fmtDate(fromDay(n));
  const zhShort = (n) => I18N.fmtShort(fromDay(n));
  const numDate = (n) => I18N.fmtNum(fromDay(n));
  const SEP = LANG === 'en' ? ', ' : '，', STOP = LANG === 'en' ? '. ' : '。';
  const START = toDay(PW.START), END = toDay(PW.END), SURRENDER = toDay('1945-08-15');
  const clampDay = (n) => Math.max(START, Math.min(END, Math.round(n)));

  /* ---------- 预处理数据 ---------- */
  const placeById = new Map(PLACES.map((p) => [p.id, p]));
  PLACES.forEach((p) => { p.ctlDays = p.ctl.map(([d, f]) => [toDay(d), f]); });
  EVENTS.forEach((e, i) => { e.id = 'ev' + i; e.day = toDay(e.d); e.place = e.p ? placeById.get(e.p) : null; });
  EVENTS.sort((a, b) => a.day - b.day);
  ERAS.forEach((e) => { e.fromDay = toDay(e.from); e.toDay = toDay(e.to); });
  PERSONS.forEach((p) => { p.stopsX = p.stops.map(([d, pid, text]) => ({ day: toDay(d), place: placeById.get(pid), text })); });
  const eventDays = [...new Set(EVENTS.map((e) => e.day))].sort((a, b) => a - b);
  const lonNorm = (x) => (x > 180 ? x - 360 : x);

  /* 海战 */
  const BATTLES = (PW.BATTLES || []).sort((a, b) => a.from.localeCompare(b.from));
  const BCOL = { us: '#1f5fa8', jp: '#c0392b' };
  const battleByEvent = new Map();
  BATTLES.forEach((b) => {
    b.fromDay = toDay(b.from); b.toDay = toDay(b.to);
    b.phases.forEach((ph) => { ph.day = toDay(ph.d); });
    EVENTS.forEach((e) => { if (e.p === b.place && e.day >= b.fromDay && e.day <= b.toDay + 1 && !battleByEvent.has(e.id)) battleByEvent.set(e.id, b); });
  });
  const battleLink = (b) => `<button class="bt-link" data-battle="${b.id}">${t('battleLink')}</button>`;
  const HOME = new Set(['tokyo', 'hiroshima', 'nagasaki', 'hashira', 'hitokappu', 'toyohara', 'shumshu', 'atsugi', 'changchun', 'seoul', 'taipei', 'nanjing', 'shanghai']);

  // 累积快照状态
  const snaps = [];
  {
    let countries = { ...PW.BASE_COUNTRIES }, overlays = { ...PW.BASE_OVERLAYS };
    SNAPSHOTS.forEach((s) => {
      countries = { ...countries, ...(s.countries || {}) };
      overlays = { ...overlays };
      Object.entries(s.overlays || {}).forEach(([k, v]) => { if (v === null) delete overlays[k]; else overlays[k] = v; });
      snaps.push({ ...s, day: toDay(s.from), countries, overlays });
    });
  }
  const snapIndexAt = (day) => { let i = 0; snaps.forEach((s, j) => { if (s.day <= day) i = j; }); return i; };
  const eraAt = (day) => ERAS.find((e) => day >= e.fromDay && day <= e.toDay) || ERAS[ERAS.length - 1];
  const leaderAt = (list, day) => { let n = ''; list.forEach(([d, name]) => { if (toDay(d) <= day) n = name; }); return n; };
  function ctlAt(place, day) {
    let f = null;
    place.ctlDays.forEach(([d, c]) => { if (d <= day) f = c; });
    if (f === 'jp' && day >= SURRENDER && !HOME.has(place.id)) f = 'sur';
    return f;
  }
  const statusParts = (s) => (s && s.startsWith('x:') ? s.split(':').slice(1) : [s || 'neutral']);

  /* ---------- 状态 ---------- */
  const state = {
    day: START, playing: false, speed: 1, narrate: false,
    panel: 'era', place: null, person: null, faction: null, hl: null,
    layers: { perimeter: true, ghost: true, events: true, places: true, labels: true, graticule: true },
    snapIdx: -1, eraKey: null
  };

  /* ---------- 地图 ---------- */
  const mapEl = document.getElementById('map');
  const svg = d3.select(mapEl);
  const defs = svg.append('defs');
  const gZoom = svg.append('g').attr('class', 'zoom-layer');
  const gGrat = gZoom.append('g').attr('class', 'graticule');
  const gLand = gZoom.append('g').attr('class', 'land');
  const gOver = gZoom.append('g').attr('class', 'overlays');
  const gGhost = gZoom.append('g').attr('class', 'ghost');
  const gPerim = gZoom.append('g').attr('class', 'perimeter');
  const gRoute = gZoom.append('g').attr('class', 'route');
  const gMark = svg.append('g').attr('class', 'markers');
  const gSeaLab = gMark.append('g').attr('class', 'sea-labels');
  const gPlaces = gMark.append('g').attr('class', 'places');
  const gEvents = gMark.append('g').attr('class', 'events');
  const gPins = gMark.append('g').attr('class', 'pins');
  const gBattle = gMark.append('g').attr('class', 'battle');
  const gBDecor = gBattle.append('g').attr('class', 'b-decor');
  const gBMoves = gBattle.append('g'), gBWay = gBattle.append('g').attr('class', 'b-way'), gBStrikes = gBattle.append('g'), gBMarks = gBattle.append('g');
  ['us', 'jp'].forEach((s) => {
    defs.append('marker').attr('id', 'arr-' + s).attr('viewBox', '0 0 10 10').attr('refX', 7).attr('refY', 5)
      .attr('markerUnits', 'userSpaceOnUse').attr('markerWidth', 13).attr('markerHeight', 13).attr('orient', 'auto')
      .append('path').attr('d', 'M0,0L10,5L0,10L2.5,5z').attr('fill', BCOL[s]);
  });

  const projection = d3.geoMercator().rotate([-140, 0]);
  const path = d3.geoPath(projection);
  let W = 0, H = 0, transform = d3.zoomIdentity, countriesFeat = [];

  // 斜线纹理：争夺区
  const patternId = (a, b) => `hatch-${a}-${b}`;
  function ensurePattern(a, b) {
    const id = patternId(a, b);
    if (!defs.select('#' + id).empty()) return id;
    const p = defs.append('pattern').attr('id', id).attr('patternUnits', 'userSpaceOnUse')
      .attr('width', 6).attr('height', 6).attr('patternTransform', 'rotate(45)');
    p.append('rect').attr('width', 6).attr('height', 6).attr('fill', FACTIONS[b].color);
    p.append('rect').attr('width', 3).attr('height', 6).attr('fill', FACTIONS[a].color);
    return id;
  }
  const fillFor = (s) => {
    const parts = statusParts(s);
    if (parts.length === 2) return `url(#${ensurePattern(parts[0], parts[1])})`;
    return (FACTIONS[parts[0]] || FACTIONS.neutral).color;
  };

  function orientRing(ring) {
    const poly = { type: 'Polygon', coordinates: [[...ring, ring[0]]] };
    if (d3.geoArea(poly) > 2 * Math.PI) poly.coordinates[0].reverse();
    return poly;
  }

  const SEA_LABELS = [
    ['太 平 洋', [172, 12], 'ocean'], ['印 度 洋', [84, -8], 'ocean'], ['南 海', [114, 13], 'sea'], ['日本海', [134.5, 40], 'sea'],
    ['东 海', [125.5, 29.5], 'sea'], ['鄂霍次克海', [150, 55], 'sea'], ['塔斯曼海', [160, -32], 'sea'], ['孟加拉湾', [88, 15], 'sea'],
    ['中 国', [104, 33], 'land'], ['澳 大 利 亚', [134, -24], 'land'], ['印 度', [79, 21], 'land'], ['满 洲', [126.5, 46.5], 'land'],
    ['朝 鲜', [127.3, 40.2], 'land'], ['婆罗洲', [114, 1.2], 'land'], ['新几内亚', [143, -5.6], 'land'], ['苏门答腊', [101.5, -0.5], 'land'],
    ['缅 甸', [95.6, 19.3], 'land'], ['泰 国', [101, 15.5], 'land'], ['印度支那', [106.4, 15.8], 'land'], ['马来亚', [102.2, 4.2], 'land'],
    ['棉兰老', [124.6, 7.6], 'land'], ['吕宋', [121.4, 17.2], 'land'], ['日 本', [138.5, 37.3], 'land'], ['所罗门群岛', [161, -7], 'land'],
    ['马里亚纳群岛', [146.6, 17.2], 'sea'], ['加罗林群岛', [150, 9.2], 'sea'], ['马绍尔群岛', [168.5, 11.8], 'sea'], ['吉尔伯特群岛', [174.5, -1.5], 'sea'],
    ['阿留申群岛', [180, 50], 'sea'], ['夏威夷', [-157, 23.6], 'sea']
  ];

  async function loadMap() {
    const topo = await fetch('vendor/countries-50m.json').then((r) => r.json());
    countriesFeat = topojson.feature(topo, topo.objects.countries).features.filter((f) => f.properties.name !== 'Antarctica');
    resize();
    gGrat.append('path').datum(d3.geoGraticule().step([10, 10])()).attr('d', path);
    gLand.selectAll('path').data(countriesFeat).join('path')
      .attr('class', 'country').attr('d', path)
      .on('mousemove', (ev, f) => showTip(ev, countryTip(f)))
      .on('mouseleave', hideTip);

    // 覆盖区的裁剪路径
    ['China', 'Russia'].forEach((name) => {
      const f = countriesFeat.find((c) => c.properties.name === name);
      defs.append('clipPath').attr('id', 'clip-' + name).append('path').attr('d', path(f));
    });
    Object.entries(OVERLAY_SHAPES).forEach(([k, o]) => { o.geo = orientRing(o.ring); o.key = k; });
    Object.entries(PERIMETERS).forEach(([k, r]) => { PERIMETERS[k] = { ring: r, geo: orientRing(r) }; });

    gSeaLab.selectAll('text').data(SEA_LABELS).join('text')
      .attr('class', (d) => 'geo-label ' + d[2]).text((d) => tr(d[0]));

    setupZoom();
    readURL();
    render(true);
    document.body.classList.add('ready');
  }

  function resize() {
    const r = mapEl.getBoundingClientRect();
    W = r.width; H = r.height;
    const pad = Math.min(W, H) * 0.04;
    const bbox = { type: 'MultiPoint', coordinates: [[78, -30], [195, -30], [78, 56], [195, 56], [136, -30], [136, 56]] };
    projection.fitExtent([[pad, pad], [W - pad, H - pad]], bbox);
    if (countriesFeat.length) {
      gLand.selectAll('path').attr('d', path);
      gGrat.selectAll('path').attr('d', path);
      ['China', 'Russia'].forEach((name) => {
        const f = countriesFeat.find((c) => c.properties.name === name);
        defs.select('#clip-' + name + ' path').attr('d', path(f));
      });
      state.snapIdx = -1;
      render(true);
    }
  }

  let zoom;
  function setupZoom() {
    zoom = d3.zoom().scaleExtent([1, 14])
      .translateExtent([[-W * 1.5, -H * 1.5], [W * 2.5, H * 2.5]])
      .on('zoom', (ev) => {
        transform = ev.transform;
        gZoom.attr('transform', transform);
        mapEl.style.setProperty('--k', transform.k);
        drawMarkers();
      });
    svg.call(zoom).on('dblclick.zoom', null);
  }
  function flyTo(ll, k = 4, duration = 900) {
    const [x, y] = projection(ll);
    k = Math.max(k, transform.k);
    const t = d3.zoomIdentity.translate(W / 2 - k * x, H / 2 - k * y).scale(k);
    svg.transition().duration(duration).ease(d3.easeCubicInOut).call(zoom.transform, t);
  }
  function resetView() { svg.transition().duration(800).call(zoom.transform, d3.zoomIdentity); }

  /* ---------- 渲染：态势 ---------- */
  function drawSnapshot(force) {
    const idx = snapIndexAt(state.day);
    if (idx === state.snapIdx && !force) return;
    const prevIdx = state.snapIdx;
    state.snapIdx = idx;
    const s = snaps[idx];
    const dur = force ? 0 : 500;

    gLand.selectAll('path.country')
      .attr('data-f', (f) => statusParts(s.countries[f.properties.name]).join(' '))
      .transition().duration(dur)
      .attr('fill', (f) => fillFor(s.countries[f.properties.name]));

    const ov = Object.entries(s.overlays).map(([k, st]) => ({ k, st, o: OVERLAY_SHAPES[k] }));
    gOver.selectAll('path').data(ov, (d) => d.k).join(
      (en) => en.append('path').attr('opacity', 0).call((p) => p.transition().duration(dur).attr('opacity', 1)),
      (up) => up,
      (ex) => ex.transition().duration(dur).attr('opacity', 0).remove()
    )
      .attr('class', 'overlay')
      .attr('d', (d) => path(d.o.geo))
      .attr('clip-path', (d) => `url(#clip-${d.o.clip})`)
      .attr('data-f', (d) => statusParts(d.st).join(' '))
      .attr('fill', (d) => fillFor(d.st))
      .on('mousemove', (ev, d) => showTip(ev, `<b>${d.o.label || t('occupied')}</b><br>${statusName(d.st)}`))
      .on('mouseleave', hideTip);

    // 控制圈
    const ring = s.ring ? [PERIMETERS[s.ring]] : [];
    gPerim.selectAll('path').data(state.layers.perimeter ? ring : []).join('path').attr('d', (d) => path(d.geo));

    // 幽灵边界：上一张快照的控制圈
    let ghostRing = [];
    if (state.layers.ghost && idx > 0) {
      let j = idx - 1;
      while (j > 0 && snaps[j].ring === s.ring) j--;
      if (snaps[j].ring && snaps[j].ring !== s.ring) ghostRing = [PERIMETERS[snaps[j].ring]];
    }
    gGhost.selectAll('path').data(ghostRing).join('path').attr('d', (d) => path(d.geo));
    state.prevSnapDay = idx > 0 ? snaps[idx - 1].day : START;
    if (prevIdx !== -1 && prevIdx !== idx) flashDiff();
    renderLegend();
  }

  function flashDiff() {
    gMark.classed('diff-flash', false);
    void mapEl.getBoundingClientRect();
    gMark.classed('diff-flash', true);
  }

  /* ---------- 渲染：标记 ---------- */
  const px = (ll) => transform.apply(projection(ll));

  function drawMarkers() {
    if (!countriesFeat.length) return;
    const k = transform.k, day = state.day, L = state.layers;
    gSeaLab.attr('display', L.labels ? null : 'none').selectAll('text').each(function (d) {
      const [x, y] = px(d[1]);
      d3.select(this).attr('x', x).attr('y', y).attr('opacity', d[2] === 'land' && k > 5 ? 0 : null);
    });

    const personStops = state.person ? new Set(state.person.stopsX.map((s) => s.place.id)) : null;
    const sinceDay = state.prevSnapDay ?? START;
    const visible = L.places ? PLACES.filter((p) => p.kind !== 'sea') : [];
    const sel = gPlaces.selectAll('g.place').data(visible, (d) => d.id).join((en) => {
      const g = en.append('g').attr('class', (d) => 'place kind-' + d.kind + (d.major ? ' major' : ''));
      g.append('circle').attr('class', 'halo').attr('r', 9);
      g.append('path').attr('class', 'sym');
      g.append('text').attr('class', 'plabel').attr('dx', 7).attr('dy', 3.5).text((d) => d.zh);
      g.on('click', (ev, d) => { ev.stopPropagation(); openPlace(d); })
        .on('mousemove', (ev, d) => showTip(ev, placeTip(d)))
        .on('mouseleave', hideTip);
      return g;
    });
    const symSize = Math.min(1 + (k - 1) * 0.12, 1.8);
    sel.each(function (d) {
      const c = ctlAt(d, day);
      const parts = c === 'x' ? ['x'] : [c];
      const g = d3.select(this);
      const [x, y] = px(d.ll);
      const s = (d.major ? 5 : 4) * symSize;
      const shape = d.kind === 'base' ? d3.symbolDiamond : d.kind === 'island' ? d3.symbolTriangle : d3.symbolCircle;
      const changed = d.ctlDays.some(([dd]) => dd > sinceDay && dd <= day && dd > START);
      g.attr('transform', `translate(${x},${y})`)
        .classed('contested', c === 'x')
        .classed('changed', changed)
        .classed('selected', state.place === d)
        .classed('dim', !!personStops && !personStops.has(d.id))
        .classed('hl-off', !!state.hl && !parts.includes(state.hl))
        .classed('show-label', L.labels && (d.major || k >= 2.6 || state.place === d || (personStops && personStops.has(d.id))));
      g.select('path.sym').attr('d', d3.symbol(shape, s * s * 3.2)())
        .attr('fill', c === 'x' ? '#fffaf0' : (FACTIONS[c] || FACTIONS.neutral).color);
    });

    // 事件标记
    const WINDOW = 45;
    const evs = L.events ? EVENTS.filter((e) => e.place && e.day <= day && day - e.day <= WINDOW) : [];
    const latest = evs.length ? Math.max(...evs.map((e) => e.day)) : -1;
    const es = gEvents.selectAll('g.event').data(evs, (d) => d.id).join((en) => {
      const g = en.append('g').attr('class', (d) => 'event k-' + d.k);
      g.append('circle').attr('class', 'pulse').attr('r', 10);
      g.append('path').attr('class', 'burst').attr('d', d3.symbol(d3.symbolStar, 150)());
      const lab = g.append('g').attr('class', 'callout');
      lab.append('rect').attr('rx', 3);
      lab.append('text').attr('x', 14).attr('y', -12);
      g.on('click', (ev, d) => { ev.stopPropagation(); jumpToEvent(d); })
        .on('mousemove', (ev, d) => showTip(ev, `<b>${d.t}</b> · ${zhDate(d.day)}<br>${d.s}`))
        .on('mouseleave', hideTip);
      return g;
    });
    es.each(function (d) {
      const [x, y] = px(d.place.ll);
      const age = day - d.day;
      const g = d3.select(this).attr('transform', `translate(${x},${y})`)
        .attr('opacity', Math.max(0.25, 1 - age / WINDOW))
        .classed('live', age <= 10)
        .classed('latest', d.day === latest);
      const t = g.select('text').text(`${zhShort(d.day)} ${d.t}`);
      const bb = t.node().getBBox();
      g.select('rect').attr('x', bb.x - 5).attr('y', bb.y - 3).attr('width', bb.width + 10).attr('height', bb.height + 6);
    });

    // 人物足迹的编号针
    const stops = state.person ? state.person.stopsX : [];
    const pins = gPins.selectAll('g.pin').data(stops, (d, i) => i).join((en) => {
      const g = en.append('g').attr('class', 'pin');
      g.append('circle').attr('r', 9);
      g.append('text').attr('dy', 3.5);
      g.on('click', (ev, d) => { ev.stopPropagation(); setDate(d.day); flyTo(d.place.ll, 3.5); });
      return g;
    });
    // 同一地点多次停留时错开
    const seen = new Map();
    pins.each(function (d, i) {
      const n = seen.get(d.place.id) || 0; seen.set(d.place.id, n + 1);
      const [x, y] = px(d.place.ll);
      d3.select(this).attr('transform', `translate(${x + n * 16},${y - 16})`)
        .classed('future', d.day > day).classed('current', isCurrentStop(i))
        .select('text').text(i + 1);
    });
    drawBattle();
  }

  /* ---------- 海战图层 ---------- */
  function drawBattle() {
    const b = state.panel === 'battle' ? state.battle : null;
    mapEl.classList.toggle('battle-mode', !!b);
    if (!b) { [gBDecor, gBMoves, gBWay, gBStrikes, gBMarks].forEach((g) => g.selectAll('*').remove()); return; }
    const cur = state.phase;
    const line = d3.line();
    const T = state.animT ?? 1;                 // 当前步骤的动画进度 0→1
    const ease = d3.easeCubicInOut(Math.min(1, T / 0.8));

    // 示意岛屿轮廓
    const decor = b.decor || [];
    gBDecor.selectAll('g.dc').data(decor).join((en) => { const g = en.append('g').attr('class', 'dc'); g.append('path'); return g; })
      .each(function (d) {
        const g = d3.select(this);
        g.select('path').attr('d', line(d.ring.map(px)) + 'Z');
        g.selectAll('text').data(d.labels || []).join('text').attr('x', (l) => px(l[1])[0]).attr('y', (l) => px(l[1])[1]).text((l) => l[0]);
      });
    const moves = [], marks = new Map();
    b.phases.forEach((ph, i) => {
      if (i > cur) return;
      (ph.moves || []).forEach((m, j) => moves.push({ ...m, cur: i === cur, key: i + '-' + j }));
      (ph.marks || []).forEach((m, j) => marks.set(m.k || i + '-' + j, { ...m, cur: i === cur }));
    });
    const seenName = new Set();
    for (let j = moves.length - 1; j >= 0; j--) {
      const nm = moves[j].s + moves[j].n.replace(/\s*[（(].*[)）]/, '');
      moves[j].label = moves[j].cur || !seenName.has(nm);
      seenName.add(nm);
    }
    const ways = [];
    gBMoves.selectAll('g.mv').data(moves, (d) => d.key).join((en) => {
      const g = en.append('g'); g.append('path').attr('class', 'casing'); g.append('path').attr('class', 'ln');
      g.append('path').attr('class', 'ship').attr('d', 'M-8,-3.5L4,-3.5L9,0L4,3.5L-8,3.5Z'); g.append('text'); return g;
    }).each(function (d) {
      const pts = d.path.map(px);
      const g = d3.select(this).attr('class', `mv s-${d.s}${d.cur ? ' cur' : ''}${d.dash ? ' dash' : ''}`);
      const dPath = line(pts);
      g.select('.casing').attr('d', dPath);
      const ln = g.select('.ln').attr('d', dPath).attr('stroke', BCOL[d.s]);
      const node = ln.node(), L = node.getTotalLength();
      const tt = d.cur ? ease : 1;
      // 当前步骤：航迹逐段“画出”，舰船图标沿航迹移动
      if (!d.dash) { ln.attr('stroke-dasharray', tt < 1 ? `${L * tt} ${L}` : null); g.select('.casing').attr('stroke-dasharray', tt < 1 ? `${L * tt} ${L}` : null); }
      ln.attr('marker-end', tt >= 1 ? `url(#arr-${d.s})` : null);
      const p = node.getPointAtLength(L * tt), q = node.getPointAtLength(Math.max(0, L * tt - 3));
      const ang = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI;
      g.select('.ship').attr('display', d.cur && tt < 1 ? null : 'none').attr('fill', BCOL[d.s])
        .attr('transform', `translate(${p.x},${p.y}) rotate(${ang})`);
      const e = tt < 1 ? [p.x, p.y] : pts[pts.length - 1];
      g.select('text').attr('x', e[0] + 9).attr('y', e[1] - 7).attr('fill', BCOL[d.s]).text(d.n).attr('display', d.label ? null : 'none');
      if (d.cur) d.path.forEach((pt, i) => { if (pt[2] && (i / Math.max(1, d.path.length - 1)) <= tt + 0.001) ways.push({ k: d.key + i, s: d.s, xy: pts[i], n: pt[2] }); });
    });
    gBWay.selectAll('g.wp').data(ways, (d) => d.k).join((en) => { const g = en.append('g').attr('class', 'wp'); g.append('circle').attr('r', 3.2); g.append('text').attr('x', 6).attr('y', 13); return g; })
      .attr('transform', (d) => `translate(${d.xy[0]},${d.xy[1]})`)
      .each(function (d) { const g = d3.select(this); g.select('circle').attr('stroke', BCOL[d.s]); g.select('text').text(d.n); });
    const strikes = T < 0.35 ? [] : (b.phases[cur].strikes || []).map((s, j) => ({ ...s, key: cur + '-' + j }));
    gBStrikes.selectAll('g.st').data(strikes, (d) => d.key).join((en) => {
      const g = en.append('g').attr('class', 'st'); g.append('path'); g.append('text'); return g;
    }).each(function (d) {
      const [x0, y0] = px(d.from), [x1, y1] = px(d.to);
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0;
      const len = Math.hypot(dx, dy) || 1, bend = Math.min(60, len * 0.18);
      const cx = mx - (dy / len) * bend, cy = my + (dx / len) * bend;
      const g = d3.select(this);
      g.select('path').attr('d', `M${x0},${y0}Q${cx},${cy} ${x1},${y1}`).attr('stroke', BCOL[d.s]).attr('marker-end', `url(#arr-${d.s})`);
      g.select('text').attr('x', (mx + cx) / 2).attr('y', (my + cy) / 2 - 6).attr('fill', BCOL[d.s]).text('✈ ' + d.n);
    });
    const markList = [...marks.values()].filter((m) => !m.cur || T >= 0.8);
    const FLAG = 'M-1,6L-1,-9M-1,-9L8,-6L-1,-3';
    gBMarks.selectAll('g.mk').data(markList, (d) => d.n + d.ll).join((en) => {
      const g = en.append('g'); g.append('path'); g.append('text').attr('x', 10).attr('y', 4); return g;
    }).each(function (d) {
      const [x, y] = px(d.ll);
      const g = d3.select(this).attr('class', `mk ${d.type}${d.cur ? ' cur' : ''}`).attr('transform', `translate(${x},${y})`);
      g.select('path').attr('d', d.type === 'sunk' ? 'M-5,-5L5,5M5,-5L-5,5' : d.type === 'flag' ? FLAG : d3.symbol(d3.symbolStar, 70)())
        .attr('stroke', BCOL[d.s]).attr('fill', d.type === 'hit' ? '#f0a030' : 'none');
      g.select('text').text((d.type === 'sunk' ? t('sunk') + ' · ' : d.type === 'hit' ? t('hit') + ' · ' : '') + d.n);
    });
  }
  let animTimer = null;
  function animatePhase() {
    if (animTimer) animTimer.stop();
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { state.animT = 1; drawBattle(); return; }
    state.animT = 0;
    animTimer = d3.timer((el) => {
      state.animT = Math.min(1, Math.max(0, el - 350) / 2600);
      drawBattle();
      if (state.animT >= 1) { animTimer.stop(); animTimer = null; }
    });
  }
  // 镜头跟随：对准当前步骤的舰队、攻击与战果
  function fitBattle(b, i = state.phase) {
    const collect = (phs) => {
      const pts = [];
      phs.forEach((ph) => {
        (ph.moves || []).forEach((m) => m.path.forEach((p) => pts.push(p)));
        (ph.strikes || []).forEach((s) => pts.push(s.from, s.to));
        (ph.marks || []).forEach((m) => pts.push(m.ll));
      });
      return pts;
    };
    let pts = collect([b.phases[i]]);
    if (pts.length < 2) pts = collect(b.phases);
    const xy = pts.map((p) => projection(p));
    const [x0, x1] = d3.extent(xy, (d) => d[0]), [y0, y1] = d3.extent(xy, (d) => d[1]);
    const k = Math.max(1, Math.min(b.maxK || 90, 0.7 / Math.max((x1 - x0) / W, (y1 - y0) / H, b.minSpan || 0.06)));
    zoom.scaleExtent([1, Math.max(14, k)]);
    const t = d3.zoomIdentity.translate(W / 2 - k * (x0 + x1) / 2, H / 2 - k * (y0 + y1) / 2 + 20).scale(k);
    svg.transition().duration(1000).ease(d3.easeCubicInOut).call(zoom.transform, t);
  }
  function isCurrentStop(i) {
    const s = state.person?.stopsX; if (!s) return false;
    let cur = -1; s.forEach((st, j) => { if (st.day <= state.day) cur = j; });
    return cur === i;
  }

  function drawRoute() {
    const p = state.person;
    if (!p) { gRoute.selectAll('*').remove(); return; }
    const pts = p.stopsX.map((s) => projection(s.place.ll));
    const line = d3.line().curve(d3.curveLinear);
    let cur = 0; p.stopsX.forEach((s, j) => { if (s.day <= state.day) cur = j; });
    const done = pts.slice(0, cur + 1), todo = pts.slice(cur);
    gRoute.selectAll('path.todo').data([todo]).join('path').attr('class', 'todo').attr('d', (d) => (d.length > 1 ? line(d) : null));
    gRoute.selectAll('path.done').data([done]).join('path').attr('class', 'done')
      .attr('stroke', FACTIONS[p.side].color).attr('d', (d) => (d.length > 1 ? line(d) : null));
  }

  /* ---------- 提示框 ---------- */
  const tip = document.getElementById('tip');
  function showTip(ev, html) {
    tip.innerHTML = html; tip.hidden = false;
    const r = mapEl.getBoundingClientRect();
    let x = ev.clientX - r.left + 14, y = ev.clientY - r.top + 14;
    if (x + tip.offsetWidth > r.width - 8) x = ev.clientX - r.left - tip.offsetWidth - 14;
    if (y + tip.offsetHeight > r.height - 8) y = ev.clientY - r.top - tip.offsetHeight - 14;
    tip.style.transform = `translate(${x}px,${y}px)`;
  }
  function hideTip() { tip.hidden = true; }
  const statusName = (st) => {
    const parts = statusParts(st);
    return parts.length === 2 ? t('contested', FACTIONS[parts[0]].name, FACTIONS[parts[1]].name) : FACTIONS[parts[0]].name;
  };
  function countryTip(f) {
    const n = f.properties.name;
    const st = snaps[state.snapIdx]?.countries[n];
    return `<b>${I18N.country(n)}</b><br>${statusName(st)}`;
  }
  function placeTip(p) {
    const c = ctlAt(p, state.day);
    return `<b>${p.zh}</b> <span class="en">${p.en}</span><br>${c === 'x' ? t('fighting') : (FACTIONS[c]?.name || '')}`;
  }

  /* ---------- 图例 ---------- */
  const legendEl = document.getElementById('legend-list');
  function renderLegend() {
    const s = snaps[state.snapIdx];
    const present = new Set();
    Object.values(s.countries).forEach((v) => statusParts(v).forEach((x) => present.add(x)));
    Object.values(s.overlays).forEach((v) => statusParts(v).forEach((x) => present.add(x)));
    const order = ['jp', 'jpo', 'mk', 'th', 'cn', 'us', 'bc', 'nl', 'fr', 'su', 'sur'];
    legendEl.innerHTML = order.filter((k) => present.has(k)).map((k) =>
      `<li data-f="${k}" class="${state.hl === k ? 'on' : ''}"><i style="background:${FACTIONS[k].color}"></i>${FACTIONS[k].name}</li>`).join('') +
      `<li class="hatch-li"><i class="hatch"></i>${t('legendContested')}</li>`;
  }
  legendEl.addEventListener('mouseover', (e) => { const li = e.target.closest('li[data-f]'); if (li) setHighlight(li.dataset.f); });
  legendEl.addEventListener('mouseleave', () => setHighlight(state.panel === 'faction' ? state.faction : null));
  legendEl.addEventListener('click', (e) => { const li = e.target.closest('li[data-f]'); if (li) openFaction(li.dataset.f); });
  function setHighlight(f) {
    state.hl = f;
    mapEl.classList.toggle('hl', !!f);
    gLand.selectAll('path.country').classed('hl-on', function () { return !!f && (this.dataset.f || '').split(' ').includes(f); });
    gOver.selectAll('path').classed('hl-on', function () { return !!f && (this.dataset.f || '').split(' ').includes(f); });
    drawMarkers();
  }

  /* ---------- 日期卡 ---------- */
  const dateCard = document.getElementById('date-card');
  function renderDateCard() {
    const era = eraAt(state.day), s = snaps[state.snapIdx];
    const leaders = LEADERS.map((l) => `<span><em>${l.role}</em>${leaderAt(l.list, state.day)}</span>`).join('');
    dateCard.innerHTML = `
      <div class="dc-date">${zhDate(state.day)}</div>
      <div class="dc-era"><b style="background:${era.tint}">${era.title}</b><span>${s.title}</span></div>
      <div class="dc-leaders">${leaders}</div>`;
  }

  /* ---------- 侧栏 ---------- */
  const panel = document.getElementById('panel');
  const panelBody = document.getElementById('panel-body');
  const kindName = (k) => t('kind_' + k);
  const kindPlace = (k) => t('kp_' + k);

  function eventRow(e) {
    return `<li class="ev k-${e.k}${e.major ? ' major' : ''}" data-ev="${e.id}">
      <time>${numDate(e.day)}</time>
      <div><b>${e.t}</b><span class="tag">${kindName(e.k)}${e.place ? ' · ' + e.place.zh : ''}</span><p>${e.s}</p>${battleByEvent.has(e.id) ? battleLink(battleByEvent.get(e.id)) : ''}</div></li>`;
  }
  const battleChips = (list) => `<div class="chips">${list.map((b) => `<button data-battle="${b.id}" style="--c:#1f5fa8">⚓ ${b.zh}</button>`).join('')}</div>`;

  function renderBattlesList() {
    panelBody.innerHTML = `
      <button class="back" data-back>${t('back')}</button>
      <header class="p-head" style="--accent:#1f5fa8">
        <div class="p-kicker">${t('battlesKicker')}</div><h2>${t('battlesTitle')}</h2>
        <div class="p-span">${t('battlesSpan', BATTLES.length)}</div>
      </header>
      <p class="p-summary">${t('battlesIntro').replace('{us}', `<b style="color:${BCOL.us}">${t('blue')}</b>`).replace('{jp}', `<b style="color:${BCOL.jp}">${t('red')}</b>`)}</p>
      <ol class="b-list">${BATTLES.map((b, i) => `${i === 0 || BATTLES[i - 1].from.slice(0, 4) !== b.from.slice(0, 4) ? `<li class="yr">${b.from.slice(0, 4)}</li>` : ''}<li data-battle="${b.id}">
        <time>${zhDate(b.fromDay)}${b.toDay > b.fromDay ? ' — ' + zhShort(b.toDay) : ''}</time>
        <b>${b.zh}</b><span class="b-res">${b.result}</span><small>${b.tag}</small></li>`).join('')}</ol>`;
  }
  function renderBattlePanel() {
    const b = state.battle;
    const nav = `<div class="b-nav"><button data-bstep="-1" aria-label="${t('prevStep')}" title="${t('prevStep')}">◀</button><button data-bplay class="${battleTimer ? 'on' : ''}">${battleTimer ? t('pauseDemo') : t('autoDemo')}</button><button data-bstep="1" aria-label="${t('nextStep')}" title="${t('nextStep')}">▶</button></div>`;
    panelBody.innerHTML = `
      <button class="back" data-battles>${t('backAll')}</button>
      <header class="p-head" style="--accent:#1f5fa8">
        <div class="p-kicker">${t('battleKicker', zhDate(b.fromDay) + (b.toDay > b.fromDay ? ' — ' + zhShort(b.toDay) : ''))}</div>
        <h2>${b.zh}</h2>${b.en ? `<div class="p-span">${b.en}</div>` : ''}
      </header>
      <div class="b-result">${b.result}</div>
      <p class="p-summary">${b.summary}</p>
      <table class="b-table">
        <thead><tr><th></th><th style="color:${BCOL.us}">${t('sideUS')}</th><th style="color:${BCOL.jp}">${t('sideJP')}</th></tr></thead>
        <tbody>
          <tr><th>${t('rowCmd')}</th><td>${b.cmd.us}</td><td>${b.cmd.jp}</td></tr>
          <tr><th>${t('rowForce')}</th><td>${b.force.us}</td><td>${b.force.jp}</td></tr>
          <tr class="loss"><th>${t('rowLoss')}</th><td>${b.loss.us}</td><td>${b.loss.jp}</td></tr>
        </tbody></table>
      <h3 class="p-sec">${t('flow')} <small>${t('steps', b.phases.length)}</small></h3>
      ${nav}
      <ol class="b-steps">${b.phases.map((ph, i) => `<li data-bphase="${i}">
        <span class="num">${i + 1}</span>
        <div><time>${zhShort(ph.day)}${ph.tm ? ' ' + ph.tm : ''}</time><b>${ph.t}</b><p>${ph.x}</p></div></li>`).join('')}</ol>
      <div class="b-legend"><span><i class="l-us"></i>${t('lg_us')}</span><span><i class="l-jp"></i>${t('lg_jp')}</span><span>${t('lg_strike')}</span><span><b class="x">✕</b>${t('lg_sunk')}</span><span><b class="star">★</b>${t('lg_hit')}</span><span><b class="fl">⚑</b></span></div>
      <section class="p-snap"><h3>${t('meaning')}</h3><p>${b.meaning}</p></section>
      ${window.DAMAGE ? window.DAMAGE.cards(b.id) : ''}
      ${b.oob ? `<details class="b-oob" open><summary>${t('oob')} <small>${t('oobNote')}</small></summary>
        ${['us', 'jp'].map((s) => `<div class="oob-side"><h4 style="color:${BCOL[s]}">${s === 'us' ? t('sideUS') : t('sideJP')}</h4>
          <dl>${b.oob[s].map(([g, ships]) => `<dt>${g}</dt><dd>${ships.split(/([、；，,;]\s*)/).map((seg) => (seg.includes('✝') ? `<s>${seg}</s>` : seg)).join('')}</dd>`).join('')}</dl></div>`).join('')}
      </details>` : ''}`;
    markPhase();
  }
  function markPhase() {
    panelBody.querySelectorAll('.b-steps li').forEach((li, i) => {
      li.classList.toggle('current', i === state.phase);
      li.classList.toggle('past', i < state.phase);
    });
    const cur = panelBody.querySelector('.b-steps li.current');
    if (cur) cur.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const pb = panelBody.querySelector('[data-bplay]');
    if (pb) { pb.classList.toggle('on', !!battleTimer); pb.textContent = battleTimer ? t('pauseDemo') : t('autoDemo'); }
  }

  function renderPanel() {
    if (state.panel === 'era') return renderEraPanel();
    if (state.panel === 'place') return renderPlacePanel();
    if (state.panel === 'person') return renderPersonPanel();
    if (state.panel === 'faction') return renderFactionPanel();
    if (state.panel === 'battle') return renderBattlePanel();
    if (state.panel === 'battles') return renderBattlesList();
  }
  function renderEraPanel() {
    const era = eraAt(state.day), s = snaps[state.snapIdx];
    state.eraKey = era.key;
    const evs = EVENTS.filter((e) => e.day >= era.fromDay && e.day <= era.toDay);
    panelBody.innerHTML = `
      <header class="p-head" style="--accent:${era.tint}">
        <div class="p-kicker">${t('eraKicker', ERAS.indexOf(era) + 1, ERAS.length)}</div>
        <h2>${era.title}</h2>
        <div class="p-span">${zhDate(era.fromDay)} — ${zhDate(era.toDay)}</div>
      </header>
      <p class="p-summary">${era.summary}</p>
      <section class="p-snap"><h3>${t('situation', s.title)}</h3><p>${s.overview}</p></section>
      ${(() => { const bs = BATTLES.filter((b) => b.toDay >= era.fromDay && b.fromDay <= era.toDay); return bs.length ? `<h3 class="p-sec">${t('eraBattles')}</h3>${battleChips(bs)}` : ''; })()}
      <h3 class="p-sec">${t('chronicle')}</h3>
      <ol class="ev-list">${evs.map(eventRow).join('')}</ol>`;
    markCurrentEvent();
  }
  function markCurrentEvent() {
    const items = panelBody.querySelectorAll('li.ev');
    let cur = null;
    items.forEach((li) => {
      const e = EVENTS.find((x) => x.id === li.dataset.ev);
      li.classList.toggle('past', e.day <= state.day);
      li.classList.remove('current');
      if (e.day <= state.day) cur = li;
    });
    if (cur) {
      const e = EVENTS.find((x) => x.id === cur.dataset.ev);
      if (state.day - e.day <= 20) cur.classList.add('current');
    }
  }
  panelBody.addEventListener('click', (ev) => {
    const sh = ev.target.closest('[data-ship]');
    if (sh) { stopBattleTour(); window.DAMAGE.open(sh.dataset.ship); return; }
    const bt = ev.target.closest('[data-battle]');
    if (bt) { ev.stopPropagation(); openBattle(BATTLES.find((b) => b.id === bt.dataset.battle)); return; }
    const bp = ev.target.closest('[data-bphase]');
    if (bp) { stopBattleTour(); setPhase(+bp.dataset.bphase); return; }
    const bs = ev.target.closest('[data-bstep]');
    if (bs) { stopBattleTour(); setPhase(state.phase + +bs.dataset.bstep); return; }
    if (ev.target.closest('[data-bplay]')) { battleTimer ? stopBattleTour() : startBattleTour(); return; }
    if (ev.target.closest('[data-battles]')) { openBattles(); return; }
    const li = ev.target.closest('[data-ev]');
    if (li) { jumpToEvent(EVENTS.find((e) => e.id === li.dataset.ev)); return; }
    const pl = ev.target.closest('[data-place]');
    if (pl) { openPlace(placeById.get(pl.dataset.place)); return; }
    const st = ev.target.closest('[data-stop]');
    if (st) { const s = state.person.stopsX[+st.dataset.stop]; setDate(s.day); flyTo(s.place.ll, 3.5); return; }
    const pe = ev.target.closest('[data-person]');
    if (pe) { openPerson(PERSONS.find((p) => p.id === pe.dataset.person)); }
  });

  function ctlBar(p) {
    const segs = [];
    p.ctlDays.forEach(([d, f], i) => {
      const end = i + 1 < p.ctlDays.length ? p.ctlDays[i + 1][0] : END;
      const a = Math.max(d, START);
      if (end <= a) return;
      segs.push({ a, b: end, f });
    });
    // 投降后日占据点视为受降
    const out = [];
    segs.forEach((s) => {
      if (s.f === 'jp' && !HOME.has(p.id) && s.b > SURRENDER && s.a < SURRENDER) { out.push({ ...s, b: SURRENDER }); out.push({ a: SURRENDER, b: s.b, f: 'sur' }); }
      else out.push(s);
    });
    const span = END - START;
    return `<div class="ctl-bar">${out.map((s) => `<i title="${s.f === 'x' ? t('fightingShort') : FACTIONS[s.f].name} ${iso(s.a)} — ${iso(s.b)}" class="${s.f === 'x' ? 'x' : ''}" style="left:${((s.a - START) / span) * 100}%;width:${((s.b - s.a) / span) * 100}%;background:${s.f === 'x' ? '' : FACTIONS[s.f].color}"></i>`).join('')}
      <b class="now" style="left:${((state.day - START) / span) * 100}%"></b></div>
      <div class="ctl-axis"><span>1942</span><span>1943</span><span>1944</span><span>1945</span></div>`;
  }
  function renderPlacePanel() {
    const p = state.place;
    const c = p.kind === 'sea' ? null : ctlAt(p, state.day);
    const evs = EVENTS.filter((e) => e.place === p);
    const who = PERSONS.filter((x) => x.stopsX.some((s) => s.place === p));
    const changes = p.ctlDays.filter(([d]) => d > START);
    panelBody.innerHTML = `
      <button class="back" data-back>${t('back')}</button>
      <header class="p-head" style="--accent:${c && c !== 'x' ? FACTIONS[c].color : '#5d554c'}">
        <div class="p-kicker">${t('placeKicker', kindPlace(p.kind))}</div>
        <h2>${p.zh}</h2><div class="p-span">${sub(p.en, `${p.ll[1].toFixed(2)}°${p.ll[1] >= 0 ? 'N' : 'S'}, ${Math.abs(lonNorm(p.ll[0])).toFixed(2)}°${lonNorm(p.ll[0]) < 0 ? 'W' : 'E'}`)}</div>
      </header>
      <p class="p-summary">${p.desc}</p>
      ${p.kind !== 'sea' ? `<section class="p-snap"><h3>${t('ctlHistory')}</h3>${ctlBar(p)}
        <ul class="ctl-list">
          <li><time>${p.ctlDays[0][0] <= START ? t('atStart') : zhDate(p.ctlDays[0][0])}</time><i style="background:${FACTIONS[p.ctlDays[0][1]].color}"></i>${FACTIONS[p.ctlDays[0][1]].name}</li>
          ${changes.map(([d, f]) => `<li><time>${zhDate(d)}</time><i class="${f === 'x' ? 'x' : ''}" style="background:${f === 'x' ? '' : FACTIONS[f].color}"></i>${f === 'x' ? t('battleBegins') : '→ ' + FACTIONS[f].name}</li>`).join('')}
          ${!HOME.has(p.id) && ctlAt(p, END) === 'sur' ? `<li><time>${zhDate(SURRENDER)}</time><i style="background:${FACTIONS.sur.color}"></i>${t('surrendered')}</li>` : ''}
        </ul></section>` : ''}
      <h3 class="p-sec">${t('happenedHere')} ${evs.length ? `<small>${t('nEvents', evs.length)}</small>` : ''}</h3>
      ${evs.length ? `<ol class="ev-list">${evs.map(eventRow).join('')}</ol>` : `<p class="muted">${t('noEvents')}</p>`}
      ${(() => { const bs = BATTLES.filter((b) => b.place === p.id); return bs.length ? `<h3 class="p-sec">${t('battleReview')}</h3>${battleChips(bs)}` : ''; })()}
      ${who.length ? `<h3 class="p-sec">${t('visitedBy')}</h3><div class="chips">${who.map((x) => `<button data-person="${x.id}" style="--c:${FACTIONS[x.side].color}">${x.zh}</button>`).join('')}</div>` : ''}`;
    markCurrentEvent();
  }
  function renderPersonPanel() {
    const p = state.person;
    let cur = -1; p.stopsX.forEach((s, j) => { if (s.day <= state.day) cur = j; });
    panelBody.innerHTML = `
      <button class="back" data-back>${t('back')}</button>
      <header class="p-head" style="--accent:${FACTIONS[p.side].color}">
        <div class="p-kicker">${t('personKicker', FACTIONS[p.side].name)}</div>
        <h2>${p.zh}</h2><div class="p-span">${sub(p.en, p.span)}</div>
      </header>
      <p class="p-summary">${p.bio}</p>
      <div class="person-ctl"><button data-tour>${t('tourPlay')}</button></div>
      <ol class="stops">${p.stopsX.map((s, i) => `<li data-stop="${i}" class="${i === cur ? 'current' : ''}${s.day > state.day ? ' future' : ''}">
        <span class="num" style="--c:${FACTIONS[p.side].color}">${i + 1}</span>
        <div><time>${zhDate(s.day)}</time> · <a data-place="${s.place.id}">${s.place.zh}</a><p>${s.text}</p></div></li>`).join('')}</ol>`;
  }
  function renderFactionPanel() {
    const f = FACTIONS[state.faction];
    const ppl = PERSONS.filter((p) => p.side === state.faction);
    panelBody.innerHTML = `
      <button class="back" data-back>${t('back')}</button>
      <header class="p-head" style="--accent:${f.color}">
        <div class="p-kicker">${t('factionKicker')}</div><h2>${f.name}</h2>${f.en ? `<div class="p-span">${f.en}</div>` : ''}
      </header>
      <p class="p-summary">${f.desc}</p>
      ${f.leaders ? `<section class="p-snap"><h3>${t('mainFigures')}</h3><p>${f.leaders}</p></section>` : ''}
      ${ppl.length ? `<h3 class="p-sec">${t('personTracks')}</h3><div class="chips">${ppl.map((x) => `<button data-person="${x.id}" style="--c:${f.color}">${x.zh}</button>`).join('')}</div>` : ''}`;
  }
  panelBody.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-back]')) closeDetail();
    if (ev.target.closest('[data-tour]')) startTour();
  });

  function openPlace(p) {
    stopPlay();
    state.panel = 'place'; state.place = p; state.person = null;
    drawRoute(); renderPanel(); drawMarkers(); flyTo(p.ll, Math.max(3, transform.k)); syncURL(); openSheet();
  }
  function openPerson(p) {
    stopPlay();
    state.panel = 'person'; state.person = p; state.place = null;
    if (state.day < p.stopsX[0].day || state.day > p.stopsX[p.stopsX.length - 1].day) setDate(p.stopsX[0].day, true);
    drawRoute(); renderPanel(); drawMarkers(); fitStops(p); syncURL(); openSheet();
  }
  function openFaction(k) {
    state.panel = 'faction'; state.faction = k; state.place = null; state.person = null;
    drawRoute(); setHighlight(k); renderPanel(); syncURL(); openSheet();
  }
  let battleTimer = null;
  function openBattles() {
    stopPlay(); stopBattleTour();
    state.panel = 'battles'; state.battle = null; state.place = null; state.person = null;
    drawRoute(); renderPanel(); drawMarkers(); syncURL(); openSheet();
  }
  function openBattle(b, phase = 0) {
    if (!b) return;
    stopPlay(); stopBattleTour();
    if (tourTimer) { clearTimeout(tourTimer); tourTimer = null; }
    state.panel = 'battle'; state.battle = b; state.place = null; state.person = null; state.faction = null;
    state.phase = Math.max(0, Math.min(b.phases.length - 1, phase));
    if (state.hl) setHighlight(null);
    drawRoute();
    setDate(b.phases[state.phase].day, true);
    renderPanel(); drawMarkers(); fitBattle(b); animatePhase(); syncURL(); openSheet();
  }
  function setPhase(i) {
    const b = state.battle; if (!b) return;
    i = Math.max(0, Math.min(b.phases.length - 1, i));
    state.phase = i;
    const ph = b.phases[i];
    setDate(ph.day, true);
    markPhase(); fitBattle(b, i); animatePhase();
    speak(`${zhShort(ph.day)}${ph.tm ? ' ' + ph.tm : ''}${SEP}${ph.t}${STOP}${ph.x}`);
  }
  function startBattleTour() {
    const b = state.battle; if (!b) return;
    stopPlay();
    if (state.phase >= b.phases.length - 1) state.phase = -1;
    const step = () => {
      if (state.battle !== b || state.phase >= b.phases.length - 1) { stopBattleTour(); return; }
      setPhase(state.phase + 1);
      battleTimer = setTimeout(step, state.narrate ? 14000 : 5500);
      markPhase();
    };
    battleTimer = 1; step();
  }
  function stopBattleTour() {
    if (battleTimer && battleTimer !== 1) clearTimeout(battleTimer);
    battleTimer = null; markPhase();
  }
  function closeDetail() {
    stopBattleTour();
    if (state.panel === 'battle' || state.panel === 'battles') zoom.scaleExtent([1, 14]);
    state.battle = null;
    state.panel = 'era'; state.place = null; state.person = null; state.faction = null;
    setHighlight(null); drawRoute(); renderPanel(); drawMarkers(); syncURL();
  }
  function fitStops(p) {
    const pts = p.stopsX.map((s) => projection(s.place.ll));
    const [x0, x1] = d3.extent(pts, (d) => d[0]), [y0, y1] = d3.extent(pts, (d) => d[1]);
    const k = Math.min(8, 0.75 / Math.max((x1 - x0) / W, (y1 - y0) / H, 0.05));
    const t = d3.zoomIdentity.translate(W / 2 - k * (x0 + x1) / 2, H / 2 - k * (y0 + y1) / 2).scale(Math.max(1, k));
    svg.transition().duration(900).call(zoom.transform, t);
  }
  let tourTimer = null;
  function startTour() {
    const p = state.person; if (!p) return;
    stopPlay();
    let i = 0;
    const step = () => {
      if (state.person !== p || i >= p.stopsX.length) { tourTimer = null; return; }
      const s = p.stopsX[i++];
      setDate(s.day); flyTo(s.place.ll, 3.5, 1100);
      speak(`${zhDate(s.day)}${SEP}${s.place.zh}${STOP}${s.text}`);
      tourTimer = setTimeout(step, 3200);
    };
    step();
  }

  /* ---------- 时间轴 ---------- */
  const track = document.getElementById('track');
  const thumb = document.getElementById('thumb');
  const thumbLabel = document.getElementById('thumb-label');
  const pct = (d) => ((d - START) / (END - START)) * 100;
  function buildTimeline() {
    const segs = ERAS.map((e) => `<div class="era-seg" style="left:${pct(e.fromDay)}%;width:${pct(e.toDay + 1) - pct(e.fromDay)}%;background:${e.tint}" title="${e.title}"><span>${e.title}</span></div>`).join('');
    const ticks = EVENTS.map((e) => `<i class="tick${e.major ? ' major' : ''}" style="left:${pct(e.day)}%" data-ev="${e.id}" title="${zhDate(e.day)} ${e.t}"></i>`).join('');
    const years = [1942, 1943, 1944, 1945].map((y) => `<b class="year" style="left:${pct(toDay(y + '-01-01'))}%">${y}</b>`).join('');
    const snapsM = snaps.map((s) => `<i class="snapm" style="left:${pct(s.day)}%" title="${t('snapMark', s.title)}"></i>`).join('');
    document.getElementById('track-segs').innerHTML = segs + snapsM;
    document.getElementById('track-ticks').innerHTML = ticks + years;
  }
  function dayFromX(clientX) {
    const r = track.getBoundingClientRect();
    return START + ((clientX - r.left) / r.width) * (END - START);
  }
  track.addEventListener('pointerdown', (ev) => {
    const tick = ev.target.closest('.tick');
    if (tick) { jumpToEvent(EVENTS.find((e) => e.id === tick.dataset.ev)); return; }
    stopPlay();
    track.setPointerCapture(ev.pointerId);
    setDate(dayFromX(ev.clientX));
    const move = (e) => setDate(dayFromX(e.clientX));
    const up = () => { track.removeEventListener('pointermove', move); track.removeEventListener('pointerup', up); };
    track.addEventListener('pointermove', move); track.addEventListener('pointerup', up);
  });
  function renderTimeline() {
    thumb.style.left = pct(state.day) + '%';
    thumbLabel.textContent = `${zhDate(state.day)} · ${eraAt(state.day).title}`;
    document.getElementById('date-input').value = iso(state.day);
  }

  /* ---------- 主渲染 ---------- */
  function setDate(d, silent) {
    const day = clampDay(d);
    if (day === state.day && !silent) return;
    state.day = day;
    render();
  }
  function render(force) {
    drawSnapshot(force);
    drawMarkers();
    drawRoute();
    renderTimeline();
    renderDateCard();
    const era = eraAt(state.day);
    if (state.panel === 'era' && (force || era.key !== state.eraKey)) renderEraPanel();
    else if (state.panel === 'era') { const s = snaps[state.snapIdx]; const sn = panelBody.querySelector('.p-snap'); if (sn) sn.innerHTML = `<h3>${t('situation', s.title)}</h3><p>${s.overview}</p>`; markCurrentEvent(); }
    else if (state.panel === 'person') renderPersonPanel();
    else if (state.panel === 'battle') {
      const b = state.battle;
      if (b.phases[state.phase].day !== state.day) {
        let i = 0; b.phases.forEach((p, j) => { if (p.day <= state.day) i = j; });
        if (i !== state.phase) { state.phase = i; markPhase(); state.animT = 1; drawBattle(); }
      }
    }
    else if (state.panel === 'place') { const bar = panelBody.querySelector('.ctl-bar .now'); if (bar) bar.style.left = pct(state.day) + '%'; markCurrentEvent(); }
    syncURL();
  }

  function jumpToEvent(e) {
    stopPlay();
    setDate(e.day, true);
    if (e.place) flyTo(e.place.ll, Math.max(3, transform.k));
    const li = panelBody.querySelector(`[data-ev="${e.id}"]`);
    if (li) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function stepEvent(dir) {
    stopPlay();
    const target = dir > 0 ? eventDays.find((d) => d > state.day) : [...eventDays].reverse().find((d) => d < state.day);
    if (target == null) return;
    setDate(target);
    const e = EVENTS.find((x) => x.day === target && x.place) || EVENTS.find((x) => x.day === target);
    if (e.place) flyTo(e.place.ll, Math.max(2.2, transform.k));
    speak(`${zhDate(e.day)}${SEP}${e.t}`);
    const li = panelBody.querySelector(`[data-ev="${e.id}"]`);
    if (li) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* ---------- 自动播放 ---------- */
  let raf = null, last = 0, acc = 0, hold = 0;
  const playBtn = document.getElementById('play');
  function startPlay() {
    if (state.day >= END) setDate(START);
    if (tourTimer) { clearTimeout(tourTimer); tourTimer = null; }
    state.playing = true; playBtn.classList.add('on'); playBtn.setAttribute('aria-label', t('pause')); playBtn.title = t('pause');
    last = performance.now(); acc = state.day;
    raf = requestAnimationFrame(tick);
  }
  function stopPlay() {
    state.playing = false; playBtn.classList.remove('on'); playBtn.setAttribute('aria-label', t('play')); playBtn.title = t('play');
    if (raf) cancelAnimationFrame(raf); raf = null;
  }
  function tick(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (hold > 0) { hold -= dt; raf = requestAnimationFrame(tick); return; }
    const prev = state.day;
    acc += dt * 14 * state.speed;
    const next = clampDay(acc);
    const crossed = EVENTS.filter((e) => e.day > prev && e.day <= next);
    setDate(next);
    if (crossed.length) {
      const major = crossed.find((e) => e.major);
      const e = major || crossed[0];
      if (major) hold = 1.6 / Math.sqrt(state.speed);
      speak(`${zhDate(e.day)}${SEP}${e.t}`);
    }
    if (state.day >= END) { stopPlay(); return; }
    raf = requestAnimationFrame(tick);
  }
  playBtn.addEventListener('click', () => (state.playing ? stopPlay() : startPlay()));
  document.getElementById('prev').addEventListener('click', () => stepEvent(-1));
  document.getElementById('next').addEventListener('click', () => stepEvent(1));
  document.getElementById('speed').addEventListener('click', (e) => {
    state.speed = state.speed >= 4 ? 1 : state.speed * 2;
    e.currentTarget.textContent = state.speed + '×';
  });
  document.getElementById('date-input').addEventListener('change', (e) => { if (e.target.value) { stopPlay(); setDate(toDay(e.target.value)); } });

  /* ---------- 语音 ---------- */
  const narrBtn = document.getElementById('narrate');
  narrBtn.addEventListener('click', () => {
    state.narrate = !state.narrate;
    narrBtn.classList.toggle('on', state.narrate);
    if (!state.narrate && 'speechSynthesis' in window) speechSynthesis.cancel();
  });
  function speak(text) {
    if (!state.narrate || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = I18N.speechLang; u.rate = 1.05;
    speechSynthesis.speak(u);
  }

  /* ---------- 图层菜单 ---------- */
  const layersMenu = document.getElementById('layers-menu');
  document.getElementById('layers-btn').addEventListener('click', (e) => { e.stopPropagation(); layersMenu.hidden = !layersMenu.hidden; });
  document.addEventListener('click', (e) => { if (!layersMenu.contains(e.target)) layersMenu.hidden = true; });
  layersMenu.querySelectorAll('input').forEach((inp) => {
    inp.checked = state.layers[inp.name];
    inp.addEventListener('change', () => {
      state.layers[inp.name] = inp.checked;
      gGrat.attr('display', state.layers.graticule ? null : 'none');
      state.snapIdx = -1; render(true);
    });
  });
  document.getElementById('reset').addEventListener('click', resetView);
  document.getElementById('battles-btn').addEventListener('click', openBattles);

  /* ---------- 搜索 ---------- */
  const q = document.getElementById('search');
  const results = document.getElementById('results');
  const index = [
    // 搜索键同时包含当前语言、英文与中文原名，便于跨语言检索
    ...BATTLES.map((b) => ({ type: t('t_battle'), label: b.zh, sub: zhDate(b.fromDay), key: [b.zh, b.en, b._zh].join(' ').toLowerCase(), go: () => openBattle(b) })),
    ...PERSONS.map((p) => ({ type: t('t_person'), label: p.zh, sub: sub(p.en, p.span), key: [p.zh, p.en, p._zh].join(' ').toLowerCase(), go: () => openPerson(p) })),
    ...PLACES.map((p) => ({ type: t('t_place'), label: p.zh, sub: p.en, key: [p.zh, p.en, p._zh].join(' ').toLowerCase(), go: () => openPlace(p) })),
    ...EVENTS.map((e) => ({ type: t('t_event'), label: e.t, sub: zhDate(e.day), key: [e.t, e._zh, e.place && e.place.zh, e.place && e.place._zh].join(' ').toLowerCase(), go: () => { closeDetail(); jumpToEvent(e); } })),
    ...Object.entries(FACTIONS).filter(([k]) => k !== 'neutral').map(([k, f]) => ({ type: t('t_faction'), label: f.name, sub: f.en, key: [f.name, f.en, f._zh].join(' ').toLowerCase(), go: () => openFaction(k) }))
  ];
  let hits = [], active = 0;
  function showResults() {
    const v = q.value.trim().toLowerCase();
    if (!v) {
      hits = PERSONS.map((p) => index.find((x) => x.label === p.zh && x.type === t('t_person')));
      results.innerHTML = `<div class="r-hint">${t('searchHint')}</div>` + hits.map((h, i) => `<button data-i="${i}" class="${i === active ? 'act' : ''}"><em>${h.type}</em>${h.label}<small>${h.sub}</small></button>`).join('');
    } else {
      hits = index.filter((x) => x.key.includes(v)).slice(0, 12);
      results.innerHTML = hits.length ? hits.map((h, i) => `<button data-i="${i}" class="${i === active ? 'act' : ''}"><em>${h.type}</em>${h.label}<small>${h.sub}</small></button>`).join('') : `<div class="r-hint">${t('notFound')}</div>`;
    }
    results.hidden = false;
  }
  q.addEventListener('focus', () => { active = 0; showResults(); });
  q.addEventListener('input', () => { active = 0; showResults(); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { active = Math.min(hits.length - 1, active + 1); showResults(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { active = Math.max(0, active - 1); showResults(); e.preventDefault(); }
    else if (e.key === 'Enter' && hits[active]) { hits[active].go(); q.blur(); results.hidden = true; }
    else if (e.key === 'Escape') { q.blur(); results.hidden = true; }
  });
  results.addEventListener('mousedown', (e) => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    e.preventDefault(); hits[+b.dataset.i].go(); q.value = ''; q.blur(); results.hidden = true;
  });
  q.addEventListener('blur', () => setTimeout(() => (results.hidden = true), 120));

  /* ---------- 键盘 ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === ' ') { e.preventDefault(); state.playing ? stopPlay() : startPlay(); }
    else if (e.key === 'ArrowRight') state.panel === 'battle' ? (stopBattleTour(), setPhase(state.phase + 1)) : stepEvent(1);
    else if (e.key === 'ArrowLeft') state.panel === 'battle' ? (stopBattleTour(), setPhase(state.phase - 1)) : stepEvent(-1);
    else if (e.key === 'Escape') closeDetail();
    else if (e.key === '/') { e.preventDefault(); q.focus(); }
  });

  /* ---------- 移动端底部面板 ---------- */
  const sheetBtn = document.getElementById('sheet-toggle');
  function openSheet() { panel.classList.add('open'); }
  sheetBtn.addEventListener('click', () => panel.classList.toggle('open'));

  /* ---------- URL ---------- */
  let urlTimer = null;
  function syncURL() {
    clearTimeout(urlTimer);
    urlTimer = setTimeout(() => {
      const u = new URLSearchParams();
      u.set('date', iso(state.day));
      if (state.place) u.set('place', state.place.id);
      if (state.person) u.set('person', state.person.id);
      if (state.panel === 'faction') u.set('faction', state.faction);
      if (state.panel === 'battle') { u.set('battle', state.battle.id); u.set('step', state.phase + 1); }
      if (I18N.fromURL) u.set('lang', LANG);
      const cur = new URLSearchParams(location.search).get('ship');
      if (cur) u.set('ship', cur);
      history.replaceState(null, '', '?' + u.toString());
    }, 250);
  }
  function readURL() {
    const u = new URLSearchParams(location.search);
    if (u.get('date')) { const d = toDay(u.get('date')); if (!isNaN(d)) state.day = clampDay(d); }
    const pl = placeById.get(u.get('place'));
    const pe = PERSONS.find((p) => p.id === u.get('person'));
    const fa = u.get('faction');
    const bt = BATTLES.find((b) => b.id === u.get('battle'));
    const shipId = u.get('ship');
    const shipData = shipId && window.DAMAGE && window.DAMAGE.SHIPS.find((s) => s.id === shipId);
    const btFromShip = shipData ? BATTLES.find((b) => b.id === shipData.battle) : null;
    if (shipData) setTimeout(() => window.DAMAGE.open(shipId), 400);
    if (bt || btFromShip) setTimeout(() => openBattle(bt || btFromShip, (+u.get('step') || 1) - 1), 50);
    else if (u.get('battles') !== null) setTimeout(openBattles, 50);
    else if (pl) setTimeout(() => openPlace(pl), 50);
    else if (pe) setTimeout(() => openPerson(pe), 50);
    else if (fa && FACTIONS[fa]) setTimeout(() => openFaction(fa), 50);
  }

  svg.on('click', () => { if (state.panel === 'place') closeDetail(); });
  window.addEventListener('resize', () => { clearTimeout(window.__rz); window.__rz = setTimeout(resize, 150); });

  buildTimeline();
  loadMap();
})();
