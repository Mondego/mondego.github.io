---
title: "Projects"
layout: textlay
excerpt: "Mondego -- Projects"
sitemap: false
permalink: /projects/
---

<h1 style="font-family: 'Roboto', sans-serif; font-weight: 500; font-size: 32px;">Projects</h1>

{::nomarkdown}
<div class="project-grid">
{% assign projects = site.projects | sort: "order" %}
{% for p in projects %}
  <a class="project-card" href="{{ p.url | relative_url }}">
    <div class="project-card-years">{{ p.years }}</div>
    <h2 class="project-card-title">{{ p.title }}</h2>
    {% if p.subtitle %}<p class="project-card-subtitle">{{ p.subtitle }}</p>{% endif %}
    {% if p.summary %}<p class="project-card-summary">{{ p.summary }}</p>{% endif %}
    <div class="project-card-tags">
      {% if p.award %}<span class="project-tag project-tag--award">Award</span>{% endif %}
      {% for tag in p.tags %}<span class="project-tag">{{ tag }}</span>{% endfor %}
    </div>
  </a>
{% endfor %}
</div>
{:/nomarkdown}
