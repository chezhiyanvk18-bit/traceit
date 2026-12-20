import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useReports } from '../context/ReportsContext.jsx';
import { fmtDate } from '../utils.js';

export default function MyReports() {
  const { user } = useAuth();
  const { items, claims, resolveClaim } = useReports();

  const mine = items.filter((i) => i.userId === user.id);
  const sent = claims.filter((c) => c.claimantId === user.id);

  return (
    <>
      <div className="head">
        <h1>My reports</h1>
        <Link to="/report" className="btn">New report</Link>
      </div>

      {mine.length === 0 && <p className="empty">You haven't reported anything yet.</p>}
      {mine.map((item) => {
        const received = claims.filter((c) => c.itemId === item.id);
        return (
          <section className="panel" key={item.id}>
            <p className="meta">
              <b className={`tag ${item.type}`}>{item.type}</b>
              <b className={`tag ${item.status === 'resolved' ? 'done' : 'open'}`}>
                {item.status === 'resolved' ? 'returned' : 'open'}
              </b>
            </p>
            <h2><Link to={`/items/${item.id}`}>{item.name}</Link></h2>
            <p className="muted">{item.location} · {fmtDate(item.date)}</p>

            {item.type === 'found' && (
              received.length === 0 ? <p className="muted">No claim requests yet.</p> : (
                <ul className="claims">
                  {received.map((c) => (
                    <li key={c.id}>
                      <div>
                        <b>{c.claimantName}</b> <span className="muted">({c.claimantEmail})</span>
                        <p>{c.message}</p>
                      </div>
                      {c.status === 'pending' ? (
                        <div className="actions">
                          <button className="btn small" onClick={() => resolveClaim(c.id, 'accepted')}>Accept</button>
                          <button className="btn small ghost" onClick={() => resolveClaim(c.id, 'rejected')}>Reject</button>
                        </div>
                      ) : <b className={`tag ${c.status}`}>{c.status}</b>}
                    </li>
                  ))}
                </ul>
              )
            )}
          </section>
        );
      })}

      <h2 className="gap">Claims I've sent</h2>
      {sent.length === 0 && <p className="empty">You haven't claimed any items.</p>}
      {sent.map((c) => {
        const item = items.find((i) => i.id === c.itemId);
        return (
          <section className="panel row" key={c.id}>
            <Link to={`/items/${c.itemId}`}>{item?.name ?? 'Item'}</Link>
            <b className={`tag ${c.status}`}>{c.status}</b>
          </section>
        );
      })}
    </>
  );
}
