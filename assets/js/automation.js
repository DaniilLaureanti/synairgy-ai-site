import { createChoiceBuilder } from "./project-builder.js";

document.addEventListener("DOMContentLoaded", () => {
  const singleRoot = document.getElementById("aiType");
  createChoiceBuilder({
    singleRoot,
    multiRoot: document.getElementById("aiExtras"),
    output: document.getElementById("aiBrief"),
    copyButton: document.getElementById("copyAi"),
    status: document.getElementById("aiOk"),
    format: ({ primary, extras }) => {
      const security = ["Cybersecurity / audit", "Cleanup / recovery"].includes(primary);
      const context = security
        ? "Systems and versions (PC / website / server / model): ____________________\nWhat happened / symptoms: ____________________\nWhat needs assessment or recovery: ____________________"
        : "Tasks and desired outcome: ____________________\nWhat you already have (PC / GPU / RAM / services): ____________________";
      return `SYNAIRGY · AI & AUTOMATION LAB\n\nTask / service: ${primary}\nExtras / integrations: ${extras.length ? extras.join(", ") : "to discuss after review"}\n\n${context}\nBudget: ____________________\nTimeline / priority: ____________________\n\nI would like a consultation and an individual estimate.`;
    }
  });
  document.querySelectorAll("[data-ai-preset]").forEach((link) => {
    link.addEventListener("click", () => {
      const choice = [...singleRoot.querySelectorAll(".choice")]
        .find((button) => button.dataset.value === link.dataset.aiPreset);
      choice?.click();
    });
  });
});
