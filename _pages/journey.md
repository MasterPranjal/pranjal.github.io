---
layout: page
permalink: /journey/
title: journey
description: The map and timeline of my walk - every city my education, work and research carried me through, from Delhi to Swansea.
nav: false
---

<style>
  .journey-lead { max-width: 760px; margin: 0 auto 1.25rem; line-height: 1.7; }
  .journey-map-embed { width: 100%; border: none; background: transparent; display: block; margin-bottom: 2rem; }
  .dashboard-embed { width: 100%; min-height: 90vh; border: none; background: transparent; }
</style>

<p class="journey-lead">Two ways to see the same walk. The <strong>map</strong> traces every city the research carried me through, from Delhi to Swansea, and you can play it forward through time. The <strong>timeline</strong> below lays out the same path year by year. For the stories of the conferences and communities along the way - what each one taught me - see <a href="{{ '/projects/#padyatra' | relative_url }}">Padyatra</a>.</p>

<iframe class="journey-map-embed" src="{{ '/assets/html/journey-map.html' | relative_url }}" title="The map of the walk" onload="try{this.style.height=(this.contentWindow.document.querySelector('.wrap').getBoundingClientRect().height+12)+'px';}catch(e){this.style.height='820px';}"></iframe>

<iframe class="dashboard-embed" src="{{ '/assets/html/journey.html' | relative_url }}" title="My Journey - timeline"></iframe>
