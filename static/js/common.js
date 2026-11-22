// @ts-check
// Shared helpers for the TV (host.js) and phone (player.js) pages
/** @typedef {import('./types').Info} Info */
/** @typedef {import('./types').ServerMsg} ServerMsg */
/** @typedef {import('./types').ClientMsg} ClientMsg */
/** @typedef {import('./types').Player} Player */

/** @param {unknown} s */
export const esc = s => String(s).replace(/[&<>"']/g, c => /** @type {Record<string, string>} */ ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/** @param {string} id */
export const $ = id => document.getElementById(id);

// ---- UI strings (language follows QUIZ_LANGUAGE via /api/info) ----
/** @type {Record<'en' | 'pl', Record<string, string>>} */
const STRINGS = {
  en: {
    connecting: 'Connecting…', reconnecting: 'Reconnecting…', fullscreen: 'Fullscreen',
    tagline: 'Party quiz · questions written by Claude', scan: 'Scan to join',
    wifi: "Same Wi-Fi as the TV · open in your phone's browser", players: 'Players', joined: '{n} joined',
    waiting_players: 'Waiting for players…', start: 'Start game',
    pick_cat: 'Suggest a category on your phone', vote_tv: 'Vote on your phone', vote: 'Vote for a category',
    voted_n: '{n} of {total} voted', vote_change: 'You can change your vote until time runs out.', tie: "It's a tie, drawn at random", fit_great: '★ Great fit for this round',
    sent_n: '{n} of {total} sent',
    qn: 'Question {n} of {total}', answered: '{n} of {total} answered', leaderboard: 'Leaderboard',
    final: 'Final scores', final_sub: '{q} questions · {p} players', play_again: 'Play again',
    error: 'Something went wrong', back_setup: 'Back to setup',
    tap_fs: 'Tap for fullscreen', tap_fs_sub: 'Hides the browser bars during the game',
    ios_fs: 'Play fullscreen', ios_fs_sub: 'Tap Share, then Add to Home Screen', dismiss: 'Dismiss',
    your_name: 'Your name', join: 'Join game', controller: 'Keep this page open, your phone is the controller',
    youre_in: "You're in, {name}!", wait_host: 'Waiting for the host to start.', n_players: '{n} players in the lobby',
    suggest: 'Suggest a category', suggest_hint: 'Anything you like, for example "90s cartoons" or "Polish cities".',
    category: 'Category', send: 'Send', surprise: 'Surprise me',
    cat_sent: 'Sent: {text}', surprise_chip: '🎲 Surprise', cat_change: 'You can change it until time runs out.', writing_q: 'Writing questions…',
    look_tv: 'Look at the TV', locked: 'Answer locked in', wait_others: 'Waiting for the others…',
    correct: 'Correct!', wrong: 'Not this time', slow: 'Too slow', points_delta: '+{n} points',
    answer_was: 'Answer: {a}', score: 'Score', rank: 'Rank', round_over: 'Round over',
    look_big: 'Look at the big screen.', game_over: 'Game over', you_are: 'You finished #{rank} with {score} points',
    hold_on: 'Hold on', edit_look: 'Change name or look', edit_name: 'Change name', color: 'Colour', avatar: 'Avatar', initial: 'Initial',
    save: 'Save', in_a_row: '{n} in a row', wins: '{name} wins!',
    win_sub: '{score} points · {correct} of {total} correct · longest streak {best}',
    new_game: 'New game', s_rounds: 'Rounds', s_per_round: 'Questions per round', s_suggest_time: 'Time to suggest categories', s_cat_time: 'Time to vote on a category',
    s_q_time: 'Time to answer', s_read_time: 'Time to read the question first', s_reveal_time: 'Time to read the answer before Continue', s_avatars: 'Player avatars', remote_link: 'Set up from your phone:', remote_playing: 'Game in progress', remote_playing_sub: 'Follow it on the TV. Settings come back here when the game ends.', s_easy: 'Question difficulty', easy_hard: '{e}% easy · {h}% harder', s_adult: '18+ (saucy categories and questions, adults only)', s_advanced: 'Advanced',
    s_speed_window: 'Speed bonus (up to +500) runs out after', on: 'On', off: 'Off', secs: '{n} s', mins: '{n} min',
    open_lobby: 'Open lobby', settings: 'Settings', total_q: '{n} questions in total', duration: 'up to ~{n} min',
    phones: 'Phones connected: {n}', game_summary: 'Rounds: {rounds} · questions per round: {per}',
    round_of: 'Round {n} of {total}', round_short: 'Round {n}/{total}', n_questions: '{n} questions',
    drawn: 'Before each round you vote on 4 categories', preparing: 'Preparing the categories…',
    writing_n: 'Claude is writing questions…', round_done: 'Round {n} complete', round_skipped: 'Round {n} skipped', skip_why: 'Claude couldn’t write questions on this category', next_round: 'Next: round {n} of {total}',
    standing: 'You are #{rank} · {score} points',
    your_award: 'You won: {list}',
    continue: 'Continue', hold_hint: 'Hold for 1 second to continue', hold_tv: 'Hold Continue on any phone to go on',
    k_classic: 'Classic', k_odd: 'Odd one out', k_truefalse: 'True or false', k_number: 'Closest number', k_order: 'Put in order',
    k_sort: 'Sort it', k_compare: 'Compare', k_random: 'Random', s_type: 'Round {n}: type',
    r_classic: 'Pick the right answer. The faster, the more points.',
    r_odd: "Three of the four have something in common. Find the one that doesn't belong.",
    r_truefalse: 'True or false? Less time than usual!', r_number: 'Type a number on your phone. The closest guess wins.',
    r_order: 'Tap the 4 items on your phone in the right order.',
    r_sort: 'Sort the items into 2 groups on your phone, as many as you can in time.',
    r_compare: 'Pick the winner of each pair on your phone. The winner stays and faces the next one.',
    your_guess: 'Your guess', you_guessed: 'You guessed {v}', closest: 'Closest!', not_closest: 'Someone was closer',
    tap_order: 'Tap them in order. Tap again to undo.', placed: '{n} of 4 in place', n_right: '{n} of {total} right',
    all_done: 'All done!', play_phone: 'Play on your phone', guesses: 'Guesses, closest first', right_order: 'The right order',
    k_about: 'Who knows them best', r_about: 'First answer a few questions about yourself on your phone. Then guess what the others picked.',
    about_you: 'About you', about_tv: 'Answer the questions about yourself on your phone', about_none: 'No questions about you this round.',
    spotlight: "It's about you!", spotlight_sub: 'The others are guessing your answer', known: '{n} of {total} knew you',
    k_draw: 'Pictionary', r_draw: 'One of you draws a secret word on their phone, the rest guess it on theirs. Watch the TV!',
    you_draw: 'Draw this', drawing_tv: '{name} is drawing', guessed_it: '{n} of {total} guessed it', undo: 'Undo', clear: 'Clear',
    s_powerups: 'Power-ups', pw_freeze: 'Freeze', pw_gloop: 'Gloop', pw_dziobaki: 'Letter thief', pw_spin: 'Spin', pw_bombs: 'Bombs',
    pw_double: 'Double', pw_bet: 'Bet',
    pd_freeze: 'Their answers freeze for 3 s on every question', pd_gloop: 'Ink stains over their answers, to wipe away',
    pd_dziobaki: 'Letters vanish from their answers', pd_spin: 'Their answers turn upside down', pd_bombs: 'Bombs float over their answers. Touch one and boom!',
    pd_double: 'Your next answer scores double', pd_bet: 'On their next answer you get the same points as them',
    pick_power: 'Pick a power-up', pick_target: 'Who gets it?', back: 'Back', power_sent: 'Played!', power_self: 'Yours this round',
    tag_attack: 'Attack', tag_boost: 'Boost', tag_combo: 'Combo', pick_target_bet: 'Bet on whom?',
    dealing_tv: 'Pick your power-ups on your phone', on_you: 'On you this round', nothing_on_you: 'Nothing on you. Lucky!',
    got_from: '{power} from {name}', bets_on_you: '{name} bets on you', your_double: 'Your next answer scores double',
    double_pts: '🪩 Double: +{n}', bet_pts: '🎲 Bet on {name}: +{n}', boom_tv: '{name} stepped on a bomb!', wipe: 'Swipe to wipe the ink',
  },
  pl: {
    connecting: 'Łączenie…', reconnecting: 'Ponowne łączenie…', fullscreen: 'Pełny ekran',
    tagline: 'Quiz na imprezę · pytania pisze Klaudiusz', scan: 'Zeskanuj, aby dołączyć',
    wifi: 'Ta sama sieć Wi-Fi co telewizor · otwórz w przeglądarce telefonu', players: 'Gracze', joined: 'Dołączyło: {n}',
    waiting_players: 'Czekamy na graczy…', start: 'Zaczynamy',
    pick_cat: 'Zaproponuj kategorię na telefonie', vote_tv: 'Głosujcie na telefonach', vote: 'Zagłosuj na kategorię',
    voted_n: 'Zagłosowało: {n} z {total}', vote_change: 'Możesz zmienić głos do końca czasu.', tie: 'Remis, zdecydowało losowanie', fit_great: '★ Świetna na tę rundę',
    sent_n: 'Wysłano: {n} z {total}',
    qn: 'Pytanie {n} z {total}', answered: 'Odpowiedziało: {n} z {total}', leaderboard: 'Ranking',
    final: 'Wyniki końcowe', final_sub: 'Pytań: {q} · Graczy: {p}', play_again: 'Zagraj ponownie',
    error: 'Coś poszło nie tak', back_setup: 'Wróć do ustawień',
    tap_fs: 'Dotknij, aby włączyć pełny ekran', tap_fs_sub: 'Ukrywa paski przeglądarki podczas gry',
    ios_fs: 'Graj na pełnym ekranie', ios_fs_sub: 'Stuknij Udostępnij, potem „Do ekranu początkowego”', dismiss: 'Zamknij',
    your_name: 'Twoje imię', join: 'Dołącz', controller: 'Nie zamykaj tej strony, telefon jest kontrolerem',
    youre_in: 'Jesteś w grze, {name}!', wait_host: 'Czekamy, aż prowadzący zacznie.', n_players: 'Graczy w lobby: {n}',
    suggest: 'Zaproponuj kategorię', suggest_hint: 'Cokolwiek chcesz, np. „bajki z lat 90.” albo „polskie miasta”.',
    category: 'Kategoria', send: 'Wyślij', surprise: 'Zaskocz mnie',
    cat_sent: 'Wysłano: {text}', surprise_chip: '🎲 Niespodzianka', cat_change: 'Możesz ją zmienić do końca czasu.', writing_q: 'Piszemy pytania…',
    look_tv: 'Patrz na telewizor', locked: 'Odpowiedź zapisana', wait_others: 'Czekamy na pozostałych…',
    correct: 'Dobrze!', wrong: 'Tym razem nie', slow: 'Za wolno', points_delta: '+{n} pkt',
    answer_was: 'Odpowiedź: {a}', score: 'Wynik', rank: 'Miejsce', round_over: 'Koniec rundy',
    look_big: 'Spójrz na duży ekran.', game_over: 'Koniec gry', you_are: 'Zajmujesz {rank}. miejsce, {score} pkt',
    hold_on: 'Chwileczkę', edit_look: 'Zmień imię lub wygląd', edit_name: 'Zmień imię', color: 'Kolor', avatar: 'Awatar', initial: 'Inicjał',
    save: 'Zapisz', in_a_row: '{n} z rzędu', wins: '{name} wygrywa!',
    win_sub: '{score} pkt · poprawne: {correct} z {total} · najdłuższa seria: {best}',
    new_game: 'Nowa gra', s_rounds: 'Rundy', s_per_round: 'Pytania w rundzie', s_suggest_time: 'Czas na sugestie kategorii', s_cat_time: 'Czas na wybór kategorii',
    s_q_time: 'Czas na odpowiedź', s_read_time: 'Czas na przeczytanie pytania', s_reveal_time: 'Czas na przeczytanie odpowiedzi przed „Dalej”', s_avatars: 'Awatary graczy', remote_link: 'Ustaw z telefonu:', remote_playing: 'Gra trwa', remote_playing_sub: 'Śledź ją na telewizorze. Ustawienia wrócą tu po końcu gry.', s_easy: 'Trudność pytań', easy_hard: '{e}% łatwych · {h}% trudniejszych', s_adult: '18+ (pikantne kategorie i pytania, tylko dla dorosłych)', s_advanced: 'Zaawansowane',
    s_speed_window: 'Bonus za szybkość (do +500) znika po', on: 'Wł.', off: 'Wył.', secs: '{n} s', mins: '{n} min',
    open_lobby: 'Otwórz lobby', settings: 'Ustawienia', total_q: 'Łącznie pytań: {n}', duration: 'maks. ok. {n} min',
    phones: 'Połączone telefony: {n}', game_summary: 'Rundy: {rounds} · pytania w rundzie: {per}',
    round_of: 'Runda {n} z {total}', round_short: 'Runda {n}/{total}', n_questions: 'Pytań: {n}',
    drawn: 'Przed każdą rundą wybierzecie jedną z 4 kategorii', preparing: 'Przygotowujemy kategorie…',
    writing_n: 'Klaudiusz pisze pytania…', round_done: 'Koniec rundy {n}', round_skipped: 'Runda {n} pominięta', skip_why: 'Klaudiusz nie dał rady napisać pytań na tę kategorię', next_round: 'Następna: runda {n} z {total}',
    standing: 'Jesteś na {rank}. miejscu · {score} pkt',
    your_award: 'Zdobywasz: {list}',
    continue: 'Dalej', hold_hint: 'Przytrzymaj 1 sekundę, aby przejść dalej', hold_tv: 'Przytrzymaj „Dalej” na telefonie, aby przejść dalej',
    k_classic: 'Klasyczna', k_odd: 'Co nie pasuje?', k_truefalse: 'Prawda czy fałsz', k_number: 'Najbliżej wygrywa', k_order: 'Ułóż po kolei',
    k_sort: 'Rozdziel', k_compare: 'Porównaj', k_random: 'Losowo', s_type: 'Runda {n}: rodzaj',
    r_classic: 'Wybierz dobrą odpowiedź. Im szybciej, tym więcej punktów.',
    r_odd: 'Trzy z czterech mają coś wspólnego. Znajdź to, co nie pasuje.',
    r_truefalse: 'Prawda czy fałsz? Czasu jest mniej niż zwykle!', r_number: 'Wpisz liczbę na telefonie. Wygrywa najbliższa.',
    r_order: 'Stuknij 4 elementy na telefonie we właściwej kolejności.',
    r_sort: 'Rozdziel elementy na 2 grupy na telefonie, ile zdążysz.',
    r_compare: 'Wybierz zwycięzcę każdej pary na telefonie. Zwycięzca zostaje i mierzy się z kolejnym.',
    your_guess: 'Twoja odpowiedź', you_guessed: 'Twoja odpowiedź: {v}', closest: 'Najbliżej!', not_closest: 'Ktoś był bliżej',
    tap_order: 'Stukaj po kolei. Stuknij ponownie, aby cofnąć.', placed: 'Na swoim miejscu: {n} z 4', n_right: 'Dobrze: {n} z {total}',
    all_done: 'Gotowe!', play_phone: 'Grajcie na telefonach', guesses: 'Odpowiedzi, od najbliższej', right_order: 'Właściwa kolejność',
    k_about: 'Kto zna cię najlepiej', r_about: 'Najpierw odpowiedz na telefonie na kilka pytań o sobie. Potem zgaduj, co wybrali inni.',
    about_you: 'O tobie', about_tv: 'Odpowiedzcie na telefonach na pytania o sobie', about_none: 'W tej rundzie nie ma pytań o ciebie.',
    spotlight: 'To pytanie o ciebie!', spotlight_sub: 'Pozostali zgadują twoją odpowiedź', known: 'Znają cię: {n} z {total}',
    k_draw: 'Kalambury rysunkowe', r_draw: 'Jedna osoba rysuje na telefonie tajne hasło, reszta zgaduje na swoich. Patrzcie na telewizor!',
    you_draw: 'Narysuj', drawing_tv: '{name} rysuje', guessed_it: 'Odgadło: {n} z {total}', undo: 'Cofnij', clear: 'Wyczyść',
    s_powerups: 'Power-upy', pw_freeze: 'Zamrożenie', pw_gloop: 'Kleks', pw_dziobaki: 'Dziobaki', pw_spin: 'Fikołek', pw_bombs: 'Bomby',
    pw_double: 'Podwójne punkty', pw_bet: 'Zakład',
    pd_freeze: 'Odpowiedzi zamarzają na 3 s przy każdym pytaniu', pd_gloop: 'Plamy atramentu na odpowiedziach, do starcia palcem',
    pd_dziobaki: 'Z odpowiedzi znikają litery', pd_spin: 'Odpowiedzi stają na głowie', pd_bombs: 'Nad odpowiedziami latają bomby. Dotknij i bum!',
    pd_double: 'Następna odpowiedź liczy się podwójnie', pd_bet: 'Przy następnej odpowiedzi tej osoby dostajesz tyle samo punktów',
    pick_power: 'Wybierz power-up', pick_target: 'Komu?', back: 'Wróć', power_sent: 'Zagrane!', power_self: 'Twoje w tej rundzie',
    tag_attack: 'Atak', tag_boost: 'Bonus', tag_combo: 'Combo', pick_target_bet: 'Na kogo stawiasz?',
    dealing_tv: 'Wybierzcie power-upy na telefonach', on_you: 'Na ciebie w tej rundzie', nothing_on_you: 'Nic na ciebie. Ale fart!',
    got_from: '{power} od: {name}', bets_on_you: '{name} stawia na ciebie', your_double: 'Następna odpowiedź liczy się podwójnie',
    double_pts: '🪩 Podwójne: +{n}', bet_pts: '🎲 Zakład na {name}: +{n}', boom_tv: '{name} wchodzi na bombę!', wipe: 'Przetrzyj palcem, żeby zmyć atrament',
  },
};
/** @type {'en' | 'pl'} */
let LANG = 'en';
/**
 * Translated UI string. Values are inserted as-is: escape user text before passing it in.
 * @param {string} key
 * @param {Record<string, string | number>} [vars]
 */
export const t = (key, vars = {}) => (STRINGS[LANG][key] ?? STRINGS.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
/** @param {number} n */
export const num = n => n.toLocaleString(LANG === 'pl' ? 'pl-PL' : 'en-US');

/** Sort and compare: one set per round, played at each phone's own pace @param {string} kind */
export const isSprint = kind => kind === 'sort' || kind === 'compare';
/** "Odd one out · 5 questions" (no count for sprints, which are one set) @param {{ kind: string, total: number }} m */
export const roundSize = m => `${t('k_' + m.kind)}${isSprint(m.kind) ? '' : ` · ${t('n_questions', { n: m.total })}`}`;

// ---- Power-ups (see POWERS in main.py) ----
/** @type {Record<import('./types').Power, string>} */
export const POWER_ICON = { freeze: '🧊', gloop: '🖋️', dziobaki: '✂️', spin: '🙃', bombs: '💣', double: '🪩', bet: '🎲' };
/** Icon and name, e.g. "🧊 Freeze" @param {import('./types').Power} p */
export const powerLabel = p => `${POWER_ICON[p]} ${t('pw_' + p)}`;
/** A card's colour and tag: a mixed card is a combo of attacks; double and bet help you, the rest hit someone else
 * @param {import('./types').Card} card @returns {'combo' | 'boost' | 'attack'} */
export const cardKind = card => card.length > 1 ? 'combo' : card[0] === 'double' || card[0] === 'bet' ? 'boost' : 'attack';

// ---- Draw rounds: strokes with x, y in 0..1 on a 4:3 canvas, painted at any size ----
/** @typedef {import('./types').Stroke} Stroke */
export const INK = ['#1B1B2F', '#D13438', '#2F6FE0', '#11936F'];
const PAPER = '#FFFDF7';
/** @param {HTMLCanvasElement} cv */
const pen = cv => {
  const ctx = /** @type {CanvasRenderingContext2D} */ (cv.getContext('2d'));
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.lineWidth = cv.width * .012;
  return ctx;
};
/** Points of `stroke` from index `from` on (from > 0 continues the line from the point before) @param {HTMLCanvasElement} cv @param {Stroke} stroke @param {number} [from] */
export function paintPoints(cv, stroke, from = 0) {
  const ctx = pen(cv), p = stroke.p, w = cv.width, h = cv.height;
  if (!p.length || from >= p.length) return;
  ctx.strokeStyle = ctx.fillStyle = INK[stroke.c] || INK[0];
  if (p.length === 1) {  // a dot
    ctx.beginPath(); ctx.arc(p[0][0] * w, p[0][1] * h, ctx.lineWidth / 2, 0, 2 * Math.PI); ctx.fill();
    return;
  }
  ctx.beginPath();
  const start = Math.max(0, from - 1);
  ctx.moveTo(p[start][0] * w, p[start][1] * h);
  for (let i = start + 1; i < p.length; i++) ctx.lineTo(p[i][0] * w, p[i][1] * h);
  ctx.stroke();
}
/** The whole drawing on a blank page @param {HTMLCanvasElement | null} cv @param {Stroke[]} strokes */
export function paintStrokes(cv, strokes) {
  if (!cv) return;
  const ctx = pen(cv);
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, cv.width, cv.height);
  strokes.forEach(s => paintPoints(cv, s));
}

/** Fetch join URL, QR code and UI language. @returns {Promise<Partial<Info>>} */
export function loadInfo() {
  return fetch('/api/info').then(r => r.json()).catch(() => ({})).then(/** @param {Partial<Info>} i */ i => {
    if (i.lang && STRINGS[i.lang]) LANG = i.lang;
    document.documentElement.lang = LANG;
    return i;
  });
}

// ---- Answer shapes (▲ ◆ ● ■) so colours are never the only cue ----
const SHAPES = [
  '<polygon points="12,3 22,21 2,21"/>', '<polygon points="12,1.5 22.5,12 12,22.5 1.5,12"/>',
  '<circle cx="12" cy="12" r="10"/>', '<rect x="3" y="3" width="18" height="18" rx="2.5"/>',
];
/** @param {number} i @param {number} size */
export const shape = (i, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${SHAPES[i]}</svg>`;
/** Colour/shape slot for option i: true/false swaps them so True is green and False red. @param {string} kind @param {number} i */
export const tone = (kind, i) => kind === 'truefalse' ? 1 - i : i;

// ---- Player avatars: emoji (or the name's initial) on the player's colour ----
/** @param {Player} p @param {number} size @param {string} [extra] additional classes */
export function avatar(p, size, extra = '') {
  const scale = p.avatar ? .6 : .46;
  return `<div class="avatar ${extra}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * scale)}px;background:${esc(p.color)}">${esc(p.avatar || [...p.name][0] || '?')}</div>`;
}

/** Under the one category in the vote that Claude thinks fits the round type best. @param {boolean} on */
export const fitTag = on => on ? `<small class="fit">${t('fit_great')}</small>` : '';
/** Overlapping avatars of the players who suggested a category ('' for none). @param {Player[]} ps @param {number} size */
export const suggestedBy = (ps, size) => ps.length ? `<span class="by">${ps.map(p => avatar(p, size)).join('')}</span>` : '';

// ---- Countdown: paints every [data-t] (seconds), [data-bar] (width) and [data-ring] (SVG stroke) ----
const clock = { end: 0, total: 1, h: 0 };
/** @param {number} seconds @param {number} [delay] seconds the clock stays full before counting down */
export function startTimer(seconds, delay = 0) {
  clock.end = Date.now() + (delay + seconds) * 1000;
  clock.total = seconds;
  clearInterval(clock.h);
  clock.h = window.setInterval(paintTimer, 250);
  paintTimer();
}
export function stopTimer() { clearInterval(clock.h); }
export function paintTimer() {
  const left = Math.min(clock.total, Math.max(0, (clock.end - Date.now()) / 1000)), f = left / clock.total, s = Math.ceil(left);
  document.querySelectorAll('[data-t]').forEach(e => {
    e.textContent = /** @type {HTMLElement} */ (e).dataset.t === 'mmss' ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s);
  });
  document.querySelectorAll('[data-bar]').forEach(e => { /** @type {HTMLElement} */ (e).style.width = f * 100 + '%'; });
  document.querySelectorAll('[data-ring]').forEach(e => {
    const c = /** @type {SVGElement} */ (e);
    c.style.strokeDashoffset = String(Number(c.dataset.ring) * (1 - f));
  });
}

// ---- Websocket with automatic reconnect and a "Reconnecting…" pill ----
/** @type {WebSocket | undefined} */
let ws;
/** @param {ClientMsg} o */
export const send = o => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
/**
 * @param {'host' | 'player'} role
 * @param {(m: ServerMsg) => void} onMessage
 * @param {() => void} [onOpen]
 */
export function connect(role, onMessage, onOpen) {
  ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws?role=' + role);
  ws.onopen = () => { setConn(true); if (onOpen) onOpen(); };
  ws.onmessage = e => onMessage(JSON.parse(e.data));
  ws.onclose = () => { setConn(false); setTimeout(() => connect(role, onMessage, onOpen), 1500); };
}
/** @param {boolean} ok */
function setConn(ok) {
  let pill = $('conn');
  if (!pill) {
    pill = document.createElement('div');
    pill.id = 'conn';
    pill.setAttribute('role', 'status');
    document.body.appendChild(pill);
  }
  pill.textContent = t('reconnecting');
  pill.hidden = ok;
}

// ---- Fullscreen (must be called from a tap/click) ----
// webkit-prefixed variants are for older Safari on iPad
const doc = /** @type {any} */ (document);
export const fsSupported = () => !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
export const isFullscreen = () => !!(doc.fullscreenElement || doc.webkitFullscreenElement);
export function goFullscreen() {
  const el = /** @type {any} */ (document.documentElement);
  if (!fsSupported() || isFullscreen()) return;
  const p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
  if (p && p.catch) p.catch(() => {});
}
