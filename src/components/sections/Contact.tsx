import React, { useState } from 'react';
import { Mail, Linkedin } from 'lucide-react';
import { Button } from '../ui/Button';
import { useSite } from '../../lib/SiteContext';
import type { ContactFormData } from '../../types';

export function Contact() {
  const { data } = useSite();
  if (!data) return null;
  const { title, heading, highlights, email, linkedin, formspreeEndpoint } = data.contact;

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('');

  const headingParts = heading.split(/(\{[0-9]+\})/);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus('Submitting...');

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmissionStatus('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmissionStatus('Something went wrong, please try again.');
      }
    } catch (error) {
      setSubmissionStatus('Error: ' + (error as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-6 bg-white text-black">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-['Be_Vietnam'] font-semibold text-[40px] leading-[100%] tracking-[-0.09em] mb-8">
          {title}
        </h2>
        <p className="font-['Be_Vietnam'] font-normal text-[24px] md:text-[40px] leading-[120%] md:leading-[109%] mb-16">
          {headingParts.map((part, j) => {
            const match = part.match(/^\{([0-9]+)\}$/);
            if (match) {
              const idx = parseInt(match[1], 10);
              return (
                <span key={j} className="font-bold">
                  {highlights[idx] ?? ''}
                </span>
              );
            }
            return part;
          })}
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Name"
              required
              className="w-full p-4 bg-neutral-100 text-black focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
              required
              className="w-full p-4 bg-neutral-100 text-black focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Message"
            rows={6}
            required
            className="w-full p-4 bg-neutral-100 text-black focus:outline-none focus:ring-2 focus:ring-black"
          />
          <div className="flex justify-between items-center">
            <div className="flex gap-6">
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${email}`} aria-label="Send email">
                <Mail size={24} />
              </a>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              variant="primary"
              className="bg-black hover:bg-neutral-800 focus:ring-black text-white"
            >
              {isSubmitting ? 'Sending...' : 'SEND'}
            </Button>
          </div>
        </form>
        {submissionStatus && (
          <p className="mt-4 text-lg" role="status">
            {submissionStatus}
          </p>
        )}
      </div>
    </section>
  );
}
