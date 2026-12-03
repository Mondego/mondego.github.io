---
title: "Publications"
layout: publications 
excerpt: "Name -- Publications."
sitemap: false 
permalink: /publications/
---


<h1 style="font-family: 'Roboto', sans-serif; font-weight: 500; font-size: 32px;">Publications</h1>

(To view complete publication list, please visit <a href="https://scholar.google.com/citations?hl=en&user=FaY_RgsAAAAJ&view_op=list_works&sortby=pubdate" target="_blank">Google Scholar</a> and <a href="https://dblp.org/pid/l/CristinaVideiraLopes.html" target="_blank">DBLP</a>)

<div class="row" style="margin-bottom: 0">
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

<br>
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
  font-family: 'Roboto', sans-serif;
}
.pub-pager .pageBtn {
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #DCD5C8;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font-size: 14px;
  cursor: pointer;
}
.pub-pager .pageBtn:hover:not([disabled]):not(.current) { background: #F1ECE3; }
.pub-pager .pageBtn.current { background: #262626; border-color: #262626; color: #fff; cursor: default; }
.pub-pager .pageBtn[disabled] { opacity: 0.4; cursor: default; }
.pub-pager .pageGap { padding: 0 4px; color: #5E5A54; }
.pub-pager .pageInfo { flex-basis: 100%; text-align: center; font-size: 13px; color: #5E5A54; margin-top: 4px; }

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
  padding: 1px 7px;
  margin-right: 4px;
  border-radius: 3px;
  background-color: #196CA3;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  vertical-align: 1px;
  white-space: nowrap;
}

.pub-venue.pub-book { background-color: #C32B72; }
.pub-venue.pub-chapter { background-color: #E0A526; }
.pub-venue.pub-review { background-color: #6A4C93; }
.pub-venue.pub-arxiv { background-color: #2E8B57; }
.pub-venue.pub-report { background-color: #5E6B78; }

a.pub-title, a.pub-title:visited { color: inherit; }
a.pub-title:hover { color: #196CA3; text-decoration: underline; }
a.pub-extra, a.pub-extra:visited { color: inherit; font-weight: bold; }
a.pub-extra:hover { color: #196CA3; text-decoration: underline; }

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