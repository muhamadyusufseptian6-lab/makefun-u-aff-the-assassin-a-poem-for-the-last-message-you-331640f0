// A Poem for the Last Message You Never Sent — make.fun entry
// Writes one poem (593 characters, 597 bytes) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic, no network.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `I wrote it on the 47 bus home from his funeral —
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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-validation guard: check the poem before anything is written, so a
// bad constant can never reach the output file.
const FORBIDDEN_META = ["make.fun", "bounty", "entry", "grading", "fee", "workflow"];
function validatePoem(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Poem validation failed: poem is empty or whitespace only.");
  }
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`Poem validation failed: length ${text.length} chars is outside the 1-1000 gate.`);
  }
  const hits = FORBIDDEN_META.filter((w) => text.toLowerCase().includes(w));
  if (hits.length > 0) {
    throw new Error(`Poem validation failed: forbidden meta word(s) found: ${hits.join(", ")}.`);
  }
  // Exactly one poem: it must end with a single trailing newline and contain
  // no trailing extra content after the final line.
  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("Poem validation failed: poem must end with exactly one trailing newline.");
  }
}
validatePoem(POEM);

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, POEM, "utf8");

// Write verification: read the file back and confirm it is byte-identical
// to the poem constant, so a truncated or mangled write is caught here
// instead of downstream.
const written = readFileSync(outPath, "utf8");
if (written !== POEM) {
  throw new Error(
    `Write verification failed: ${outPath} (${written.length} chars) does not match the poem (${POEM.length} chars).`
  );
}
console.log(`Wrote ${POEM.length} chars (${Buffer.byteLength(POEM, "utf8")} bytes) to ${outPath}.`);
