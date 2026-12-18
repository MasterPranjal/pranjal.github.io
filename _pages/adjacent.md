---
layout: page
permalink: /adjacent/
title: adjacent
description: The universes I didn't enter - a living record of the doors that didn't open and the rooms I didn't convert, and what the near-misses are teaching me.
nav: true
nav_order: 7
---

<div class="adjacent" markdown="0">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap" />
  <style>
    .adjacent { --bd: var(--global-divider-color, #e2e5ef); --cd: var(--global-card-bg-color, #fff); --tx: var(--global-text-color, #1a1d2e); --mt: var(--global-text-color-light, #646c88); --th: var(--global-theme-color, #b84e38); }
    .adjacent .hero { margin: 0 0 1.5rem; }
    .adjacent .kicker { font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--th); font-weight: 700; }
    .adjacent .hero h1 { font-family: "DM Serif Display", Georgia, serif; font-weight: 400; font-size: 2.1rem; line-height: 1.1; margin: 0.3rem 0 0; }
    .adjacent .paths { width: 100%; height: 72px; display: block; margin: 1rem 0 0.5rem; }
    .adjacent .intro { font-size: 1rem; color: var(--mt); max-width: 62ch; }
    .adjacent .viz-cite { font-size: 0.82rem; font-style: italic; color: var(--faint); max-width: 70ch; margin: 0.35rem 0 1.1rem; line-height: 1.5; }
    .adjacent .viz-cite em { font-style: normal; }
    .adjacent .intro em { color: var(--tx); font-style: italic; }
    .adjacent .resume { background: var(--cd); border: 1px solid var(--bd); border-radius: 12px; padding: 16px 20px; margin: 1.75rem 0; }
    .adjacent .resume h2 { font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mt); margin: 0 0 10px; }
    .adjacent .resume ul { margin: 0; padding: 0; list-style: none; }
    .adjacent .resume li { padding: 7px 0; border-bottom: 1px dashed var(--bd); font-size: 0.92rem; display: flex; gap: 10px; }
    .adjacent .resume li:last-child { border-bottom: none; }
    .adjacent .resume li::before { content: "✕"; color: var(--th); font-weight: 700; flex-shrink: 0; }
    .adjacent .entry { border-left: 3px solid var(--bd); padding: 2px 0 2px 20px; margin: 2rem 0; }
    .adjacent .entry h2 { font-family: "DM Serif Display", Georgia, serif; font-weight: 400; font-size: 1.5rem; line-height: 1.2; margin: 0 0 4px; }
    .adjacent .entry .meta { font-size: 0.74rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--mt); margin-bottom: 12px; }
    .adjacent .entry p { font-size: 0.98rem; line-height: 1.65; margin: 0 0 0.9rem; }
    .adjacent .entry .turn { color: var(--th); font-weight: 600; }
    .adjacent .entry .ask { font-style: italic; color: var(--mt); }
    .adjacent .fill { background: color-mix(in srgb, var(--th) 7%, transparent); border-radius: 6px; padding: 1px 6px; font-size: 0.86em; color: var(--mt); }
    .adjacent .learning { background: var(--cd); border: 1px solid var(--bd); border-top: 3px solid var(--th); border-radius: 12px; padding: 18px 22px; margin: 2.5rem 0 1.5rem; }
    .adjacent .learning h2 { font-family: "DM Serif Display", Georgia, serif; font-weight: 400; margin-top: 0; }
    .adjacent .living { font-size: 0.85rem; color: var(--mt); font-style: italic; border-top: 1px solid var(--bd); padding-top: 1rem; }

    /* ---- Typeface: EB Garamond (classic, diary-like), scoped to this page ---- */
    .adjacent { font-family: "EB Garamond", Georgia, serif; }
    .adjacent .hero h1 { font-family: "EB Garamond", Georgia, serif; font-weight: 600; font-size: 2.7rem; letter-spacing: -0.01em; }
    .adjacent .intro { font-size: 1.2rem; line-height: 1.6; }
    .adjacent .resume li { font-size: 1.08rem; }
    .adjacent .entry h2 { font-family: "EB Garamond", Georgia, serif; font-weight: 600; font-size: 1.9rem; }
    .adjacent .entry p { font-size: 1.18rem; line-height: 1.62; }
    .adjacent .entry .ask { font-size: 1.15rem; }
    .adjacent .learning h2 { font-family: "EB Garamond", Georgia, serif; font-weight: 600; font-size: 1.75rem; }
    .adjacent .learning p { font-size: 1.15rem; line-height: 1.62; }
    .adjacent .living { font-size: 1.02rem; }
    .adjacent .closing-photo { margin: 2.75rem 0 0.5rem; }
    .adjacent .closing-photo img { width: 100%; height: auto; display: block; border-radius: 14px; box-shadow: 0 8px 30px rgba(0, 0, 0, 0.16); }
    .adjacent .closing-photo figcaption { font-family: "DM Sans", -apple-system, sans-serif; font-size: 0.76rem; color: var(--faint); margin-top: 0.55rem; text-align: right; }
    .adjacent .closing-photo figcaption a { color: var(--mt); border-bottom: 1px solid var(--bd); }
    /* keep the small tracked labels in the site sans, for contrast */
    .adjacent .kicker, .adjacent .entry .meta, .adjacent .resume h2 { font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }

    /* ---- Design notes (reference) ---- */
    .adjacent .design-notes { margin-top: 2.5rem; border-top: 1px solid var(--bd); padding-top: 1.1rem; font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .adjacent .design-notes > summary { cursor: pointer; font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mt); font-weight: 700; list-style: none; }
    .adjacent .design-notes > summary::-webkit-details-marker { display: none; }
    .adjacent .design-notes > summary::before { content: "+ "; color: var(--th); font-weight: 700; }
    .adjacent .design-notes[open] > summary::before { content: "\2013 "; }
    .adjacent .design-notes .dn { margin-top: 1rem; font-size: 0.88rem; color: var(--mt); line-height: 1.55; }
    .adjacent .design-notes .dn h4 { font-size: 0.78rem; letter-spacing: 0.05em; text-transform: uppercase; color: var(--tx); margin: 1.1rem 0 0.3rem; }
    .adjacent .design-notes .dn p { margin: 0 0 0.5rem; }
    .adjacent .design-notes .dn ul { margin: 0.2rem 0 0.6rem 1.1rem; padding: 0; }
    .adjacent .design-notes .dn li { margin-bottom: 0.28rem; }
    .adjacent .design-notes .dn code { background: var(--cd); border: 1px solid var(--bd); border-radius: 4px; padding: 0 5px; font-size: 0.86em; }

  </style>

  <div class="hero">
    <div class="kicker">Adjacent</div>
    <h1>The universes I didn't enter</h1>
    <iframe src="{{ '/assets/html/spacetime.html' | relative_url }}" style="width:100%;height:480px;border:none;background:transparent;display:block;margin:0.75rem 0 0.25rem;" title="A world-line through spacetime" onload="try{this.style.height=(this.contentWindow.document.getElementById('sky').getBoundingClientRect().height+22)+'px';}catch(e){this.style.height='480px';}"></iframe>
    <p class="viz-cite">A world-line through spacetime: each life is a single trajectory, and like any chaotic system it depends sensitively on where it began - a small turn early on, and it lands somewhere else entirely. The faint horizontal line is the baseline: the origin, Ghaziabad in 1992, the initial condition everything else is measured from. The solid curve is the life I actually lived - rising, falling, and bending away from that line through Dwarka, Vellore, Delhi, Bangalore and Swansea - while the dotted threads branching off it are the universes I didn't enter. After James Gleick, <em>Chaos: Making a New Science</em> (New York: Viking, 1987).</p>
    <p class="intro">A living list of the doors that did not open for me, and the rooms I stood in but never converted. I am writing it for a younger, ambitious version of myself - and for anyone chasing something big while quietly wondering if the misses mean they are not enough. They don't. <em>Every no rerouted me. This solid line is the universe I actually landed in; the dotted ones are the lives I didn't get to live.</em></p>

    <iframe src="{{ '/assets/html/forks.html' | relative_url }}" style="width:100%;height:860px;border:none;background:transparent;display:block;margin:1.5rem 0 0.25rem;" title="The garden of forking paths" onload="try{this.style.height=(this.contentWindow.document.getElementById('sky').getBoundingClientRect().height+22)+'px';}catch(e){this.style.height='860px';}"></iframe>
    <p class="viz-cite">The same life, grown as a tree. The root is Ghaziabad in 1992 - and beneath it my parents and my family, the real roots everything else grew from. The gold trunk rises through the years and the cities I actually lived - Dwarka, VIT Vellore, Srishti and the ACM SIGCHI world, Swansea - greening into leaves at the top, where life is now. Every faint branch reaching off into the dark is a life I didn't enter: the exams that said no, the rooms I stayed quiet in, the five other PhDs that never happened. Going forward it all looked like empty space; the tree is only visible looking back. You can only connect the dots behind you. After Jorge Luis Borges, <em>The Garden of Forking Paths</em> (1941).</p>

  </div>

  <div class="resume">
    <h2>A failure resume (the short version)</h2>
    <ul>
      <li>Competitive exams I prepared for and did not clear.</li>
      <li>PhD applications that stalled, went cold, or came back as a no.</li>
      <li>Sat among ministers while the future was being decided - and said almost nothing.</li>
      <li>Stood beside a founder I admired for twenty minutes - and waited to be noticed instead of speaking.</li>
    </ul>
  </div>

  <div class="entry">
    <h2>The exams I didn't clear</h2>
    <div class="meta">Reflection &middot; Delhi &middot; ~2011</div>
    <p>There were competitive exams I studied hard for and did not clear - IIT-JEE and AIEEE for the IITs, ISRO, IISER Pune, and architecture school: the respectable doors into engineering and science. At the time each result read like a verdict: not clever enough, not disciplined enough, not destined for the track everyone around me respected.</p>
    <p><span class="turn">What I see now:</span> an exam measures one narrow thing on one narrow morning. The version of me who passed would have been routed smoothly into a path I might never have stopped to question. Not getting that clean certainty is the reason I kept having to ask what I actually wanted - which is a harder question, and a better one.</p>
    <p class="ask">If the exam had said yes, would I have ever asked myself what I was really for?</p>
  </div>

  <div class="entry">
    <h2>The PhD applications that went nowhere</h2>
    <div class="meta">Reflection &middot; ~2020-2021</div>
    <p>Before I landed where I am, there were applications that did not move forward - Brunel with Mark Perry, Glasgow, a place with Colin Gray in the US, one in Finland, one in Australia. Some were rejections. Some were silence, which is somehow worse. Each one felt like a smaller future closing.</p>
    <p><span class="turn">What I see now:</span> the no's narrowed the funnel until it pointed at work I could not have designed for myself - tacit knowledge, repair communities, people and their hands. The rejections were not the universe deciding I was not good enough. They were the universe declining to send me somewhere I did not belong.</p>
    <p class="ask">Which of my "failures" were actually the filter working correctly?</p>
  </div>

  <div class="entry">
    <h2>The car where the future was being decided</h2>
    <div class="meta">Scene &middot; Lutyens' Delhi &middot; ~2016</div>
    <p>I was outside the office of India's transport minister, and then inside a car with members of parliament and ministers. A conversation about the hyperloop was unfolding around me - someone had come from America to help make it real. Years on, a pilot is taking shape in Pune, and the ministers in that car were Maharashtrian. I was the youngest person in the car, and I said almost nothing.</p>
    <p><span class="turn">What I see now:</span> I keep returning to that silence. I was <em>in the room</em> - the rarest, hardest thing to arrange - and I treated proximity as if it were participation. Being near where decisions happen is not the same as being in the conversation. Nobody hands you the floor; you take it, carefully, but you take it.</p>
    <p class="ask">How many rooms have I been in, waiting for permission that was never going to come?</p>
  </div>

  <div class="entry">
    <h2>Twenty minutes next to the co-founder of WeWork</h2>
    <div class="meta">Scene &middot; Bangalore &middot; early 2017</div>
    <p>At a gathering in Bangalore I stood beside one of WeWork's co-founders for ten, maybe twenty minutes. I barely spoke. I was waiting to be noticed - as if standing close enough to someone's orbit would be enough, as if the gravity would do the introduction for me.</p>
    <p><span class="turn">What I see now:</span> it didn't. It never does. This is the pattern underneath all the others: I have spent a lot of energy being <em>ready to be discovered</em> instead of <em>declaring myself</em>. I confused being deserving with being chosen. The world does not scan the room for quiet, deserving people. You have to say the first sentence.</p>
    <p class="ask">What would I have said, if I had believed I was allowed to start the conversation?</p>
  </div>

  <div class="learning">
    <h2>What I'm learning about me</h2>
    <p>My instinct is entrepreneurial - it keeps putting me <em>adjacent</em> to big things: the right car, the right party, the edge of the right idea. That instinct is real and it is rare. The gap has never been access. The gap has been initiative - the small, terrifying act of turning adjacency into a move. I waited to be noticed, to be chosen, to be certain. Proximity felt safe; declaring myself felt like arrogance.</p>
    <p>So this is the thing I am practising, out loud, in public: permission is not granted, it is taken. The universes I did not enter were not stolen from me by people more deserving. Most of them, I simply did not walk into. Writing them down is how I make sure I walk into the next one.</p>
  </div>

  <div class="living">This page is alive. I will add universes as I remember them.</div>

  <figure class="closing-photo">
    <img src="https://images.unsplash.com/photo-1768976067228-e9b2db770177?auto=format&amp;fit=crop&amp;w=1600&amp;q=80" alt="A lone figure standing in a foggy body of water" loading="lazy" />
    <figcaption>Photo by <a href="https://unsplash.com/@bttngr" target="_blank" rel="noopener">Jan B&ouml;ttinger</a> on <a href="https://unsplash.com/photos/a-lone-figure-stands-on-a-foggy-body-of-water-l2z49mZEnfo" target="_blank" rel="noopener">Unsplash</a></figcaption>
  </figure>

  <details class="design-notes">
    <summary>Design notes (for future reference)</summary>
    <div class="dn">
      <p>How this page is built, so it stays consistent as I add to it.</p>

      <h4>Voice &amp; structure</h4>
      <ul>
        <li>First person, vulnerable, present-self in conversation with past-self. Written for a younger, ambitious reader. No tidy morals.</li>
        <li>Every entry follows the same shape: a context label (the <code>meta</code> line) &rarr; what I was doing &rarr; a bold <em>"What I see now:"</em> turn &rarr; a closing question in italics.</li>
        <li>A compact "failure resume" summarises the entries near the top. The page is living - new universes are appended over time.</li>
        <li>To add one: copy an <code>.entry</code> block and add a matching line to the resume list.</li>
      </ul>

      <h4>Typography</h4>
      <ul>
        <li>Prose &amp; headings: <strong>EB Garamond</strong> (classic, diary/book feel), sized up because Garamond runs small - h1 ~2.7rem, entry headings ~1.9rem, body ~1.18rem, line-height ~1.6.</li>
        <li>Small tracked uppercase labels (kicker, meta, resume title, these notes): <strong>DM Sans</strong> - editorial contrast against the serif.</li>
        <li>Italic Garamond for the closing questions and emphasised phrases.</li>
      </ul>

      <h4>Colour (theme-aware)</h4>
      <ul>
        <li>Uses al-folio theme tokens (<code>--global-*</code>) with fallbacks, so light and dark both work - never hardcode a colour that must flip in dark mode.</li>
        <li>Amber <code>#d4900a</code> = the "taken" universe / the lit world-line.</li>
        <li>Theme red <code>#b84e38</code> = the &times; marks, the kicker, and the "What I see now:" turn.</li>
        <li>Muted grey (<code>--global-text-color-light</code>) = meta and secondary text.</li>
      </ul>

      <h4>Layout &amp; rhythm</h4>
      <ul>
        <li>Narrow measure (~62ch) for reading comfort.</li>
        <li>Each entry carries a 3px left rule to read as a journal entry; cards (resume, synthesis) use a 1px border + 12px radius.</li>
        <li>Generous spacing (~2rem) between entries - calm over density.</li>
      </ul>

      <h4>The spacetime visual</h4>
      <ul>
        <li>Lives in <code>/assets/html/spacetime.html</code>, embedded in an auto-fitting iframe. Time runs left to right (1992 into the future), the cities run vertically (space), and the life lived is one glowing amber world-line threading through them; each road not taken branches off, faded and dotted, into the starfield, and the line frays into "the unwritten" past now.</li>
        <li>A self-contained deep-space panel, so it reads the same in light and dark. A vignette blends the edges; labels carry a soft drop-shadow so they stay readable over the stars. Subtle starfield twinkle and a pulse travelling the world-line; play/pause; respects <code>prefers-reduced-motion</code>.</li>
        <li>Philosophical frame: the life is a trajectory that, like any chaotic system, depends sensitively on its initial conditions - so a horizontal <strong>origin baseline</strong> runs through Ghaziabad (where it begins), and the world-line oscillates around it. After James Gleick, <em>Chaos: Making a New Science</em> (1987), cited under the visual.</li>
        <li>Edit the <code>PLACES</code> (with <code>CENTER</code> as the origin baseline), <code>PATH</code> and <code>FORKS</code> arrays at the top of that file to change the cities, the route, or the universes not entered.</li>
      </ul>

      <h4>Principles</h4>
      <ul>
        <li>Subtle over flashy - the visual supports the reading, never interrupts it.</li>
        <li>Serif prose, sans labels.</li>
        <li>Theme tokens, not hardcoded colour.</li>
        <li>Additive by design - adding a universe should never mean redesigning the page.</li>
      </ul>
    </div>

  </details>
</div>

<span class="lens-clue" data-lens="entrepreneur"></span>
