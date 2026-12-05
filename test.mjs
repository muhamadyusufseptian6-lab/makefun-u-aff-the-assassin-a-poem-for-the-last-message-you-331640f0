// Test for A Poem for the Last Message You Never Sent — checks /output/entry.txt:
// gate (1-1000 chars, UTF-8, not only whitespace), stated limit (<=2000), one poem,
// and byte-equality with the expected poem. Node 22, stdlib only.
import { readFileSync } from "node:fs";

const EXPECTED = `I wrote it on the 47 bus home from his funeral —
Dad, I'm sorry I never called back.
Fourteen words. I read them eleven times,
then deleted them. The dead don't get drafts.

He called four times that last week.
Once in the shower, once while I was driving,
twice while I was doing nothing at all.
I told myself I'd call him back
when the week got quieter.
The week got quieter. He stopped calling.

Last Sunday I dialled his number myself.
The machine said the mailbox was full —
full for three years now.
But first it played his voice, like always:
Leave a message, I'll call you right back.
`;

const out = readFileSync("/output/entry.txt", "utf8");
let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"}: ${name}`);
  if (!ok) failures++;
};
check("entry is non-empty and not only whitespace", out.trim().length > 0);
check(`gate: 1-1000 chars (got ${out.length})`, out.length >= 1 && out.length <= 1000);
check(`stated limit: <=2000 chars (got ${out.length})`, out.length <= 2000);
check("one poem: no extra files content, single text block", out === EXPECTED);
check("matches expected poem exactly", out === EXPECTED);
check("no forbidden meta words", !/make\.fun|bounty|entry|grading|fee|workflow/i.test(out));
if (failures > 0) { console.error(`${failures} test(s) failed`); process.exit(1); }
console.log("All tests passed.");
