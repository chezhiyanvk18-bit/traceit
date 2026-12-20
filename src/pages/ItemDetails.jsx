import { useForm } from 'react-hook-form';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useReports } from '../context/ReportsContext.jsx';
import { fmtDate } from '../utils.js';

export default function ItemDetails() {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const { items, claims, loading, addClaim } = useReports();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const item = items.find((i) => i.id === id);
  if (!item) {
    return loading
      ? <p className="empty">Loading…</p>
      : <p className="empty">We couldn't find that report. <Link to="/discover">Back to browse</Link></p>;
  }

  const isOwner = item.userId === user.id;
  const myClaim = claims.find((c) => c.itemId === item.id && c.claimantId === user.id && c.status !== 'rejected');

  const onClaim = ({ message }) => {
    addClaim(item.id, message, user);
    reset();
  };

  let claimArea;
  if (item.type === 'lost') {
    claimArea = <p className="alert">This item was reported lost. If you've found it, <Link to="/report">file a found report</Link> and the owner can reach you.</p>;
  } else if (isOwner) {
    claimArea = <p className="alert">This is your report. <Link to="/my-reports">Check claim requests</Link></p>;
  } else if (item.status === 'resolved') {
    claimArea = <p className="alert">This item has already been returned to its owner.</p>;
  } else if (myClaim) {
    claimArea = <p className="alert ok">Your claim is <b>{myClaim.status}</b>. The finder will review it.</p>;
  } else {
    claimArea = (
      <form onSubmit={handleSubmit(onClaim)} noValidate>
        <h2>Is this yours?</h2>
        <label>Tell the finder something only the owner would know
          <textarea rows="3" {...register('message', {
            required: 'Add a message so the finder can verify you',
            minLength: { value: 10, message: 'A little more detail please' },
          })} />
          {errors.message && <small>{errors.message.message}</small>}
        </label>
        <button className="btn">Send claim request</button>
      </form>
    );
  }

  return (
    <article className="detail">
      {location.state?.created && <p className="alert ok">Your report has been added.</p>}
      <Link to="/discover" className="muted">← All reports</Link>
      <div className="detail-top">
        {item.image && <img src={item.image} alt={item.name} />}
        <div>
          <p className="meta">
            <b className={`tag ${item.type}`}>{item.type}</b>
            {item.status === 'resolved' && <b className="tag done">returned</b>}
          </p>
          <h1>{item.name}</h1>
          <dl>
            <dt>Category</dt><dd>{item.category}</dd>
            <dt>Location</dt><dd>{item.location}</dd>
            <dt>Date</dt><dd>{fmtDate(item.date)}</dd>
            <dt>Reported by</dt><dd>{isOwner ? 'You' : item.reporterName}</dd>
          </dl>
          <p>{item.description}</p>
        </div>
      </div>
      <section className="panel">{claimArea}</section>
    </article>
  );
}
