/* DEADDROP_ settings. GM file: edit between sessions.
 * Answers are stored as SHA-256 hashes, so players can't read them in the page source.
 * Make a hash with hash.html (same folder): type the answer, copy the hash here.
 * Answers are matched ignoring case, spaces, and punctuation ("ash-7741" = "ASH 7741").
 */

// Jobs: hash of the answer -> receipt reference shown on acceptance.
const JOBS = {
  // test answer: "test-drop"
  "43bb8e70845d053495b62a30691e1fcde933d648d102376fad42063da6e4785a": "JC-00",
};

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
