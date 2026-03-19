import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './RegisterForm.module.css';

const RegisterForm = ({ onSwitchToLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    console.log('Register values:', values);
    setSubmitting(false);
  };

  const handleClearField = (fieldName, setFieldValue) => {
    setFieldValue(fieldName, '');
  };

  return (
    <div className={styles['register-page']}>
      <main className={styles['register']}>
        <div className={styles['register__container']}>
          <header className={styles['register__header']}>
            <h1 className={styles['register__title']}>SIGN UP</h1>
            <p className={styles['register__subtitle']}>
              Already have an account?{' '}
              <button 
                type="button" 
                className={styles['register__link']}
                onClick={onSwitchToLogin}
                aria-label="Go to login page"
              >
                Log In
              </button>
            </p>
          </header>

          <section className={styles['register__form-section']}>
            <Formik
              initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, setFieldValue, values }) => (
                <Form className={styles['register__form']} noValidate>
                  
                  {/* Name Field */}
                  <div className={styles['form-group']}>
                    <label htmlFor="name" className={styles['form-group__label']}>
                      Full Name
                    </label>
                    <div className={styles['form-group__input-container']}>
                      <span className={styles['form-group__icon-left']} aria-hidden="true">
                        <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </span>
                      
                      <Field
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Full Name"
                        className={`${styles['form-group__input']} ${styles['form-group__input--with-icons']} ${styles['form-group__input--with-clear']}`}
                        aria-required="true"
                      />
                      
                      <div className={styles['form-group__controls-right']}>
                        {values.name && (
                          <button
                            type="button"
                            onClick={() => handleClearField('name', setFieldValue)}
                            className={styles['form-group__clear']}
                            aria-label="Clear name field"
                          >
                            <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                    <ErrorMessage name="name" component="span" className={styles['form-group__error']} />
                  </div>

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

                  {/* Confirm Password Field */}
                  <div className={styles['form-group']}>
                    <label htmlFor="confirmPassword" className={styles['form-group__label']}>
                      Confirm Password
                    </label>
                    <div className={styles['form-group__input-container']}>
                      <span className={styles['form-group__icon-left']} aria-hidden="true">
                        <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="M9 12l2 2 4-4" />
                        </svg>
                      </span>
                      
                      <Field
                        type={showConfirmPassword ? 'text' : 'password'}
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        className={`${styles['form-group__input']} ${styles['form-group__input--with-icons']} ${styles['form-group__input--password']}`}
                        aria-required="true"
                      />
                      
                      <div className={styles['form-group__controls-right']}>
                        {values.confirmPassword && (
                          <button
                            type="button"
                            onClick={() => handleClearField('confirmPassword', setFieldValue)}
                            className={styles['form-group__clear']}
                            aria-label="Clear confirm password field"
                          >
                            <svg className={styles['icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                        )}
                        
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className={styles['form-group__toggle']}
                          aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                        >
                          {showConfirmPassword ? (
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
                    <ErrorMessage name="confirmPassword" component="span" className={styles['form-group__error']} />
                  </div>

                  {/* Terms Checkbox */}
                  <div className={styles['form-group__checkbox']}>
                    <label className={styles['checkbox']}>
                      <Field type="checkbox" name="terms" className={styles['checkbox__input']} />
                      <span className={styles['checkbox__label']}>
                        I agree to the <a href="#terms" className={styles['checkbox__link']}>Terms of Service</a> and <a href="#privacy" className={styles['checkbox__link']}>Privacy Policy</a>
                      </span>
                    </label>
                    <ErrorMessage name="terms" component="span" className={styles['form-group__error']} />
                  </div>

                  {/* Register Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${styles['btn']} ${styles['btn--primary']} ${styles['register__submit']}`}
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? 'Creating account...' : 'SIGN UP'}
                  </button>
                </Form>
              )}
            </Formik>
          </section>
        </div>
      </main>
    </div>
  );
};

export default RegisterForm;