/* SecCam feed. GM file: edit on GitHub (DEADLINKOS/Relay > seccam/feed.js > pencil icon > Commit). Live within a minute or two.
 *
 * What each room's peephole shows. Use "auto" (empty hallway, people walk past sometimes) or one of the scenes:
 *   empty, package (label shows the Courier's handle, drop0ff), doll, courier, landlord, buyer, kidnappers, police, dollmaker, bomb, eye,
 *   taken (blood spreads out from under the player's door)
 */
const FEED = {
  "1": "auto",
  "2": "auto",
  "3": "police",
  "4": "auto",
};

// "auto": an empty hallway, with someone walking past every so often.
// Seconds between passersby: a random wait between these two numbers.
const WALK_EVERY = [25, 70];
