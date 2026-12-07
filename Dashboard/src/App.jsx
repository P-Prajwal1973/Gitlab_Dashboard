import React, { useMemo, useState } from 'react';
import {
  Building2,
  Users,
  Globe2,
  BarChart3,
  Search,
  ExternalLink,
  ShieldCheck,
  MapPin,
  Layers,
  AlertTriangle,
  X,
  Briefcase,
  CheckCircle2,
  Database,
} from 'lucide-react';
import intelligenceData from './data/gitlab_intelligence.json';

const CHART_COLORS = ['#d98561', '#af91b7', '#c19a78', '#91aa88', '#d7ad69', '#829a9b'];

function getInitials(name = '') {
  return name
    .replace(/"[^"]*"/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function groupCounts(items, keyFn) {
  const map = new Map();
  items.forEach((item) => {
    const key = keyFn(item) || 'Unspecified';
    map.set(key, (map.get(key) || 0) + 1);
  });
  return Array.from(map.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export default function App() {
  const { metadata, company_overview, people_and_leadership, network_and_presence } = intelligenceData;

  const [activeNav, setActiveNav] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [networkTab, setNetworkTab] = useState('locations');
  const [activeLeader, setActiveLeader] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(people_and_leadership.map((p) => p.category)));
    return ['All', ...unique];
  }, [people_and_leadership]);

  const regions = useMemo(() => {
    const unique = Array.from(new Set(network_and_presence.locations.map((l) => l.region)));
    return ['All', ...unique];
  }, [network_and_presence.locations]);

  const filteredLeaders = useMemo(() => {
    return people_and_leadership.filter((person) => {
      const matchesCategory = selectedCategory === 'All' || person.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        person.name.toLowerCase().includes(q) ||
        person.role_designation.toLowerCase().includes(q) ||
        person.department.toLowerCase().includes(q) ||
        person.bio_summary.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [people_and_leadership, selectedCategory, searchQuery]);

  const filteredLocations = useMemo(() => {
    if (selectedRegion === 'All') return network_and_presence.locations;
    return network_and_presence.locations.filter((loc) => loc.region === selectedRegion);
  }, [network_and_presence.locations, selectedRegion]);

  // Analytics aggregations
  const leadershipByCategory = useMemo(
    () => groupCounts(people_and_leadership, (p) => p.category),
    [people_and_leadership]
  );

  const leadershipByDept = useMemo(
    () => groupCounts(people_and_leadership, (p) => p.department),
    [people_and_leadership]
  );

  const locationsByRegion = useMemo(
    () => groupCounts(network_and_presence.locations, (l) => l.region),
    [network_and_presence.locations]
  );

  const productsByCategory = useMemo(
    () => groupCounts(network_and_presence.products_and_services, (p) => p.category),
    [network_and_presence.products_and_services]
  );

  const totalSubsidiaries = network_and_presence.subsidiaries?.length || 0;
  const totalLocations = network_and_presence.locations?.length || 0;
  const totalProducts = network_and_presence.products_and_services?.length || 0;

  return (
    <div>
      {/* Sticky Navigation */}
      <header className="navbar">
        <div className="nav-inner">
          <a href="#overview" className="brand-mark" onClick={() => setActiveNav('overview')}>
            <span className="brand-badge">GL</span>
            <span>GitLab profile</span>
          </a>

          <nav className="nav-links">
            {[
              { id: 'overview', label: 'Overview', href: '#overview' },
              { id: 'analytics', label: 'At a glance', href: '#analytics' },
              { id: 'leadership', label: 'People', href: '#leadership' },
              { id: 'network', label: 'Locations & products', href: '#network' },
              { id: 'audit', label: 'Sources', href: '#audit' },
            ].map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-btn ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => setActiveNav(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="status-pill" title={`Last scraped: ${metadata.last_scraped_utc}`}>
            <span className="status-dot" />
            <span>{metadata.sources_scraped.length} sources checked</span>
          </div>
        </div>
      </header>

      <main className="container">
        {/* SECTION A: COMPANY OVERVIEW */}
        <section id="overview" className="section">
          <div className="hero-card">
            <div className="hero-top">
              <div>
                <div className="hero-title-row">
                  <h1 className="hero-title">{company_overview.company_name}</h1>
                  {company_overview.ticker_symbol && (
                    <span className="ticker-badge mono">NASDAQ: {company_overview.ticker_symbol}</span>
                  )}
                  <span className="ticker-badge">{company_overview.operating_model}</span>
                </div>
                <p className="hero-summary">
                  GitLab develops a single platform for teams to plan, build, secure, and deploy software. It operates
                  as an all-remote company with teams and customers around the world.
                </p>
              </div>
            </div>

            <div className="social-row">
              {company_overview.website && (
                <a className="social-link" href={company_overview.website} target="_blank" rel="noreferrer">
                  <Globe2 size={15} /> Official Website <ExternalLink size={13} />
                </a>
              )}
              {company_overview.social_links?.linkedin && (
                <a className="social-link" href={company_overview.social_links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ExternalLink size={13} />
                </a>
              )}
              {company_overview.social_links?.github && (
                <a className="social-link" href={company_overview.social_links.github} target="_blank" rel="noreferrer">
                  GitHub <ExternalLink size={13} />
                </a>
              )}
              {company_overview.social_links?.x_twitter && (
                <a className="social-link" href={company_overview.social_links.x_twitter} target="_blank" rel="noreferrer">
                  X / Twitter <ExternalLink size={13} />
                </a>
              )}
              {company_overview.social_links?.youtube && (
                <a className="social-link" href={company_overview.social_links.youtube} target="_blank" rel="noreferrer">
                  YouTube <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>

          {/* Key Metric Cards */}
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">
                <span>Founded / Inc.</span>
                <Building2 size={16} color="#e27a53" />
              </div>
              <div className="kpi-value">
                {company_overview.founded_year} / {company_overview.incorporated_year}
              </div>
              <div className="kpi-sub">Founders: {company_overview.founders.join(' & ')}</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-label">
                <span>Global Workforce</span>
                <Users size={16} color="#b29ac0" />
              </div>
              <div className="kpi-value">
                {company_overview.employee_count_estimate
                  ? `~${company_overview.employee_count_estimate.toLocaleString()}`
                  : 'All-Remote'}
              </div>
              <div className="kpi-sub">HQ: {company_overview.headquarters}</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-label">
                <span>People in leadership</span>
                <ShieldCheck size={16} color="#c28f79" />
              </div>
              <div className="kpi-value">{people_and_leadership.length} Leaders</div>
              <div className="kpi-sub">Names and roles found in public sources</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-label">
                <span>Global Footprint</span>
                <MapPin size={16} color="#91aa88" />
              </div>
              <div className="kpi-value">
                {totalLocations} Offices · {totalSubsidiaries} Entities
              </div>
              <div className="kpi-sub">{totalProducts} core platform capabilities</div>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  Industry & Business Domains ({company_overview.industry})
                </div>
                <div className="tag-list">
                  {company_overview.business_domains.map((domain) => (
                    <span key={domain} className="tag orange">
                      {domain}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION D: INTERACTIVE DATA VISUALIZATIONS */}
        <section id="analytics" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">At a glance</div>
              <h2 className="section-title">People & places</h2>
            </div>
            <span className="section-subtitle">A quick look at the current company data</span>
          </div>

          <div className="grid-2">
            {/* Chart 1: Leadership by Designation Category */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <BarChart3 size={18} color="#e27a53" />
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Leadership Distribution by Category</h3>
              </div>
              {leadershipByCategory.map((item, idx) => {
                const pct = Math.round((item.count / Math.max(people_and_leadership.length, 1)) * 100);
                return (
                  <div className="bar-row" key={item.label}>
                    <div className="bar-label-row">
                      <span>{item.label}</span>
                      <span className="mono">
                        {item.count} ({pct}%)
                      </span>
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: CHART_COLORS[idx % CHART_COLORS.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}

              <div style={{ marginTop: '1.35rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                  Executive Functional Coverage
                </div>
                <div className="tag-list">
                  {leadershipByDept.map((d) => (
                    <span key={d.label} className="tag purple">
                      {d.label}: {d.count}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart 2: Global Locations by Region & Product Categories */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Globe2 size={18} color="#b29ac0" />
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Global Locations by Region</h3>
              </div>
              {locationsByRegion.map((item, idx) => {
                const pct = Math.round((item.count / Math.max(totalLocations, 1)) * 100);
                return (
                  <div className="bar-row" key={item.label}>
                    <div className="bar-label-row">
                      <span>{item.label}</span>
                      <span className="mono">
                        {item.count} locations ({pct}%)
                      </span>
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: CHART_COLORS[(idx + 2) % CHART_COLORS.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}

              {productsByCategory.length > 0 && (
                <div style={{ marginTop: '1.35rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                    Platform Capabilities by Category
                  </div>
                  <div className="tag-list">
                    {productsByCategory.map((p) => (
                      <span key={p.label} className="tag">
                        {p.label} ({p.count})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION B: LEADERSHIP & EXECUTIVE INTELLIGENCE */}
        <section id="leadership" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Executive Directory</div>
              <h2 className="section-title">Leadership & Key People ({filteredLeaders.length})</h2>
            </div>
            <span className="section-subtitle">Click any executive card to inspect profile details</span>
          </div>

          <div className="controls-bar">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search name, title, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredLeaders.map((person) => (
              <article key={person.id} className="exec-card" onClick={() => setActiveLeader(person)}>
                <div>
                  <div className="exec-header" style={{ marginBottom: '0.75rem' }}>
                    <div className="avatar">{getInitials(person.name)}</div>
                    <div>
                      <div className="exec-name">{person.name}</div>
                      <div className="exec-role">{person.role_designation}</div>
                    </div>
                  </div>
                  <div style={{ marginBottom: '0.65rem' }}>
                    <span className="tag purple">{person.category}</span>{' '}
                    <span className="tag">{person.department}</span>
                  </div>
                  <p className="exec-bio">{person.bio_summary}</p>
                </div>

                <div className="exec-footer">
                  <span>View profile</span>
                  <span>→</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION C: COMPANY NETWORK & ECOSYSTEM */}
        <section id="network" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Ecosystem & Structure</div>
              <h2 className="section-title">Company Network, Locations & Products</h2>
            </div>

            <div className="filter-pills">
              {[
                { id: 'locations', label: `Locations (${totalLocations})` },
                { id: 'products', label: `Products (${totalProducts})` },
                { id: 'subsidiaries', label: `Subsidiaries (${totalSubsidiaries})` },
                {
                  id: 'ecosystem',
                  label: `Acquisitions & Partners (${
                    (network_and_presence.investors_and_acquisitions?.length || 0) +
                    (network_and_presence.partners?.length || 0)
                  })`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  className={`pill-btn ${networkTab === tab.id ? 'active' : ''}`}
                  onClick={() => setNetworkTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {networkTab === 'locations' && (
            <div className="card">
              <div className="controls-bar">
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Global Mailing & Corporate Offices</div>
                <div className="filter-pills">
                  {regions.map((reg) => (
                    <button
                      key={reg}
                      className={`pill-btn ${selectedRegion === reg ? 'active' : ''}`}
                      onClick={() => setSelectedRegion(reg)}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Entity Name</th>
                      <th>City</th>
                      <th>Country</th>
                      <th>Region</th>
                      <th>Office Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLocations.map((loc, i) => (
                      <tr key={`${loc.entity_name}-${loc.city}-${i}`}>
                        <td style={{ fontWeight: 600 }}>{loc.entity_name}</td>
                        <td>{loc.city}</td>
                        <td>{loc.country}</td>
                        <td>
                          <span className="tag purple">{loc.region}</span>
                        </td>
                        <td>{loc.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {networkTab === 'products' && (
            <div className="grid-3">
              {network_and_presence.products_and_services.map((prod, idx) => (
                <div className="card" key={`${prod.name}-${idx}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{prod.name}</h3>
                    <Layers size={16} color="#e27a53" />
                  </div>
                  <span className="tag orange">{prod.category}</span>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '0.75rem 0' }}>
                    {prod.description}
                  </p>
                  {prod.deployment_models?.length > 0 && (
                    <div className="tag-list">
                      {prod.deployment_models.map((dm) => (
                        <span key={dm} className="tag">
                          {dm}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {networkTab === 'subsidiaries' && (
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Legal Subsidiary Entity</th>
                      <th>Jurisdiction</th>
                      <th>Region</th>
                    </tr>
                  </thead>
                  <tbody>
                    {network_and_presence.subsidiaries.map((sub, idx) => (
                      <tr key={`${sub.name}-${idx}`}>
                        <td style={{ fontWeight: 600 }}>{sub.name}</td>
                        <td>{sub.jurisdiction}</td>
                        <td>
                          <span className="tag purple">{sub.region}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {networkTab === 'ecosystem' && (
            <div className="grid-2">
              <div className="card">
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.85rem' }}>
                  Investors & Strategic Acquisitions
                </h3>
                {network_and_presence.investors_and_acquisitions.length === 0 ? (
                  <p className="section-subtitle">No entries extracted from scraped pages.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {network_and_presence.investors_and_acquisitions.map((item, idx) => (
                      <div
                        key={`${item.name}-${idx}`}
                        style={{
                          padding: '0.75rem',
                          borderRadius: '10px',
                          background: 'var(--bg-subtle)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.domain}</div>
                        </div>
                        <span className="tag orange">{item.relationship_type}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.85rem' }}>
                  Technology & Cloud Partners
                </h3>
                {network_and_presence.partners.length === 0 ? (
                  <p className="section-subtitle">No partner records extracted from scraped pages.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {network_and_presence.partners.map((partner, idx) => (
                      <div
                        key={`${partner.name}-${idx}`}
                        style={{
                          padding: '0.75rem',
                          borderRadius: '10px',
                          background: 'var(--bg-subtle)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{partner.name}</div>
                        <span className="tag purple">{partner.partner_type}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* DATA PROVENANCE & MISSING FIELDS AUDIT (TASK 3 TRANSPARENCY) */}
        <section id="audit" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Sources & notes</div>
              <h2 className="section-title">Where this information comes from</h2>
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Database size={18} color="#91aa88" />
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Scraped Public Sources</h3>
              </div>
              <p className="section-subtitle" style={{ marginBottom: '0.75rem' }}>
                Last updated from sources: <span className="mono">{metadata.last_scraped_utc}</span>
              </p>
              <ul style={{ paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {metadata.sources_scraped.map((url) => (
                  <li key={url} style={{ marginBottom: '0.35rem', wordBreak: 'break-all' }}>
                    <a href={url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-indigo)' }}>
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <AlertTriangle size={18} color="#d7ad69" />
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>
                  Missing Fields Flagged ({company_overview.missing_fields_flagged?.length || 0})
                </h3>
              </div>
              {company_overview.missing_fields_flagged?.length > 0 ? (
                <div className="audit-banner">
                  <ul style={{ paddingLeft: '1.1rem' }}>
                    {company_overview.missing_fields_flagged.map((flag, i) => (
                      <li key={i} style={{ marginBottom: '0.25rem' }}>
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#91aa88', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} /> No missing fields flagged in the current dataset.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Executive Detail Modal */}
      {activeLeader && (
        <div className="modal-backdrop" onClick={() => setActiveLeader(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div className="exec-header">
                <div className="avatar">{getInitials(activeLeader.name)}</div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{activeLeader.name}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {activeLeader.role_designation}
                  </div>
                </div>
              </div>
              <button className="close-btn" onClick={() => setActiveLeader(null)} aria-label="Close modal">
                <X size={16} />
              </button>
            </div>

            <div className="tag-list" style={{ margin: '1rem 0' }}>
              <span className="tag purple">{activeLeader.category}</span>
              <span className="tag">
                <Briefcase size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                {activeLeader.department}
              </span>
              {activeLeader.in_seat_since && <span className="tag orange">Since {activeLeader.in_seat_since}</span>}
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
              {activeLeader.bio_summary}
            </p>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              {activeLeader.profile_url && (
                <a
                  href={activeLeader.profile_url}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn active"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  Official Team Profile <ExternalLink size={13} />
                </a>
              )}
              {activeLeader.linkedin_url && (
                <a
                  href={activeLeader.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  LinkedIn Profile <ExternalLink size={13} />
                </a>
              )}
              {activeLeader.source_url && (
                <a
                  href={activeLeader.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  Source Citation <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        GitLab Inc. · Company profile · Information gathered from public sources
      </footer>
    </div>
  );
}
