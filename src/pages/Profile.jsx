import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext.jsx';
import { useReports } from '../context/ReportsContext.jsx';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { items, claims } = useReports();
  const [saved, setSaved] = useState(false);
  const { register, handleSubmit, formState: { errors, isDirty } } = useForm({
    defaultValues: { name: user.name, phone: user.phone || '', bio: user.bio || '' },
  });

  const onSubmit = (values) => {
    updateProfile(values);
    setSaved(true);
  };

  return (
    <form className="panel narrow" onSubmit={handleSubmit(onSubmit)} noValidate onChange={() => setSaved(false)}>
      <h1>Your profile</h1>
      <p className="muted">
        {items.filter((i) => i.userId === user.id).length} reports ·{' '}
        {claims.filter((c) => c.claimantId === user.id).length} claims sent
      </p>
      {saved && <p className="alert ok">Profile updated.</p>}
      <label>Email
        <input value={user.email} disabled />
      </label>
      <label>Name
        <input {...register('name', { required: 'Name can\'t be empty' })} />
        {errors.name && <small>{errors.name.message}</small>}
      </label>
      <label>Phone
        <input {...register('phone', { pattern: { value: /^[0-9+\s-]{7,15}$/, message: 'Enter a valid phone number' } })} />
        {errors.phone && <small>{errors.phone.message}</small>}
      </label>
      <label>About you
        <textarea rows="3" {...register('bio', { maxLength: { value: 200, message: 'Keep it under 200 characters' } })} />
        {errors.bio && <small>{errors.bio.message}</small>}
      </label>
      <button className="btn" disabled={!isDirty}>Save changes</button>
    </form>
  );
}
