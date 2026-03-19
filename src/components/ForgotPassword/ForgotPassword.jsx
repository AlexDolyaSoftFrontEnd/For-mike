import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './ForgotPassword.module.css';

const ForgotPassword = ({ onSwitchToLogin }) => {
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Reset password request:', values);
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
    }, 1000);
  };

  const handleClearField = (fieldName, setFieldValue) => {
    setFieldValue(fieldName, '');
  };

  return (
    <div className={styles['forgot-page']}>
      <main className={styles['forgot']}>
        <div className={styles['forgot__container']}>
          <header className={styles['forgot__header']}>
            <div className={styles['forgot__icon-wrapper']} aria-hidden="true">
              <svg className={styles['forgot__icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h1 className={styles['forgot__title']}>Forgot Password?</h1>
            <p className={styles['forgot__subtitle']}>
              No worries! Enter your email address and we'll send you a link to reset your password.
            </p>
          </header>

          <section className={styles['forgot__form-section']}>
            <Formik
              initialValues={{ email: '' }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, setFieldValue, values }) => (
                <Form className={styles['forgot__form']} noValidate>
                  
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

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${styles['btn']} ${styles['btn--primary']} ${styles['forgot__submit']}`}
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                  </button>

                  {/* Back to Login */}
                  <div className={styles['forgot__back']}>
                    <button 
                      type="button" 
                      className={styles['forgot__link']}
                      onClick={onSwitchToLogin}
                      aria-label="Back to login page"
                    >
                      <svg className={styles['forgot__back-icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                      </svg>
                      Back to Login
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </section>

          {/* Info Message */}
          <div className={styles['forgot__info']} role="alert">
            <svg className={styles['forgot__info-icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <p>Check your email for the password reset link. It may take a few minutes to arrive.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;