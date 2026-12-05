import { createChoiceBuilder } from "./project-builder.js";

document.addEventListener("DOMContentLoaded", () => createChoiceBuilder({
  singleRoot: document.getElementById("visualType"),
  multiRoot: document.getElementById("visualExtras"),
  output: document.getElementById("visualBrief"),
  copyButton: document.getElementById("copyVisual"),
  status: document.getElementById("visualOk"),
  format: ({ primary, extras }) => `SYNAIRGY · FILM & VISUAL LAB\n\nFormat: ${primary}\nExtras: ${extras.length ? extras.join(", ") : "to discuss after reviewing the brief"}\n\nGoal / idea: ____________________\nPlatform / format: ____________________\nTimeline: ____________________\n\nI would like advice on the project plan.`
}));
