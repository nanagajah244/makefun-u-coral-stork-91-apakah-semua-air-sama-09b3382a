import { mkdirSync, writeFileSync } from "node:fs";

// Entry: "Apakah semua air sama?" — one line, deterministic, no network.
// Revised pick (candidate #5): same verb repeated, then the twist reframes
// the second prayer as fear, not reverence — one is sacred, the other risky.
// That contrast IS the why: source and safety differ, not just the water.
const entry =
  "Tidak: air zamzam diminum sambil berdoa, air keran diminum sambil berdoa juga, semoga nggak mules.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
