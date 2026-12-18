import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { ShieldCheck, LogIn, Sparkles, Lock } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsSignedIn, signInVolunteer } from '../store/volunteerSlice';
import { isValidEmail } from '../utils/formHelpers';
import Breadcrumbs from '../components/Breadcrumbs';
import FormField from '../components/common/FormField';
import SelectField from '../components/common/SelectField';
import './VolunteerLogin.css';

/**
 * VolunteerLogin Page
 * Syllabus Concepts Demonstrated:
 * - Protected Route redirect target with `useLocation().state.from`
 * - Controlled form validation + Redux Toolkit authentication state
 */
export default function VolunteerLogin({ showToast }) {
  useDocumentTitle('Volunteer Portal Sign In');
  const navigate = useNavigate();
  const location = useLocation();
  const isVolunteerSignedIn = useSelector(selectIsSignedIn);
  const dispatch = useDispatch();

  const redirectTo = location.state?.from || '/volunteer-portal';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Community Mentor'
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  if (isVolunteerSignedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  const validate = (data = formData) => {
    const errs = {};
    if (!data.name.trim()) errs.name = 'Full name is required';
    if (!data.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!isValidEmail(data.email)) {
      errs.email = 'Enter a valid email address';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setTouched({ name: true, email: true });
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    dispatch(signInVolunteer(formData));
    if (showToast) showToast(`Welcome back, ${formData.name}!`, 'success');
    navigate(redirectTo, { replace: true });
  };

  const handleDemoSignIn = () => {
    dispatch(signInVolunteer({
      name: 'Jasmeen Kaur',
      email: 'jasmeen.volunteer@udaanfoundation.org',
      role: 'Youth Chapter Lead'
    }));
    if (showToast) showToast('Signed in with demo volunteer pass!', 'success');
    navigate(redirectTo, { replace: true });
  };

  return (
    <main className="volunteer-login-page">
      <Breadcrumbs items={[{ label: 'Volunteer Sign In' }]} />

      <section className="section-padding">
        <div className="container">
          <div className="volunteer-login-card">
            <div className="vl-header">
              <span className="badge-pill badge-orange">
                <Lock size={13} /> Protected Route Gate
              </span>
              <h1>Volunteer Portal Access</h1>
              <p>
                Sign in to access the protected <strong>Volunteer Portal</strong> (nested routes for your profile overview, saved Open Library books, and event RSVPs).
              </p>
              {location.state?.from && (
                <div className="vl-redirect-notice">
                  <ShieldCheck size={16} />
                  <span>Redirected from <code>{location.state.from}</code>. Please sign in to continue.</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <FormField
                id="vl-name"
                name="name"
                label="Volunteer Name"
                placeholder="e.g., Aarav Mehta"
                required
                value={formData.name}
                onChange={handleChange}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, name: true }));
                  setErrors(validate());
                }}
                error={errors.name}
                touched={touched.name}
              />

              <FormField
                id="vl-email"
                name="email"
                type="email"
                label="Volunteer Email"
                placeholder="volunteer@example.com"
                required
                value={formData.email}
                onChange={handleChange}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, email: true }));
                  setErrors(validate());
                }}
                error={errors.email}
                touched={touched.email}
              />

              <SelectField
                id="vl-role"
                name="role"
                label="Chapter Role"
                value={formData.role}
                onChange={handleChange}
                options={[
                  { value: 'Community Mentor', label: 'Community Mentor' },
                  { value: 'Youth Chapter Lead', label: 'Youth Chapter Lead' },
                  { value: 'Health Camp Volunteer', label: 'Health Camp Volunteer' },
                  { value: 'Curriculum Tutor', label: 'Curriculum Tutor' }
                ]}
              />

              <button type="submit" className="btn-primary vl-submit-btn">
                <LogIn size={18} /> Sign In to Volunteer Portal
              </button>
            </form>

            <div className="vl-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              className="btn-outline vl-demo-btn"
              onClick={handleDemoSignIn}
            >
              <Sparkles size={16} /> One-Click Demo Volunteer Pass
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
