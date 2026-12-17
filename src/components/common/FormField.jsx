import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import './FormComponents.css';

/**
 * Reusable FormField Component
 * 
 * Demonstrates:
 * - Reusable controlled input component
 * - Accessibility (aria-invalid, aria-describedby, associated labels)
 * - Validation states: Normal, Touched + Error, Touched + Valid
 */
export default function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  error = '',
  touched = false,
  helperText = '',
  disabled = false,
  autoComplete = 'off',
  min,
  max,
  className = ''
}) {
  const hasError = touched && Boolean(error);
  const isValid = touched && !error && value && value.length > 0;
  const inputId = id || `field-${name}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className={`form-field-group ${hasError ? 'has-error' : ''} ${isValid ? 'is-valid' : ''} ${className}`}>
      {label && (
        <label htmlFor={inputId} className="form-field-label">
          {label}
          {required && <span className="required-asterisk" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="form-input-wrapper">
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          min={min}
          max={max}
          className="form-field-input"
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
        />

        {hasError && (
          <span className="field-status-icon error-icon" aria-hidden="true">
            <AlertCircle size={16} />
          </span>
        )}
        {isValid && (
          <span className="field-status-icon valid-icon" aria-hidden="true">
            <CheckCircle2 size={16} />
          </span>
        )}
      </div>

      {hasError && (
        <p id={errorId} className="form-field-error" role="alert">
          {error}
        </p>
      )}

      {!hasError && helperText && (
        <p id={helperId} className="form-field-helper">
          {helperText}
        </p>
      )}
    </div>
  );
}
