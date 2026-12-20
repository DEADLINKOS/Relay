/* SecCam feed. GM file: edit on GitHub (DEADLINKOS/Relay > seccam/feed.js > pencil icon > Commit). Live within a minute or two.
 *
 * What each room's peephole shows. Use "auto" or one of the scenes:
 *   empty, package, doll, courier, landlord, buyer, kidnappers, police, dollmaker, bomb, eye
 */
const FEED = {
  "1": "auto",
  "2": "auto",
  "3": "auto",
  "4": "auto",
};

// "auto": a new roll every AUTO_MINUTES (refreshing won't re-roll it). Weights out of their total.
const AUTO_MINUTES = 3;
const AUTO = { empty: 82, package: 7, doll: 3, courier: 3, landlord: 2, buyer: 1, eye: 2 };
