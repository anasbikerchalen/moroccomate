<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>XML Sitemap — Moroccan Mate</title>
        <style>
          :root {
            --bg: #faf7f2;
            --card: #fffdf9;
            --surface: #f4ece0;
            --border: #eadbce;
            --ink: #29231f;
            --muted: #6e645b;
            --navy: #173042;
            --gold: #c9a84c;
            --accent: #c85a32;
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
            background: var(--bg);
            color: var(--ink);
            line-height: 1.5;
          }
          .header {
            background: var(--navy);
            color: #faf7f2;
            padding: 28px 24px;
            border-bottom: 2px solid var(--gold);
          }
          .container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .header-top {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-end;
            justify-content: space-between;
            gap: 16px;
          }
          .kicker {
            margin: 0 0 6px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: var(--gold);
          }
          h1 {
            margin: 0;
            font-family: Georgia, "Times New Roman", serif;
            font-size: 30px;
            font-weight: 500;
            letter-spacing: -0.015em;
          }
          .subtitle {
            margin: 8px 0 0;
            font-size: 13px;
            color: #d6cebf;
            max-width: 640px;
          }
          .header-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }
          .btn-primary {
            display: inline-flex;
            align-items: center;
            padding: 9px 16px;
            border-radius: 8px;
            background: var(--accent);
            color: #ffffff;
            text-decoration: none;
            font-size: 12px;
            font-weight: 600;
          }
          .btn-primary:hover { opacity: 0.92; }
          .back-link {
            display: inline-flex;
            align-items: center;
            padding: 9px 14px;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.08);
            color: #faf7f2;
            text-decoration: none;
            font-size: 12px;
            font-weight: 600;
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .back-link:hover { background: rgba(255, 255, 255, 0.16); }
          .main { padding: 28px 24px 48px; }

          /* Hairline KPI Ledger */
          .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            border-top: 1px solid var(--border);
            border-bottom: 1px solid var(--border);
            padding: 16px 0;
            margin-bottom: 28px;
            gap: 14px;
          }
          .stat-item {
            padding: 0 12px 0 0;
          }
          .stat-label {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--muted);
          }
          .stat-value {
            margin-top: 4px;
            font-family: Georgia, "Times New Roman", serif;
            font-size: 26px;
            font-weight: 500;
            color: var(--ink);
            font-variant-numeric: tabular-nums;
          }

          /* Atlas Overview Cards */
          .section-head {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 14px;
          }
          .section-title {
            margin: 0;
            font-family: Georgia, "Times New Roman", serif;
            font-size: 22px;
            font-weight: 500;
            color: var(--ink);
          }
          .section-sub {
            margin: 0;
            font-size: 12px;
            color: var(--muted);
          }
          .atlas-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 14px;
            margin-bottom: 30px;
          }
          .atlas-card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 16px 18px;
            text-align: left;
            cursor: pointer;
            transition: border-color 0.15s ease;
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .atlas-card:hover { border-color: var(--ink); }
          .atlas-card.active {
            border-color: var(--accent);
            background: #fff9f2;
          }
          .atlas-top {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 8px;
          }
          .atlas-name {
            font-family: Georgia, "Times New Roman", serif;
            font-size: 18px;
            font-weight: 500;
            color: var(--ink);
          }
          .atlas-count {
            font-size: 12px;
            font-weight: 600;
            color: var(--muted);
            font-variant-numeric: tabular-nums;
          }
          .atlas-meta {
            font-size: 12px;
            color: var(--muted);
            line-height: 1.45;
          }

          /* Toolbar and Paginated Explorer */
          .toolbar {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 14px;
            padding: 16px;
            margin-bottom: 16px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .toolbar-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 10px;
            justify-content: space-between;
          }
          .search-input {
            flex: 1 1 260px;
            padding: 9px 12px;
            border: 1px solid var(--border);
            border-radius: 8px;
            font-size: 13px;
            color: var(--ink);
            background: var(--bg);
            outline: none;
          }
          .search-input:focus, .city-select:focus { border-color: var(--ink); }
          .city-select {
            padding: 9px 12px;
            border: 1px solid var(--border);
            border-radius: 8px;
            font-size: 13px;
            font-weight: 500;
            color: var(--ink);
            background: var(--bg);
            outline: none;
          }
          .filters {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }
          .filter-btn {
            border: 1px solid transparent;
            background: transparent;
            color: var(--muted);
            padding: 6px 10px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
          }
          .filter-btn:hover { color: var(--ink); background: var(--surface); }
          .filter-btn.active {
            background: var(--ink);
            color: #faf7f2;
          }
          .count-note {
            font-size: 12px;
            color: var(--muted);
            font-variant-numeric: tabular-nums;
          }

          .table-wrap {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 14px;
            overflow-x: auto;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }
          thead th {
            text-align: left;
            padding: 12px 16px;
            background: var(--surface);
            color: var(--muted);
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            border-bottom: 1px solid var(--border);
          }
          tbody td {
            padding: 11px 16px;
            border-bottom: 1px solid #f0e6d8;
            vertical-align: middle;
          }
          tbody tr:last-child td { border-bottom: 0; }
          tbody tr:hover { background: #faf5ec; }
          .url-link {
            color: var(--ink);
            font-weight: 600;
            text-decoration: none;
          }
          .url-link:hover {
            color: var(--accent);
            text-decoration: underline;
          }
          .meta-text {
            font-size: 12px;
            color: var(--muted);
            white-space: nowrap;
          }
          .num {
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
            color: var(--muted);
          }
          .empty-note {
            display: none;
            padding: 32px;
            text-align: center;
            color: var(--muted);
            font-size: 14px;
          }
          .pager {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 16px;
            border-top: 1px solid var(--border);
            background: var(--bg);
          }
          .pager-btns {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .pager-btn {
            border: 1px solid var(--border);
            background: var(--card);
            color: var(--ink);
            padding: 6px 12px;
            border-radius: 7px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
          }
          .pager-btn:disabled {
            opacity: 0.45;
            cursor: default;
          }
          .pager-btn:not(:disabled):hover {
            border-color: var(--ink);
          }
        </style>
      </head>
      <body>
        <header class="header">
          <div class="container header-top">
            <div>
              <p class="kicker">Search Engine Index</p>
              <h1>Moroccan Mate — XML Sitemap</h1>
              <p class="subtitle">
                Structured index grouped by Moroccan destination, category, and language. Select a destination card or filter below to inspect individual pages.
              </p>
            </div>
            <div class="header-actions">
              <a class="btn-primary" href="/sitemap">Visual Morocco Atlas</a>
              <a class="back-link" href="/">Back to Home</a>
            </div>
          </div>
        </header>

        <main class="main container">
          <div class="stats">
            <div class="stat-item">
              <div class="stat-label">Indexable URLs</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url)" /></div>
            </div>
            <div class="stat-item">
              <div class="stat-label">Places &amp; Menus</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/place/')])" /></div>
            </div>
            <div class="stat-item">
              <div class="stat-label">Browse &amp; Intents</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/finder/')])" /></div>
            </div>
            <div class="stat-item">
              <div class="stat-label">Things To Do</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/things/')])" /></div>
            </div>
            <div class="stat-item">
              <div class="stat-label">Journal Articles</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/blog')])" /></div>
            </div>
            <div class="stat-item">
              <div class="stat-label">Image Assets</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url/image:image)" /></div>
            </div>
          </div>

          <section aria-label="Destination overview">
            <div class="section-head">
              <h2 class="section-title">Destinations &amp; Sections</h2>
              <p class="section-sub">Click any card to filter the paginated table below.</p>
            </div>
            <div id="atlas-grid" class="atlas-grid"></div>
          </section>

          <section aria-label="Paginated URL index">
            <div class="toolbar">
              <div class="toolbar-row">
                <input id="sitemap-search" class="search-input" type="search" placeholder="Search destination, place, menu, or guide..." />
                <select id="city-filter" class="city-select" aria-label="Filter by city">
                  <option value="all">All Destinations &amp; Sections</option>
                </select>
                <select id="lang-filter" class="city-select" aria-label="Filter by language">
                  <option value="en">EN (Default)</option>
                  <option value="all">All Languages</option>
                  <option value="fr">FR</option>
                  <option value="es">ES</option>
                  <option value="de">DE</option>
                  <option value="ar">AR</option>
                </select>
              </div>
              <div class="toolbar-row">
                <div class="filters">
                  <button type="button" class="filter-btn active" data-filter="all">All</button>
                  <button type="button" class="filter-btn" data-filter="finder">Guides</button>
                  <button type="button" class="filter-btn" data-filter="food">Eat</button>
                  <button type="button" class="filter-btn" data-filter="sleep">Stay</button>
                  <button type="button" class="filter-btn" data-filter="shopping">Shop</button>
                  <button type="button" class="filter-btn" data-filter="menu">Menus</button>
                  <button type="button" class="filter-btn" data-filter="things">Things To Do</button>
                  <button type="button" class="filter-btn" data-filter="blog">Blog</button>
                  <button type="button" class="filter-btn" data-filter="info">Core &amp; Legal</button>
                </div>
                <div id="visible-count" class="count-note"></div>
              </div>
            </div>

            <div class="table-wrap">
              <table id="sitemap-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Section</th>
                    <th>Lang</th>
                    <th>Alternates</th>
                    <th>Images</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <xsl:variable name="loc" select="sitemap:loc" />
                    <xsl:variable name="relPath">
                      <xsl:choose>
                        <xsl:when test="contains($loc, 'https://www.moroccanmate.com')">
                          <xsl:value-of select="substring-after($loc, 'https://www.moroccanmate.com')" />
                        </xsl:when>
                        <xsl:otherwise>
                          <xsl:value-of select="$loc" />
                        </xsl:otherwise>
                      </xsl:choose>
                    </xsl:variable>
                    <xsl:variable name="rowLang">
                      <xsl:choose>
                        <xsl:when test="starts-with($relPath, '/fr/') or $relPath = '/fr'">fr</xsl:when>
                        <xsl:when test="starts-with($relPath, '/es/') or $relPath = '/es'">es</xsl:when>
                        <xsl:when test="starts-with($relPath, '/de/') or $relPath = '/de'">de</xsl:when>
                        <xsl:when test="starts-with($relPath, '/ar/') or $relPath = '/ar'">ar</xsl:when>
                        <xsl:otherwise>en</xsl:otherwise>
                      </xsl:choose>
                    </xsl:variable>
                    <xsl:variable name="rowType">
                      <xsl:choose>
                        <xsl:when test="contains($loc, '/menu')">menu</xsl:when>
                        <xsl:when test="contains($loc, '/place/') and contains($loc, '/food/')">food</xsl:when>
                        <xsl:when test="contains($loc, '/place/') and contains($loc, '/sleep/')">sleep</xsl:when>
                        <xsl:when test="contains($loc, '/place/') and contains($loc, '/shopping/')">shopping</xsl:when>
                        <xsl:when test="contains($loc, '/place/')">place</xsl:when>
                        <xsl:when test="contains($loc, '/things/')">things</xsl:when>
                        <xsl:when test="contains($loc, '/finder/')">finder</xsl:when>
                        <xsl:when test="contains($loc, '/blog')">blog</xsl:when>
                        <xsl:otherwise>info</xsl:otherwise>
                      </xsl:choose>
                    </xsl:variable>
                    <tr data-type="{$rowType}" data-lang="{$rowLang}" data-path="{$relPath}" data-url="{$loc}">
                      <td>
                        <a class="url-link" href="{$relPath}" title="{$relPath}">
                          <xsl:value-of select="$relPath" />
                        </a>
                      </td>
                      <td class="meta-text"><xsl:value-of select="$rowType" /></td>
                      <td class="meta-text" style="text-transform:uppercase;"><xsl:value-of select="$rowLang" /></td>
                      <td class="num">
                        <xsl:choose>
                          <xsl:when test="count(xhtml:link) &gt; 0">
                            <xsl:value-of select="count(xhtml:link)" /> langs
                          </xsl:when>
                          <xsl:otherwise>en</xsl:otherwise>
                        </xsl:choose>
                      </td>
                      <td class="num">
                        <xsl:choose>
                          <xsl:when test="count(image:image) &gt; 0">
                            <xsl:value-of select="count(image:image)" />
                          </xsl:when>
                          <xsl:otherwise>—</xsl:otherwise>
                        </xsl:choose>
                      </td>
                      <td class="num"><xsl:value-of select="sitemap:lastmod" /></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
              <div id="empty-note" class="empty-note">No matching sitemap entries found.</div>
              <div id="pager" class="pager">
                <div id="page-info" class="count-note"></div>
                <div class="pager-btns">
                  <button id="prev-page" type="button" class="pager-btn">Previous</button>
                  <button id="next-page" type="button" class="pager-btn">Next</button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <script>
          (function () {
            var PAGE_SIZE = 25;
            var currentPage = 1;
            var search = document.getElementById('sitemap-search');
            var cityFilter = document.getElementById('city-filter');
            var langFilter = document.getElementById('lang-filter');
            var atlasGrid = document.getElementById('atlas-grid');
            var buttons = document.querySelectorAll('.filter-btn');
            var rows = Array.prototype.slice.call(document.querySelectorAll('#sitemap-table tbody tr'));
            var emptyNote = document.getElementById('empty-note');
            var countNote = document.getElementById('visible-count');
            var pageInfo = document.getElementById('page-info');
            var prevBtn = document.getElementById('prev-page');
            var nextBtn = document.getElementById('next-page');
            var pager = document.getElementById('pager');
            var activeFilter = 'all';

            function titleCase(str) {
              return String(str || '').replace(/_/g, ' ').replace(/-/g, ' ').replace(/\b\w/g, function (m) {
                return m.toUpperCase();
              });
            }

            var groupStats = {};
            for (var i = 0; i &lt; rows.length; i++) {
              var row = rows[i];
              var p = row.getAttribute('data-path') || '';
              var rLang = row.getAttribute('data-lang') || 'en';
              var rType = row.getAttribute('data-type') || 'info';
              var parts = p.replace(/^\/(fr|es|de|ar)(?=\/|$)/, '').split('/').filter(Boolean);
              var cityKey = '_core';
              if (parts[0] === 'place' || parts[0] === 'finder' || parts[0] === 'things') {
                cityKey = parts[1] || '_core';
              } else if (parts[0] === 'blog') {
                cityKey = '_journal';
              }
              row.setAttribute('data-city', cityKey);

              if (!groupStats[cityKey]) {
                groupStats[cityKey] = { total: 0, enTotal: 0, food: 0, sleep: 0, shopping: 0, things: 0, finder: 0, blog: 0 };
              }
              groupStats[cityKey].total++;
              if (rLang === 'en') {
                groupStats[cityKey].enTotal++;
                if (groupStats[cityKey][rType] !== undefined) {
                  groupStats[cityKey][rType]++;
                }
              }

              var linkEl = row.querySelector('.url-link');
              if (linkEl) {
                var label = 'Home';
                if (parts.length &gt; 0) {
                  var lastPart = parts[parts.length - 1] === 'menu' &amp;&amp; parts.length &gt;= 2
                    ? parts[parts.length - 2] + ' (Menu)'
                    : parts[parts.length - 1];
                  label = titleCase(lastPart);
                  if (cityKey !== '_core' &amp;&amp; cityKey !== '_journal') {
                    label = titleCase(cityKey) + ' · ' + label;
                  }
                }
                linkEl.textContent = label;
              }
            }

            var orderedKeys = Object.keys(groupStats).sort(function (a, b) {
              if (a === '_journal') return 1;
              if (b === '_journal') return -1;
              if (a === '_core') return 1;
              if (b === '_core') return -1;
              return groupStats[b].total - groupStats[a].total;
            });

            orderedKeys.forEach(function (k) {
              var st = groupStats[k];
              var label = k === '_journal' ? 'Travel Journal' : (k === '_core' ? 'Core &amp; Legal' : titleCase(k));

              var opt = document.createElement('option');
              opt.value = k;
              opt.textContent = label + ' (' + st.total + ')';
              cityFilter.appendChild(opt);

              var card = document.createElement('button');
              card.type = 'button';
              card.className = 'atlas-card';
              card.setAttribute('data-atlas-key', k);

              var summaryParts = [];
              if (st.food &gt; 0) summaryParts.push(st.food + ' Eat');
              if (st.sleep &gt; 0) summaryParts.push(st.sleep + ' Stay');
              if (st.shopping &gt; 0) summaryParts.push(st.shopping + ' Shop');
              if (st.things &gt; 0) summaryParts.push(st.things + ' Things');
              if (st.finder &gt; 0) summaryParts.push(st.finder + ' Guides');
              if (k === '_journal') summaryParts.push(st.enTotal + ' Articles');
              if (k === '_core') summaryParts.push(st.enTotal + ' Pages');

              var topDiv = document.createElement('div');
              topDiv.className = 'atlas-top';
              var nameSpan = document.createElement('span');
              nameSpan.className = 'atlas-name';
              nameSpan.textContent = label;
              var countSpan = document.createElement('span');
              countSpan.className = 'atlas-count';
              countSpan.textContent = st.total + ' URLs';
              topDiv.appendChild(nameSpan);
              topDiv.appendChild(countSpan);

              var metaDiv = document.createElement('div');
              metaDiv.className = 'atlas-meta';
              metaDiv.textContent = summaryParts.join(' · ') || 'Index pages';

              card.appendChild(topDiv);
              card.appendChild(metaDiv);

              card.addEventListener('click', function () {
                cityFilter.value = cityFilter.value === k ? 'all' : k;
                currentPage = 1;
                renderTable();
              });
              atlasGrid.appendChild(card);
            });

            function syncAtlasCards() {
              var selected = cityFilter.value || 'all';
              var cards = atlasGrid.querySelectorAll('.atlas-card');
              for (var i = 0; i &lt; cards.length; i++) {
                cards[i].classList.toggle('active', cards[i].getAttribute('data-atlas-key') === selected);
              }
            }

            function renderTable() {
              syncAtlasCards();
              var q = (search.value || '').toLowerCase().trim();
              var city = cityFilter.value || 'all';
              var lang = langFilter.value || 'all';
              var matched = [];

              for (var i = 0; i &lt; rows.length; i++) {
                var row = rows[i];
                var type = row.getAttribute('data-type') || '';
                var rLang = row.getAttribute('data-lang') || '';
                var rCity = row.getAttribute('data-city') || '';
                var url = (row.getAttribute('data-url') || '').toLowerCase();
                var text = (row.textContent || '').toLowerCase();
                var matchType = activeFilter === 'all' || type === activeFilter;
                var matchCity = city === 'all' || rCity === city;
                var matchLang = lang === 'all' || rLang === lang;
                var matchQuery = !q || url.indexOf(q) !== -1 || text.indexOf(q) !== -1;
                if (matchType &amp;&amp; matchCity &amp;&amp; matchLang &amp;&amp; matchQuery) {
                  matched.push(row);
                } else {
                  row.style.display = 'none';
                }
              }

              var totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
              if (currentPage &gt; totalPages) currentPage = totalPages;
              var start = (currentPage - 1) * PAGE_SIZE;
              var end = Math.min(start + PAGE_SIZE, matched.length);

              for (var m = 0; m &lt; matched.length; m++) {
                matched[m].style.display = (m &gt;= start &amp;&amp; m &lt; end) ? '' : 'none';
              }

              emptyNote.style.display = matched.length === 0 ? 'block' : 'none';
              pager.style.display = matched.length === 0 ? 'none' : 'flex';
              countNote.textContent = matched.length + ' matching URLs (of ' + rows.length + ' total)';
              pageInfo.textContent = matched.length === 0
                ? ''
                : 'Showing ' + (start + 1) + '–' + end + ' of ' + matched.length + ' · Page ' + currentPage + ' of ' + totalPages;
              prevBtn.disabled = currentPage &lt;= 1;
              nextBtn.disabled = currentPage &gt;= totalPages;
            }

            search.addEventListener('input', function () { currentPage = 1; renderTable(); });
            cityFilter.addEventListener('change', function () { currentPage = 1; renderTable(); });
            langFilter.addEventListener('change', function () { currentPage = 1; renderTable(); });
            prevBtn.addEventListener('click', function () {
              if (currentPage &gt; 1) { currentPage--; renderTable(); }
            });
            nextBtn.addEventListener('click', function () {
              currentPage++;
              renderTable();
            });
            for (var j = 0; j &lt; buttons.length; j++) {
              buttons[j].addEventListener('click', function () {
                for (var k = 0; k &lt; buttons.length; k++) {
                  buttons[k].classList.remove('active');
                }
                this.classList.add('active');
                activeFilter = this.getAttribute('data-filter') || 'all';
                currentPage = 1;
                renderTable();
              });
            }
            renderTable();
          })();
        </script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
