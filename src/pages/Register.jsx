import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { user, register: signUp } = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState('');
  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm();

  if (user) return <Navigate to="/discover" replace />;

  const onSubmit = async (values) => {
    setFormError('');
    try {
      await signUp(values);
      navigate('/discover', { replace: true });
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <form className="panel narrow" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1>Create an account</h1>
      {formError && <p className="alert error">{formError}</p>}
      <label>Full name
        <input {...register('name', { required: 'Tell us your name', minLength: { value: 2, message: 'Too short' } })} />
        {errors.name && <small>{errors.name.message}</small>}
      </label>
      <label>Email
        <input type="email" {...register('email', {
          required: 'Enter your email',
          pattern: { value: /^\S+@\S+\.\S+$/, message: 'That email doesn\'t look right' },
        })} />
        {errors.email && <small>{errors.email.message}</small>}
      </label>
      <label>Password
        <input type="password" {...register('password', {
          required: 'Choose a password',
          minLength: { value: 6, message: 'Use at least 6 characters' },
        })} />
        {errors.password && <small>{errors.password.message}</small>}
      </label>
      <label>Confirm password
        <input type="password" {...register('confirm', {
          required: 'Type the password again',
          validate: (v) => v === getValues('password') || 'Passwords don\'t match',
        })} />
        {errors.confirm && <small>{errors.confirm.message}</small>}
      </label>
      <button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Creating…' : 'Sign up'}</button>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
