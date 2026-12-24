/* DEADDROP_ settings. GM file: edit between sessions.
 * Answers are stored as SHA-256 hashes, so players can't read them in the page source.
 * Make a hash with hash.html (same folder): type the answer, copy the hash here.
 * Answers are matched ignoring case, spaces, and punctuation ("ash-7741" = "ASH 7741").
 */

// Jobs: hash of the answer -> what it pays.
//   board: "jcode" (police styling) or "taskat"
//   seize: Relay key of a site this job seizes (in the submitting player's browser; push config.js to seize it for everyone)
//   tip: a line from the client shown after payment
//   gives: text handed over after logging (keys, fake keys)
//   claimed: player ID that already finished it, e.g. claimed: "R2-M4". The job then pays nothing and says who claimed it.
//   givesEnc: reward text encrypted with the answer (ask Claude to make one). Expiry times live in ../clock.js (JOB_EXPIRES).
const JOBS = {
  // test answer: "test-drop"
  "43bb8e70845d053495b62a30691e1fcde933d648d102376fad42063da6e4785a": { ref: "JC-00", dos: 0, board: "taskat" },

  // ---- JCODE Bar ----
  "9108a669a868b3ad2b0a4e7015563efbf0f8abc087024c334e16a89be3b15c32": { ref: "JC-01", dos: 6,  board: "jcode", claimed: "ANOTHER OPERATOR", seize: "cannabis-world", site: "CANNABIS WORLD", givesEnc: "klwr28QukbvBU3A1idU=" }, // FKRF (gives key 2, encrypted with the answer)
  "d82954a6dc3b9019baee1d246e4048ff425ad26168867116dca4b026817b4be3": { ref: "JC-02", dos: 20, board: "jcode", seize: "hot-burners",    site: "HOT BURNERS" },    // P385
  "44d0bdabf3c583de0cdfbb53f99a474e6798365f2fb9ac0606010e05d425fad2": { ref: "JC-03", dos: 8,  board: "jcode", claimed: "ANOTHER OPERATOR" },   // HS-N
  "800bb7c7437bfc51bacf3a7f30b0ae7af0d4e2b08e0868f0b7d1788344e0d3fd": { ref: "JC-04", dos: 12, board: "jcode", claimed: "ANOTHER OPERATOR" },   // MICHELLE
  "0400e940efce48711ac5a2275745a73f2dd655eb0b98e3ce9388bba2561bb592": { ref: "JC-05", dos: 10, board: "jcode", claimed: "ANOTHER OPERATOR", seize: "the-butcher", site: "THE BUTCHER" }, // CHINA
  "43c031f5fb02578ee0001321a0f3f801e82a8ec1fa29b83200c18352f84f7d3e": { ref: "JID-725", dos: 15, board: "taskat", claimed: "ANOTHER OPERATOR", tip: "i'm hearing sum weird shit come out of the radio ab a key" },  // 5310 KHZ (SHORTWAVE police band)

  // ---- TASKAT ----
  "d00c30c41ecbb2c27e93f1e8f1232df8f55a72630ee4edac885d727f04e26b53": { ref: "JID-791", dos: 12, board: "taskat", claimed: "ANOTHER OPERATOR" },  // 24DOS
  "56872271d8df7d4f34475890bf1602fd1f46d7931c29ef90c5ac1c670452df6a": { ref: "JID-440", dos: 0, board: "taskat", givesEnc: "QExAwk63kOZPzOYxrwI=" },  // TIPJAR (fake key 5, encrypted with the answer)
  "17df374b296fed0a524ae8cc3765280acd2e168c9bce0e7403064998ffc6d640": { ref: "JID-900", dos: 30, board: "taskat" }, // 4434 (expires at 0:30, set in clock.js)
};

// Live answer: "SEIZED" + the number of sites currently seized (Relay config + any seized by JCODE jobs). Pays like a job.
const SEIZED_JOB = { ref: "JID-187", dos: 15, board: "taskat" };

// Tango Down contracts: hash of a username -> what dropping it does.
//   kind: "hacker" removes that hacker's intrusions from the Relay (in the submitting player's browser;
//         list it in DROPPED_HACKERS in the Relay's config.js to remove it for everyone).
//   kind: "threat" / "user" only confirms the hit; the GM applies the effect at the table.
//   group + groupSize: members of one crew (the Catchers). Each drop reports how many are still active.
//   If you rename a hacker in the Relay config (HACKER_X / HACKER_EYE), re-hash it here with hash.html.
const TANGO_FEE = 75;
const TARGETS = {
  "9fb2a8f2e287856682b508721b3b6cec9cab47322a8ca7963505ef7172e04ef4": { kind: "hacker", drop: "x" },     // deadpix (red X hacks)
  "3d8ff9e07ab7726ea90e9e291e62d2af71b441a643953be08b815ef2844843f1": { kind: "hacker", drop: "eye" },   // lidless (eye hacks)
  "3cc59e94bc94c52c109d03b062d03e7c8209dce4457d435896f0910954fe9c07": { kind: "threat" },  // dollm4ker (TASKAT)
  "2877376276291430a0f576bb79a54584c4f95bd57a2eeb0699cf4159139006c5": { kind: "threat" },  // drop0ff (Courier, SecCam package label)
  "12eb41babf4043dcfff3153d0031d3e538b720009f49af596802eddbbc7e724e": { kind: "threat" },  // nolowballs (the Buyer)
  "fdb28de9dd87f861b51acc60b4786e07190eb982270d57b5b241b508eadc3195": { kind: "threat", group: "catchers", groupSize: 3 },  // captainhook (Catcher)
  "b6f95812efdba3214af8cbe25fbf86ef633f8fccd5d480348fb784a64940bade": { kind: "threat", group: "catchers", groupSize: 3 },  // redline (Catcher)
  "b53319e4a98e4a2c761b94c57b6cfdfc8846aedf57920725c78f3f732e8f41db": { kind: "threat", group: "catchers", groupSize: 3 },  // bigsinker (Catcher)
  "c323f510fcc7787523802943f28fa001dfe2f27fff10d7562136281ed8a2747a": { kind: "user" },    // bigbonza1 (TASKAT)
  "7b5348cabf276e670ae5b8b59c2f662aaf9628a4e5f90702b6513c6bc1ca5e77": { kind: "user" },    // giftofgab (TASKAT)
  "e11343848148f2442a29c38b7bf6e07716596352d8a3e0630eeaa5a73f2a335a": { kind: "user" },    // fukuandallurbiches (TASKAT)
  "3c601ed7b6688e73ec8d1730cc9639eb046246a84ff590467dcdbabec50a3190": { kind: "user" },    // window_seat (DarkBook)
  "724f7e19441b9a6add9fc8f7089a355bd8a9adf05e796d320f13c173487a860f": { kind: "user" },    // c0ldbrew (DarkBook)
  "395f47d20a986e40b02e4471567d7fb6a5400dd12139395a1058dd5be401d99c": { kind: "user" },    // lurk_mode (DarkBook)
  "edf41848a26c17d07202bd0b531ca7e40c9ce1824e8d2990b23be00aec658388": { kind: "user" },    // hush_ai (DarkBook)
};

// Black Index: hash of the full key (all fragments in order).
const INDEX_HASH = "0a4a811dc340264c98da08e8c17183f389cc22dbc9b7c208b12e3bb7a62a0a8c";

// Where the Index key sends them. Leave "" to stay on the red screen.
const INDEX_DESTINATION = "";

// Replies to wrong submissions, picked at random.
const WRONG = [
  "SUBMISSION REJECTED. ARTIFACT DOES NOT MATCH ANY OPEN REFERENCE.",
  "SUBMISSION REJECTED. NO RECORD FOUND. THIS ATTEMPT HAS BEEN LOGGED.",
  "VERIFICATION FAILED. CHECKSUM MISMATCH. RESUBMIT WITH CORRECTED ARTIFACT.",
  "SUBMISSION DECLINED. REFERENCE UNKNOWN OR WITHDRAWN.",
  "VERIFICATION FAILED. REPEATED INVALID SUBMISSIONS MAY BE FLAGGED FOR REVIEW.",
];
