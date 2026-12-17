import React, { useState, useEffect } from 'react';
import { X, CalendarPlus, Edit3 } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import FormField from './common/FormField';
import SelectField from './common/SelectField';
import TextareaField from './common/TextareaField';
import './ActivityFormModal.css';

const EMPTY_FORM = {
  title: '',
  category: 'education',
  date: '2026-11-25',
  time: '10:00 AM - 12:30 PM IST',
  mode: 'In-Person',
  location: '',
  facilitator: '',
  capacity: '30',
  description: ''
};

/**
 * ActivityFormModal
 * Syllabus Concepts Demonstrated:
 * - Full CRUD Workflow (Create & Update modal form)
 * - Reusable controlled form components (FormField, SelectField, TextareaField)
 * - Validation strategies with field-level error messages
 * - Conditional rendering for Create vs Edit mode
 */
export default function ActivityFormModal({
  isOpen,
  onClose,
  onSubmitActivity,
  editingActivity = null
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditMode = Boolean(editingActivity);

  useEffect(() => {
    if (isOpen) {
      if (editingActivity) {
        setFormData({
          title: editingActivity.title || '',
          category: editingActivity.category || 'education',
          date: editingActivity.date || '2026-11-25',
          time: editingActivity.time || '10:00 AM - 12:30 PM IST',
          mode: editingActivity.mode || 'In-Person',
          location: editingActivity.location || '',
          facilitator: editingActivity.facilitator || '',
          capacity: String(editingActivity.capacity || 30),
          description: editingActivity.description || ''
        });
      } else {
        setFormData(EMPTY_FORM);
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, editingActivity]);

  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const validate = (data = formData) => {
    const errs = {};
    if (!data.title.trim() || data.title.trim().length < 4) {
      errs.title = 'Activity title must be at least 4 characters';
    }
    if (!data.date) errs.date = 'Please pick a valid date';
    if (!data.time.trim()) errs.time = 'Time slot is required';
    if (!data.location.trim()) errs.location = 'Location or meeting link is required';
    if (!data.description.trim() || data.description.trim().length < 15) {
      errs.description = 'Description must be at least 15 characters';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formData, [name]: value };
    setFormData(next);
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setTouched({
      title: true,
      date: true,
      time: true,
      location: true,
      description: true
    });
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    onSubmitActivity({
      title: formData.title.trim(),
      category: formData.category,
      date: formData.date,
      time: formData.time.trim(),
      mode: formData.mode,
      location: formData.location.trim(),
      facilitator: formData.facilitator.trim() || 'Community Volunteer Lead',
      capacity: Number(formData.capacity) || 30,
      registeredCount: editingActivity?.registeredCount || 1,
      description: formData.description.trim(),
      agenda: editingActivity?.agenda || [
        'Welcome & volunteer briefing',
        'Core community activity session',
        'Wrap-up & participant feedback'
      ]
    });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-form-modal-title"
    >
      <div className="modal-content activity-form-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close activity form modal"
        >
          <X size={20} />
        </button>

        <div className="activity-form-header">
          <span className="badge-pill badge-orange">
            {isEditMode ? <Edit3 size={13} /> : <CalendarPlus size={13} />}
            {isEditMode ? 'CRUD Update' : 'CRUD Create'}
          </span>
          <h2 id="activity-form-modal-title">
            {isEditMode ? 'Edit Community Activity' : 'Host a Community Activity'}
          </h2>
          <p>
            {isEditMode
              ? 'Update the details of your custom activity. Changes save immediately to localStorage.'
              : 'Propose a local reading circle, book drive, or volunteer meetup on the Udaan calendar.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="activity-crud-form" noValidate>
          <FormField
            id="act-title"
            name="title"
            label="Activity Title"
            placeholder="e.g., Weekend Storybook Reading Circle"
            required
            value={formData.title}
            onChange={handleChange}
            onBlur={() => handleBlur('title')}
            error={errors.title}
            touched={touched.title}
          />

          <div className="activity-form-row-2">
            <SelectField
              id="act-category"
              name="category"
              label="Category"
              required
              value={formData.category}
              onChange={handleChange}
              options={[
                { value: 'education', label: 'Education & Mentorship' },
                { value: 'health', label: 'Health & Nutrition Camps' },
                { value: 'art', label: 'Creative Arts & Theatre' },
                { value: 'volunteer', label: 'Volunteer Meetups' },
                { value: 'drive', label: 'Community Donation Drives' }
              ]}
            />

            <SelectField
              id="act-mode"
              name="mode"
              label="Mode"
              required
              value={formData.mode}
              onChange={handleChange}
              options={[
                { value: 'In-Person', label: 'In-Person' },
                { value: 'Online (Zoom)', label: 'Online (Zoom)' },
                { value: 'Hybrid', label: 'Hybrid' }
              ]}
            />
          </div>

          <div className="activity-form-row-2">
            <FormField
              id="act-date"
              name="date"
              type="date"
              label="Date"
              required
              value={formData.date}
              onChange={handleChange}
              onBlur={() => handleBlur('date')}
              error={errors.date}
              touched={touched.date}
            />

            <FormField
              id="act-time"
              name="time"
              label="Time Slot"
              placeholder="10:00 AM - 12:30 PM IST"
              required
              value={formData.time}
              onChange={handleChange}
              onBlur={() => handleBlur('time')}
              error={errors.time}
              touched={touched.time}
            />
          </div>

          <div className="activity-form-row-2">
            <FormField
              id="act-location"
              name="location"
              label="Venue / Hub"
              placeholder="e.g., Sector 14 Community Park, Gurugram"
              required
              value={formData.location}
              onChange={handleChange}
              onBlur={() => handleBlur('location')}
              error={errors.location}
              touched={touched.location}
            />

            <FormField
              id="act-facilitator"
              name="facilitator"
              label="Lead Facilitator"
              placeholder="e.g., Priya Sharma"
              value={formData.facilitator}
              onChange={handleChange}
            />
          </div>

          <TextareaField
            id="act-description"
            name="description"
            label="Activity Description"
            placeholder="Describe the objective, target age group, and what volunteers will do..."
            required
            rows={3}
            maxLength={350}
            value={formData.description}
            onChange={handleChange}
            onBlur={() => handleBlur('description')}
            error={errors.description}
            touched={touched.description}
          />

          <div className="activity-form-actions">
            <button type="button" className="btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEditMode ? 'Save Changes' : 'Publish Activity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
