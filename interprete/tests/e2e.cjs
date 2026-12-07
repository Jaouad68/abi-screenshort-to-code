// Tests de bout en bout de l'Interprète, avec micro, voix et traduction simulés.
// Lancer : node interprete/tests/e2e.cjs [url]   (par défaut http://localhost:8766/)
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:8766/';

const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  desktop: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
};
// Listes de voix proches de celles des appareils réels
const VOICES = {
  iphone: [
    ['Sinji (Enhanced)', 'zh-HK'], ['Sinji', 'zh-HK'], ['Meijia (Premium)', 'zh-TW'], ['Meijia', 'zh-TW'],
    ['Tingting', 'zh-CN'], ['Lili (Enhanced)', 'zh-CN'], ['Thomas', 'fr-FR'], ['Amélie (Enhanced)', 'fr-CA'],
    ['Audrey (Premium)', 'fr-FR'], ['Samantha', 'en-US'], ['Albert', 'en-US'], ['Bad News', 'en-US'], ['Kyoko', 'ja-JP'],
  ],
  iphoneNoMandarin: [['Sinji (Enhanced)', 'zh-HK'], ['Meijia', 'zh-TW'], ['Thomas', 'fr-FR']],
  android: [['Chinese China', 'zh_CN'], ['Chinese Hong Kong', 'zh_HK'], ['French France', 'fr_FR']],
  desktop: [['Google 粤語（香港）', 'zh-HK'], ['Google 國語（臺灣）', 'zh-TW'], ['Google 普通话（中国大陆）', 'zh-CN'], ['Google français', 'fr-FR']],
  none: [],
};
// Petit dictionnaire de traduction (format de translate.googleapis.com)
const DICT = {
  'fr>zh-CN': { 'Je veux manger': '我想吃饭', 'Bonjour, enchanté': '你好，很高兴认识你', 'Où est la gare ?': '火车站在哪里？' },
  'zh-CN>fr': { '我想吃饭': 'Je veux manger', '你好': 'Bonjour', '多少钱': 'Combien ça coûte' },
  'zh-TW>fr': { '你好': 'Bonjour' }, 'fr>zh-TW': { 'Merci': '謝謝' },
};

function stubs({ ua, voices, voicesLate }) {
  return ({ ua, voices, voicesLate }) => {
    if (ua) Object.defineProperty(navigator, 'platform', { get: () => (/iPhone/.test(ua) ? 'iPhone' : 'Linux') });
    window.__spoken = []; window.__srs = []; window.__cancels = 0;
    const list = voices.map(([name, lang]) => ({ name, lang, voiceURI: name + '|' + lang, localService: true, default: false }));
    let ready = !voicesLate;
    const ss = {
      getVoices: () => (ready ? list : []), speaking: false, paused: false, onvoiceschanged: null,
      speak(u) { window.__spoken.push({ text: u.text, voice: u.voice ? u.voice.voiceURI : null, lang: u.lang, rate: u.rate, volume: u.volume }); },
      cancel() { window.__cancels++; }, resume() {}, pause() {},
    };
    Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; this.volume = 1; };
    if (voicesLate) setTimeout(() => { ready = true; ss.onvoiceschanged && ss.onvoiceschanged(); }, 300);
    class FakeSR {
      constructor() { this.lang = ''; this.continuous = false; this.interimResults = false; window.__srs.push(this); this.stopped = false; }
      start() { if (window.__srFailStart) throw new Error('fail'); setTimeout(() => this.onstart && this.onstart(), 20); }
      stop() { this.stopped = true; setTimeout(() => this.onend && this.onend(), 10); }
      abort() { this.stopped = true; setTimeout(() => this.onend && this.onend(), 10); }
      // results: [[texte, final], ...] cumulés depuis le début de la session
      emit(results, resultIndex = 0) {
        const arr = results.map(([t, f]) => { const a = [{ transcript: t, confidence: 0.9 }]; a.isFinal = f; return a; });
        this.onresult && this.onresult({ resultIndex, results: arr });
      }
      error(e) { this.onerror && this.onerror({ error: e }); }
      end() { this.onend && this.onend(); }
    }
    window.webkitSpeechRecognition = FakeSR; window.SpeechRecognition = undefined;
  };
}

let pass = 0, fail = 0; const failures = [];
const ok = (cond, msg, extra) => { if (cond) { pass++; console.log('  ✓ ' + msg); } else { fail++; failures.push(msg); console.log('  ✗ ' + msg + (extra !== undefined ? '  → ' + JSON.stringify(extra) : '')); } };

async function setup(browser, { device = 'iphone', voices, voicesLate = false, welcomed = true, net = 'ok', store = {} } = {}) {
  const ctx = await browser.newContext({ userAgent: UA[device], viewport: device === 'desktop' ? { width: 1200, height: 800 } : { width: 390, height: 844 }, hasTouch: device !== 'desktop' });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(stubs({}), { ua: UA[device], voices: VOICES[voices || device], voicesLate });
  await page.addInitScript(({ welcomed, store }) => {
    if (sessionStorage.getItem('__init')) return; sessionStorage.setItem('__init', '1');
    localStorage.clear(); if (welcomed) localStorage.setItem('interp-welcomed', 'true');
    for (const [k, v] of Object.entries(store)) localStorage.setItem('interp-' + k, JSON.stringify(v));
  }, { welcomed, store });
  const calls = { google: [], mymemory: [] };
  await page.route(/fonts\.(googleapis|gstatic)/, (r) => r.abort());
  await page.route(/translate\.googleapis\.com/, async (r) => {
    const u = new URL(r.request().url()); const sl = u.searchParams.get('sl'), tl = u.searchParams.get('tl'), q = u.searchParams.get('q');
    calls.google.push({ sl, tl, q });
    if (net === 'google-down' || net === 'offline') return net === 'offline' ? r.abort() : r.fulfill({ status: 429, body: 'rate' });
    if (sl === 'auto') { const det = /[一-鿿]/.test(q) ? 'zh-CN' : 'fr'; return r.fulfill({ contentType: 'application/json', body: JSON.stringify([[[q, q]], null, det]) }); }
    const out = (DICT[sl + '>' + tl] || {})[q] || '[' + tl + '] ' + q;
    await new Promise((res) => setTimeout(res, 40));
    return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify([[[out, q, null, null, 10]], null, sl]) });
  });
  await page.route(/mymemory/, (r) => {
    const u = new URL(r.request().url()); calls.mymemory.push(u.searchParams.get('langpair'));
    if (net === 'offline') return r.abort();
    const [sl, tl] = u.searchParams.get('langpair').split('|'); const q = u.searchParams.get('q');
    return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ responseData: { translatedText: (DICT[sl + '>' + tl] || {})[q] || 'MM:' + q } }) });
  });
  await page.goto(BASE); await page.waitForTimeout(450);
  return { ctx, page, errors, calls };
}
const sr = (page, i = -1) => page.evaluate((i) => { const s = window.__srs.at(i); return s && { lang: s.lang, continuous: s.continuous, interim: s.interimResults, stopped: s.stopped }; }, i);
const emit = (page, results, idx = 0) => page.evaluate(([r, i]) => window.__srs.at(-1).emit(r, i), [results, idx]);
const spoken = (page) => page.evaluate(() => window.__spoken.filter((s) => s.text.trim()));
const status = (page) => page.locator('#status').textContent();
const tap = (page, sel) => page.locator(sel).first().click();
async function typeSend(page, text) { if (!(await page.locator('#form.on').count())) await tap(page, '#kbBtn'); await page.fill('#txt', text); await page.press('#txt', 'Enter'); }

(async () => {
  const browser = await chromium.launch();
  const T = async (name, fn) => { console.log('\n▶ ' + name); try { await fn(); } catch (e) { fail++; failures.push(name + ' (exception)'); console.log('  ✗ exception : ' + e.message.split('\n')[0]); } };

  await T('Chargement, accueil et absence d\'erreurs', async () => {
    const { ctx, page, errors } = await setup(browser, { welcomed: false });
    await page.waitForTimeout(500);
    ok(await page.locator('#welcome.on').count() === 1, 'feuille de bienvenue affichée à la 1re visite');
    await tap(page, '#go'); await page.waitForTimeout(400);
    ok(await page.locator('#welcome.on').count() === 0, 'bienvenue se ferme');
    ok(await page.locator('#nmMe').textContent() === 'Français' && await page.locator('#nmThem').textContent() === 'Mandarin', 'langues par défaut Français / Mandarin');
    ok(errors.length === 0, 'aucune erreur JavaScript', errors);
    await ctx.close();
  });

  await T('iPhone : je tape en français → lu en MANDARIN (pas en cantonais)', async () => {
    const { ctx, page } = await setup(browser);
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(1200);
    ok((await page.locator('.dst').last().textContent()) === '我想吃饭', 'bulle affiche 我想吃饭');
    const s = await spoken(page);
    ok(s.length === 1 && s[0].text === '我想吃饭', 'une seule lecture du texte chinois', s);
    ok(s[0] && /zh-CN$/.test(s[0].voice) && s[0].lang === 'zh-CN', 'voix zh-CN utilisée', s[0]);
    ok(s[0] && /Lili/.test(s[0].voice), 'préférée : voix améliorée mandarin (Lili Enhanced)', s[0]);
    await ctx.close();
  });

  await T('iPhone : micro bleu, l\'interlocuteur parle mandarin', async () => {
    const { ctx, page, calls } = await setup(browser);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    const r = await sr(page);
    ok(r.lang === 'zh-CN', 'reconnaissance réglée sur zh-CN', r);
    ok(r.continuous === false && r.interim === true, 'iOS : mode non continu + résultats intermédiaires', r);
    ok((await status(page)) === 'Parlez…', 'statut « Parlez… »');
    ok(await page.locator('#live.on.them').count() === 1, 'panneau d\'écoute bleu ouvert');
    await emit(page, [['我想', false]]); await page.waitForTimeout(400);
    ok((await page.locator('#heard').textContent()) === '我想', 'texte intermédiaire affiché');
    await emit(page, [['我想吃饭', true]]); await page.waitForTimeout(2200);
    ok((await page.locator('.msg.them .dst').last().textContent()) === 'Je veux manger', 'traduit en français : « Je veux manger »');
    ok(calls.google.some((c) => c.sl === 'zh-CN' && c.tl === 'fr' && c.q === '我想吃饭'), 'appel de traduction zh-CN → fr');
    const s = await spoken(page);
    ok(s.length === 1 && s[0].lang.startsWith('fr') && s[0].text === 'Je veux manger', 'traduction lue en français', s);
    ok(s[0] && /fr-FR$/.test(s[0].voice), 'voix fr-FR (pas fr-CA)', s[0]);
    ok(await page.locator('#micThem.on').count() === 0, 'micro éteint après la phrase');
    await ctx.close();
  });

  await T('iPhone : micro rouge, je parle français → mandarin à voix haute', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#micMe'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'fr-FR', 'reconnaissance fr-FR');
    await emit(page, [['Où est la gare ?', true]]);
    const t0 = Date.now(); await page.waitForFunction(() => window.__spoken.some((s) => s.text.trim()), null, { timeout: 4000 });
    const s = await spoken(page);
    ok(s[0].text === '火车站在哪里？' && s[0].lang === 'zh-CN', 'lu en mandarin', s[0]);
    ok(Date.now() - t0 >= 600, 'iOS : attend que le micro libère le son avant de parler (≥ 0,6 s)', Date.now() - t0);
    await ctx.close();
  });

  await T('iPhone : déblocage du son au premier toucher', async () => {
    const { ctx, page } = await setup(browser);
    await page.locator('#log').dispatchEvent('pointerdown');
    await page.locator('#log').dispatchEvent('pointerdown');
    const all = await page.evaluate(() => window.__spoken);
    ok(all.length === 1 && all[0].volume === 0, 'une seule lecture silencieuse de déblocage', all);
    await ctx.close();
  });

  await T('Ancien réglage de voix enregistré (cantonais) ignoré pour le mandarin', async () => {
    const { ctx, page } = await setup(browser, { store: { 'voice-zh': 'Sinji (Enhanced)|zh-HK' } });
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(1200);
    const s = await spoken(page);
    ok(s[0] && /zh-CN$/.test(s[0].voice), 'l\'ancien choix « voice-zh » = Sinji (zh-HK) n\'est pas utilisé', s[0]);
    await ctx.close();
  });

  await T('Choix manuel d\'une voix mandarin dans les réglages', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#setBtn'); await page.waitForTimeout(400);
    const opts = await page.locator('#vsel option').allTextContents();
    ok(opts.length === 2 && opts.every((o) => /Tingting|Lili/.test(o)), 'la liste ne propose que des voix mandarin', opts);
    await page.selectOption('#vsel', 'Tingting|zh-CN');
    await tap(page, '#vtest'); await page.waitForTimeout(500);
    const s = await spoken(page);
    ok(s.at(-1).voice === 'Tingting|zh-CN', '« Tester la voix » utilise Tingting', s.at(-1));
    await page.click('#scrim', { position: { x: 20, y: 20 } }); await page.waitForTimeout(300);
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(1200);
    ok((await spoken(page)).at(-1).voice === 'Tingting|zh-CN', 'le choix est retenu pour les traductions');
    await page.reload(); await page.waitForTimeout(500);
    await page.locator('.mb.play').last().click(); await page.waitForTimeout(400);
    ok((await spoken(page)).at(-1).voice === 'Tingting|zh-CN', 'le choix survit au rechargement (bouton Réécouter)');
    await ctx.close();
  });


  await T('iPhone : morceaux de phrase cumulés (bug « IlIl estIl est… » de la capture)', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#micMe'); await page.waitForTimeout(80);
    // Exactement ce que Safari iOS envoie : plusieurs résultats non finaux, chacun reprenant le précédent
    await emit(page, [['Il', false], ['Il est', false], ['Il est quelle heure', false], ["Il est quelle heure aujourd'hui", false]]);
    await page.waitForTimeout(100);
    ok((await page.locator('#heard').textContent()) === "Il est quelle heure aujourd'hui", 'texte entendu sans répétition', await page.locator('#heard').textContent());
    await page.waitForTimeout(1500);
    ok((await page.locator('.msg.me .src').last().textContent()).endsWith("Il est quelle heure aujourd'hui"), 'bulle envoyée sans répétition', await page.locator('.msg.me .src').last().textContent());
    // Variante : résultats finaux cumulés + correction en cours de route
    await tap(page, '#micMe'); await page.waitForTimeout(80);
    await emit(page, [['Je veux', true], ['Je veux manger', true]]);
    await emit(page, [['Je veux', true], ['Je veux manger', true], ['Je veux manger une pomme', false]]);
    ok((await page.locator('#heard').textContent()) === 'Je veux manger une pomme', 'finals cumulés dédoublonnés', await page.locator('#heard').textContent());
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(100);
    await tap(page, '#micMe'); await page.waitForTimeout(80);
    await emit(page, [['Où est la gare', false], ['Où est la garde du nord', false]]);
    ok((await page.locator('#heard').textContent()) === 'Où est la garde du nord', 'correction de mot : on garde la dernière version', await page.locator('#heard').textContent());
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(100);
    await tap(page, '#micMe'); await page.waitForTimeout(80);
    await emit(page, [['Bonjour', true], ['merci beaucoup', false]]);
    ok((await page.locator('#heard').textContent()) === 'Bonjour merci beaucoup', 'deux phrases différentes : gardées toutes les deux', await page.locator('#heard').textContent());
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(1300);
    await ctx.close();
  });

  await T('iPhone : mandarin parlé en morceaux cumulés', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    await emit(page, [['我', false], ['我想', false], ['我想吃', false], ['我想吃饭', false]]);
    await page.waitForTimeout(2200);
    ok((await page.locator('.msg.them .src').last().textContent()).endsWith('我想吃饭'), 'chinois sans répétition', await page.locator('.msg.them .src').last().textContent());
    ok((await page.locator('.msg.them .dst').last().textContent()) === 'Je veux manger', 'traduit : « Je veux manger »');
    const s = await spoken(page);
    ok(s.at(-1)?.lang.startsWith('fr'), 'lu en français');
    await ctx.close();
  });


  await T('Mandarin : essai automatique d\'autres codes de langue', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-CN', '1er essai : zh-CN');
    await page.waitForTimeout(12300);
    ok(/Prochain essai avec le code « cmn-Hans-CN »/.test(await status(page)), 'rien entendu → annonce le code suivant', await status(page));
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'cmn-Hans-CN', '2e essai : cmn-Hans-CN', await sr(page));
    await page.evaluate(() => { const s = window.__srs.at(-1); s.error('language-not-supported'); s.end(); }); await page.waitForTimeout(100);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-Hans-CN', 'code refusé → 3e essai : zh-Hans-CN', await sr(page));
    await emit(page, [['我想吃饭', true]]); await page.waitForTimeout(2200);
    ok((await page.locator('.msg.them .dst').last().textContent()) === 'Je veux manger', 'ce code marche : traduction OK');
    await page.reload(); await page.waitForTimeout(500);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-Hans-CN', 'le code qui marche est gardé (même après rechargement)', await sr(page));
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(200);
    await ctx.close();
  });

  await T('Diagnostic du micro', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    await page.evaluate(() => { const s = window.__srs.at(-1); s.onaudiostart(); s.onsoundstart(); s.onspeechstart(); s.onnomatch(); s.end(); }); await page.waitForTimeout(100);
    await tap(page, '#setBtn'); await page.waitForTimeout(300);
    await tap(page, '#diagBtn'); await page.waitForTimeout(450);
    ok(await page.locator('#diagSheet.on').count() === 1, 'la feuille de diagnostic s\'ouvre');
    const log = await page.locator('#diagLog').textContent();
    ok(/bleu zh-CN.*start/.test(log) && /speechstart/.test(log) && /nomatch/.test(log), 'le journal montre les étapes du micro bleu', log);
    const btns = await page.locator('#diagBtns .chip').allTextContents();
    ok(btns.join('|') === 'Tester zh-CN|Tester cmn-Hans-CN|Tester zh-Hans-CN|Tester zh|Tester Français', 'un bouton par code mandarin + Français', btns);
    await page.locator('#diagBtns .chip', { hasText: 'zh-Hans-CN' }).click(); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-Hans-CN', 'le bouton lance un test avec ce code');
    await emit(page, [['你好', true]]); await page.waitForTimeout(100);
    ok(/résultat : 你好/.test(await page.locator('#diagLog').textContent()) && /ce code marche/.test(await page.locator('#diagLog').textContent()), 'résultat affiché et code validé');
    ok(await page.locator('#diagBtns .chip.ok', { hasText: 'zh-Hans-CN' }).count() === 1, 'le code validé est surligné');
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(100);
    await page.click('#scrim', { position: { x: 20, y: 20 } }); await page.waitForTimeout(300);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-Hans-CN', 'le micro bleu utilise ensuite le code validé');
    await ctx.close();
  });

  await T('iPhone sans voix mandarin installée', async () => {
    const { ctx, page } = await setup(browser, { voices: 'iphoneNoMandarin' });
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(1200);
    const s = await spoken(page);
    ok(s[0] && s[0].voice === null && s[0].lang === 'zh-CN', 'pas de voix cantonaise imposée : lang zh-CN laissé au système', s[0]);
    ok(/Aucune voix Mandarin/.test(await status(page)), 'message d\'aide affiché', await status(page));
    await ctx.close();
  });

  await T('Voix chargées en retard (cas iOS) et aucune voix', async () => {
    const a = await setup(browser, { voicesLate: true });
    await a.page.waitForTimeout(400);
    await typeSend(a.page, 'Je veux manger'); await a.page.waitForTimeout(1200);
    ok((await spoken(a.page))[0]?.lang === 'zh-CN', 'voix chargées après coup : lecture en zh-CN');
    await a.ctx.close();
    const b = await setup(browser, { voices: 'none' });
    await typeSend(b.page, 'Je veux manger'); await b.page.waitForTimeout(1200);
    const s = await spoken(b.page);
    ok(s[0]?.lang === 'zh-CN' && !/Aucune voix/.test(await status(b.page)), 'liste vide : lit quand même en zh-CN sans fausse alerte', s);
    await b.ctx.close();
  });

  await T('Cantonais et chinois de Taïwan', async () => {
    const { ctx, page } = await setup(browser, { store: { theirs: 'yue-HK' } });
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-HK', 'iOS : reconnaissance cantonais en zh-HK', await sr(page));
    await emit(page, [['你好', true]]); await page.waitForTimeout(1300);
    await typeSend(page, 'Merci'); await page.waitForTimeout(1300);
    const s = await spoken(page);
    ok(/Sinji \(Enhanced\)\|zh-HK/.test(s.at(-1)?.voice), 'cantonais lu avec une voix zh-HK', s.at(-1));
    await ctx.close();
    const b = await setup(browser, { store: { theirs: 'zh-TW' } });
    await typeSend(b.page, 'Merci'); await b.page.waitForTimeout(1300);
    ok(/Meijia \(Premium\)\|zh-TW/.test((await spoken(b.page)).at(-1)?.voice), 'chinois de Taïwan lu avec une voix zh-TW');
    await b.ctx.close();
  });

  await T('Erreurs du micro', async () => {
    const { ctx, page } = await setup(browser);
    for (const [err, re] of [['not-allowed', /Micro refusé/], ['language-not-supported', /Mandarin \(zh-CN\) n'est pas reconnu.*cmn-Hans-CN/], ['audio-capture', /Micro occupé/], ['network', /Erreur micro : network/]]) {
      await tap(page, '#micThem'); await page.waitForTimeout(60);
      await page.evaluate((e) => { const s = window.__srs.at(-1); s.error(e); s.end(); }, err); await page.waitForTimeout(150);
      ok(re.test(await status(page)), 'erreur « ' + err + ' » expliquée', await status(page));
      ok(await page.locator('#micThem.on').count() === 0 && await page.locator('#live.on').count() === 0, '  … micro et panneau refermés');
    }
    await tap(page, '#micThem'); await page.waitForTimeout(9300);
    ok(await page.locator('#micThem.on').count() === 1, 'à 9 s le micro écoute encore (on laisse le temps de parler)');
    await page.waitForTimeout(3000);
    ok(/Aucun son reçu en Mandarin.*Chinois \(simplifié\)/.test(await status(page)), 'aucun son pendant 12 s → message avec la solution (clavier Chinois simplifié)', await status(page));
    await page.evaluate(() => { window.__srFailStart = true; });
    await tap(page, '#micThem'); await page.waitForTimeout(100);
    ok(/Micro non démarré/.test(await status(page)), 'échec du démarrage géré');
    await ctx.close();
  });

  await T('Arrêt manuel et fin de session iOS', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    await emit(page, [['多少钱', false]]);
    await tap(page, '#micThem'); await page.waitForTimeout(1300);
    ok((await page.locator('.msg.them .dst').last().textContent()) === 'Combien ça coûte', 'retoucher le micro envoie la phrase en cours');
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(200);
    ok(await page.locator('#live.on').count() === 0 && await page.locator('#micThem.on').count() === 0, 'session terminée sans rien dire : rien n\'est envoyé, interface propre');
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    await emit(page, [['你好', true]]);
    await page.evaluate(() => window.__srs.at(-1).end()); await page.waitForTimeout(1300);
    ok((await page.locator('.msg.them').count()) === 2, 'session terminée par iOS après une phrase : phrase envoyée une seule fois', await page.locator('.msg.them').count());
    await ctx.close();
  });

  await T('Chrome Android : mode continu, plusieurs phrases', async () => {
    const { ctx, page } = await setup(browser, { device: 'android' });
    await tap(page, '#micThem'); await page.waitForTimeout(80);
    ok((await sr(page)).continuous === true, 'continu activé hors iOS');
    await emit(page, [['你好', true]]);
    await page.waitForTimeout(300);
    await emit(page, [['你好', true], ['多少钱', false]], 1);
    ok((await page.locator('#heard').textContent()) === '你好多少钱', 'phrases cumulées sans doublon ni espace en chinois', await page.locator('#heard').textContent());
    await page.waitForTimeout(1400);
    const s = await spoken(page);
    ok(s.length === 1 && s[0].voice === 'French France|fr_FR', 'voix Android fr_FR (underscore) reconnue', s);
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(800);
    ok((await spoken(page)).at(-1).voice === 'Chinese China|zh_CN', 'mandarin Android zh_CN (et non zh_HK)', (await spoken(page)).at(-1));
    await ctx.close();
  });

  await T('Chrome ordinateur : voix Google mandarin', async () => {
    const { ctx, page } = await setup(browser, { device: 'desktop' });
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(800);
    ok(/普通话/.test((await spoken(page)).at(-1)?.voice), 'Google 普通话 choisie (pas 粤語)', (await spoken(page)).at(-1));
    await ctx.close();
  });

  await T('Réseau : secours MyMemory et hors connexion', async () => {
    const a = await setup(browser, { net: 'google-down' });
    await typeSend(a.page, 'Je veux manger'); await a.page.waitForTimeout(1300);
    ok(a.calls.mymemory.length >= 1 && (await a.page.locator('.dst').last().textContent()) === '我想吃饭', 'Google en panne → MyMemory prend le relais');
    ok((await spoken(a.page)).at(-1)?.lang === 'zh-CN', '  … et la lecture en mandarin fonctionne');
    await a.ctx.close();
    const b = await setup(browser, { net: 'offline' });
    await typeSend(b.page, 'Je veux manger'); await b.page.waitForTimeout(1300);
    ok(/Pas de connexion/.test(await status(b.page)), 'hors connexion : message clair', await status(b.page));
    await b.ctx.close();
  });

  await T('Clavier : détection de langue, chinois tapé', async () => {
    const { ctx, page } = await setup(browser);
    await typeSend(page, '你好'); await page.waitForTimeout(1300);
    ok(await page.locator('.msg.them').count() === 1 && (await page.locator('.dst').last().textContent()) === 'Bonjour', 'texte chinois tapé → traité comme l\'interlocuteur → « Bonjour »');
    await ctx.close();
  });

  await T('Inversion des langues et face à face', async () => {
    const { ctx, page } = await setup(browser);
    await tap(page, '#swap');
    ok((await page.locator('#mlMe').textContent()) === 'Mandarin' && (await page.locator('#mlThem').textContent()) === 'Français', 'inversion des micros');
    await tap(page, '#swap');
    await tap(page, '#faceBtn'); await page.waitForTimeout(200);
    await tap(page, '#fMicThem'); await page.waitForTimeout(80);
    ok((await sr(page)).lang === 'zh-CN', 'face à face : micro du haut en mandarin');
    await emit(page, [['我想吃饭', true]]); await page.waitForTimeout(1300);
    ok((await page.locator('#fTop').textContent()) === '我想吃饭' && (await page.locator('#fBot').textContent()) === 'Je veux manger', 'chaque moitié montre sa langue');
    await tap(page, '#faceClose');
    await ctx.close();
  });

  await T('Robustesse : lectures et micro qui se chevauchent', async () => {
    const { ctx, page } = await setup(browser);
    await typeSend(page, 'Je veux manger'); await typeSend(page, 'Bonjour, enchanté'); await page.waitForTimeout(1500);
    const s = await spoken(page);
    ok(s.length === 1 && s[0].text === '你好，很高兴认识你', 'deux envois rapides : seule la dernière traduction est lue', s);
    ok(await page.locator('.msg').count() === 2, 'les deux bulles sont bien là');
    const long = 'Bonjour. '.repeat(30).trim();
    await typeSend(page, long); await page.waitForTimeout(1500);
    const parts = (await spoken(page)).slice(1);
    ok(parts.length > 1 && parts.every((p) => p.text.length <= 130), 'texte long découpé en morceaux pour iOS', parts.length);
    await ctx.close();
  });

  await T('Lecture à voix haute désactivée', async () => {
    const { ctx, page } = await setup(browser, { store: { speak: false } });
    await typeSend(page, 'Je veux manger'); await page.waitForTimeout(1200);
    ok((await spoken(page)).length === 0, 'rien n\'est lu');
    await page.locator('.mb.play').last().click(); await page.waitForTimeout(400);
    ok((await spoken(page)).length === 1, 'mais « Réécouter » lit quand même');
    await ctx.close();
  });

  await browser.close();
  console.log(`\n${pass} réussis, ${fail} échoués`);
  if (fail) { console.log('Échecs :\n- ' + failures.join('\n- ')); process.exit(1); }
})();
