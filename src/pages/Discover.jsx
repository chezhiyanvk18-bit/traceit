import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../components/ItemCard.jsx';
import { CATEGORIES, useReports } from '../context/ReportsContext.jsx';

export default function Discover() {
  const { items, loading, error, reload } = useReports();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('all');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) =>
      (type === 'all' || i.type === type) &&
      (category === 'All' || i.category === category) &&
      (!q || `${i.name} ${i.location} ${i.description}`.toLowerCase().includes(q))
    );
  }, [items, query, category, type]);

  return (
    <>
      <div className="head">
        <div>
          <h1>Lost &amp; found near you</h1>
          <p className="muted">Look for your item, or help someone find theirs.</p>
        </div>
        <Link to="/report" className="btn">Report an item</Link>
      </div>

      <div className="filters">
        <input type="search" placeholder="Search name, place, description" value={query}
          onChange={(e) => setQuery(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">Lost &amp; found</option>
          <option value="lost">Lost only</option>
          <option value="found">Found only</option>
        </select>
      </div>

      {loading && <p className="empty">Loading reports…</p>}
      {error && (
        <div className="alert error">
          Couldn't load the sample reports ({error}).{' '}
          <button className="link" onClick={reload}>Try again</button>
        </div>
      )}
      {!loading && visible.length === 0 && <p className="empty">Nothing matches those filters.</p>}
      <div className="grid">{visible.map((i) => <ItemCard key={i.id} item={i} />)}</div>
    </>
  );
}
