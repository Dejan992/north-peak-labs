const pkg = document.querySelector("#pkg");
const steps = document.querySelectorAll(".flow button");
const output = document.querySelector("#demo article");
const back = document.querySelector("#back");
const next = document.querySelector("#next");
let currentStep = 0;

const scenarios = {
  "Atlas 2.3.1": {
    assessment: "Affected by version",
    evidence: "Atlas 2.3.1 falls inside the published range. This alone does not establish runtime exposure.",
    decision: "Review the upgrade",
    action: "Check compatibility and test the fixed version before approving a change."
  },
  "Atlas 2.3.4": {
    assessment: "Outside the affected range",
    evidence: "Atlas 2.3.4 includes the fix described in NP-17. This assessment covers only this bulletin.",
    decision: "Verify the deployment",
    action: "Confirm the inventory matches production before closing the ticket."
  },
  "Atlas 2.3.1 · custom build": {
    assessment: "Insufficient evidence",
    evidence: "A custom build may contain a backported fix. The version number alone cannot resolve this alert.",
    decision: "Request the patch record",
    action: "Keep the ticket open until the maintainer confirms whether the fix was applied."
  }
};

function showStep(index) {
  currentStep = index;
  const scenario = scenarios[pkg.value];
  const workflow = [
    {
      label: "Assistant",
      title: "Does bulletin NP-17 affect our checkout service?",
      text: "The assistant needs the installed build and the bulletin before it can answer. The selected inventory record is " + pkg.value + ".",
      next: "Check evidence →"
    },
    {
      label: "North Peak / Source check",
      title: "Compare " + pkg.value + " with NP-17",
      text: "Fictional vendor bulletin NP-17 lists standard Atlas releases 2.0.0 through 2.3.3 as affected. Version 2.3.4 is the first fixed release. Custom builds require separate patch records.",
      next: "See assessment →"
    },
    {
      label: "Assessment / NP-17",
      title: scenario.assessment,
      text: scenario.evidence,
      next: "Review decision →"
    },
    {
      label: "Human review",
      title: scenario.decision,
      text: scenario.action + " No system changes were made.",
      next: "Restart ↻"
    }
  ];
  const step = workflow[index];

  steps.forEach((button, i) => button.setAttribute("aria-current", i === index ? "step" : "false"));
  output.querySelector("small").textContent = step.label;
  output.querySelector("h3").textContent = step.title;
  output.querySelector("p").textContent = step.text;
  next.textContent = step.next;
  if (index === 0 && document.activeElement === back) steps[0].focus();
  back.disabled = index === 0;
}

steps.forEach((button, index) => button.addEventListener("click", () => showStep(index)));
pkg.addEventListener("change", () => showStep(currentStep));
next.addEventListener("click", () => showStep((currentStep + 1) % steps.length));
back.addEventListener("click", () => showStep(currentStep - 1));
showStep(0);
document.querySelector(".panel").hidden = false;

// The decorative peaks only need redrawing when their layout changes.
const canvas = document.querySelector(".hero canvas");
const ctx = canvas.getContext("2d");

function drawPeaks() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.scale(scale, scale);

  for (let row = 0; row < 76; row++) {
    const t = row / 76;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const x = i / 240;
      const y = 0.69 + 0.21 * t
        - 0.53 * Math.exp(-((x - 0.61 + 0.14 * t) ** 2 / 0.017 + (t - 0.28) ** 2 / 0.21))
        - 0.28 * Math.exp(-((x - 0.88) ** 2 / 0.022 + (t - 0.58) ** 2 / 0.18))
        + 0.032 * Math.sin(x * 17 + t * 9) + 0.012 * Math.sin(x * 41 + t * 6);
      ctx.lineTo(x * width, y * height);
    }

    const highlight = row % 12 === 0;
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, "transparent");
    gradient.addColorStop(0.29, "#60cea32a");
    gradient.addColorStop(0.63, highlight ? "#ceff75" : "#99ed9e88");
    gradient.addColorStop(0.91, "#70cdb55c");
    gradient.addColorStop(1, "transparent");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = highlight ? 1.7 : 0.8;
    ctx.stroke();
  }
}

if (ctx) new ResizeObserver(drawPeaks).observe(canvas);
