// Quarterly review, authored by the pothos on the windowsill.
// HR has been notified. HR is also a plant.
import { mkdirSync, writeFileSync } from "node:fs";

class Review {
  private remarks: string[] = [];

  note(remark: string): this {
    this.remarks.push(remark);
    return this;
  }

  publish(): string {
    return this.remarks.join(" ");
  }
}

const verdict = new Review()
  .note("Meets expectations: watered me twice,")
  .note("rotated my pot toward the light in March.")
  .note("Exceeds: apologized after the vacation drought.")
  .note("Rating 3.5/5 — continued employment,")
  .note("contingent on weekly watering.")
  .publish();

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
} catch {
  mkdirSync("./output", { recursive: true });
  destination = "./output/entry.txt";
}
writeFileSync(destination, verdict + "\n");
console.log(`${verdict.length} characters of feedback delivered.`);
