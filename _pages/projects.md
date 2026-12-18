---
layout: page
title: projects
permalink: /projects/
description: Research and community projects in repair, active travel, and human-centred design - and Padyatra, the long walk of conferences and travel that shaped the research.
nav: true
nav_order: 3
display_categories: [work, padyatra]
horizontal: false
---

<!-- pages/projects.md -->
<style>
  .padyatra-intro { max-width: 760px; margin: 0.25rem 0 1.75rem; }
  .padyatra-intro .padyatra-sub { font-size: 1.05rem; letter-spacing: 0.04em; color: var(--global-theme-color); margin-bottom: 0.75rem; }
  .padyatra-intro p { line-height: 1.7; }
  .padyatra-intro p + p { margin-top: 0.85rem; }
  .padyatra-map { width: 100%; border: none; background: transparent; display: block; margin: 0.25rem 0 2rem; }
</style>
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{% if category == 'padyatra' %}Padyatra{% else %}{{ category }}{% endif %}</h2>
  </a>
  {% if category == 'padyatra' %}
  <div class="padyatra-intro">
    <p class="padyatra-sub"><span lang="hi">पदयात्रा</span> &middot; the long walk</p>
    <p>In the Indian tradition a <em>padyatra</em> is a journey made on foot, taken not to arrive but to understand. Gandhi turned it into history with the <a href="https://en.wikipedia.org/wiki/Salt_March" target="_blank" rel="noopener">Salt March</a> of 1930: <a href="https://www.history.com/news/gandhi-salt-march-india-british-colonial-rule" target="_blank" rel="noopener">241 miles on foot in 24 days</a>, from the Sabarmati Ashram to the sea at <a href="https://southasia.ucla.edu/history-politics/gandhi/dandi-march" target="_blank" rel="noopener">Dandi</a>, where he bent down, picked up a handful of salt, and moved a nation.</p>
    <p>Closer to home, <a href="https://www.swansea.ac.uk/staff/a.j.dix" target="_blank" rel="noopener">Alan Dix</a> - one of my PhD supervisors, in the same Computational Foundry at Swansea where I work - walked <a href="http://alanwalks.wales/" target="_blank" rel="noopener">1,058 miles around the edge of Wales</a> in 2013, coast and border, a personal journey and a research expedition at once. He first told that story as a keynote, <a href="https://alandix.com/academic/talks/APCHI-2013/" target="_blank" rel="noopener">"The Walk,"</a> at India HCI 2013 in Bangalore - the very community I later served - and later reflected that those thousand miles of beauty and deprivation were <a href="https://alandix.com/academic/talks/on-the-edge-highwire-2016/" target="_blank" rel="noopener">"not so different from a PhD."</a> He calls it <a href="https://alandix.com/academic/papers/step-by-step-2018/" target="_blank" rel="noopener">step by step research</a>.</p>
    <p>This is my own padyatra: the conferences and cities my research has carried me to, and the communities I have helped build along the way. Some steps were flights to a far city; some were the slow work of starting a podcast or growing a chapter from my desk. For each I note what I did - attending, participating, learning, contributing - because we travel to meet ideas, people and places, and through them we change.</p>
    <p>Below is the map of the walk, from Delhi to Swansea. For the year-by-year record of education and work, see the <a href="{{ '/journey/' | relative_url }}">journey timeline</a>.</p>
  </div>
  <iframe class="padyatra-map" src="{{ '/assets/html/journey-map.html' | relative_url }}" title="The map of the walk" onload="try{this.style.height=(this.contentWindow.document.querySelector('.wrap').getBoundingClientRect().height+12)+'px';}catch(e){this.style.height='760px';}"></iframe>
  {% endif %}
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>

<span class="lens-clue" data-lens="designer"></span>
