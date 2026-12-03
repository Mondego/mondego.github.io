---
title: "Members"
layout: gridlay
excerpt: "Mondego -- Members"
sitemap: false
permalink: /members/
---

<h2 style="font-family: 'Roboto', sans-serif; font-weight: 500; font-size: 32px;">Principal Investigator</h2>
<br>
<div class="row">
  <div class="col-sm-4 clearfix">
  <a href="https://ics.uci.edu/~lopes/" target="_blank" rel="noopener"><img src="https://ics.uci.edu/~lopes/pics/Lopes3-square-2.jpg" class="img-responsive" width="80%" style="float: center" alt="Cristina Videira Lopes" /></a>
  <br>
  <h4><a href="https://ics.uci.edu/~lopes/" target="_blank">Cristina Videira Lopes</a></h4>
  <div class="pi-links" markdown="0">
<a href="https://scholar.google.com/citations?hl=en&user=FaY_RgsAAAAJ&view_op=list_works&sortby=pubdate" target="_blank" rel="noopener" title="Google Scholar" aria-label="Google Scholar"><i class="ai ai-google-scholar"></i></a>
<a href="https://dblp.org/pid/l/CristinaVideiraLopes.html" target="_blank" rel="noopener" title="DBLP" aria-label="DBLP"><i class="ai ai-dblp"></i></a>
<a href="https://tagide.com/" target="_blank" rel="noopener" title="Tagide" aria-label="Tagide"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg></a>
  </div>

  </div>
</div>


{::nomarkdown}
<h2 class="people-heading">Current Students</h2>
<div class="people-grid">
{% for m in site.data.members %}
  {% if m.photo and m.photo != "" %}{% capture photo %}{{ site.url }}{{ site.baseurl }}/images/group-members/students/{{ m.photo }}{% endcapture %}{% else %}{% assign photo = "" %}{% endif %}
  {% capture years %}since {{ m.start }}{% endcapture %}
  {% include person-card.html name=m.name photo=photo link=m.homepage position=m.role years=years %}
{% endfor %}
</div>

<h2 class="people-heading">Alumni</h2>

{% assign alumni_groups = "phd|PhD,ms|Master's" | split: "," %}
{% for g in alumni_groups %}
{% assign g_parts = g | split: "|" %}
{% assign group = site.data.alumni | where: "degree", g_parts[0] %}
<h3 class="people-subheading">{{ g_parts[1] }} <span class="people-count">{{ group.size }}</span></h3>
<div class="people-grid">
{% for m in group %}
  {% if m.photo and m.photo != "" %}{% capture photo %}{{ site.url }}{{ site.baseurl }}/images/group-members/alumni/{{ m.photo }}{% endcapture %}{% else %}{% assign photo = "" %}{% endif %}
  {% if m.start == m.end %}{% capture years %}{{ m.end }}{% endcapture %}{% else %}{% capture years %}{{ m.start }} – {{ m.end }}{% endcapture %}{% endif %}
  {% include person-card.html name=m.name photo=photo link=m.linkedin position=m.position organization=m.organization years=years %}
{% endfor %}
</div>
{% endfor %}
{:/nomarkdown}

<br>
<br>
<br>
<style>
  @media (max-width: 420px) {.fa-ul::before{content: "\A";white-space: pre;}}
</style>