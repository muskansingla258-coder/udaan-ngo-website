import React from 'react';
import { ChevronDown, AlertCircle } from 'lucide-react';
import './FormComponents.css';

/**
 * Reusable SelectField Component
 * 
 * Demonstrates:
 * - Controlled select dropdown
 * - Accessibility (labels, aria-invalid)
 * - Validation states
 */
export default function SelectField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  options = [],
  required = false,
  error = '',
  touched = false,
  helperText = '',
  placeholder = 'Select an option',
  disabled = false,
  className = ''
}) {
  const hasError = touched && Boolean(error);
  const selectId = id || `select-${name}`;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;

  return (
    <div className={`form-field-group select-field-group ${hasError ? 'has-error' : ''} ${className}`}>
      {label && (
        <label htmlFor={selectId} className="form-field-label">
          {label}
          {required && <span className="required-asterisk" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="form-select-wrapper">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          className="form-field-select"
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="select-arrow-icon" aria-hidden="true">
          <ChevronDown size={16} />
        </span>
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
