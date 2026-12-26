---
title: "Awards"
layout: textlay
excerpt: "Mondego -- Awards"
sitemap: false
permalink: /awards/
---

{::nomarkdown}
<h2 class="awards-subheading">Paper Awards</h2>
<ul class="award-list">
{% for a in site.data.awards %}{% if a.category == "paper" %}
  <li class="award">
    <div class="award-year">{{ a.year }}</div>
    <div class="award-body">
      <div class="award-title"><span class="award-icon">{% include icons/trophy.svg %}</span>{{ a.title }} <span class="award-venue">{{ a.venue }}</span></div>
      <div class="award-paper">{% if a.url %}<a href="{{ a.url }}" target="_blank" rel="noopener">{{ a.paper }}</a>{% else %}{{ a.paper }}{% endif %}</div>
      <div class="award-meta">{{ a.who }}</div>
    </div>
  </li>
{% endif %}{% endfor %}
</ul>

<h2 class="awards-subheading">Competitions</h2>
<ul class="award-list">
{% for a in site.data.awards %}{% if a.category == "competition" %}
  <li class="award">
    <div class="award-year">{{ a.year }}</div>
    <div class="award-body">
      <div class="award-title"><span class="award-icon">{% include icons/medal.svg %}</span>{{ a.title }}</div>
      <div class="award-meta">{{ a.who }}{% if a.note %} &middot; {{ a.note }}{% endif %}</div>
    </div>
  </li>
{% endif %}{% endfor %}
</ul>

<h2 class="awards-subheading">Honors &mdash; Cristina V. Lopes</h2>
<ul class="award-list">
{% for a in site.data.awards %}{% if a.category == "honor" %}
  <li class="award">
    <div class="award-year">{{ a.year }}</div>
    <div class="award-body">
      <div class="award-title"><span class="award-icon">{% include icons/ribbon.svg %}</span>{{ a.title }}</div>
      {% if a.org or a.note %}<div class="award-meta">{{ a.org }}{% if a.org and a.note %} &middot; {% endif %}{% if a.note %}{% if a.url %}<a href="{{ a.url }}" target="_blank" rel="noopener">{{ a.note }}</a>{% else %}{{ a.note }}{% endif %}{% endif %}</div>{% endif %}
    </div>
  </li>
{% endif %}{% endfor %}
</ul>
{:/nomarkdown}

<style>
.awards-subheading { font-size: 24px; margin: 24px 0 8px; }
.award-list { list-style: none; padding: 0; margin: 0 0 32px; }
.award-list:last-of-type { margin-bottom: 0; }
.award {
  display: flex;
  gap: 24px;
  padding: 14px 0;
  border-bottom: 1px solid var(--rule);
}
.award-year { flex: 0 0 96px; font-weight: 500; color: var(--muted); font-variant-numeric: tabular-nums; }
.award-body { flex: 1; min-width: 0; }
.award-title { font-weight: 500; font-size: 16px; margin-bottom: 4px; }
.award-icon { display: inline-flex; vertical-align: -3px; margin-right: 8px; color: #C9A227; }
.award-venue {
  display: inline-block; margin-left: 6px; padding: 1px 8px;
  border-radius: 10px; background: var(--surface); border: 1px solid var(--rule);
  font-size: 12px; font-weight: 500; color: var(--muted); vertical-align: middle;
}
.award-paper { font-size: 15px; margin-bottom: 2px; }
.award-meta { font-size: 14px; color: var(--muted); }
@media (max-width: 600px) {
  .award { flex-direction: column; gap: 4px; }
  .award-year { flex: none; }
}
</style>
