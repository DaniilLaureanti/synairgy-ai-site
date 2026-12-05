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
      const security = ["Кибербезопасность / аудит", "Очистка / восстановление"].includes(primary);
      const context = security
        ? "Системы и версии (ПК / сайт / сервер / модель): ____________________\nЧто произошло / какие симптомы: ____________________\nЧто нужно проверить или восстановить: ____________________"
        : "Задачи и ожидаемый результат: ____________________\nЧто уже есть (ПК / GPU / RAM / сервисы): ____________________";
      return `SYNAIRGY · AI & AUTOMATION LAB\n\nЗадача / услуга: ${primary}\nДополнения / интеграции: ${extras.length ? extras.join(", ") : "обсудить после разбора"}\n\n${context}\nБюджет: ____________________\nСрок / приоритет: ____________________\n\nНужна консультация и индивидуальный расчёт.`;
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
