import { createChoiceBuilder } from "./project-builder.js";

document.addEventListener("DOMContentLoaded", () => {
  const singleRoot = document.getElementById("aiType");
  createChoiceBuilder({
    singleRoot,
    multiRoot: document.getElementById("aiExtras"),
    output: document.getElementById("aiBrief"),
    copyButton: document.getElementById("copyAi"),
    status: document.getElementById("aiOk"),
    format: ({ primary, extras }) => `SYNAIRGY · AI & AUTOMATION LAB\n\nЧто строим / настраиваем: ${primary}\nДополнения / интеграции: ${extras.length ? extras.join(", ") : "обсудить после разбора"}\n\nЗадачи и ожидаемый результат: ____________________\nЧто уже есть (ПК / GPU / RAM / сервисы): ____________________\nБюджет (оборудование / работы): ____________________\nСрок / приоритет: ____________________\n\nНужна консультация и индивидуальный расчёт.`
  });
  document.querySelectorAll("[data-ai-preset]").forEach((link) => {
    link.addEventListener("click", () => {
      const choice = [...singleRoot.querySelectorAll(".choice")]
        .find((button) => button.dataset.value === link.dataset.aiPreset);
      choice?.click();
    });
  });
});
