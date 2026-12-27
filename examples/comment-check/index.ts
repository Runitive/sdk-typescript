import { Runitive, RunitiveError } from "@runitive/sdk";

const runitive = new Runitive();

const comments = [
  "This update is useless. Search is slower than before and nobody asked for the new menu.",
  "Earn 5,000 a week from home!!! Message me on Telegram, only 3 places left.",
  "Thanks, the export button saved me an hour today.",
];

async function check(input: string) {
  const { output } = await runitive.classify({
    input,
    labels: {
      fine: "Nothing is wrong with it, or it is only criticism",
      attack: "Attacks or threatens a person",
      spam: "Advertising or meaningless text",
    },
  });
  const confidence = output.probabilities?.[output.choice] ?? 0;
  if (confidence < 0.8) return "ask a person";
  return output.choice === "fine" ? "publish" : `hide (${output.choice})`;
}

try {
  for (const comment of comments) console.log(`${await check(comment)}: ${comment}`);
} catch (error) {
  if (!(error instanceof RunitiveError)) throw error;
  console.error(`${error.code}: ${error.message}`);
  process.exitCode = 1;
}
