import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [formError, setFormError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  if (user) return <Navigate to="/discover" replace />;

  const onSubmit = async (values) => {
    setFormError('');
    try {
      await login(values);
      navigate(location.state?.from || '/discover', { replace: true });
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <form className="panel narrow" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1>Welcome back</h1>
      <p className="muted">Log in to report or claim an item.</p>
      {formError && <p className="alert error">{formError}</p>}
      <label>Email
        <input type="email" {...register('email', {
          required: 'Enter your email',
          pattern: { value: /^\S+@\S+\.\S+$/, message: 'That email doesn\'t look right' },
        })} />
        {errors.email && <small>{errors.email.message}</small>}
      </label>
      <label>Password
        <input type="password" {...register('password', { required: 'Enter your password' })} />
        {errors.password && <small>{errors.password.message}</small>}
      </label>
      <button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Logging in…' : 'Log in'}</button>
      <p className="muted">New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}
