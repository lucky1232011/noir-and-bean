/* ==========================================================================
   NOIR & BEAN — Interactive 6-Question Coffee Finder Quiz Engine
   Transparent weighted scoring + deterministic tie-breaking + localStorage
   ========================================================================== */

(function () {
  "use strict";

  const stage = document.getElementById("quiz-stage");
  const resultSection = document.getElementById("quiz-result-section");
  const quizShell = document.getElementById("quiz-shell");
  const progressFill = document.getElementById("quiz-progress-fill");
  const progressLabel = document.getElementById("quiz-progress-label");
  const stepDotsContainer = document.getElementById("quiz-step-dots");
  const savedBanner = document.getElementById("quiz-saved-banner");

  if (!stage || !window.NB_DATA) return;

  const { quizQuestions: questions, quizDrinks: drinks } = window.NB_DATA;
  const STORAGE_KEY = "noir_and_bean_last_brew_v1";
  const drinkOrder = ["espresso", "latte", "coldbrew", "mocha"];
  const keys = ["A", "B", "C", "D"];

  // Quiz state
  let state = {
    mode: "intro", // intro | question | loading | result
    currentIndex: 0,
    answers: {} // { q1: "q1-a", ... }
  };

  /* ---------- Pure Scoring Engine (exported for testing) ---------- */
  function calculateQuizResult(answerMap) {
    const totals = {
      espresso: 0,
      latte: 0,
      coldbrew: 0,
      mocha: 0
    };

    const chosenOptions = [];

    questions.forEach((q) => {
      const selectedId = answerMap[q.id];
      const opt = q.options.find((o) => o.id === selectedId);
      if (opt) {
        chosenOptions.push({ question: q, option: opt });
        drinkOrder.forEach((drinkId) => {
          totals[drinkId] += opt.scores[drinkId] || 0;
        });
      }
    });

    const maxScore = Math.max(...drinkOrder.map((d) => totals[d]));
    const tied = drinkOrder.filter((d) => totals[d] === maxScore);

    let winnerId = tied[0];

    // Deterministic tie-breaker anchored to direct taste preferences: Q1 -> Q5 -> Q2
    if (tied.length > 1) {
      const priorityQIds = ["q1", "q5", "q2"];
      for (const pq of priorityQIds) {
        const chosen = chosenOptions.find((entry) => entry.question.id === pq);
        if (!chosen) continue;
        let bestInTie = null;
        let bestWeight = -1;
        for (const candidate of tied) {
          const w = chosen.option.scores[candidate] || 0;
          if (w > bestWeight) {
            bestWeight = w;
            bestInTie = candidate;
          }
        }
        if (bestInTie && bestWeight > 0) {
          winnerId = bestInTie;
          break;
        }
      }
    }

    // Build max theoretical score per drink for honest progress bars
    const theoreticalMax = {
      espresso: 0,
      latte: 0,
      coldbrew: 0,
      mocha: 0
    };
    questions.forEach((q) => {
      drinkOrder.forEach((d) => {
        theoreticalMax[d] += Math.max(...q.options.map((o) => o.scores[d] || 0));
      });
    });

    // Synthesize human explanation directly from the visitor's actual answers
    const q1 = chosenOptions.find((e) => e.question.id === "q1")?.option;
    const q2 = chosenOptions.find((e) => e.question.id === "q2")?.option;
    const q4 = chosenOptions.find((e) => e.question.id === "q4")?.option;
    const q5 = chosenOptions.find((e) => e.question.id === "q5")?.option;
    const q6 = chosenOptions.find((e) => e.question.id === "q6")?.option;

    const pieces = [];
    if (q1 && q2) {
      pieces.push(`Because you leaned toward ${q1.trait} and ${q2.trait},`);
    } else if (q1) {
      pieces.push(`Because you leaned toward ${q1.trait},`);
    }
    const experiencePart = q5 ? `paired with ${q5.trait}` : "";
    const tempPart = q4 && q4.id !== "q4-d" ? `and ${q4.trait}` : "";
    const middle = [experiencePart, tempPart].filter(Boolean).join(" ");
    const ending = q6 ? ` — right at home in ${q6.trait}.` : ".";

    const explanation = `${pieces.join(" ")} ${drinks[winnerId].name} stood out ${middle ? middle + "," : ""} scoring ${totals[winnerId]} points across your six picks${ending}`;

    return {
      winnerId,
      winner: drinks[winnerId],
      totals,
      theoreticalMax,
      maxScore,
      explanation: explanation.replace(/\s+/g, " ").trim(),
      chosenTraits: chosenOptions.map((c) => c.option.trait)
    };
  }

  // Expose helper safely for verification/transparency
  window.NB_QUIZ = { calculateQuizResult };

  /* ---------- Persistence ---------- */
  const saveLastResult = (result) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          winnerId: result.winnerId,
          winnerName: result.winner.name,
          score: result.totals[result.winnerId],
          savedAt: new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
          }),
          answers: state.answers
        })
      );
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  };

  const loadLastResult = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !drinks[parsed.winnerId]) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  };

  const renderSavedBanner = () => {
    if (!savedBanner) return;
    const saved = loadLastResult();
    if (!saved) {
      savedBanner.innerHTML = "";
      return;
    }
    savedBanner.innerHTML = `
      <span class="meta-label">Your last match</span>
      <p>On ${saved.savedAt}, we matched you with <strong>${saved.winnerName}</strong>.</p>
      <button type="button" class="text-link" id="view-saved-result" style="justify-self:start;">
        View saved brew <span aria-hidden="true">→</span>
      </button>
    `;
    const btn = document.getElementById("view-saved-result");
    if (btn) {
      btn.addEventListener("click", () => {
        state.answers = saved.answers || {};
        const computed = calculateQuizResult(state.answers);
        showResult(computed);
      });
    }
  };

  /* ---------- Sidebar Progress ---------- */
  const updateProgress = () => {
    const total = questions.length;
    if (state.mode === "intro") {
      progressFill.style.width = "0%";
      progressLabel.textContent = "READY · 00 / 06";
    } else if (state.mode === "loading") {
      progressFill.style.width = "100%";
      progressLabel.textContent = "CALCULATING · 06 / 06";
    } else {
      const pct = ((state.currentIndex + 1) / total) * 100;
      progressFill.style.width = `${pct}%`;
      const displayNum = String(state.currentIndex + 1).padStart(2, "0");
      progressLabel.textContent = `QUESTION ${displayNum} / 06`;
    }

    if (stepDotsContainer) {
      stepDotsContainer.innerHTML = questions
        .map((q, idx) => {
          const isDone = Boolean(state.answers[q.id]);
          const isActive = state.mode === "question" && idx === state.currentIndex;
          const classes = ["quiz-step-dot"];
          if (isDone) classes.push("done");
          if (isActive) classes.push("active");
          return `<span class="${classes.join(" ")}" aria-label="Question ${idx + 1}${isDone ? " answered" : ""}">${String(idx + 1).padStart(2, "0")}</span>`;
        })
        .join("");
    }
  };

  /* ---------- Views ---------- */
  const renderIntro = () => {
    state.mode = "intro";
    quizShell.hidden = false;
    resultSection.hidden = true;
    updateProgress();
    renderSavedBanner();

    stage.innerHTML = `
      <div class="quiz-intro-view">
        <span class="eyebrow">Interactive Tasting Guide</span>
        <h2 class="display-md">Six short questions to find your cup.</h2>
        <p class="body-copy" style="max-width: 56ch;">
          Tell us about the flavours, warmth, and café atmosphere you instinctively reach for.
          Every choice adds weighted points across our four signature pours — no random picks,
          just a playful, transparent match based on your answers.
        </p>
        <ul class="quiz-outcome-strip" aria-label="Possible recommendations">
          <li><span>01</span> The Classic Espresso</li>
          <li><span>02</span> The Velvet Latte</li>
          <li><span>03</span> The Citrus Cold Brew</li>
          <li><span>04</span> The Mocha Indulgence</li>
        </ul>
        <div class="btn-group" style="margin-top: 0.5rem;">
          <button type="button" class="btn btn-primary" id="quiz-start-btn">
            Start the Quiz <span class="arrow" aria-hidden="true">→</span>
          </button>
          <span class="meta-label">Takes about 60 seconds</span>
        </div>
      </div>
    `;

    document.getElementById("quiz-start-btn").addEventListener("click", () => {
      state.currentIndex = 0;
      renderQuestion();
      stage.focus({ preventScroll: true });
    });
  };

  const renderQuestion = (errorMsg = "") => {
    state.mode = "question";
    quizShell.hidden = false;
    resultSection.hidden = true;
    updateProgress();

    const q = questions[state.currentIndex];
    const selectedId = state.answers[q.id] || null;
    const isLast = state.currentIndex === questions.length - 1;

    stage.innerHTML = `
      <div class="quiz-question-view">
        <div class="quiz-q-header">
          <span class="eyebrow">${String(state.currentIndex + 1).padStart(2, "0")} — ${q.stepLabel}</span>
          <h2 class="quiz-q-title" id="quiz-q-heading">${q.question}</h2>
        </div>

        <div class="quiz-options" role="radiogroup" aria-labelledby="quiz-q-heading">
          ${q.options
            .map((opt, idx) => {
              const isSel = opt.id === selectedId;
              return `
                <button
                  type="button"
                  class="quiz-option ${isSel ? "selected" : ""}"
                  role="radio"
                  aria-checked="${isSel ? "true" : "false"}"
                  data-option-id="${opt.id}"
                >
                  <span class="opt-key">${keys[idx]}</span>
                  <span class="opt-label">${opt.label}</span>
                  <span class="opt-check" aria-hidden="true">${isSel ? "✓" : ""}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <p class="quiz-error" id="quiz-error" role="alert" aria-live="polite">${errorMsg}</p>
      </div>

      <div class="quiz-controls">
        <button type="button" class="btn btn-outline" id="quiz-back-btn">
          <span aria-hidden="true">←</span> ${state.currentIndex === 0 ? "Overview" : "Back"}
        </button>
        <button type="button" class="btn btn-primary" id="quiz-next-btn" aria-disabled="${selectedId ? "false" : "true"}">
          ${isLast ? "Reveal My Brew" : "Next Question"} <span class="arrow" aria-hidden="true">→</span>
        </button>
      </div>
    `;

    // Option selection
    stage.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.answers[q.id] = btn.dataset.optionId;
        stage.querySelectorAll(".quiz-option").forEach((other) => {
          const match = other.dataset.optionId === state.answers[q.id];
          other.classList.toggle("selected", match);
          other.setAttribute("aria-checked", match ? "true" : "false");
          other.querySelector(".opt-check").textContent = match ? "✓" : "";
        });
        const nextBtn = document.getElementById("quiz-next-btn");
        if (nextBtn) nextBtn.setAttribute("aria-disabled", "false");
        const err = document.getElementById("quiz-error");
        if (err) err.textContent = "";
        updateProgress();
      });
    });

    // Back control
    document.getElementById("quiz-back-btn").addEventListener("click", () => {
      if (state.currentIndex === 0) {
        renderIntro();
      } else {
        state.currentIndex -= 1;
        renderQuestion();
      }
    });

    // Next control (strictly prevents progression without selection)
    document.getElementById("quiz-next-btn").addEventListener("click", () => {
      if (!state.answers[q.id]) {
        const err = document.getElementById("quiz-error");
        if (err) err.textContent = "Please choose an option to continue.";
        return;
      }
      if (isLast) {
        runCalculationTransition();
      } else {
        state.currentIndex += 1;
        renderQuestion();
      }
    });
  };

  const runCalculationTransition = () => {
    state.mode = "loading";
    updateProgress();
    stage.innerHTML = `
      <div class="quiz-loading-view" role="status" aria-live="polite">
        <span class="eyebrow eyebrow-plain">Tallying Your Preferences</span>
        <h2 class="display-md serif-italic">Finding the pour that fits your pace…</h2>
        <div class="brew-line" aria-hidden="true"></div>
        <p class="body-copy" style="max-width: 40ch;">
          Weighing your flavour profile, preferred temperature, and café rhythm against our four house signatures.
        </p>
      </div>
    `;

    window.setTimeout(() => {
      const result = calculateQuizResult(state.answers);
      saveLastResult(result);
      showResult(result);
    }, 950);
  };

  const showResult = (result) => {
    state.mode = "result";
    quizShell.hidden = true;
    resultSection.hidden = false;

    const drink = result.winner;
    const sortedDrinks = [...drinkOrder].sort((a, b) => result.totals[b] - result.totals[a]);

    const breakdownHTML = sortedDrinks
      .map((id) => {
        const d = drinks[id];
        const score = result.totals[id];
        const max = result.theoreticalMax[id] || 15;
        const pct = Math.max(6, Math.round((score / max) * 100));
        const isWinner = id === result.winnerId;
        return `
          <div class="score-bar-row ${isWinner ? "is-winner" : ""}">
            <span class="drink-label">${d.name}</span>
            <div class="score-track" aria-hidden="true">
              <div class="score-fill" style="width: ${pct}%;"></div>
            </div>
            <span class="score-val">${score} pts</span>
          </div>
        `;
      })
      .join("");

    resultSection.innerHTML = `
      <div class="container">
        <div class="result-grid">
          <div class="result-card-media">
            <div class="photo-frame aspect-4-5">
              <img src="${drink.image}" alt="${drink.imageAlt}">
            </div>
            <div class="result-card-caption">
              <span>NOIR &amp; BEAN MATCH</span>
              <span>${drink.tagline}</span>
            </div>
          </div>

          <div class="result-body">
            <div>
              <span class="eyebrow">Your Perfect Brew</span>
              <div class="result-title-row" style="margin-top: 0.75rem;">
                <h2 class="display-lg" id="result-drink-name">${drink.name}</h2>
                <span class="result-price">₹${drink.price}</span>
              </div>
            </div>

            <p class="drop-quote">${drink.matchHeadline}</p>
            <p class="body-copy">${drink.description}</p>

            <div class="result-notes-list" aria-label="Tasting notes">
              ${drink.notes.map((n) => `<span class="note-chip">${n}</span>`).join("")}
            </div>

            <div class="result-explanation-box">
              <span class="meta-label">Why it matches your answers</span>
              <p class="body-copy" id="result-explanation">${result.explanation}</p>
            </div>

            <div class="score-breakdown" aria-label="Transparent scoring breakdown">
              <span class="meta-label">Score Breakdown (Transparent Point Tally)</span>
              ${breakdownHTML}
            </div>

            <div class="btn-group" style="padding-top: 0.5rem;">
              <a href="${drink.menuAnchor}" class="btn btn-primary">
                Explore the Menu <span class="arrow" aria-hidden="true">→</span>
              </a>
              <button type="button" class="btn btn-outline" id="quiz-share-btn">
                Copy Result to Share
              </button>
              <button type="button" class="text-link" id="quiz-restart-btn" style="margin-left: 0.25rem;">
                Restart Quiz <span aria-hidden="true">↻</span>
              </button>
            </div>

            <p class="share-feedback" id="share-feedback" role="status" aria-live="polite"></p>
            <p class="disclaimer-note">
              This is a playful product-discovery quiz designed to guide your next café order — not a scientific assessment.
            </p>
          </div>
        </div>
      </div>
    `;

    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });

    document.getElementById("quiz-restart-btn").addEventListener("click", () => {
      state.answers = {};
      state.currentIndex = 0;
      renderIntro();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("quiz-share-btn").addEventListener("click", async () => {
      const shareText = `My NOIR & BEAN Coffee Finder match is ${drink.name} (₹${drink.price}) — "${drink.tagline}" ${result.explanation}`;
      const feedback = document.getElementById("share-feedback");

      if (navigator.share) {
        try {
          await navigator.share({
            title: `My NOIR & BEAN Brew: ${drink.name}`,
            text: shareText
          });
          feedback.textContent = "Shared your brew match.";
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      try {
        await navigator.clipboard.writeText(shareText);
        feedback.textContent = "Match summary copied — ready to paste and share.";
      } catch (_) {
        feedback.textContent = `Copy manually: ${shareText}`;
      }
    });
  };

  // Boot
  renderIntro();
})();
