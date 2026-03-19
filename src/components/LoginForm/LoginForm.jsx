import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './LoginForm.module.css';

const LoginForm = ({ onSwitchToRegister, onSwitchToForgot }) => {
  const [showPassword, setShowPassword] = useState(false);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .required('Password is required'),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    console.log('Login values:', values);
    setSubmitting(false);
  };

  const handleClearField = (fieldName, setFieldValue) => {
    setFieldValue(fieldName, '');
  };

  return (
    <div className={styles['login-page']}>
      <main className={styles['login']}>
        <div className={styles['login__container']}>
          <header className={styles['login__header']}>
            <h1 className={styles['login__title']}>LOGIN</h1>
            <p className={styles['login__subtitle']}>
              New to Workiz?{' '}
              <button 
                type="button" 
                className={styles['login__link']}
                onClick={onSwitchToRegister}
                aria-label="Go to sign up page"
              >
                Sign Up
              </button>
            </p>
          </header>

          <div className={styles['login__content']}>
            <section className={styles['login__form-section']}>
              <Formik
                initialValues={{ email: '', password: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, setFieldValue, values }) => (
                  <Form className={styles['login__form']} noValidate>
                    
                    {/* Email Field */}
                    <div className={styles['form-group']}>
                      <label htmlFor="email" className={styles['form-group__label']}>
                        Email Address
                      </label>
                      <div className={styles['form-group__input-container']}>
                        <span className={styles['form-group__icon-left']} aria-hidden="true">
                          <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                        </span>
                        
                        <Field
                          type="email"
                          id="email"
                          name="email"
                          placeholder="Email Address"
                          className={`${styles['form-group__input']} ${styles['form-group__input--with-icons']} ${styles['form-group__input--with-clear']}`}
                          aria-required="true"
                        />
                        
                        <div className={styles['form-group__controls-right']}>
                          {values.email && (
                            <button
                              type="button"
                              onClick={() => handleClearField('email', setFieldValue)}
                              className={styles['form-group__clear']}
                              aria-label="Clear email field"
                            >
                              <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                      <ErrorMessage name="email" component="span" className={styles['form-group__error']} />
                    </div>

                    {/* Password Field */}
                    <div className={styles['form-group']}>
                      <label htmlFor="password" className={styles['form-group__label']}>
                        Password
                      </label>
                      <div className={styles['form-group__input-container']}>
                        <span className={styles['form-group__icon-left']} aria-hidden="true">
                          <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        </span>
                        
                        <Field
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          name="password"
                          placeholder="Password"
                          className={`${styles['form-group__input']} ${styles['form-group__input--with-icons']} ${styles['form-group__input--password']}`}
                          aria-required="true"
                        />
                        
                        <div className={styles['form-group__controls-right']}>
                          {values.password && (
                            <button
                              type="button"
                              onClick={() => handleClearField('password', setFieldValue)}
                              className={styles['form-group__clear']}
                              aria-label="Clear password field"
                            >
                              <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            </button>
                          )}
                          
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className={styles['form-group__toggle']}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                          >
                            {showPassword ? (
                              <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                <line x1="1" y1="1" x2="23" y2="23" />
                              </svg>
                            ) : (
                              <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                      <ErrorMessage name="password" component="span" className={styles['form-group__error']} />
                    </div>

                    {/* Forgot Password */}
                    <div className={styles['form-group__actions']}>
                      <button 
                        type="button" 
                        className={styles['form-group__link']}
                        onClick={onSwitchToForgot}
                        aria-label="Reset password"
                      >
                        Forgot password?
                      </button>
                    </div>

                    {/* Login Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`${styles['btn']} ${styles['btn--primary']} ${styles['login__submit']}`}
                      aria-busy={isSubmitting}
                    >
                      {isSubmitting ? 'Logging in...' : 'LOGIN'}
                    </button>
                  </Form>
                )}
              </Formik>
            </section>

            {/* Divider */}
            <div className={styles['login__divider']} aria-hidden="true">
              <span className={styles['login__divider-text']}>OR</span>
            </div>

            {/* Social Login */}
            <section className={styles['login__social-section']} aria-label="Social login options">
              <button 
                type="button" 
                className={`${styles['btn']} ${styles['btn--google']} ${styles['login__social-btn']}`}
                aria-label="Continue with Google"
              >
                <svg className={styles['btn__icon']} viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue With Google
              </button>

              <button 
                type="button" 
                className={`${styles['btn']} ${styles['btn--apple']} ${styles['login__social-btn']}`}
                aria-label="Sign in with Apple"
              >
                <svg className={styles['btn__icon']} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                Sign in with Apple
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginForm;