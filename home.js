const pkg = document.querySelector("#pkg");
const steps = document.querySelectorAll(".flow button");
const output = document.querySelector("#demo article");
const back = document.querySelector("#back");
const next = document.querySelector("#next");
let currentStep = 0;

const scenarios = {
  checkout: [
    ["Checkout uses an affected version", "The agent matched Atlas 2.3.1 in the checkout lockfile to a new vendor advisory. No one had to open a ticket or ask about a CVE."],
    ["Production inventory confirms the match", "The deployed checkout service also runs the standard Atlas 2.3.1 build. The vendor lists 2.3.4 as the first fixed version."],
    ["The patch passed checkout tests", "The agent changed one dependency in an isolated copy. Sign-in, cart and payment tests passed. Your release policy preapproved this patch after all required checks passed."],
    ["Checkout patched and verified", "Your release workflow deployed Atlas 2.3.4. The agent confirmed the running version and repeated the checkout health check. Your morning report includes the change and test results. No action needed."]
  ],
  billing: [
    ["Billing uses Atlas too", "A new vendor advisory triggered a check of the billing service. The agent found Atlas 2.3.4 in its lockfile."],
    ["Billing already has the fix", "The deployed version matches the lockfile. The vendor lists 2.3.4 as the first fixed release."],
    ["No patch needed", "The agent recorded the installed version and skipped the update. It opened no pull request and triggered no deployment."],
    ["Billing left unchanged", "The routine report records why this advisory does not apply. No interruption for the on-call engineer."]
  ],
  reports: [
    ["Reporting uses a custom build", "The agent found Atlas 2.3.1 in the reporting inventory when a new vendor advisory arrived."],
    ["The patch history is missing", "The vendor flags the standard build. The internal build may already include the fix, but the version number cannot confirm that."],
    ["Automatic changes paused", "The agent requested the build record from the service owner. The change policy requires evidence before replacing a custom build."],
    ["Review needed for reporting", "The owner gets one question. Does this build include the vendor fix? The finding stays open and the service remains unchanged."]
  ],
  orders: [
    ["Orders uses an affected version", "The agent matched a new Atlas advisory to version 2.3.1 in the orders service."],
    ["An update is available", "The deployed inventory confirms the standard build. The agent selected the vendor’s first fixed version, 2.3.4."],
    ["A refund test failed", "The refund check passed on the original version but failed after the isolated update. The release policy blocked deployment."],
    ["Orders needs an engineer", "The agent sent the proposed diff and failed test to the service owner. Production is unchanged and the finding remains open."]
  ]
};

function showStep(index) {
  currentStep = index;
  const [title, text] = scenarios[pkg.value][index];
  const time = ["02:10", "02:11", "02:14", "02:18"][index];
  const service = pkg.options[pkg.selectedIndex].textContent;
  steps.forEach((button, i) => button.setAttribute("aria-current", i === index ? "step" : "false"));
  output.querySelector("small").textContent = "Simulation / " + service + " / " + time;
  output.querySelector("h3").textContent = title;
  output.querySelector("p").textContent = text;
  next.textContent = ["Confirm match →", "See action →", "Read report →", "Restart ↻"][index];
  if (index === 0 && document.activeElement === back) steps[0].focus();
  back.disabled = index === 0;
}

steps.forEach((button, index) => button.addEventListener("click", () => showStep(index)));
pkg.addEventListener("change", () => showStep(0));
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
