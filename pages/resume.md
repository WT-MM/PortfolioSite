---
layout: default
title: Resume
permalink: /resume/
custom_css: resume.css
---
{% comment %} Pages are pre-rendered from the PDF; see "Updating the resume" in README.md {% endcomment %}
{% assign pages = site.static_files | where_exp: "f", "f.path contains '/images/resume/'" | sort: "path" %}

<div class="container resume-container">
  <h1 class="sr-only">Resume</h1>
  <a href="/assets/pdfs/resume_base.pdf" target="_blank" title="Open PDF">
  {% for p in pages %}
  <img src="{{ p.path }}" class="resume-page" width="1800" height="2330" alt="Resume, page {{ forloop.index }} of {{ pages.size }} (opens the PDF)" data-paint-mode="text"{% unless forloop.first %} loading="lazy"{% endunless %}>
  {% endfor %}
  </a>
</div>
