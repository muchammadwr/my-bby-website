/* ==========================================================================
   Portfolio Project Details Modal (Card Click, CTA Link & Keyboard Support)
   ========================================================================== */

(function () {
  const PROJECT_DETAILS = {
    "project-1": {
      category: "Financial Statement Analysis",
      title: "Comparative Financial Ratio & Liquidity Study",
      summary:
        "A structured financial analysis exercise examining multi-period Balance Sheets and Income Statements to evaluate short-term liquidity, capital structure solvency, and operating profitability.",
      deliverables: [
        "Horizontal and vertical common-size financial statement schedules",
        "Current ratio, quick ratio, debt-to-equity, and net profit margin calculations",
        "Concise executive commentary translating financial ratios into clear operational observations",
      ],
      tools: [
        "Financial Ratios",
        "Balance Sheet",
        "Income Statement",
        "Microsoft Excel",
      ],
      liveUrl: "https://example.com/project-1", // Ganti dengan URL live project / file proyek
      liveLabel: "View Project Details",
    },
    "project-2": {
      category: "Budget Planning & Analysis",
      title: "Operational Budget & Variance Tracking Workbook",
      summary:
        "An organized budget planning and expense monitoring spreadsheet designed to compare planned allocations against actual monthly expenditures and highlight key variances.",
      deliverables: [
        "Monthly operating expense budget template categorized by cost center",
        "Automated variance formulas (favorable vs. unfavorable deviations)",
        "Pivot Table summary views for rapid monthly management review",
      ],
      tools: [
        "Budget Analysis",
        "Pivot Tables",
        "Expense Tracking",
        "Excel Formulas",
      ],
      liveUrl: "https://example.com/project-2", // Ganti dengan URL live project / file proyek
      liveLabel: "Open Live Workbook",
    },
    "project-3": {
      category: "Accounting Reporting",
      title: "End-to-End General Ledger & Financial Reporting Cycle",
      summary:
        "A complete accounting cycle workflow demonstrating methodical transaction recording, account reconciliation, adjusting entries, and core financial statement preparation.",
      deliverables: [
        "Chronological general journal entries and categorized general ledger accounts",
        "Unadjusted and adjusted trial balance reconciliation schedules",
        "Formatted Income Statement, Statement of Financial Position, and Cash Flow Statement",
      ],
      tools: [
        "General Ledger",
        "Journal Entries",
        "Account Reconciliation",
        "Financial Reporting",
      ],
      liveUrl: "https://example.com/project-3", // Ganti dengan URL live project / file proyek
      liveLabel: "View Full Report",
    },
  };

  // Elemen Modal & Kartu Proyek
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalTools = document.getElementById("modalTools");
  const modalLiveLink = document.getElementById("modalLiveLink");
  const modalLiveLabel = document.getElementById("modalLiveLabel");
  const projectCards = document.querySelectorAll(".project-card");

  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalDeliverables.innerHTML = "";
    data.deliverables.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalDeliverables.appendChild(li);
    });

    modalTools.innerHTML = "";
    data.tools.forEach((tool) => {
      const span = document.createElement("span");
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    if (modalLiveLink) {
      if (data.liveUrl && data.liveUrl !== "#") {
        modalLiveLink.href = data.liveUrl;
        modalLiveLink.classList.remove("is-disabled");
        modalLiveLink.removeAttribute("aria-disabled");
      } else {
        modalLiveLink.href = "#";
        modalLiveLink.classList.add("is-disabled");
        modalLiveLink.setAttribute("aria-disabled", "true");
      }
    }

    if (modalLiveLabel) {
      modalLiveLabel.textContent = data.liveLabel || "View Project Details";
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Buka modal saat kartu diklik
  projectCards.forEach((card) => {
    const projectId = card.getAttribute("data-project-id");

    card.addEventListener("click", (e) => {
      e.preventDefault();
      openProjectModal(projectId);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(projectId);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeProjectModal();
    }
  });
})();
