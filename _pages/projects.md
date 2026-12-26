---
title: "Projects"
layout: textlay
excerpt: "Mondego -- Projects"
sitemap: false
permalink: /projects/
---

{::nomarkdown}
{% assign projects = site.projects | sort: "order" %}
{% assign sections = "Recent,Past" | split: "," %}
{% for section in sections %}
<h1 class="project-section">{{ section }}</h1>
<div class="project-grid">
{% for p in projects %}
{% if p.recent %}{% assign group = "Recent" %}{% else %}{% assign group = "Past" %}{% endif %}
{% if group == section %}
  <a class="project-card" href="{{ p.url | relative_url }}">
    {% if p.image %}<img class="project-card-image" src="{{ site.url }}{{ site.baseurl }}{{ p.image }}" width="720" height="360" alt="" loading="lazy">{% endif %}
    <div class="project-card-years">{{ p.years }}</div>
    <h2 class="project-card-title">{{ p.title }}</h2>
    {% if p.subtitle %}<p class="project-card-subtitle">{{ p.subtitle }}</p>{% endif %}
    {% if p.summary %}<p class="project-card-summary">{{ p.summary }}</p>{% endif %}
    <div class="project-card-tags">
      {% if p.award %}<span class="project-tag project-tag--award">Award</span>{% endif %}
      {% for tag in p.tags %}<span class="project-tag">{{ tag }}</span>{% endfor %}
    </div>
  </a>
{% endif %}
{% endfor %}
</div>
{% endfor %}
{:/nomarkdown}
