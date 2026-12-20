import { Link } from 'react-router-dom';
import { fmtDate } from '../utils.js';

export default function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="card">
      <div className="thumb">
        {item.image ? <img src={item.image} alt="" loading="lazy" /> : <span>No photo</span>}
      </div>
      <div className="card-body">
        <p className="meta">
          <b className={`tag ${item.type}`}>{item.type}</b>
          {item.status === 'resolved' && <b className="tag done">returned</b>}
        </p>
        <h3>{item.name}</h3>
        <p className="muted">{item.location} · {fmtDate(item.date)}</p>
      </div>
    </Link>
  );
}
