---
layout: page
permalink: /handover/
title: handover
description: Supervisory handover task checklist - tick items off as you go; progress is saved in your browser.
nav: false
toc:
  sidebar: left
---

<div class="handover-head">
  <strong>Pranjal Jain</strong> &middot; 7 December 2026<br />
  Meeting: 3pm, Julian Hough's Office
</div>

## Before the Meeting

- [ ] Print/share the handover briefing document
- [ ] Have the slide deck open and ready to present
- [ ] Bring a notebook for action items
- [ ] Have your extension approval letter available if asked

## During the Meeting - Handover Items

### 1. Introductions and Context

- [ ] Introduce yourself and your research topic to Fabio and Nicholas
- [ ] Explain the core argument: tools assume repair is an information access problem, but the real barrier is the type, depth, and timing of knowledge
- [ ] Briefly explain the theoretical framework (DCog, DiCoT, Pozo Arcos)

### 2. Work Completed - Share with New Supervisors

- [ ] SLR: 518 records screened, 25 included, 13 analysed, 9 themes found
- [ ] DiCoT-Pozo analytical framework developed (21 interference sub-types)
- [ ] Deep analysis of Elmo (voice LLM) and RePairAR (AR headset)
- [ ] Fieldwork at 4 UK repair cafes completed
- [ ] Soldering experiment pilot study completed
- [ ] Publications: ECSCW 2025 poster + DC paper, CSCW 2025 panel

### 3. Current Work in Progress

- [ ] DIS 2027 SLR paper draft - share current status
- [ ] Fieldwork data - explain what has been collected and what analysis remains

### 4. Extension Plan - Agree Timeline

- [ ] Q1 (Jan-Mar): SLR chapter, DIS 2027 paper submission
- [ ] Q2 (Apr-Jun): Fieldwork chapter write-up
- [ ] Q3 (Jul-Sep): Intervention study design and execution
- [ ] Q4 (Oct-Dec): Thesis completion and submission
- [ ] Check: Are these milestones realistic? Any concerns?

### 5. Practical Matters - Agree

- [ ] Set regular meeting schedule (frequency, day, time)
- [ ] Agree on preferred communication method (email, Teams, etc.)
- [ ] Confirm how to share drafts for feedback (Overleaf, email, shared drive?)
- [ ] Discuss co-authorship on DIS 2027 paper with new supervisors
- [ ] Confirm access to Computational Foundry resources
- [ ] Confirm ethics approval status for planned intervention study

### 6. Questions for Julian (Before He Leaves)

- [ ] Any outstanding admin or paperwork Julian needs to complete?
- [ ] Does Julian have any advice for the remaining work?
- [ ] Confirm Julian's handover of any shared documents or files

## After the Meeting

- [ ] Send thank-you email to all three supervisors
- [ ] Email meeting notes and agreed actions to Fabio and Nicholas
- [ ] Update your work plan with any changes agreed at the meeting
- [ ] Set up first regular meeting with new supervisory team
- [ ] Share all relevant research documents with Fabio and Nicholas
- [ ] &nbsp;&nbsp;&nbsp;- SLR data and analysis files
- [ ] &nbsp;&nbsp;&nbsp;- Fieldwork recordings and transcripts
- [ ] &nbsp;&nbsp;&nbsp;- Current DIS 2027 paper draft
- [ ] &nbsp;&nbsp;&nbsp;- Published papers (ECSCW, CSCW)
- [ ] &nbsp;&nbsp;&nbsp;- Extension approval documentation
- [ ] Update your PhD records with the new supervisory team details
- [ ] Contact PGR office if any formal paperwork is needed for the change

## Key Documents to Share

| Document                             | Status      | Share with      |
| ------------------------------------ | ----------- | --------------- |
| SLR analysis spreadsheet             | Complete    | Fabio, Nicholas |
| DiCoT-Pozo matrices (Elmo, RePairAR) | Complete    | Fabio, Nicholas |
| DIS 2027 paper draft                 | In progress | Fabio, Nicholas |
| Fieldwork data (recordings, notes)   | Collected   | Fabio, Nicholas |
| Extension work plan                  | Approved    | Fabio, Nicholas |
| ECSCW 2025 poster + DC paper         | Published   | Fabio, Nicholas |
| CSCW 2025 panel paper                | Published   | Fabio, Nicholas |
| Soldering experiment data            | Complete    | Fabio, Nicholas |

<style>
  .handover-head {
    background: var(--global-bg-color, #f7f8fc);
    border: 1px solid var(--global-divider-color, #e2e5ef);
    border-left: 4px solid var(--global-theme-color, #b84e38);
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 1.5rem;
    line-height: 1.6;
  }
  .handover-progress {
    position: sticky;
    top: 0.5rem;
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--global-card-bg-color, #fff);
    border: 1px solid var(--global-divider-color, #e2e5ef);
    border-radius: 999px;
    padding: 7px 14px;
    margin-bottom: 1.25rem;
    font-size: 0.85rem;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  }
  .handover-progress .bar {
    flex: 1;
    height: 7px;
    border-radius: 5px;
    background: var(--global-divider-color, #e2e5ef);
    overflow: hidden;
  }
  .handover-progress .fill {
    height: 100%;
    width: 0;
    border-radius: 5px;
    background: var(--global-theme-color, #3d8454);
    transition: width 0.25s ease;
  }
  .handover-progress .count { font-variant-numeric: tabular-nums; color: var(--global-text-color-light, #646c88); white-space: nowrap; }
  .handover-progress button {
    border: 1px solid var(--global-divider-color, #e2e5ef);
    background: transparent;
    color: var(--global-text-color-light, #646c88);
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 0.78rem;
    cursor: pointer;
  }
  li.task-list-item { list-style: none; }
  li input[type="checkbox"] { cursor: pointer; margin-right: 0.5rem; transform: scale(1.15); }
  li.done { color: var(--global-text-color-light, #9ea4ba); text-decoration: line-through; }
</style>

<script>
  (function () {
    var KEY = "pj-handover-v1";
    function run() {
      var boxes = Array.prototype.slice.call(document.querySelectorAll("li.task-list-item input[type='checkbox']"));
      if (!boxes.length) {
        boxes = Array.prototype.slice.call(document.querySelectorAll("li input[type='checkbox']"));
      }
      if (!boxes.length) { return; }
      var saved = {};
      try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

      // progress widget inserted before the first checklist section
      var firstList = boxes[0].closest("ul");
      var bar = document.createElement("div");
      bar.className = "handover-progress";
      bar.innerHTML = '<span class="count"></span><div class="bar"><div class="fill"></div></div><button type="button">Reset</button>';
      firstList.parentNode.insertBefore(bar, firstList);
      var countEl = bar.querySelector(".count");
      var fillEl = bar.querySelector(".fill");

      function update() {
        var done = 0;
        boxes.forEach(function (b, i) {
          var li = b.closest("li");
          if (b.checked) { done++; li.classList.add("done"); } else { li.classList.remove("done"); }
        });
        countEl.textContent = done + " / " + boxes.length + " done";
        fillEl.style.width = (boxes.length ? (done / boxes.length) * 100 : 0) + "%";
      }
      function persist() {
        var o = {};
        boxes.forEach(function (b, i) { if (b.checked) o[i] = 1; });
        try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
      }
      boxes.forEach(function (b, i) {
        b.disabled = false;
        if (saved[i]) b.checked = true;
        b.addEventListener("change", function () { update(); persist(); });
      });
      bar.querySelector("button").addEventListener("click", function () {
        boxes.forEach(function (b) { b.checked = false; });
        update(); persist();
      });
      update();
    }
    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", run); } else { run(); }
  })();
</script>

<hr />

<section class="brief" markdown="0">
  <style>
    .brief { --bd: var(--global-divider-color, #e2e5ef); --cd: var(--global-card-bg-color, #fff); --tx: var(--global-text-color, #1a1d2e); --mt: var(--global-text-color-light, #646c88); --th: var(--global-theme-color, #b84e38); --ok: #3d8454; --info: #2e5fa3; }
    .brief h2 { margin-top: 2rem; }
    .brief .note { background: var(--cd); border: 1px solid var(--bd); border-left: 4px solid var(--info); border-radius: 10px; padding: 12px 16px; font-size: 0.9rem; color: var(--mt); }
    .brief .grid2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 22px; margin: 0.5rem 0; }
    @media (max-width: 600px) { .brief .grid2 { grid-template-columns: 1fr; } }
    .brief .kv { display: flex; justify-content: space-between; gap: 10px; padding: 7px 0; border-bottom: 1px solid var(--bd); font-size: 0.9rem; }
    .brief .kv .k { color: var(--mt); }
    .brief .kv .v { text-align: right; font-weight: 500; }
    .brief .callout { background: color-mix(in srgb, var(--th) 8%, transparent); border: 1px solid var(--bd); border-left: 4px solid var(--th); border-radius: 10px; padding: 14px 18px; margin: 1rem 0; }
    .brief .callout b { color: var(--th); }
    .brief .phases { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin: 0.75rem 0 0.4rem; }
    @media (max-width: 600px) { .brief .phases { grid-template-columns: 1fr 1fr; } }
    .brief .phase { border-radius: 9px; padding: 10px 8px; text-align: center; font-size: 0.8rem; font-weight: 600; border: 1px solid var(--bd); }
    .brief .phase small { display: block; font-weight: 400; font-size: 0.68rem; margin-top: 3px; opacity: 0.8; }
    .brief .phase.gap { background: color-mix(in srgb, var(--th) 12%, transparent); border-color: color-mix(in srgb, var(--th) 40%, var(--bd)); color: var(--th); }
    .brief .phase.sup { background: color-mix(in srgb, var(--ok) 12%, transparent); border-color: color-mix(in srgb, var(--ok) 40%, var(--bd)); color: var(--ok); }
    .brief .phase-key { display: flex; gap: 18px; font-size: 0.78rem; color: var(--mt); margin-bottom: 0.5rem; flex-wrap: wrap; }
    .brief .phase-key span::before { content: ""; display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 6px; vertical-align: middle; }
    .brief .phase-key .g::before { background: var(--th); }
    .brief .phase-key .s::before { background: var(--ok); }
    .brief .funnel { display: flex; flex-direction: column; gap: 8px; margin: 0.75rem 0; }
    .brief .fbar { display: flex; align-items: center; gap: 12px; }
    .brief .fbar .track { height: 34px; border-radius: 8px; display: flex; align-items: center; padding-left: 14px; color: #fff; font-weight: 700; font-size: 0.95rem; }
    .brief .fbar .lbl { font-size: 0.85rem; color: var(--mt); white-space: nowrap; }
    .brief .props { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 0.75rem 0; }
    @media (max-width: 600px) { .brief .props { grid-template-columns: 1fr; } }
    .brief .prop { background: var(--cd); border: 1px solid var(--bd); border-top: 3px solid var(--info); border-radius: 10px; padding: 12px 14px; }
    .brief .prop b { display: block; margin-bottom: 4px; }
    .brief .prop p { font-size: 0.82rem; color: var(--mt); margin: 0; }
    .brief .timeline { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 0.75rem 0; }
    @media (max-width: 700px) { .brief .timeline { grid-template-columns: 1fr 1fr; } }
    .brief .q { background: var(--cd); border: 1px solid var(--bd); border-radius: 12px; padding: 13px; }
    .brief .q .qh { font-weight: 700; color: var(--info); font-size: 0.8rem; letter-spacing: 0.04em; }
    .brief .q p { font-size: 0.82rem; color: var(--mt); margin: 6px 0; }
    .brief .q .ms { font-size: 0.78rem; font-weight: 600; color: var(--ok); }
    .brief table { font-size: 0.86rem; }
  </style>

  <h2>Briefing (reference)</h2>
  <p class="note">A reference summary of the research handover, kept for documentation. Personal and health-related details from the full briefing (including the extension grounds and named support staff) are deliberately left off this public page.</p>

  <h3>Student &amp; programme</h3>
  <div class="grid2">
    <div class="kv"><span class="k">Programme</span><span class="v">PhD - EPSRC CDT</span></div>
    <div class="kv"><span class="k">Faculty</span><span class="v">Science &amp; Engineering / Computational Foundry</span></div>
    <div class="kv"><span class="k">Mode</span><span class="v">Full-time</span></div>
    <div class="kv"><span class="k">Start</span><span class="v">1 January 2023</span></div>
    <div class="kv"><span class="k">Current end</span><span class="v">31 December 2026</span></div>
    <div class="kv"><span class="k">Extension requested</span><span class="v">12 months (to Dec 2027)</span></div>
    <div class="kv"><span class="k">Incoming supervisors</span><span class="v">Fabio Caraffini (1st), Nicholas Micallef (2nd)</span></div>
    <div class="kv"><span class="k">Outgoing / industry</span><span class="v">Julian Hough / Anasol Pena-Rios</span></div>
  </div>

  <h3>Research overview</h3>
  <p><b>Topic:</b> Digital tool support in community repair cafes, analysed through Distributed Cognition theory.</p>
  <div class="callout">
    <b>Core argument.</b> Digital tools assume repair is an information-access problem. But the real problem is the <b>type</b>, <b>depth</b>, and <b>timing</b> of knowledge - especially at the diagnostic phase. Tools work well for procedural tasks (step-by-step reassembly). They fail at diagnosis, which requires knowledge that is physically indexed, temporally sensitive, and socially embedded.
  </div>
  <p><b>Research questions</b></p>
  <ul>
    <li><b>RQ1</b> - What digital tools are used in repair cafes as community-based environments?</li>
    <li><b>RQ2</b> - How have digital technologies been introduced in repair cafes, and how can their efficacy be understood using distributed cognition theory?</li>
    <li><b>RQ3</b> - How should future digital tools be designed by incorporating distributed cognition theory in community-based environments such as repair cafes?</li>
  </ul>
  <p><b>Theoretical framework:</b> Distributed Cognition (Hutchins, 1995); DiCoT (Blandford &amp; Furniss, 2005/06) - five models: information flow, artefacts, physical layout, social organisation, evolution; Pozo Arcos et al. (2021) fault-diagnosis model - five phases; broken-world thinking (Jackson, 2014); tacit expertise in repair (Orr, 1996); thematic synthesis (Thomas &amp; Harden, 2008).</p>

  <h3>The diagnostic gap</h3>
  <p>Across the five fault-diagnosis phases (Pozo Arcos et al.), digital tools cluster at the procedural end. The diagnostic phases - where tacit, situated knowledge matters most - are almost entirely unsupported.</p>
  <div class="phase-key"><span class="g">Diagnostic - largely unsupported</span><span class="s">Procedural - tools cluster here</span></div>
  <div class="phases">
    <div class="phase gap">Fault detection</div>
    <div class="phase gap">Fault location</div>
    <div class="phase gap">Fault isolation</div>
    <div class="phase sup">Repair / reassembly</div>
    <div class="phase sup">Functional testing</div>
  </div>
  <p style="font-size:0.88rem;margin-top:0.75rem;"><b>Three properties of diagnostic knowledge</b> that explain why the gap exists:</p>
  <div class="props">
    <div class="prop"><b>Physical indexicality</b><p>The knowledge is tied to the physical item - what you can see, feel, and point at.</p></div>
    <div class="prop"><b>Sequential dependency</b><p>Each diagnostic step depends on the one before; timing and order matter.</p></div>
    <div class="prop"><b>Social embeddedness</b><p>Expertise is negotiated between people in the moment, not read from a manual.</p></div>
  </div>

  <h3>Systematic literature review</h3>
  <p><em>"Designed to Fix, Broken by Design: A Distributed Cognition Review of Digital Tools in Community Repair Settings"</em> - analysis advanced, paper drafted.</p>
  <div class="funnel">
    <div class="fbar"><div class="track" style="width:100%;background:var(--info);">518 records retrieved</div><span class="lbl">6 databases</span></div>
    <div class="fbar"><div class="track" style="width:48%;background:var(--th);">25 included</div><span class="lbl">after screening (SPICE, C1-C10)</span></div>
    <div class="fbar"><div class="track" style="width:26%;background:var(--ok);">13 analysed</div><span class="lbl">full inclusion criteria</span></div>
  </div>
  <ul>
    <li><b>9 themes</b> (T1-T9) via DCog-sensitised abductive coding; three universal across all 13 studies: procedural knowledge, situated workflow, learning &amp; skill transfer.</li>
    <li><b>Elmo</b> (Castle-Green et al., 2025) - voice-based LLM assistant; attempts diagnosis but cannot see the item, pace itself socially, or access physical evidence.</li>
    <li><b>RePairAR</b> (Deng et al., 2026) - AR headset for guided reassembly; strong on the procedural phase, does not attempt diagnosis.</li>
    <li><b>Novel method:</b> phase-decomposed actor-interaction matrices combining DiCoT and Pozo Arcos, with a three-state cell system (active / blocked / interference). 5 of 12 paper matrices complete.</li>
  </ul>

  <h3>Fieldwork</h3>
  <p>Ethnomethodological study across <b>4 UK repair cafes</b> - video recordings, observational field notes, and a 4-layer coding scheme. Data collected and partially coded; full analysis planned for Q2 2027.</p>

  <h3>Publications</h3>
  <table>
    <thead><tr><th>Output</th><th>Venue</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>Poster: tacit knowledge in repair cafes</td><td>ECSCW 2025</td><td>Published</td></tr>
      <tr><td>Doctoral Consortium paper</td><td>ECSCW DC 2025</td><td>Published</td></tr>
      <tr><td>Panel: "Negotiating Machine Perspectives"</td><td>CSCW 2025</td><td>Published</td></tr>
      <tr><td>SLR paper (main)</td><td>Targeting DIS 2027</td><td>In progress</td></tr>
      <tr><td>Panel refurbishment</td><td>CHI 2027 Panels</td><td>Planned</td></tr>
    </tbody>
  </table>

  <h3>Experiment design</h3>
  <p>A soldering experiment designed to elicit decision-making cues in collaborative repair: novice-expert pairs working with both visual and textual instruction forms, with group reflection sessions to surface tacit knowledge.</p>

  <h3>Extension work plan (2027)</h3>
  <div class="timeline">
    <div class="q"><div class="qh">Q1 &middot; Jan-Mar</div><p>Complete modality/channel analysis for all 12 papers; write the SLR chapter.</p><div class="ms">SLR chapter draft - April</div></div>
    <div class="q"><div class="qh">Q2 &middot; Apr-Jun</div><p>Apply the DiCoT-Pozo framework to own fieldwork video data; write the fieldwork chapter.</p><div class="ms">Fieldwork chapter draft - July</div></div>
    <div class="q"><div class="qh">Q3 &middot; Jul-Sep</div><p>Design and run the intervention study at Swansea Repair Cafe; write the intervention chapter.</p><div class="ms">Intervention chapter draft - October</div></div>
    <div class="q"><div class="qh">Q4 &middot; Oct-Dec</div><p>Write introduction, discussion, conclusion; revise all chapters.</p><div class="ms">Submit thesis - December 2027</div></div>
  </div>

  <h3>What the new supervisors need to know</h3>
  <p><b>Current state.</b> The SLR has produced a strong core argument with detailed evidence; the DiCoT-Pozo matrix method is novel and validated through the first 5 analyses. The main gap is completing the remaining 7 analyses and writing up the SLR chapter.</p>
  <p><b>Key analytical distinctions</b> embedded in the work:</p>
  <ul>
    <li><b>Interference vs. blocking vs. inactive</b> - the three-state cell system. Interference = channel active but degraded; blocking = channel fully occupied; inactive = not in use.</li>
    <li><b>Interference vs. overload</b> - interference is a modality/channel issue; overload is a processing issue.</li>
    <li><b>Representation analysis (input-processing-output)</b> - a second layer mapping what information flows through each channel for each system.</li>
    <li><b>Design baseline</b> - a purpose-built repair tool must justify itself against "just having a phone".</li>
    <li><b>Design hierarchy</b> - what must be shown (mandatory), should be shown (recommended), could be shown (optional).</li>
  </ul>
  <p><b>Writing approach.</b> Clear British English, short sentences, one idea per sentence, Manchester Academic Phrasebank phrasing; references are never fabricated ([CITE] marks anything needing verification). Regular supervision, clear deadlines, and structured feedback work well, within the quarter-by-quarter plan above.</p>

  <h3>Research contributions so far</h3>
  <ol>
    <li>The first systematic review mapping digital tools in community repair through distributed cognition theory.</li>
    <li>Identification of the <b>diagnostic gap</b>: tools address procedural phases but miss the diagnostic phase where tacit, situated knowledge matters most.</li>
    <li>A novel analytical method - DiCoT-Pozo phase-decomposed matrices with interference analysis.</li>
    <li>Three properties of diagnostic knowledge explaining the gap: physical indexicality, sequential dependency, social embeddedness.</li>
    <li>Published contributions at ECSCW 2025 (poster + DC paper) and CSCW 2025 (panel).</li>
  </ol>
</section>
