import { useState } from 'react';

const RECIPIENT_EMAIL = 'akashakash411107@gmail.com';
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/5cdf3369e392ba8a3340059f514ce6f8';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'fallback', text: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage || sending) return;

    setSending(true);
    setStatus(null);

    const payload = new FormData();
    payload.append('_subject', 'Akash Trading Portfolio - Someone contacted you!!');
    payload.append('_replyto', trimmedEmail);
    payload.append('_template', 'table');
    payload.append('_captcha', 'false');
    payload.append('From', 'Akash Trading Portfolio - Someone contacted you!!');
    payload.append('Note', 'This is for enquiry from your trading portfolio');
    payload.append('Name', trimmedName);
    payload.append('Sender Email', trimmedEmail);
    payload.append('Message', trimmedMessage);

    let timeoutId;
    try {
      const request = fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
        keepalive: true,
      }).then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Submission failed');
        }
        return data;
      });

      const quickConfirm = new Promise((resolve) => {
        timeoutId = setTimeout(() => resolve({ quick: true }), 2000);
      });

      await Promise.race([request, quickConfirm]);

      setStatus({
        type: 'success',
        text: 'Message sent successfully! Akash will get back to you soon.',
      });
    } catch {
      const subject = encodeURIComponent('Akash Trading Portfolio - Someone contacted you!!');
      const body = encodeURIComponent(
        `This is for enquiry from your trading portfolio -\n\nName: ${trimmedName}\nSender Email: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
      );
      window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'fallback',
        text: `Opening your mail app to send the enquiry to ${RECIPIENT_EMAIL}.`,
      });
    } finally {
      clearTimeout(timeoutId);
      setSending(false);
      setName('');
      setEmail('');
      setMessage('');
      formEl.reset();
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            Direct Inquiry
          </span>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Connect for prop desk collaborations, account insights, or trading discussions.
          </p>
        </div>

        <div className="card-3d contact-box reveal">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="trader-contact-name" className="form-label">
                Name
              </label>
              <input
                id="trader-contact-name"
                type="text"
                className="form-input"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (status) setStatus(null);
                }}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="trader-contact-email" className="form-label">
                Mail Address
              </label>
              <input
                id="trader-contact-email"
                type="email"
                className="form-input"
                placeholder="Enter your mail address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status) setStatus(null);
                }}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="trader-contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="trader-contact-message"
                className="form-input form-textarea"
                placeholder="Write your message or enquiry..."
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status) setStatus(null);
                }}
                required
              />
            </div>

            <button type="submit" className="btn-primary-orange contact-submit-btn" disabled={sending}>
              {sending ? 'Sending...' : 'Contact Me'}
            </button>

            {status && (
              <div className="contact-feedback" role="status">
                {status.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
