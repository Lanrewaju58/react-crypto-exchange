import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';

// components
import MainLayout from '../../layouts/MainLayout';
import FormInput from '../../components/Forms/FormInput';

interface IFormProps {
  email: string;
  name: string;
  password: string;
  agree: boolean;
}

const SignupScreen: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [formValues, setFormValues] = useState<IFormProps>({
    email: '',
    name: '',
    password: '',
    agree: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value, type, checked } = e.target;
    setFormValues({ ...formValues, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!formValues.agree) return alert("Please agree to terms.");
    login(formValues.name || 'Trader');
    navigate('/');
  };

  return (
    <MainLayout>
      <div className='flex flex-center full-height' style={{ background: 'var(--bg-primary)', padding: '40px 20px' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div className='box glass' style={{ padding: '32px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <div className='flex flex-column' style={{ marginBottom: '32px' }}>
              <Link to='/' style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--accent-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#000', fontWeight: 900, fontSize: '1.2rem' }}>P</span>
                </div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, letterSpacing: '-0.04em', color: 'var(--text-primary)' }}>PayNa</h1>
              </Link>
              
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>Register</h2>
              <p className='gray' style={{ fontSize: '0.85rem', marginTop: '8px', fontWeight: 500 }}>
                Join the world's most advanced trading ecosystem.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit}>
              <div className='flex flex-column' style={{ gap: '20px' }}>
                <div className='flex flex-column' style={{ gap: '8px' }}>
                  <label className='gray' style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Full Name</label>
                  <FormInput
                    type='text'
                    name='name'
                    onChange={handleChange}
                    value={formValues.name}
                    placeholder='John Doe'
                  />
                </div>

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
                  <label className='gray' style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Trading Password</label>
                  <FormInput
                    type='password'
                    name='password'
                    onChange={handleChange}
                    value={formValues.password}
                    placeholder='Create a secure password'
                  />
                </div>

                <div className='flex' style={{ gap: '10px', alignItems: 'flex-start' }}>
                   <input 
                     type='checkbox' 
                     name='agree' 
                     id='agree' 
                     checked={formValues.agree} 
                     onChange={handleChange}
                     style={{ width: '18px', height: '18px', cursor: 'pointer', marginTop: '2px' }} 
                   />
                   <label htmlFor='agree' className='gray' style={{ fontSize: '0.75rem', fontWeight: 500, cursor: 'pointer', lineHeight: '1.4' }}>
                     I agree to the <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>User Agreement</span> and <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Privacy Policy</span>.
                   </label>
                </div>

                <button 
                  className='button button-brand' 
                  style={{ padding: '14px', fontSize: '1rem', marginTop: '12px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(252, 213, 53, 0.15)' }}
                >
                  Create Trading Account
                </button>

                <div className='center' style={{ marginTop: '16px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                  <p className='gray' style={{ fontSize: '0.85rem' }}>
                    Already a trader?{' '}
                    <Link to='/login' style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: 700 }}>Log In</Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default SignupScreen;
