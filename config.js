/* DEADLINK_ RELAY settings for AMNESIA_OS (sites.google.com/view/amnesia-os)
 * This is the ONLY file you edit between sessions.
 *
 * In GoSearch, link each entry to:   RELAY_ADDRESS/?go=NAME   (NAME = the key below, e.g. cotton-road)
 *
 * Types:  "go" forward to a page | "hack" mini-game first | "dead" 404_ | "seized" banner | "static" unreachable
 * Every "go" url below is a placeholder page name: create that page in Sites (it can be hidden from
 * the menu), or change the url to whatever you actually name it.
 * speed: [min, max] seconds of routing. Omit it to use the default.
 */
// ALL_OPEN = true: every destination simply forwards to its page (fates below are kept for later).
// Set it to false to switch the hacks, seizures, dead links, and static back on.
// A destination with  keepFate: true  keeps its fate even while ALL_OPEN is on.
const ALL_OPEN = false;

// HACK_WEB = true: any OPEN ("go") GoSearch site has a HACK_CHANCE of throwing an intrusion + random hack first.
// Win = continue to the page. Closed sites stay closed. Hub apps (GoSearch, DEADDROP_, markets, job apps) are not affected.
const HACK_WEB = true;
const HACK_CHANCE = 0.15; // 0 = never, 1 = every time
const EYE_CHANCE = 0.25;   // share of hacks that open with the watching eye instead of the red X's
const HACKER_X   = "deadpix";   // the red X's. Signs "origin: deadpix" small in the corner when he takes you.
// Hackers taken out at Tango Down for every player: add "x" (deadpix) and/or "eye" (lidless).
const DROPPED_HACKERS = [];
// Ignore seizures that DEADDROP_ stored in players' browsers (JCODE jobs). true = everything un-seized for everyone.
const IGNORE_LOCAL_SEIZED = true;
const HACKER_EYE = "lidless";   // the eye. His handle slips out only when you beat him with the timer nearly gone.
const EYE_CLOSE  = 0.2;         // "nearly gone" = less than this share of the timer left

const SPEED = { min: 0.6, max: 3.5 };
const STALL_CHANCE = 0.15;
const AGENCY = "the Joint Office of Network Enforcement (JONE)";
const SITE = "https://sites.google.com/view/amnesia-os/";
const PAGES = SITE + "gosearch/"; // GoSearch entries live under the GoSearch page in Sites

const DESTINATIONS = {
  // ---- hub links ----
  gosearch:  { type: "go", url: SITE + "gosearch", speed: [0.3, 0.8] },
  deaddrop:  { type: "go", url: "deaddrop/", speed: [2.5, 4.5] }, // DEADDROP_ lives in the deaddrop/ folder next to the Relay

  // ---- AMNESIA_OS market apps (top-level Sites pages) ----
  haven:     { type: "go", url: SITE + "haven", speed: [0.3, 0.6] },     // suspiciously fast
  omegahold: { type: "go", url: SITE + "omegahold", speed: [1.0, 3.0] },

  // ---- Job apps ----
  "jcode-bar": { type: "go", url: SITE + "jcode-bar", speed: [0.6, 1.4] },   // official, steady
  taskat:      { type: "go", url: SITE + "taskat",    speed: [1.0, 3.5] },   // shady, unpredictable

  // Purchased apps: the Relay asks for a license key (stored as a hash; current key: password)
  seccam:   { type: "locked", app: "SecCam",   lock: "ad87c3942385e1bfaff83152b8ff3abbf846a01162bc2bfe96e18c591a67137c", url: "seccam/", speed: [0.6, 1.4], keepFate: true },
  daredash: { type: "locked", app: "DareDash", lock: "66972494abbe90d04ce9af1318253b847b967a60bcee910b33288c40e04bc483", url: SITE + "daredash", speed: [0.4, 1.0], keepFate: true },

  // ---- GoSearch entries 1-11 ----
  "slay-dragon":    { type: "go", url: PAGES + "slay-dragon" },
  "cannabis-world": { type: "go", site: "CANNABIS WORLD", caseNo: "Case 26-NX-0433  |  JCODE referral", url: PAGES + "cannabis-world", speed: [0.4, 1.0] },
  "cotton-road":    { type: "go", url: PAGES + "cotton-road" },                    // now shows as Remedy Now
  "the-fence":      { type: "go", url: PAGES + "the-fence" },
  "passes-n-cards": {
    type: "go", title: "BREACH // Passes n Cards vendor vault",
    game: "type", difficulty: 1, tries: 2,
    url: PAGES + "passes-n-cards",
  },
  "hot-burners":    { type: "go", url: PAGES + "hot-burners" },
  "little-helper":  { type: "go", url: PAGES + "little-helper" },                                            // unreachable for now
  "death-log":      { type: "go", url: PAGES + "death-log", speed: [3, 5] },        // slow and heavy
  "forgive-me":     { type: "go", url: PAGES + "forgive-me" },
  "heavens-smile":  { type: "go", url: PAGES + "heavens-smile", speed: [0.2, 0.5], alwaysHack: true, opener: "eye" }, // always the eye hack; a win gets you in
  "zero-day":       {
    type: "go", title: "BREACH // Zero Day exploit locker",
    game: "memory", difficulty: 2, tries: 2,
    url: PAGES + "zero-day",
  },

  // ---- GoSearch entries 12-27 ----
  darkbook:          { type: "go", url: PAGES + "darkbook" },
  "the-black-hat":   {
    type: "go", title: "BREACH // The Black Hat members area",
    game: "timing", difficulty: 2, tries: 2,
    url: PAGES + "the-black-hat",
  },
  "fortune-teller":  { type: "go", url: PAGES + "fortune-teller", speed: [1, 6] },  // unpredictable on purpose
  "build-a-bomb":    { type: "go", url: PAGES + "build-a-bomb" },
  "doctor-death":    { type: "go", url: PAGES + "doctor-death" },
  "pay-2":           { type: "dead", url: PAGES + "pay-2" },
  "kill-for-me":     { type: "seized", url: PAGES + "kill-for-me", site: "KILL FOR ME", caseNo: "Case 26-NX-0412  |  Operation LANTERN" },
  "the-dollmaker":   { type: "go", url: PAGES + "the-dollmaker" },
  "tango-down":      { type: "go", url: PAGES + "tango-down" },                                             // opened 2026-12-21
  shortwave:         { type: "go", url: PAGES + "shortwave", speed: [1.5, 4] },                               // replaces Faction Trading; slow, like tuning in
  "faction-trading": { type: "dead", url: PAGES + "faction-trading" },                                       // retired; old links show 404_
  "the-butcher":     { type: "go", url: PAGES + "the-butcher" },
  chair:             { type: "dead", url: PAGES + "chair" },
  "witch-hunt":      { type: "go", url: PAGES + "witch-hunt", site: "WITCH HUNT", caseNo: "Case 26-NX-0401  |  Operation LANTERN" },
  "organ-mart":      { type: "seized", url: PAGES + "organ-mart", site: "ORGAN MART", caseNo: "Case 26-NX-0398  |  Operation LANTERN" },
  myriad:            { type: "seized", url: PAGES + "myriad", site: "MYRIAD", caseNo: "Case 26-NX-0377  |  Operation LANTERN" }
};
