---
title: "Grants"
layout: textlay
excerpt: "Mondego -- Grants"
sitemap: false
permalink: /grants/
---

<h1 style="font-family: 'Roboto', sans-serif; font-weight: 500; font-size: 32px;">Grants</h1>

{::nomarkdown}
<p class="grants-intro">We gratefully acknowledge the agencies that have supported the research of the Mondego group.</p>

<ul class="grant-list">
{% for g in site.data.grants %}{% unless g.category == "gift" %}
  {% assign logo = g.logo %}
  {% unless logo %}{% case g.agency %}
    {% when "NSF" %}{% assign logo = "nsf-seal.png" %}
    {% when "NSF ACCESS" %}{% assign logo = "access.svg" %}
    {% when "DARPA" %}{% assign logo = "darpa.png" %}
    {% when "UCI Beall Applied Innovation" %}{% assign logo = "uci-beall.png" %}
    {% when "UCI Bren School of ICS" %}{% assign logo = "uci.svg" %}
    {% when "American Heart Association" %}{% assign logo = "aha-icon.svg" %}
    {% when "Calit2" or "Calit2 / Nicholas Foundation" %}{% assign logo = "calit2.png" %}
    {% when "University of California MICRO" %}{% assign logo = "uc-seal.png" %}
  {% endcase %}{% endunless %}
  <li class="grant">
    <div class="grant-years">{{ g.start }}{% if g.end and g.end != g.start %}&ndash;{{ g.end }}{% endif %}</div>
    <div class="grant-logo">{% if logo %}<img src="{{ site.baseurl }}/images/sponsors/{{ logo }}" alt="{{ g.agency }}" loading="lazy">{% else %}<span class="grant-badge" aria-hidden="true">{{ g.agency | slice: 0 }}</span>{% endif %}</div>
    <div class="grant-body">
      <div class="grant-title">{% if g.url %}<a href="{{ g.url }}" target="_blank" rel="noopener">{{ g.title }}</a>{% else %}{{ g.title }}{% endif %}</div>
      <div class="grant-meta">
        {{ g.agency }}{% if g.program %} &middot; {{ g.program }}{% endif %}{% if g.award_id %} &middot; Award #{{ g.award_id }}{% endif %}{% if g.amount %} &middot; {{ g.amount }}{% endif %}
      </div>
      <div class="grant-people">
        {% if g.role == "Member" %}PI: {{ g.pi }}{% elsif g.role == "Co-PI" and g.pi %}PI: {{ g.pi }}; Co-PI: Cristina V. Lopes{% if g.co_pis %}, {{ g.co_pis }}{% endif %}{% elsif g.role == "Co-PI" %}Co-PI: Cristina V. Lopes{% if g.co_pis %}, {{ g.co_pis }}{% endif %}{% else %}PI: Cristina V. Lopes{% if g.co_pis %}; Co-PI: {{ g.co_pis }}{% endif %}{% endif %}
      </div>
      {% if g.note %}<div class="grant-people">{{ g.note }}</div>{% endif %}
    </div>
  </li>
{% endunless %}{% endfor %}
</ul>

<h2 class="grants-subheading">Industry Support</h2>
<ul class="grant-list">
{% for g in site.data.grants %}{% if g.category == "gift" %}
  <li class="grant">
    <div class="grant-years">{{ g.start }}{% if g.end and g.end != g.start %}&ndash;{{ g.end }}{% endif %}</div>
    <div class="grant-logo">{% if g.logo %}<img src="{{ site.baseurl }}/images/sponsors/{{ g.logo }}" alt="{{ g.title }}" loading="lazy">{% else %}<span class="grant-badge" aria-hidden="true">{{ g.title | slice: 0 }}</span>{% endif %}</div>
    <div class="grant-body">
      <div class="grant-title">{{ g.title }}</div>
      {% if g.amount %}<div class="grant-meta">{{ g.amount }}</div>{% endif %}
    </div>
  </li>
{% endif %}{% endfor %}
</ul>

<div class="sponsors-section">
  <div class="sponsor-logos">
    <a class="sponsor-logo" href="https://www.nsf.gov/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/NSF-Symbol.webp" alt="National Science Foundation" loading="lazy"></a>
    <a class="sponsor-logo sponsor-logo--sm" href="https://www.darpa.mil/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/darpa.png" alt="DARPA" loading="lazy"></a>
    <a class="sponsor-logo" href="https://access-ci.org/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/access.svg" alt="NSF ACCESS" loading="lazy"></a>
    <a class="sponsor-logo" href="https://www.heart.org/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/aha.svg" alt="American Heart Association" loading="lazy"></a>
    <a class="sponsor-logo sponsor-logo--sm" href="https://www.calit2.net/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/calit2.png" alt="Calit2" loading="lazy"></a>
    <a class="sponsor-logo sponsor-logo--sm" href="https://aws.amazon.com/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/aws.svg" alt="Amazon Web Services" loading="lazy"></a>
    <a class="sponsor-logo" href="https://research.google/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/Google_2015.webp" alt="Google" loading="lazy"></a>
    <a class="sponsor-logo sponsor-logo--sm" href="https://www.microsoft.com/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/microsoft.png" alt="Microsoft" loading="lazy"></a>
    <a class="sponsor-logo sponsor-logo--sm" href="https://www.intel.com/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/intel.png" alt="Intel" loading="lazy"></a>
    <a class="sponsor-logo sponsor-logo--sm" href="https://www.northropgrumman.com/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/northrop-grumman.png" alt="Northrop Grumman" loading="lazy"></a>
    <a class="sponsor-logo" href="https://www.universityofcalifornia.edu/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/uc-seal.png" alt="University of California" loading="lazy"></a>
    <a class="sponsor-logo" href="https://uci.edu/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/uci.svg" alt="University of California, Irvine" loading="lazy"></a>
    <a class="sponsor-logo" href="https://innovation.uci.edu/" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/images/sponsors/uci-beall.png" alt="UCI Beall Applied Innovation" loading="lazy"></a>
  </div>
</div>
{:/nomarkdown}

<style>
.grants-intro { margin: 8px 0 24px; }
.grants-subheading { font-family: 'Roboto', sans-serif; font-weight: 500; font-size: 24px; margin: 8px 0 8px; }
.grant-list { list-style: none; padding: 0; margin: 0 0 40px; }
.grant {
  display: flex;
  gap: 24px;
  padding: 16px 0;
  border-bottom: 1px solid #DCD5C8;
  font-family: 'Roboto', sans-serif;
}
.grant-years { flex: 0 0 96px; font-weight: 500; color: #5E5A54; font-variant-numeric: tabular-nums; }
.grant-logo { flex: 0 0 64px; height: 48px; display: flex; align-items: center; justify-content: center; }
#textid .grant-logo img { max-width: 64px; max-height: 48px; width: auto; height: auto; margin: 0; border-radius: 4px; object-fit: contain; }
.grant-badge {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
  background: #F2EDE3; border: 1px solid #DCD5C8;
  color: #5E5A54; font-weight: 500; font-size: 18px;
}
.grant-body { flex: 1; min-width: 0; }
.grant-title { font-weight: 500; font-size: 16px; margin-bottom: 4px; }
.grant-meta, .grant-people { font-size: 14px; color: #5E5A54; }
.sponsors-section { margin: 0 0 48px; padding-top: 32px; border-top: 1px solid #DCD5C8; }
.sponsor-logos {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 24px 48px;
}
.sponsor-logo { display: flex; align-items: center; justify-content: center; width: 160px; height: 80px; }
#textid .sponsor-logo img { max-width: 100%; max-height: 100%; width: auto; height: auto; margin: 0; object-fit: contain; }
#textid .sponsor-logo--sm img { max-width: 75%; max-height: 60%; }
@media (max-width: 600px) {
  .grant { flex-wrap: wrap; gap: 8px 16px; }
  .grant-years { flex: 1 0 auto; order: 2; align-self: center; }
  .grant-logo { order: 1; flex-basis: 48px; height: 40px; }
  #textid .grant-logo img { max-width: 48px; max-height: 40px; }
  .grant-body { flex-basis: 100%; order: 3; }
  .sponsor-logos { gap: 16px 24px; }
  .sponsor-logo { width: 120px; height: 60px; }
}
</style>
