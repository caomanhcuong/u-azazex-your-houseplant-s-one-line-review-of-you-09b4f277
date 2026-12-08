import { writeFileSync } from "node:fs";

// One-line review my houseplant would write about me as its caretaker.
// Plant voice first: the plant judges its human's watering like a bomb
// disposal — rare, nervous, and always after the damage is done.
const LINE =
  "My caretaker waters me like he's defusing a bomb: hands shaking, once a month, always a week too late.";

writeFileSync("/output/entry.txt", LINE, "utf8");
