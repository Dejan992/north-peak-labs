(()=>{"use strict";
function legacy(){if(location.pathname==="/"&&["#demo","#method"].includes(location.hash)){location.replace("/research/defensive-ai/"+location.hash);return true;}return false;}
if(legacy())return;window.addEventListener("hashchange",legacy);
const buttons=[...document.querySelectorAll("[data-step]")];
if(!buttons.length)return;
const stages=[
["DISCOVERY","Start with the mission, not a vendor.","Map the current environment, service priorities, technical constraints and approved evidence. Build a common view of what matters before recommending a direction.","Current-state assessment + decision criteria",["Stakeholder objectives","Workload and data inventory","Security and procurement constraints"]],
["DESIGN","Make the tradeoffs explicit.","Evaluate migration patterns, architectural options and operating models against agreed objectives. Document the assumptions, alternatives and ownership boundaries.","Target architecture + options analysis",["Architecture decisions","Cost and operational tradeoffs","Control responsibilities"]],
["VALIDATION","Test what matters before scaling.","Define acceptance criteria, evaluate representative scenarios and surface risks for agency review. Validate AI behavior and reliability where relevant.","Evaluation plan + risk register",["Acceptance criteria","Security and quality evidence","Stakeholder review"]],
["DELIVERY","Leave your team able to operate.","Translate agreed priorities into an executable roadmap, implementation milestones and a documented handoff. Align delivery and review with the agreed contract scope.","Delivery roadmap + handoff",["Milestones and owners","Operational documentation","Acceptance and next steps"]]];
function select(index){const s=stages[index],n=String(index+1).padStart(2,"0");if(!s)return;buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));for(const [id,value] of Object.entries({"stage-label":`STAGE ${n} · ${s[0]}`,"stage-title":s[1],"stage-description":s[2],"stage-output":s[3],"progress-label":n+" / 04"})){document.getElementById(id).textContent=value;}const list=document.getElementById("stage-checks");list.replaceChildren(...s[4].map(text=>{const li=document.createElement("li");li.textContent=text;return li}));document.getElementById("stage-progress").value=index+1;}
buttons.forEach((button,i)=>button.addEventListener("click",()=>select(i)));
})();
