/* DEADLINK_ GAME CLOCK (2 hours, hard stop). Read by the Relay, DEADDROP_, and SecCam.
 * Claude sets GAME_START when Arthur says "start the clock". null = clock off (sites use config.js as written).
 * Pause/skip: CLOCK_ADJUST_MIN (+ skips ahead, - pulls back).
 * Doll: when Arthur says the Dollmaker drops off, Claude sets DOLL_DROP = { room: "2", at: <game minute> }.
 *       SecCam shows the doll at that door for 3 min, then the Dollmaker arrives DOLL_PICKUP_AFTER minutes later.
 */
const GAME_START = "2026-12-24T01:00:08Z";   // started by Arthur 2026-12-23 20:00 ET
const CLOCK_ADJUST_MIN = 0;
const DOLL_DROP = { room: "1", at: 69.6, pickup: 95.2 };   // doll 9:09 PM ET; Dollmaker at room 1 9:35 PM (optional pickup = game minute)
const DOLL_PICKUP_AFTER = 20;

// ---- timeline (game minutes) ----
const OPENS_AT = { "witch-hunt": 30, "doctor-death": 30, shortwave: 30, "tango-down": 40, "the-butcher": 60 };
const SEIZE_AT = [
  { at: 45, keys: ["slay-dragon"] },
  { at: 80, keys: ["cannabis-world", "hot-burners", "the-butcher"], note: "JCODE referral" }, // police raid: JCODE job sites
];
const DEAD_AT = [ { at: 80, keys: ["haven", "jcode-bar"] } ];
const RANDOM_DEATH = { from: 80, every: 10, until: 130 };   // one random open site goes dead every 10 min
const HACK_STAGES = [ { at: 0, chance: .15, eye: 0 }, { at: 30, chance: .30, eye: .25 }, { at: 100, chance: .35, eye: .6 } ];
const JOB_EXPIRES = { "JID-900": 30 };                        // 4434
const JCODE_OFFLINE_AT = 80;
const TANGO_OPENS_AT = 40;
const DEADDROP_GLITCH_AT = 120, DEADDROP_DOWN_AT = 130;

function gameMin(){
  if (!GAME_START) return null;
  return (Date.now() - Date.parse(GAME_START)) / 60000 + CLOCK_ADJUST_MIN;
}
function clockRng(seed){ let h = 2166136261; for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
function caseNo(k){ let n = 0; for (const c of k) n = (n * 31 + c.charCodeAt(0)) % 89; return "Case 26-NX-04" + String(10 + n).padStart(2, "0"); }

// Apply the clock to a DESTINATIONS object (mutates and returns it).
function clockFates(D, m, pages){
  if (m == null) return D;
  const P = pages || (typeof PAGES !== "undefined" ? PAGES : "\u0000");
  for (const k in OPENS_AT) if (D[k] && m < OPENS_AT[k]) D[k] = Object.assign({}, D[k], { type: "static" });
  for (const s of SEIZE_AT) if (m >= s.at) for (const k of s.keys) if (D[k]) D[k] = Object.assign({}, D[k], { type: "seized", site: D[k].site || k.replace(/-/g, " ").toUpperCase(), caseNo: caseNo(k) + "  |  " + (s.note || "Coordinated action") });
  for (const d of DEAD_AT) if (m >= d.at) for (const k of d.keys) if (D[k]) D[k] = Object.assign({}, D[k], { type: "dead" });
  const rng = clockRng(GAME_START);
  for (let t = RANDOM_DEATH.from; t <= Math.min(m, RANDOM_DEATH.until); t += RANDOM_DEATH.every){
    const pool = Object.keys(D).filter(k => D[k].type === "go" && D[k].url && D[k].url.indexOf(P) === 0).sort();
    if (!pool.length) break;
    const k = pool[Math.floor(rng() * pool.length)];
    D[k] = Object.assign({}, D[k], { type: "dead" });
  }
  if (m >= DEADDROP_DOWN_AT) for (const k in D) if (k !== "deaddrop") D[k] = Object.assign({}, D[k], { type: "static" });
  return D;
}
function clockHack(m){
  if (m == null) return null;
  let s = HACK_STAGES[0]; for (const h of HACK_STAGES) if (m >= h.at) s = h;
  return s;
}
