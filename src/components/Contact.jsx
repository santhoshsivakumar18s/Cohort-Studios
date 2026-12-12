import { useEffect, useRef, useState } from 'react';
import {
  CONTACT_DETAILS,
  CONTACT_CHECKLIST,
  SERVICES,
  TIMELINE_OPTIONS,
} from '../data/siteContent';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  service: SERVICES[0].enquiryOption,
  timeline: TIMELINE_OPTIONS[0],
  details: '',
};

function validateField(field, value) {
  const trimmed = value.trim();
  if (field === 'name' && !trimmed) {
    return 'Please enter your name.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
  }
  if (field === 'details' && !trimmed) {
    return 'Please tell us a little about your project.';
  }
  return '';
}

export function Contact({ selectedService }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
    if (submittedMessage) {
      setSubmittedMessage('');
    }
  };

  const handleBlur = (field) => (event) => {
    const err = validateField(field, event.target.value);
    if (err) {
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      details: validateField('details', values.details),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.details) {
        detailsRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setSubmittedMessage(
      `Thanks, ${values.name.trim()}. We’ve received your ${values.service.toLowerCase()} enquiry and will reply within 24 hours.`
    );
    setValues((prev) => ({
      ...INITIAL_VALUES,
      service: prev.service,
    }));
  };

  return (
    <section className="section-lime contact" id="contact">
      <div className="container contact__grid">
        <div>
          <p className="eyebrow contact__eyebrow"> Start here</p>
          <h2 className="contact__heading">Tell us what you want to build.</h2>
          <p className="contact__intro">
            Fill in the form and we’ll reply with next steps, an honest view on
            whether we can help, and a written scope and price.
          </p>

          <ul className="contact__checklist">
            {CONTACT_CHECKLIST.map((item) => (
              <li key={item} className="contact__check-item">
                <span aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <hr className="contact__divider" />

          <p className="contact__direct-label">Prefer to talk?</p>
          <p className="contact__direct-links">
            {CONTACT_DETAILS.map((item, index) => (
              <span key={item.label}>
                {index > 0 && ' · '}
                <a href={item.href}>
                  {item.label}: {item.value}
                </a>
              </span>
            ))}
          </p>
        </div>

        <div className="enquiry-card">
          <h3 className="enquiry-card__title" id="enquiry-heading">
            Project enquiry
          </h3>

          <form
            className="enquiry-form"
            aria-labelledby="enquiry-heading"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-field">
              <label className="form-field__label" htmlFor="enquiry-name">
                Your name
              </label>
              <input
                ref={nameRef}
                className="form-field__control"
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={values.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'enquiry-name-err' : undefined}
                required
              />
              {errors.name && (
                <span className="form-field__error" id="enquiry-name-err">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label className="form-field__label" htmlFor="enquiry-email">
                Email
              </label>
              <input
                ref={emailRef}
                className="form-field__control"
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@company.com"
                value={values.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'enquiry-email-err' : undefined
                }
                required
              />
              {errors.email && (
                <span className="form-field__error" id="enquiry-email-err">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label className="form-field__label" htmlFor="enquiry-phone">
                Phone / WhatsApp
              </label>
              <input
                className="form-field__control"
                id="enquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91"
                value={values.phone}
                onChange={handleChange('phone')}
              />
            </div>

            <div className="form-field">
              <label className="form-field__label" htmlFor="enquiry-service">
                What do you need?
              </label>
              <div className="form-field__select-wrap">
                <select
                  className="form-field__control form-field__select"
                  id="enquiry-service"
                  name="service"
                  value={values.service}
                  onChange={handleChange('service')}
                >
                  {SERVICES.map((service) => (
                    <option
                      key={service.number}
                      value={service.enquiryOption}
                    >
                      {service.enquiryOption}
                    </option>
                  ))}
                </select>
                <svg
                  className="form-field__chevron"
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="form-field">
              <label className="form-field__label" htmlFor="enquiry-timeline">
                When do you want to start?
              </label>
              <div className="form-field__select-wrap">
                <select
                  className="form-field__control form-field__select"
                  id="enquiry-timeline"
                  name="timeline"
                  value={values.timeline}
                  onChange={handleChange('timeline')}
                >
                  {TIMELINE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <svg
                  className="form-field__chevron"
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="form-field">
              <label className="form-field__label" htmlFor="enquiry-details">
                Tell us about your project
              </label>
              <textarea
                ref={detailsRef}
                className="form-field__control form-field__textarea"
                id="enquiry-details"
                name="details"
                rows={4}
                placeholder="What’s the business, and what isn’t working today?"
                value={values.details}
                onChange={handleChange('details')}
                onBlur={handleBlur('details')}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={
                  errors.details ? 'enquiry-details-err' : undefined
                }
                required
              />
              {errors.details && (
                <span className="form-field__error" id="enquiry-details-err">
                  {errors.details}
                </span>
              )}
            </div>

            <div className="enquiry-form__submit-wrap">
              <button
                type="submit"
                className="btn btn--lime btn--full"
              >
                Send my enquiry →
              </button>
            </div>

            <p className="enquiry-form__footnote">
              We’ll only use your details to reply to this enquiry.
            </p>

            {submittedMessage && (
              <div className="enquiry-form__status" role="status">
                {submittedMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
