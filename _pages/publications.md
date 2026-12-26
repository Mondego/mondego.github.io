---
title: "Publications"
layout: publications 
excerpt: "Name -- Publications."
sitemap: false 
permalink: /publications/
---


<h1 style="font-size: 32px;">Publications</h1>

<p class="pub-full-list">Full list: <a href="https://scholar.google.com/citations?hl=en&user=FaY_RgsAAAAJ&view_op=list_works&sortby=pubdate" target="_blank">Google Scholar</a>, <a href="https://dblp.org/pid/l/CristinaVideiraLopes.html" target="_blank">DBLP</a></p>

<div class="row">
<div id="filterByYear" class="filters">
<!-- year button will be added dynamically-->
</div>
</div>

<div class="row">
<div id="filterByDomain" class="filters">
<!-- research domains will be added dynamically-->
{% for res_area in site.data.domains %}<button class="btn  filterBtn " id="{{res_area.domain_id}}">{{res_area.domain_name}}</button>
{% endfor %}
</div>
</div>

<div id="publications_space">
{% for publi in site.data.publications %}
<div class="papers {{ publi.year }} {{ publi.domain_id }}">
<div class="col-sm-12">
  <p>
  {% if publi.venue and publi.venue != "" %}<span class="pub-venue">{{ publi.venue }} {{ publi.year }}</span> {% elsif publi.type == "Book" %}<span class="pub-venue pub-book">Book {{ publi.year }}</span> {% elsif publi.type == "Book Chapter" %}<span class="pub-venue pub-chapter">Book Chapter {{ publi.year }}</span> {% elsif publi.type == "Under Review" %}<span class="pub-venue pub-review">Under Review {{ publi.year }}</span> {% elsif publi.type == "Arxiv" %}<span class="pub-venue pub-arxiv">arXiv {{ publi.year }}</span> {% elsif publi.type == "Technical Report" %}<span class="pub-venue pub-report">Tech Report {{ publi.year }}</span> {% endif %}{% assign title_link = "" %}{% if publi.doi and publi.doi != "" %}{% assign title_link = publi.doi %}{% elsif publi.url and publi.url != "" %}{% assign title_link = publi.url %}{% elsif publi.pdf and publi.pdf != "" %}{% assign title_link = publi.pdf %}{% endif %}{% if title_link != "" %}<a class="pub-title" href="{{ title_link }}" target="_blank"><b>{{ publi.title }}</b></a>{% else %}<b>{{ publi.title }}</b>{% endif %} <br/>
  <em>{{ publi.authors }} </em><br/>
  {{ publi.booktitle }} <b>[{{publi.year}}]</b>{% if publi.pdf and publi.pdf != "" and publi.pdf != title_link %} <a class="pub-extra" href="{{ publi.pdf }}" target="_blank">[pdf]</a>{% endif %}{% if publi.code_link and publi.code_link != "" %} <a class="pub-extra" href="{{ publi.code_link }}" target="_blank">[code]</a>{% endif %}{% if publi.award and publi.award != "" %}<br><span class="pub-award">&#127942; {{ publi.award }}</span>{% endif %}
  </p>
</div>
</div>
{% endfor %}
</div>
<div id="pub-pager" class="pub-pager"></div>

<br><br>
<style>
.pub-pager {
  clear: both;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 16px 0 8px;
}
.pub-pager .pageBtn {
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #E2E2E2;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font-size: 14px;
  cursor: pointer;
}
.pub-pager .pageBtn:hover:not([disabled]):not(.current) { background: #F6F6F6; }
.pub-pager .pageBtn.current { background: #1A1A1A; border-color: #1A1A1A; color: #fff; cursor: default; }
.pub-pager .pageBtn[disabled] { opacity: 0.4; cursor: default; }
.pub-pager .pageGap { padding: 0 4px; color: #5C5C5C; }
.pub-pager .pageInfo { flex-basis: 100%; text-align: center; font-size: 13px; color: #5C5C5C; margin-top: 4px; }

.container {
  height: 200px;
  position: relative;
  border: 3px solid green;
}

.vertical-center {
  margin: 0;
  position: absolute;
  top: 50%;
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
}

.pub-venue {
  display: inline-block;
  padding: 0 7px;
  margin-right: 4px;
  border: 1px solid #B9CFEC;
  border-radius: 3px;
  background-color: #E8F0FB;
  color: #1D4F91;
  font-size: 12px;
  line-height: 18px;
  vertical-align: 1px;
  white-space: nowrap;
}

.pub-venue.pub-book { background-color: #FBE9F1; border-color: #EDBFD3; color: #A01E5A; }
.pub-venue.pub-chapter { background-color: #FCF1DC; border-color: #EBD3A0; color: #805200; }
.pub-venue.pub-review { background-color: #F1EBFA; border-color: #D3C3EA; color: #5F3D94; }
.pub-venue.pub-arxiv { background-color: #E6F4EC; border-color: #B5DAC5; color: #1F6B43; }
.pub-venue.pub-report { background-color: #EDF0F3; border-color: #C9D1D8; color: #47545F; }

a.pub-extra { font-weight: bold; }

.pub-award {
  color: #B3261E;
  font-weight: 500;
}

.box {
  display:inline-block;
  width:8px;
  height:8px;
  background-color: grey;
  margin-right:6px;
}
</style>
<br><br>