/* DEADDROP_ settings. GM file: edit between sessions.
 * Answers are stored as SHA-256 hashes, so players can't read them in the page source.
 * Make a hash with hash.html (same folder): type the answer, copy the hash here.
 * Answers are matched ignoring case, spaces, and punctuation ("ash-7741" = "ASH 7741").
 */

// Jobs: hash of the answer -> what it pays.
//   board: "jcode" (police styling) or "taskat"
//   seize: Relay key of a site this job seizes (in the submitting player's browser; push config.js to seize it for everyone)
//   expires: TODO at finalization, minutes on the game clock before the job reports EXPIRED (not active yet)
const JOBS = {
  // test answer: "test-drop"
  "43bb8e70845d053495b62a30691e1fcde933d648d102376fad42063da6e4785a": { ref: "JC-00", dos: 0, board: "taskat" },

  // ---- JCODE Bar ----
  "9108a669a868b3ad2b0a4e7015563efbf0f8abc087024c334e16a89be3b15c32": { ref: "JC-01", dos: 6,  board: "jcode", seize: "cannabis-world", site: "CANNABIS WORLD" }, // FKRF
  "d82954a6dc3b9019baee1d246e4048ff425ad26168867116dca4b026817b4be3": { ref: "JC-02", dos: 20, board: "jcode", seize: "hot-burners",    site: "HOT BURNERS" },    // P385
  "44d0bdabf3c583de0cdfbb53f99a474e6798365f2fb9ac0606010e05d425fad2": { ref: "JC-03", dos: 8,  board: "jcode" },   // HS-N
  "800bb7c7437bfc51bacf3a7f30b0ae7af0d4e2b08e0868f0b7d1788344e0d3fd": { ref: "JC-04", dos: 12, board: "jcode" },   // MICHELLE

  // ---- TASKAT ----
  "d00c30c41ecbb2c27e93f1e8f1232df8f55a72630ee4edac885d727f04e26b53": { ref: "JID-791", dos: 12, board: "taskat" },  // 24DOS
  "17df374b296fed0a524ae8cc3765280acd2e168c9bce0e7403064998ffc6d640": { ref: "JID-900", dos: 30, board: "taskat" /*, expires: 30 */ }, // 4434
};

// Live answer: "SEIZED" + the number of sites currently seized (Relay config + any seized by JCODE jobs). Pays like a job.
const SEIZED_JOB = { ref: "JID-187", dos: 15, board: "taskat" };

// Black Index: hash of the full key (all fragments in order).
// test key: "black index test"
const INDEX_HASH = "e574730a26a1dc01a29001998a3c21af6268d4899ce21a36e0695e2a4bff3cba";

// Where the Index key sends them. Leave "" to stay on the red screen.
const INDEX_DESTINATION = "";

// Replies to wrong submissions, picked at random.
const WRONG = [
  "that isn't yours.",
  "try again. we're patient.",
  "you're guessing. we can tell.",
  "no.",
  "that was already taken from someone else.",
];
