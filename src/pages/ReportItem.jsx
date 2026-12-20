import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { CATEGORIES, useReports } from '../context/ReportsContext.jsx';
import { today } from '../utils.js';

export default function ReportItem() {
  const { user } = useAuth();
  const { addReport } = useReports();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { type: 'lost', category: '', date: today() },
  });

  const onSubmit = (values) => {
    const id = addReport(values, user);
    navigate(`/items/${id}`, { state: { created: true } });
  };

  return (
    <form className="panel narrow" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1>Report an item</h1>
      <div className="choice">
        <label><input type="radio" value="lost" {...register('type')} /> I lost something</label>
        <label><input type="radio" value="found" {...register('type')} /> I found something</label>
      </div>
      <label>Item name
        <input {...register('name', { required: 'Give the item a name', minLength: { value: 3, message: 'Be a bit more specific' } })} />
        {errors.name && <small>{errors.name.message}</small>}
      </label>
      <label>Category
        <select {...register('category', { required: 'Pick a category' })}>
          <option value="">Choose…</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        {errors.category && <small>{errors.category.message}</small>}
      </label>
      <label>Where?
        <input {...register('location', { required: 'Where was it lost or found?' })} />
        {errors.location && <small>{errors.location.message}</small>}
      </label>
      <label>Date
        <input type="date" max={today()} {...register('date', {
          required: 'Pick a date',
          validate: (v) => v <= today() || 'The date can\'t be in the future',
        })} />
        {errors.date && <small>{errors.date.message}</small>}
      </label>
      <label>Description
        <textarea rows="4" {...register('description', {
          required: 'Add a few details',
          minLength: { value: 15, message: 'Add a little more detail (15+ characters)' },
        })} />
        {errors.description && <small>{errors.description.message}</small>}
      </label>
      <button className="btn">Submit report</button>
    </form>
  );
}
