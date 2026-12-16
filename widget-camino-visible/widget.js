// Mi día con propósito: próximo evento, hábitos con cariño y una lista donde escribir
const M = Modifier, P = ColorProvider, DAY = 86400000;
const K = { ground: P("#FBF1DC", "#2B2118"), ink: P("#2E2012", "#FFF6E6"), soft: P("#6B5640", "#CDBFA8"), box: P("#EBD6A6", "#403123"), accent: P("#5B3F9E", "#D2C2F5"), onAccent: P("#FFF6E6", "#2B2118"),
  corn: P("#F2C230", "#E9B92A"), onCorn: P("#2E2012", "#2B2118"), track: P("#DCC68E", "#4A3A28") };
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const label = (K, text, icon, m = M) => Row(m, { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(6) }, icon ? Icon(icon, M.size(20), { tint: K.ink }) : null, say(text, 15, FontWeight.Normal, K.soft));
const heroSize = (value, room, most = 34) => [48, 34, 28].find(s => s <= most && [...String(value)].reduce((w, c) => w + (/[a-z .,:]/.test(c) ? 0.52 : c > "⹿" ? 1 : 0.6), 0) * s <= room * 0.92) ?? 20;
const pair = (K, title, meta, size = 15, m = M, lines = 1) => Column(m, { verticalArrangement: Arrangement.spacedBy(size > 13 ? 6 : 4) }, say(title, size, FontWeight.SemiBold, K.ink, M, { maxLines: lines }), meta ? say(meta, size, FontWeight.Normal, K.soft) : null);
const pill = (text, onClick, fill, ink, m = M, high = 40, icon, enabled = true) => Button(m.height(high), { onClick, enabled, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ start: icon ? 12 : 14, end: icon ? 16 : 14 }) }, icon ? [Icon(icon, M.size(20), { bold: true }), Spacer(M.width(6))] : null, say(text, 15, FontWeight.SemiBold));
const quiet = (K, text, onClick, size = 15, m = M, high = 32) => OutlinedButton(m.height(high), { onClick, shape: CircleShape, border: BorderStroke(1, K.soft), colors: ButtonDefaults.outlinedButtonColors({ contentColor: K.ink }), contentPadding: PaddingValues({ horizontal: 12 }) }, say(text, size, FontWeight.Medium));
const disc = (icon, says, onClick, fill, ink, m = M, size = 40) => FilledIconButton(m.size(size), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
const tick = (done, ring, fill, mark, says) => Box((done ? M.size(22).background(fill, CircleShape) : M.size(22).border(2, ring, CircleShape)).semantics({ contentDescription: says }), { contentAlignment: Alignment.Center }, done ? Icon("check", M.size(14), { tint: mark, bold: true }) : null);
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));
const tag = (text, width, size) => Box(M.width(width).heightIn({ min: size > 13 ? 36 : 30 }).background(K.corn, RoundedCornerShape(10)), { contentAlignment: Alignment.Center }, say(text, size, FontWeight.Bold, K.onCorn));
const isFull = st => unescape(encodeURIComponent(JSON.stringify(st))).length > 54000;
const HEART = "M10 16.8C10 16.8 2.8 12.8 2.8 7.8C2.8 5.6 4.5 3.8 6.7 3.8C8.1 3.8 9.3 4.6 10 5.8C10.7 4.6 11.9 3.8 13.3 3.8C15.5 3.8 17.2 5.6 17.2 7.8C17.2 12.8 10 16.8 10 16.8Z";
const heart = s => Canvas(M.size(s), { viewport: [20, 20] }, d => d.drawPath({ path: Path(HEART), color: K.accent }));
const dayAt = (y, m, d) => Date.UTC(y, m - 1, d) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const daysUntil = (when, now, zone) => dayOf(when, zone) - dayOf(now, zone);
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);
const dayOfYear = day => day - dayAt(partsOf(day).year, 1, 1) + 1;
const streak = (markOf, today) => { if (markOf(today) === false) return 0; let n = 0; for (let day = markOf(today) ? today : today - 1; markOf(day) && n < 3660; day--) n++; return n; };
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

const TABS = ["Hoy", "Hacer", "Ideas", "Gracias"];
const HINT = { Hacer: "Anotá lo importante", Ideas: "Guardá tu idea", Gracias: "Un gracias del día" };
const HAB = [{ k: "Meditar", ic: "sunHorizon", at: 6, say: "Empezá en calma con Dios: cinco minutos alcanzan." }, { k: "Historias", ic: "camera", at: 14, say: "Grabá tus historias: contá un poquito de tu día." },
  { k: "Ejercicio", ic: "activity", at: 18, say: "Movete 15 minutos: tu cuerpo es un regalo." }, { k: "Leer", ic: "book", at: 21, say: "Leé una página y agradecé el día antes de dormir." }];
const VERSES = [["Estad quietos, y conoced que yo soy Dios.", "Salmo 46:10"], ["Todo lo puedo en Cristo que me fortalece.", "Filipenses 4:13"], ["No temas, porque yo estoy contigo.", "Isaías 41:10"],
  ["Porque por fe andamos, no por vista.", "2 Corintios 5:7"], ["Fíate de Jehová de todo tu corazón.", "Proverbios 3:5"], ["Fiel es el que os llama, el cual también lo hará.", "1 Tesalonicenses 5:24"],
  ["Si Dios es por nosotros, ¿quién contra nosotros?", "Romanos 8:31"], ["Pedid, y se os dará; buscad, y hallaréis.", "Mateo 7:7"], ["Encomienda a Jehová tu camino, y confía en él; y él hará.", "Salmo 37:5"]];
const CONTA = ["Contá qué cocinaste hoy y qué te enseñó la espera.", "Mostrá tu pintura de hoy y qué quisiste decir.", "Contá algo que te pasó hoy y qué descubriste.", "Compartí la creencia que soltaste esta semana.",
  "Mostrá un detalle chiquito que otros pasan por alto.", "Contá cómo fue tu proceso hoy, sin filtros.", "Contá una oración o un versículo que te sostuvo."];
const INVITA = ["Escribime y conversamos en una sesión experimental.", "Te invito a una sesión experimental de mentoría.", "¿Querés mostrarte con propósito? Escribime y conversamos.", "Sesión experimental: escribime por mensaje privado.",
  "Si sentís el llamado, escribime y lo vemos juntas.", "Tu sensibilidad es un valor: escribime y conversamos.", "Contame en los comentarios y te cuento de la sesión."];
const SEMILLA = ["2026-12-28", "2027-01-01"];
const WEATHER = "https://www.google.com/search?q=clima+Crespo+Entre+R%C3%ADos", AGENDA = "https://www.google.com/calendar";
const seen = r => { if (!r.text) return r.data; try { return JSON.parse(r.text); } catch { return JSON.parse("[" + r.text.replace(/}\n{/g, "},{") + "]"); } };
const joinOf = e => { let u = e.hangoutLink || (Array.isArray(e.conferenceData?.entryPoints) ? e.conferenceData.entryPoints.find(p => p.entryPointType === "video")?.uri : null); if (typeof u !== "string") return null; u = u.replace(/^https:\/\/[a-z0-9-]+\.zoom\.us\/j\//, "https://zoom.us/j/");
  return /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(u) || /^https:\/\/(teams\.microsoft\.com\/(l\/meetup-join|meet)|teams\.live\.com\/meet|zoom\.us\/j)\//.test(u) ? u : null; };
const linkOf = e => (typeof e.htmlLink === "string" && e.htmlLink.startsWith("https://www.google.com/") ? e.htmlLink : null);
const pick = (evs, now) => evs.find(e => e.s <= now && e.e > now && now - e.s < 600000) || evs.find(e => e.s > now && e.s - now <= 600000) || evs.filter(e => e.s <= now && e.e > now).pop() || evs.find(e => e.s > now);

widget = {
  initialState: { tab: "Hoy", lists: { Hacer: [], Ideas: [], Gracias: [] }, log: {}, events: [], okAt: 0, n: 1 },
  refreshMinutes: 30,
  async load(ctx) {
    const z = ctx.timeZone, h = Math.floor(ctx.now / 3600000) * 3600000;
    const iso = t => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: z, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(new Date(t))) p[type] = value; return p.year + "-" + p.month + "-" + p.day + "T" + p.hour + ":" + p.minute + ":" + p.second; };
    const d = seen(await connector.call("list_events", { startTime: iso(h - 3 * 3600000), endTime: iso(h + 14 * DAY), orderBy: "startTime", pageSize: 10 }));
    if (!d || typeof d !== "object" || (d.events !== undefined && !Array.isArray(d.events))) throw new Error("calendar shape");
    ctx.state.events = (d.events || []).filter(e => e.start?.dateTime && e.end?.dateTime && e.status !== "cancelled" && !(Array.isArray(e.attendees) && e.attendees.some(a => a.self && a.responseStatus === "declined")))
      .map(e => ({ t: String(e.summary || "Sin título").slice(0, 80), s: Date.parse(e.start.dateTime), e: Date.parse(e.end.dateTime), u: linkOf(e), j: joinOf(e) })).filter(e => e.e > ctx.now).slice(0, 8);
    ctx.state.okAt = ctx.now;
  },
  timeline(ctx) {
    const out = new Set(), d = new Date(ctx.now);
    for (let k = 0; k < 2; k++) for (const h of [0, 6, 14, 18, 21]) { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k, h, 0, 5).getTime(); if (t > ctx.now) out.add(t); }
    for (const e of ctx.state.events.slice(0, 2)) for (const t of [e.s - 600000, e.s, e.e]) if (t > ctx.now) out.add(t);
    return [...out].sort((a, b) => a - b).slice(0, 16).map(at => ({ at, state: {} }));
  },
  actions: {
    async refresh(ctx) { await widget.load(ctx); },
    tab(ctx, a) { if (TABS.includes(a.tab)) ctx.state.tab = a.tab; },
    next(ctx) { const L = ctx.size === "tall" ? TABS.slice(1) : TABS, i = L.indexOf(ctx.state.tab); ctx.state.tab = L[(i + 1) % L.length]; },
    habit(ctx, a) { const s = ctx.state, t = dayOf(ctx.now, ctx.timeZone), d = [...(s.log[t] || [0, 0, 0, 0])]; d[a.i] = d[a.i] ? 0 : 1; s.log[t] = d; for (const k of Object.keys(s.log)) if (+k < t - 45) delete s.log[k]; },
    tick(ctx, a) { const s = ctx.state, L = s.tab; if (s.lists[L]) s.lists[L] = s.lists[L].map(x => (x.id === a.id ? { ...x, d: x.d ? 0 : 1 } : x)); },
    add(ctx, a) {
      const s = ctx.state, t = String(a.text ?? "").trim(); if (!t) return;
      const L = s.tab === "Hoy" ? "Ideas" : s.tab; let l = s.lists[L];
      if (l.length >= 40 || isFull(s)) { const i = l.map(x => !!x.d).lastIndexOf(true); if (i < 0) throw new Error("full"); l = l.filter((_, j) => j !== i); }
      s.lists[L] = [{ id: s.n++, t }, ...l]; s.tab = L;
    },
  },
  leftOut: { small: ["tab", "next", "tick", "habit", "refresh"], wide: ["tab", "next", "tick", "refresh"], tall: ["tab", "next", "tick", "refresh"], large: ["tab", "next", "tick"] },
  render(ctx) {
    const s = ctx.state, W = ctx.width, H = ctx.height, E = edge(ctx), z = ctx.timeZone, now = ctx.now, today = dayOf(now, z), size = ctx.size;
    const hour = +formatOf("en-GB", { timeZone: z, hour: "numeric", hourCycle: "h23" }).format(new Date(now));
    const hm = t => formatOf(ctx.locale, { timeZone: z, hour: "2-digit", minute: "2-digit", hour12: ctx.units.hours === 12 }).format(new Date(t));
    const dn = s.log[today] || [0, 0, 0, 0], got = dn.filter(Boolean).length, ev = pick(s.events, now), dd = ev ? daysUntil(ev.s, now, z) : 0;
    const whenS = !ev ? "Libre" : ev.s <= now ? "Ahora" : ev.s - now < 3600000 ? Math.ceil((ev.s - now) / 60000) + " min" : hm(ev.s);
    const when = !ev ? "Agenda libre" : ev.s <= now ? "En curso" : ev.s - now < 3600000 ? "En " + whenS : (dd <= 0 ? "Hoy " : dd === 1 ? "Mañana " : cap(sayDay(dayOf(ev.s, z), ctx.locale, { weekday: "short" }).replace(".", "")) + " ") + hm(ev.s);
    const wt = room => (when.length * 11.6 + 24 <= room ? when : whenS), hero = room => { const t = wt(room), sz = [28, 20, 17, 15, 13].find(z2 => t.length * 0.62 * z2 <= room - 24) ?? 13; return tag(t, Math.min(room, Math.ceil(t.length * 0.62 * sz) + 24), sz); };
    const evT = (sz, lines, m = M) => (ev ? say(ev.t, sz, FontWeight.SemiBold, K.ink, m, { maxLines: lines }) : say("Un respiro", sz, FontWeight.SemiBold, K.ink, m, { autoSize: TextAutoSize.StepBased({ minFontSize: 13, maxFontSize: sz }) }));
    const join = (m, high, icon) => (ev ? pill(ev.j ? "Unirme" : "Abrir", openUrl(ev.j || ev.u || AGENDA), K.accent, K.onAccent, m, high, ev.j && icon ? "arrowUpRight" : null) : pill("Agenda", openUrl(AGENDA), K.accent, K.onAccent, m, high));
    const add = sz => disc("add", "Anotar", action("add"), K.accent, K.onAccent, M, sz);
    const tile = (i, sz) => { const h = HAB[i], on = !!dn[i], due = !on && h.at <= hour; let m = M.size(sz).background(on ? K.corn : K.box, RoundedCornerShape(12)); if (due) m = m.border(2, K.accent, RoundedCornerShape(12));
      return Box(m.clickable(action("habit", { i })).semantics({ contentDescription: h.k + (on ? ", hecho" : due ? ", toca ahora" : ", pendiente") }), { contentAlignment: Alignment.Center }, Icon(on ? "check" : h.ic, M.size(20), { tint: on ? K.onCorn : K.ink, bold: on })); };
    const st = streak(d => ((s.log[d] || []).some(Boolean) ? 1 : d === today ? undefined : false), today), stTxt = st > 0 ? count(st, "día", "días") + " seguidos" : "Hoy empezás";
    const shell = node => Surface({ color: K.ground, contentColor: K.ink }, node);
    const row4 = (sz, m = M.fillMaxWidth()) => Row(m, { horizontalArrangement: Arrangement.SpaceBetween }, HAB.map((h, i) => tile(i, sz)));
    const late = HAB.map((h, i) => (!dn[i] && h.at <= hour ? i : -1)).filter(i => i >= 0).pop() ?? -1, first = HAB.findIndex((h, i) => !dn[i]), pk = late >= 0 ? late : first;
    const n = dayOfYear(today), wk = partsOf(today).weekday, dS = daysUntil(SEMILLA[0], now, z), dE = daysUntil(SEMILLA[1], now, z);
    const hoy = [got === 4 ? { t: "Hoy cuidaste tu día con cariño.", m: "Hábitos" } : { t: HAB[pk].say, m: late >= 0 ? "Ahora" : "Después" },
      dE >= 0 ? { t: dS > 0 ? "Faltan " + count(dS, "día", "días") + " para el Desafío Semilla." : "Desafío Semilla: día " + (1 - dS) + " de 5.", m: "Semilla" } : null,
      { t: VERSES[n % VERSES.length][0] + " (" + VERSES[n % VERSES.length][1] + ")", m: "Versículo" }, { t: CONTA[n % CONTA.length], m: "Contá hoy" }, { t: INVITA[n % INVITA.length], m: "Invitá" },
      wk === 6 ? { t: "Un paseo con tu hijo, sin teléfono, cara a cara.", m: "Sábado" } : wk === 0 ? { t: "Si hay algo para donar, publicalo en tu canal solidario.", m: "Domingo" } : null].filter(Boolean);
    const listNode = (m, room, narrow, hoyOK) => {
      const tab = s.tab === "Hoy" && !hoyOK ? "Ideas" : s.tab, isHoy = tab === "Hoy", rs = 13, data = isHoy ? hoy.map((r, i) => ({ ...r, id: i })) : s.lists[tab];
      if (!data.length) return Column(m.fillMaxWidth(), { verticalArrangement: Arrangement.Center, horizontalAlignment: Alignment.CenterHorizontally }, say(HINT[tab], 13, FontWeight.Normal, K.soft, M, { maxLines: 2, textAlign: TextAlign.Center }));
      const k = Math.max(1, Math.min(data.length, fits(room, hoyOK ? 46 : 40, ctx))), base = M.fillMaxWidth().fillParentMaxHeight(1 / k), mid = { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(narrow ? 8 : 12) };
      const nm = (i, x) => (x.d ? "Hecho, " : "Pendiente, ") + (i + 1) + " de " + data.length;
      return LazyColumn(m, itemsIndexed(data, { key: (i, x) => x.id }, (i, x) => isHoy ? Row(base, mid, say(x.m, 13, FontWeight.Normal, K.soft, M.width(76)), say(x.t, 13, FontWeight.Medium, K.ink, M.weight(1), { maxLines: 2 }))
        : tab === "Gracias" ? Row(base, mid, heart(18), say(x.t, rs, FontWeight.Medium, K.ink, M.weight(1), { maxLines: 2 }))
        : Row(base.toggleable(!!x.d, action("tick", { id: x.id })), mid, tick(!!x.d, K.soft, K.accent, K.onAccent, nm(i, x)), say(x.t, rs, FontWeight.Medium, x.d ? K.soft : K.ink, M.weight(1), { maxLines: 2 }))));
    };
    const cnt = s.lists.Hacer.filter(x => !x.d).length, tname = t => (t === "Hacer" && cnt ? "Hacer " + cnt : t), center = { verticalAlignment: Alignment.CenterVertically };

    if (size === "small") {
      const tight = H < 190, IW = W - 2 * E;
      if (tight) return shell(Column(M.fillMaxSize().padding(E), hero(IW), Spacer(M.height(4)), Row(M.fillMaxWidth(), { ...center, horizontalArrangement: Arrangement.spacedBy(4) }, evT(15, 1, M.weight(1)), add(32)), Spacer(M.weight(1)), join(M.fillMaxWidth(), 40, false)));
      return shell(Column(M.fillMaxSize().padding(E), Row(M.fillMaxWidth(), center, label(K, "Próximo", null, M.weight(1)), add(36)), Spacer(M.height(4)), hero(IW), Spacer(M.height(4)), evT(15, 2), Spacer(M.weight(1)), join(M.fillMaxWidth(), 40, IW >= 130)));
    }
    if (size === "wide") {
      const flat = H < 160, IW = W - 2 * E;
      if (flat) return shell(Row(M.fillMaxSize().padding(E), { ...center, horizontalArrangement: Arrangement.spacedBy(8) }, Column(M.weight(1), hero(IW - 140), Spacer(M.height(2)), evT(15, 1)), join(M.width(88), 36), add(36)));
      return shell(Column(M.fillMaxSize().padding(E),
        Row(M.fillMaxWidth(), { ...center, horizontalArrangement: Arrangement.spacedBy(8) }, Column(M.weight(1), hero(IW - 104), Spacer(M.height(2)), evT(15, 1)), join(M.width(96), 40)),
        H >= 190 ? [Spacer(M.height(6)), say(hoy[0].t, 13, FontWeight.Normal, K.soft, M, { maxLines: 2 })] : null, Spacer(M.weight(1)),
        Row(M.fillMaxWidth(), { ...center, horizontalArrangement: Arrangement.spacedBy(8) }, row4(34, M.weight(1)), add(40))));
    }
    const IW = W - 2 * E, ultra = IW < 128, big = size === "large", chips = big && IW >= 280, labels = big && IW >= 300, hoyOK = IW >= 280, band = H - 2 * E, ts = IW >= 150 ? 34 : 32;
    const wideEv = big && IW >= 200, evH = wideEv ? 58 : 106, habH = ultra ? 74 : labels ? 36 : ts, hdr = 0, used = 36 + 8 + evH + 10 + hdr + habH + (H >= 480 && big ? 30 : 0) + 40, showList = band - used >= 96;
    const head = Row(M.fillMaxWidth(), { ...center, horizontalArrangement: Arrangement.spacedBy(4) }, label(K, "Próximo", null, M.weight(1)), labels ? say(stTxt, 13, FontWeight.Normal, K.soft) : null,
      big ? [IW >= 280 ? IconButton(M.size(36), { onClick: openUrl(WEATHER) }, Icon("cloud", M.size(20), { tint: K.ink, contentDescription: "Clima en Crespo" })) : null, IconButton(M.size(36), { onClick: action("refresh") }, Icon("arrowClockwise", M.size(20), { tint: K.ink, contentDescription: "Actualizar" }))] : null, add(36));
    const evBlock = wideEv ? Row(M.fillMaxWidth(), { ...center, horizontalArrangement: Arrangement.spacedBy(8) }, Column(M.weight(1), hero(IW - 120), Spacer(M.height(4)), evT(15, 1)), join(M.width(112), 40, true))
      : Column(M.fillMaxWidth(), hero(IW), Spacer(M.height(4)), evT(15, 1), Spacer(M.height(8)), join(M.fillMaxWidth(), 40, IW >= 130));
    const habits = [hdr ? Row(M.fillMaxWidth().padding({ bottom: 6 }), center, say("Hábitos " + got + "/4", 15, FontWeight.SemiBold, K.ink, M.weight(1)), labels ? say(stTxt, 13, FontWeight.Normal, K.soft) : null) : null,
      ultra ? Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(6) }, Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.SpaceBetween }, tile(0, 34), tile(1, 34)), Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.SpaceBetween }, tile(2, 34), tile(3, 34)))
        : Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.SpaceBetween }, HAB.map((h, i) => tile(i, labels ? 36 : ts)))];
    const hist = big && H >= 480 ? Row(M.fillMaxWidth().padding({ top: 10 }), { ...center, horizontalArrangement: Arrangement.SpaceBetween }, say("7 días", 13, FontWeight.Normal, K.soft),
      [6, 5, 4, 3, 2, 1, 0].map(o => { const c = (s.log[today - o] || []).filter(Boolean).length; return Box(M.size(o === 0 ? 22 : 18).background(c ? K.accent : K.track, CircleShape).alpha(c ? 0.4 + 0.15 * c : 1)); })) : null;
    const tabs = !showList ? null : chips ? Row(M.fillMaxWidth().padding({ top: 8 }), { horizontalArrangement: Arrangement.spacedBy(6) }, TABS.map(t => { const on = t === s.tab;
      return Box(M.weight(1).height(32).background(on ? K.accent : K.box, CircleShape).selectable(on, action("tab", { tab: t })), { contentAlignment: Alignment.Center }, say(tname(t), 13, on ? FontWeight.Bold : FontWeight.Medium, on ? K.onAccent : K.ink)); }))
      : Row(M.fillMaxWidth().padding({ top: 8 }), quiet(K, tname(size === "tall" && s.tab === "Hoy" ? "Ideas" : !hoyOK && s.tab === "Hoy" ? "Ideas" : s.tab) + "  ›", action("next"), 13, M.fillMaxWidth(), 32));
    return shell(Column(M.fillMaxSize().padding({ horizontal: E, top: E, bottom: E - 4 }), head, Spacer(M.height(8)), evBlock, Spacer(M.height(10)), habits, hist, tabs,
      showList ? listNode(M.weight(1).padding({ top: 4 }), band - used - 4, !hoyOK, hoyOK) : Spacer(M.weight(1))));
  },
};
