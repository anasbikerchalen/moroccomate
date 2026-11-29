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
            --border: #eadbce;
            --ink: #29231f;
            --muted: #71685f;
            --gold: #c9a84c;
            --gold-soft: #faf3e0;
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
            background: #173042;
            color: #faf7f2;
            padding: 26px 24px;
            border-bottom: 3px solid var(--gold);
          }
          .container {
            max-width: 1220px;
            margin: 0 auto;
          }
          .header-top {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
          }
          h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 700;
            letter-spacing: -0.02em;
          }
          .subtitle {
            margin: 6px 0 0;
            font-size: 13px;
            color: #d6cebf;
            max-width: 680px;
          }
          .header-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 9px 15px;
            border-radius: 10px;
            background: var(--accent);
            color: #ffffff;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
          }
          .btn-primary:hover { opacity: 0.92; }
          .back-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 9px 14px;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.1);
            color: #faf7f2;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .back-link:hover { background: rgba(255, 255, 255, 0.18); }
          .main { padding: 24px; }
          .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(165px, 1fr));
            gap: 12px;
            margin-bottom: 18px;
          }
          .stat-card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 14px;
            padding: 13px 16px;
          }
          .stat-label {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: var(--muted);
          }
          .stat-value {
            margin-top: 4px;
            font-size: 22px;
            font-weight: 800;
            color: var(--ink);
            font-variant-numeric: tabular-nums;
          }
          .toolbar {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 14px 16px;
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
            border-radius: 10px;
            font-size: 14px;
            color: var(--ink);
            background: #faf7f2;
            outline: none;
          }
          .search-input:focus, .city-select:focus { border-color: var(--gold); }
          .city-select {
            padding: 9px 12px;
            border: 1px solid var(--border);
            border-radius: 10px;
            font-size: 13px;
            font-weight: 600;
            color: var(--ink);
            background: #faf7f2;
            outline: none;
          }
          .filters {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }
          .filter-btn {
            border: 1px solid var(--border);
            background: #faf7f2;
            color: var(--muted);
            padding: 6px 11px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
          }
          .filter-btn.active {
            background: #29231f;
            color: #ffffff;
            border-color: #29231f;
          }
          .count-note {
            font-size: 12px;
            color: var(--muted);
            font-weight: 600;
            font-variant-numeric: tabular-nums;
          }
          .table-wrap {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 16px;
            overflow-x: auto;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }
          thead th {
            text-align: left;
            padding: 12px 14px;
            background: #f6f0e6;
            color: var(--ink);
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-bottom: 1px solid var(--border);
          }
          tbody td {
            padding: 10px 14px;
            border-bottom: 1px solid #f2ebe0;
            vertical-align: middle;
          }
          tbody tr:hover { background: #faf5ec; }
          .url-link {
            color: #173042;
            font-weight: 600;
            text-decoration: none;
            word-break: break-word;
          }
          .url-link:hover {
            color: var(--accent);
            text-decoration: underline;
          }
          .rel-path {
            display: block;
            margin-top: 2px;
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11px;
            color: var(--muted);
          }
          .badge {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 700;
            background: var(--gold-soft);
            color: #8a6d1f;
            white-space: nowrap;
            text-transform: uppercase;
            letter-spacing: 0.04em;
          }
          .badge-lang {
            background: #eef2f5;
            color: #173042;
          }
          .badge-muted {
            background: #f1eee9;
            color: #5b5349;
            text-transform: none;
            letter-spacing: 0;
          }
          .num {
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
            color: var(--muted);
          }
          .empty-note {
            display: none;
            padding: 28px;
            text-align: center;
            color: var(--muted);
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <header class="header">
          <div class="container header-top">
            <div>
              <h1>Moroccan Mate — XML Sitemap</h1>
              <p class="subtitle">
                Organized search-engine index grouped by section, destination city, category, and language.
              </p>
            </div>
            <div class="header-actions">
              <a class="btn-primary" href="/sitemap">Open Organized Directory</a>
              <a class="back-link" href="/">Back to Home</a>
            </div>
          </div>
        </header>

        <main class="main container">
          <div class="stats">
            <div class="stat-card">
              <div class="stat-label">Total Indexable URLs</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url)" /></div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Places &amp; Menus</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/place/')])" /></div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Browse &amp; Intents</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/finder/')])" /></div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Things To Do</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/things/')])" /></div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Blog Articles</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url[contains(sitemap:loc, '/blog')])" /></div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Image URLs</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url/image:image)" /></div>
            </div>
          </div>

          <div class="toolbar">
            <div class="toolbar-row">
              <input id="sitemap-search" class="search-input" type="search" placeholder="Filter by destination, place, menu, guide, or path..." />
              <select id="city-filter" class="city-select" aria-label="Filter by city">
                <option value="all">All Cities</option>
              </select>
              <select id="lang-filter" class="city-select" aria-label="Filter by language">
                <option value="all">All Languages</option>
                <option value="en">EN (Default)</option>
                <option value="fr">FR</option>
                <option value="es">ES</option>
                <option value="de">DE</option>
                <option value="ar">AR</option>
              </select>
            </div>
            <div class="toolbar-row">
              <div class="filters">
                <button type="button" class="filter-btn active" data-filter="all">All</button>
                <button type="button" class="filter-btn" data-filter="finder">Browse &amp; Intents</button>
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
                  <th>#</th>
                  <th>Page / Path</th>
                  <th>Category</th>
                  <th>Lang</th>
                  <th>Alternates</th>
                  <th>Images</th>
                  <th>Priority</th>
                  <th>Last Modified</th>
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
                    <td class="num"><xsl:value-of select="position()" /></td>
                    <td>
                      <a class="url-link" href="{$relPath}">
                        <xsl:value-of select="$relPath" />
                      </a>
                    </td>
                    <td>
                      <span class="badge"><xsl:value-of select="$rowType" /></span>
                    </td>
                    <td>
                      <span class="badge badge-lang"><xsl:value-of select="$rowLang" /></span>
                    </td>
                    <td class="num">
                      <xsl:choose>
                        <xsl:when test="count(xhtml:link) &gt; 0">
                          <span class="badge badge-muted"><xsl:value-of select="count(xhtml:link)" /> langs</span>
                        </xsl:when>
                        <xsl:otherwise>en only</xsl:otherwise>
                      </xsl:choose>
                    </td>
                    <td class="num">
                      <xsl:choose>
                        <xsl:when test="count(image:image) &gt; 0">
                          <details>
                            <summary style="cursor:pointer;">
                              <span class="badge"><xsl:value-of select="count(image:image)" /> imgs</span>
                            </summary>
                            <div style="margin-top:6px;display:flex;flex-direction:column;gap:3px;font-size:11px;">
                              <xsl:for-each select="image:image">
                                <a class="url-link" href="{image:loc}">
                                  <xsl:value-of select="image:loc" />
                                </a>
                              </xsl:for-each>
                            </div>
                          </details>
                        </xsl:when>
                        <xsl:otherwise>—</xsl:otherwise>
                      </xsl:choose>
                    </td>
                    <td class="num"><xsl:value-of select="sitemap:priority" /></td>
                    <td class="num"><xsl:value-of select="sitemap:lastmod" /></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
            <div id="empty-note" class="empty-note">No matching sitemap URLs found.</div>
          </div>
        </main>

        <script>
          (function () {
            var search = document.getElementById('sitemap-search');
            var cityFilter = document.getElementById('city-filter');
            var langFilter = document.getElementById('lang-filter');
            var buttons = document.querySelectorAll('.filter-btn');
            var rows = document.querySelectorAll('#sitemap-table tbody tr');
            var emptyNote = document.getElementById('empty-note');
            var countNote = document.getElementById('visible-count');
            var activeFilter = 'all';

            var citySet = {};
            for (var c = 0; c &lt; rows.length; c++) {
              var p = rows[c].getAttribute('data-path') || '';
              var parts = p.replace(/^\/(fr|es|de|ar)(?=\/|$)/, '').split('/').filter(Boolean);
              var cityKey = '';
              if (parts[0] === 'place' || parts[0] === 'finder' || parts[0] === 'things') {
                cityKey = parts[1] || '';
              }
              if (cityKey) {
                rows[c].setAttribute('data-city', cityKey);
                citySet[cityKey] = (citySet[cityKey] || 0) + 1;
              }
              var linkEl = rows[c].querySelector('.url-link');
              if (linkEl &amp;&amp; parts.length > 0) {
                var lastPart = parts[parts.length - 1] === 'menu' &amp;&amp; parts.length >= 2
                  ? parts[parts.length - 2] + ' (Menu)'
                  : parts[parts.length - 1];
                var label = lastPart.replace(/-/g, ' ').replace(/\b\w/g, function (m) { return m.toUpperCase(); });
                if (cityKey &amp;&amp; parts.length >= 2) {
                  var cityTitle = cityKey.replace(/_/g, ' ').replace(/\b\w/g, function (m) { return m.toUpperCase(); });
                  label = cityTitle + ' · ' + label;
                }
                linkEl.textContent = label;
                var sub = document.createElement('span');
                sub.className = 'rel-path';
                sub.textContent = p;
                linkEl.parentNode.appendChild(sub);
              }
            }

            Object.keys(citySet).sort().forEach(function (k) {
              var opt = document.createElement('option');
              opt.value = k;
              opt.textContent = k.replace(/_/g, ' ').replace(/\b\w/g, function (m) { return m.toUpperCase(); }) + ' (' + citySet[k] + ')';
              cityFilter.appendChild(opt);
            });

            function applyFilters() {
              var q = (search.value || '').toLowerCase().trim();
              var city = cityFilter.value || 'all';
              var lang = langFilter.value || 'all';
              var visible = 0;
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
                var show = matchType &amp;&amp; matchCity &amp;&amp; matchLang &amp;&amp; matchQuery;
                row.style.display = show ? '' : 'none';
                if (show) visible++;
              }
              emptyNote.style.display = visible === 0 ? 'block' : 'none';
              countNote.textContent = 'Showing ' + visible + ' of ' + rows.length + ' URLs';
            }

            search.addEventListener('input', applyFilters);
            cityFilter.addEventListener('change', applyFilters);
            langFilter.addEventListener('change', applyFilters);
            for (var j = 0; j &lt; buttons.length; j++) {
              buttons[j].addEventListener('click', function () {
                for (var k = 0; k &lt; buttons.length; k++) {
                  buttons[k].classList.remove('active');
                }
                this.classList.add('active');
                activeFilter = this.getAttribute('data-filter') || 'all';
                applyFilters();
              });
            }
            applyFilters();
          })();
        </script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
