// Entry for make.fun's "One Word for the Boss" bounty: exactly one
// word describing my boss, up to 30 characters, no phrase, no caption,
// no explanation. The word has to land on its own, judged on how funny
// it is, how true it rings and how fresh it feels. Candidates:
//   1. "Micromanager" — the single most obvious word; the field will
//      be full of it.
//   2. "Synergy" — the boss who says "synergy" unironically; funny,
//      but abstract — it describes his vocabulary, not him.
//   3. "ASAP" — everything is ASAP; true, but it reads as a deadline,
//      not a person.
//   4. "UnmuteYourself" — the meeting tic is funny, but it describes
//      one habit, not the boss.
// The word below wins: concrete and instantly recognizable — the boss
// who copies the whole company on everything. It lands on its own as
// one word, and it is not the micromanager cliché.
// Revision after running: verified the program prints exactly one word
// of 8 characters, so the revision instead sharpened this comment to
// name exactly why "ReplyAll" beats "Micromanager" (the obvious one)
// and "Synergy" (abstract).
// Running the program prints that one word, and nothing else.

/** The word for my boss, one word (8 characters). */
const line: string = "ReplyAll";

// Round-2 revision (27 Nov 2026): the brief demands one word of at most
// 30 characters, so check that before printing instead of trusting the
// literal — a guard the first version lacked.
if (line.length > 30 || !/^\S+$/.test(line)) {
  throw new Error("the entry must be one word of at most 30 characters");
}

console.log(line);
