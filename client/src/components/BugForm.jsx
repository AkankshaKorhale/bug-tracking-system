import { useState } from 'react';
import { STATUSES, PRIORITIES, SEVERITIES, CATEGORIES, DEVELOPERS } from '../services/constants.js';
import { toInputDate } from '../services/format.js';

const emptyForm = () => ({
  title: '',
  description: '',
  stepsToReproduce: '',
  expectedResult: '',
  actualResult: '',
  priority: 'Medium',
  severity: 'Major',
  category: 'UI',
  status: 'Open',
  reportedBy: '',
  assignedTo: '',
  dateReported: toInputDate(),
});

const fromBug = (bug) => ({
  ...emptyForm(),
  ...bug,
  assignedTo: bug.assignedTo === 'Unassigned' ? '' : bug.assignedTo,
  dateReported: toInputDate(bug.dateReported),
});

// Mirrors the server-side rules so users get instant feedback
function validate(v) {
  const errors = {};
  const need = (field, label, min, max) => {
    const text = v[field].trim();
    if (!text) errors[field] = `${label} is required`;
    else if (text.length < min) errors[field] = `${label} must be at least ${min} characters`;
    else if (text.length > max) errors[field] = `${label} cannot exceed ${max} characters`;
  };
  need('title', 'Title', 5, 150);
  need('description', 'Description', 10, 5000);
  need('stepsToReproduce', 'Steps to reproduce', 5, 5000);
  need('expectedResult', 'Expected result', 3, 2000);
  need('actualResult', 'Actual result', 3, 2000);
  need('reportedBy', 'Reported by', 2, 80);
  if (v.assignedTo.trim().length > 80) errors.assignedTo = 'Assigned developer cannot exceed 80 characters';
  if (!v.dateReported) errors.dateReported = 'Date reported is required';
  else if (new Date(v.dateReported) > new Date()) errors.dateReported = 'Date reported cannot be in the future';
  return errors;
}

function Field({ label, error, children, full }) {
  return (
    <label className={`field ${full ? 'field-full' : ''} ${error ? 'has-error' : ''}`}>
      <span className="field-label">{label}</span>
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

export default function BugForm({ initial, isEdit = false, onSubmit, onCancel, submitLabel = 'Submit' }) {
  const [values, setValues] = useState(() => (initial ? fromBug(initial) : emptyForm()));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFormError('Please fix the highlighted fields.');
      return;
    }

    const payload = {
      title: values.title,
      description: values.description,
      stepsToReproduce: values.stepsToReproduce,
      expectedResult: values.expectedResult,
      actualResult: values.actualResult,
      priority: values.priority,
      severity: values.severity,
      category: values.category,
      reportedBy: values.reportedBy,
      assignedTo: values.assignedTo,
      dateReported: values.dateReported,
    };
    if (isEdit) payload.status = values.status;

    setSubmitting(true);
    setFormError('');
    try {
      await onSubmit(payload);
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const select = (name, options) => (
    <select name={name} value={values[name]} onChange={handleChange}>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );

  return (
    <form className="bug-form" onSubmit={handleSubmit} noValidate>
      {formError && (
        <div className="alert alert-error" role="alert">
          {formError}
        </div>
      )}

      <div className="form-grid">
        <Field label="Bug title" error={errors.title} full>
          <input name="title" value={values.title} onChange={handleChange} maxLength={150} placeholder="Short summary of the problem" />
        </Field>

        <Field label="Detailed description" error={errors.description} full>
          <textarea name="description" rows={4} value={values.description} onChange={handleChange} placeholder="What is going wrong?" />
        </Field>

        <Field label="Steps to reproduce" error={errors.stepsToReproduce} full>
          <textarea
            name="stepsToReproduce"
            rows={4}
            value={values.stepsToReproduce}
            onChange={handleChange}
            placeholder={'1. Open the login page\n2. Enter valid credentials\n3. Click "Sign in"'}
          />
        </Field>

        <Field label="Expected result" error={errors.expectedResult}>
          <textarea name="expectedResult" rows={3} value={values.expectedResult} onChange={handleChange} placeholder="What should happen?" />
        </Field>

        <Field label="Actual result" error={errors.actualResult}>
          <textarea name="actualResult" rows={3} value={values.actualResult} onChange={handleChange} placeholder="What happens instead?" />
        </Field>

        <Field label="Priority" error={errors.priority}>
          {select('priority', PRIORITIES)}
        </Field>
        <Field label="Severity" error={errors.severity}>
          {select('severity', SEVERITIES)}
        </Field>
        <Field label="Category" error={errors.category}>
          {select('category', CATEGORIES)}
        </Field>
        {isEdit && (
          <Field label="Status" error={errors.status}>
            {select('status', STATUSES)}
          </Field>
        )}

        <Field label="Reported by" error={errors.reportedBy}>
          <input name="reportedBy" value={values.reportedBy} onChange={handleChange} placeholder="Your name" />
        </Field>
        <Field label="Assigned developer (optional)" error={errors.assignedTo}>
          <input name="assignedTo" list="developer-list" value={values.assignedTo} onChange={handleChange} placeholder="Unassigned" />
          <datalist id="developer-list">
            {DEVELOPERS.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </Field>
        <Field label="Date reported" error={errors.dateReported}>
          <input type="date" name="dateReported" value={values.dateReported} max={toInputDate()} onChange={handleChange} />
        </Field>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
