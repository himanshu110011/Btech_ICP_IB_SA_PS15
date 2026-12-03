import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Button, Container, Field, Input, PageHero, Select, Textarea } from '@/components/ui';
import { PageTransition } from '@/components/motion';
import { apiRequest } from '@/lib/api';

const INITIAL_VALUES = {
  name: '',
  email: '',
  company: '',
  budget: '',
  service: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.message.trim()) errors.message = 'Please tell us a little about your project.';
  return errors;
}

export function ContactPage() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const submitting = useRef(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFeedback(null);
  };

  const submitEnquiry = async (event) => {
    event.preventDefault();
    if (submitting.current) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    setFeedback(null);
    if (Object.keys(validationErrors).length > 0) return;

    submitting.current = true;
    setIsSubmitting(true);

    try {
      await apiRequest('/enquiries', { method: 'POST', body: values });
      setValues(INITIAL_VALUES);
      setErrors({});
      setFeedback({ type: 'success', message: 'Thanks for reaching out. Your enquiry has been received.' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Your enquiry could not be submitted. Please try again.' });
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Tell us what"
        highlight="you’re building."
        description="Share a little about your idea, your team, or the challenge in front of you. We’ll take it from there."
      />

      <section className="py-12 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">Start a conversation</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-smoke sm:text-4xl">A good project starts with a hello.</h2>
            <p className="text-sm leading-relaxed text-ash sm:text-base">
              Tell us what you have in mind and we’ll follow up using the email address you provide.
              No automated emails or third-party mailing service are used by this form.
            </p>
            <div className="rounded-sm border border-smoke/10 bg-surface p-5">
              <p className="text-sm font-medium text-stone-light">Helpful context</p>
              <p className="mt-2 text-sm leading-relaxed text-ash">
                A project goal, a rough timeline, or the kind of support you need is a great place to start.
              </p>
            </div>
          </div>

          <form onSubmit={submitEnquiry} noValidate className="space-y-5 rounded-md border border-smoke/10 bg-surface p-5 sm:p-8">
            <fieldset disabled={isSubmitting} className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" required error={errors.name}>
                {(fieldProps) => (
                  <Input {...fieldProps} name="name" autoComplete="name" value={values.name} onChange={updateField} maxLength={100} />
                )}
              </Field>
              <Field label="Email" required error={errors.email}>
                {(fieldProps) => (
                  <Input {...fieldProps} name="email" type="email" autoComplete="email" value={values.email} onChange={updateField} maxLength={254} />
                )}
              </Field>
              <Field label="Company">
                {(fieldProps) => (
                  <Input {...fieldProps} name="company" autoComplete="organization" value={values.company} onChange={updateField} maxLength={200} />
                )}
              </Field>
              <Field label="Budget">
                {(fieldProps) => (
                  <Select {...fieldProps} name="budget" value={values.budget} onChange={updateField}>
                    <option value="">Choose a range (optional)</option>
                    <option value="Under ₹25,000">Under ₹25,000</option>
                    <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                    <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                    <option value="Above ₹1,00,000">Above ₹1,00,000</option>
                    <option value="Not sure">Not sure yet</option>
                  </Select>
                )}
              </Field>
              <Field label="Service" className="sm:col-span-2">
                {(fieldProps) => (
                  <Select {...fieldProps} name="service" value={values.service} onChange={updateField}>
                    <option value="">Choose a service (optional)</option>
                    <option value="Web design and development">Web design and development</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="CRM solutions">CRM solutions</option>
                    <option value="Branding">Branding</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Something else">Something else</option>
                  </Select>
                )}
              </Field>
              <Field label="Project details" required error={errors.message} className="sm:col-span-2">
                {(fieldProps) => (
                  <Textarea
                    {...fieldProps}
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={updateField}
                    placeholder="What are you hoping to make or improve?"
                    maxLength={5000}
                  />
                )}
              </Field>
            </fieldset>

            {feedback?.type === 'success' && (
              <p role="status" className="flex items-start gap-2 rounded-sm border border-status-success/25 bg-status-success/10 p-3 text-sm text-status-success">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {feedback.message}
              </p>
            )}
            {feedback?.type === 'error' && (
              <p role="alert" className="rounded-sm border border-status-danger/25 bg-status-danger/10 p-3 text-sm text-status-danger">
                {feedback.message}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              className="w-full sm:w-auto"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              Send enquiry
            </Button>
            <p className="text-xs text-stone-muted">Your details are stored privately so we can respond to your enquiry.</p>
          </form>
        </Container>
      </section>
    </PageTransition>
  );
}

export default ContactPage;
