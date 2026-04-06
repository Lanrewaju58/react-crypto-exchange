import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';

// hooks
import useFormEvents from '../../hooks/useFormEvents';

// components
import MainLayout from '../../layouts/MainLayout';
import FormInput from '../../components/Forms/FormInput';

interface IFormProps {
  email: string;
  password: string;
}

const SigninScreen: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [formValues, setFormValues] = useState<IFormProps>({
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    login(formValues.email.split('@')[0] || 'Trader');
    navigate('/');
  };

  return (
    <MainLayout>
      <div className='flex flex-center full-height' style={{ background: 'var(--bg-primary)', padding: '20px' }}>
        <div style={{ width: '100%', maxWidth: '380px' }}>
          <div className='box glass' style={{ padding: '32px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <div className='flex flex-column' style={{ marginBottom: '32px' }}>
              <Link to='/' style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--accent-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#000', fontWeight: 900, fontSize: '1.2rem' }}>P</span>
                </div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, letterSpacing: '-0.04em', color: 'var(--text-primary)' }}>PayNa</h1>
              </Link>
              
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>Log In</h2>
              <p className='gray' style={{ fontSize: '0.85rem', marginTop: '8px', fontWeight: 500 }}>
                Enter your credentials to access your terminal.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit}>
              <div className='flex flex-column' style={{ gap: '20px' }}>
                <div className='flex flex-column' style={{ gap: '8px' }}>
                  <label className='gray' style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</label>
                  <FormInput
                    type='email'
                    name='email'
                    onChange={handleChange}
                    value={formValues.email}
                    placeholder='name@example.com'
                  />
                </div>
                
                <div className='flex flex-column' style={{ gap: '8px' }}>
                  <div className='flex flex-space-between'>
                    <label className='gray' style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Password</label>
                    <Link to='/members/forgot-password' style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: 600 }}>Forgot?</Link>
                  </div>
                  <FormInput
                    type='password'
                    name='password'
                    onChange={handleChange}
                    value={formValues.password}
                    placeholder='Enter your password'
                  />
                </div>

                <div className='flex flex-v-center' style={{ gap: '10px' }}>
                   <input type='checkbox' id='remember' style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                   <label htmlFor='remember' className='gray' style={{ fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer' }}>Keep me logged in</label>
                </div>

                <button 
                  className='button button-brand' 
                  style={{ padding: '14px', fontSize: '1rem', marginTop: '8px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(252, 213, 53, 0.15)' }}
                >
                  Log In
                </button>

                <div className='center' style={{ marginTop: '16px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                  <p className='gray' style={{ fontSize: '0.85rem' }}>
                    Don't have an account?{' '}
                    <Link to='/members/signup' style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: 700 }}>Register now</Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
          
          <div className='center gray' style={{ marginTop: '32px', fontSize: '0.75rem' }}>
             <p>Protected by PayNa Safeguard Security System.</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default SigninScreen;
