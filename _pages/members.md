---
title: "Members"
layout: gridlay
excerpt: "Mondego -- Members"
sitemap: false
permalink: /members/
---

<h2 style="font-size: 32px;">Principal Investigator</h2>
<br>
<div class="row">
  <div class="col-sm-4 clearfix">
  <a href="https://ics.uci.edu/~lopes/" target="_blank" rel="noopener"><img src="https://ics.uci.edu/~lopes/pics/Lopes3-square-2.jpg" class="img-responsive" width="80%" style="float: center" alt="Cristina Videira Lopes" /></a>
  <p class="pi-title">Chancellor's Professor</p>
  <h4 class="pi-name"><a href="https://ics.uci.edu/~lopes/" target="_blank">Cristina Videira Lopes</a></h4>
  <p class="pi-honors">IEEE Fellow<br>AAIS Fellow<br>ACM Distinguished Scientist</p>
  <div class="pi-links" markdown="0">
<a href="https://scholar.google.com/citations?hl=en&user=FaY_RgsAAAAJ&view_op=list_works&sortby=pubdate" target="_blank" rel="noopener" title="Google Scholar" aria-label="Google Scholar"><i class="ai ai-google-scholar"></i></a>
<a href="https://dblp.org/pid/l/CristinaVideiraLopes.html" target="_blank" rel="noopener" title="DBLP" aria-label="DBLP"><i class="ai ai-dblp"></i></a>
<a href="https://github.com/crista" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
<a href="https://tagide.com/" target="_blank" rel="noopener" title="Tagide" aria-label="Tagide"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg></a>
<a href="https://www.linkedin.com/in/cristina-crista-lopes-5161b/" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg></a>
  </div>

  </div>
<div class="col-sm-8 pi-bio" markdown="0">
<p>Cristina (Crista) Lopes is a Chancellor’s Professor of Software Engineering in the School of Information and Computer Sciences at the University of California, Irvine. Her research covers software engineering, programming languages and large-scale software data. Her recent work studies large language models: what they memorize, how they reason, and how they can improve software.</p>
<p>Early in her career, she was a founding member of the team at Xerox PARC that developed Aspect-Oriented Programming. The original paper received the AITO Test of Time Award in 2017. She is also a prolific software developer. She is a core developer of OpenSimulator, a virtual world server, and designed its Hypergrid, which connects separate virtual worlds. That work earned her the Pizzigati Prize for Software in the Public Interest. Her book “Exercises in Programming Style”, now in its second edition, was on ACM Computing Reviews’ list of notable books of 2014.</p>
<p>At UC Irvine, she led the creation of the Master of Software Engineering program and directed it from 2018 to 2024. She also directed the Institute for Software Research (2017–2018). She was the founding Editor in Chief of the journal The Art, Science, and Engineering of Programming, and led the creation of the Proceedings of the ACM on Programming Languages.</p>
<p>She has a Ph.D. in Computer Science from Northeastern University, and MS and BS degrees in Electrical and Computer Engineering from Instituto Superior Técnico in Portugal. She is a Fellow of the IEEE and of the International Academy of Artificial Intelligence Sciences (AAIS), and received an NSF CAREER Award.</p>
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

{% assign alumni_groups = "postdoc|Postdocs,phd|PhD,ms|Master's" | split: "," %}
{% for g in alumni_groups %}
{% assign g_parts = g | split: "|" %}
{% assign group = site.data.alumni | where: "degree", g_parts[0] %}
<h3 class="people-subheading">{{ g_parts[1] }} <span class="people-count">{{ group.size }}</span></h3>
<div class="people-grid">
{% for m in group %}
  {% if m.photo and m.photo != "" %}{% capture photo %}{{ site.url }}{{ site.baseurl }}/images/group-members/alumni/{{ m.photo }}{% endcapture %}{% else %}{% assign photo = "" %}{% endif %}
  {% if m.start == m.end or m.start == nil or m.start == "" %}{% capture years %}{{ m.end }}{% endcapture %}{% else %}{% capture years %}{{ m.start }} – {{ m.end }}{% endcapture %}{% endif %}
  {% include person-card.html name=m.name photo=photo link=m.linkedin position=m.position organization=m.organization years=years %}
{% endfor %}
</div>
{% endfor %}
{:/nomarkdown}

<br>
<br>
<br>
{::nomarkdown}
<script src="{{ site.baseurl }}/js/notes.js" data-base="{{ site.baseurl }}" defer></script>
{:/nomarkdown}
<style>
  @media (max-width: 420px) {.fa-ul::before{content: "\A";white-space: pre;}}
</style>