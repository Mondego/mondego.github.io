---
title: "Mondego"
layout: homelay
excerpt: "Mondego Research Group at UC Irvine"
sitemap: false
permalink: /
---

<div class="home" markdown="0">

<p class="home-intro">
We study large language models and how they can improve software.
We look inside the models: what they memorize, what their embeddings reveal,
and how new architectures can make their reasoning more reliable.
We also use them to write formal specifications, parallelize code and check code style,
and to build assistants that answer from chosen documents.
The group is led by <a href="https://ics.uci.edu/~lopes/" target="_blank" rel="noopener">Prof. Crista Lopes</a>
in the <a href="https://www.informatics.uci.edu/" target="_blank" rel="noopener">Department of Informatics</a>,
Donald Bren School of Information and Computer Sciences.
</p>

{% if site.data.news.size > 0 %}
<h2 class="home-heading home-news-heading">News</h2>
<ul class="home-news">
{% for n in site.data.news limit:5 %}  <li><span class="home-news-date">{{ n.date }}</span> {% if n.url %}<a href="{{ n.url | relative_url }}">{{ n.text }}</a>{% else %}<span>{{ n.text }}</span>{% endif %}</li>
{% endfor %}</ul>
{% if site.data.news.size > 5 %}
<details class="home-more">
<summary>More ({{ site.data.news.size | minus: 5 }})</summary>
<ul class="home-news">
{% for n in site.data.news offset:5 %}  <li><span class="home-news-date">{{ n.date }}</span> {% if n.url %}<a href="{{ n.url | relative_url }}">{{ n.text }}</a>{% else %}<span>{{ n.text }}</span>{% endif %}</li>
{% endfor %}</ul>
</details>
{% endif %}
{% endif %}

{% if site.data.crista_posts.size > 0 %}
<h2 class="home-heading home-news-heading">Articles and Posts</h2>
<ul class="home-news">
{% for p in site.data.crista_posts %}  <li><span class="home-news-date">{{ p.date }}</span>
    <div class="home-post"><a href="{{ p.url }}" target="_blank" rel="noopener">{{ p.title | escape }}</a>
      {% for q in p.quotes %}<p>{{ q | escape }}</p>{% endfor %}</div></li>
{% endfor %}</ul>
{% endif %}

</div>
