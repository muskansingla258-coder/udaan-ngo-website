import React from 'react';
import { AlertCircle } from 'lucide-react';
import './FormComponents.css';

/**
 * Reusable TextareaField Component
 * 
 * Demonstrates:
 * - Controlled multiline input
 * - Live character counter
 * - Validation states and accessibility
 */
export default function TextareaField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  error = '',
  touched = false,
  helperText = '',
  rows = 4,
  maxLength,
  disabled = false,
  className = ''
}) {
  const hasError = touched && Boolean(error);
  const textareaId = id || `textarea-${name}`;
  const errorId = `${textareaId}-error`;
  const helperId = `${textareaId}-helper`;

  return (
    <div className={`form-field-group textarea-field-group ${hasError ? 'has-error' : ''} ${className}`}>
      <div className="label-counter-row">
        {label && (
          <label htmlFor={textareaId} className="form-field-label">
            {label}
            {required && <span className="required-asterisk" aria-hidden="true">*</span>}
          </label>
        )}
        {maxLength && (
          <span className="char-counter">
            {value ? value.length : 0} / {maxLength}
          </span>
        )}
      </div>

      <div className="form-textarea-wrapper">
        <textarea
          id={textareaId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          rows={rows}
          maxLength={maxLength}
          disabled={disabled}
          className="form-field-textarea"
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
        />
        {hasError && (
          <span className="field-status-icon error-icon" aria-hidden="true">
            <AlertCircle size={16} />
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
