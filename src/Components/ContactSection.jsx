import { useEffect, useRef, useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import Swal from 'sweetalert2';
import { client } from '../sanityClient';
import { EMAIL, GITHUB, LINKEDIN } from './portfolioContent';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };
const inputStyle = { background: 'oklch(15% 0.006 240)', border: '1px solid oklch(35% 0.02 240)', borderRadius: 6, padding: '12px 14px', color: 'oklch(92% 0.005 240)', fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, outline: 'none' };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const swalTheme = {
  background: 'oklch(19% 0.008 240)',
  color: 'oklch(92% 0.005 240)',
  confirmButtonColor: 'oklch(78% 0.15 195)',
};

const ContactSection = () => {
  const [visible, setVisible] = useState(false);
  const [media, setMedia] = useState(null);
  const [copyLabel, setCopyLabel] = useState('copy');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    client.fetch(`*[_type == "media"]{title,link}`)
      .then((d) => d && d.length && setMedia(d))
      .catch(() => { });
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setVisible(true));
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const githubLink = (media && media.find((m) => /github/i.test(m.title || '')) || {}).link || GITHUB;
  const linkedinLink = (media && media.find((m) => /linkedin/i.test(m.title || '')) || {}).link || LINKEDIN;

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopyLabel('copied!');
      setTimeout(() => setCopyLabel('copy'), 1600);
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  
  const submitForm = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({ icon: 'warning', title: 'Incomplete Form', text: 'Please fill in all fields', ...swalTheme });
      return;
    }
    if (!EMAIL_REGEX.test(formData.email)) {
      Swal.fire({ icon: 'error', title: 'Invalid Email', text: 'Please enter a valid email address', ...swalTheme });
      return;
    }

    setFormSubmitting(true);
    try {
      await client.create({
        _type: 'touch',
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      Swal.fire({ icon: 'success', title: 'Message Sent!', text: 'Thank you for your message! I will get back to you soon.', ...swalTheme });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Contact form submission failed:', err?.response?.body || err);
      Swal.fire({ icon: 'error', title: 'Oops...', text: 'Something went wrong. Please try again later.', ...swalTheme });
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={rootRef} className="section-shell">
      <div style={{
        width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>06 · contact</div>
        <h2 style={sectionHeadingStyle}>Get in touch</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: "'IBM Plex Mono', monospace", fontSize: 20, color: 'oklch(90% 0.01 240)' }}>
            <Mail size={18} color="oklch(78% 0.15 195)" />
            {EMAIL}
          </div>
          <button onClick={copyEmail} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: 'oklch(78% 0.15 195)', background: 'transparent', border: '1px solid oklch(78% 0.15 195 / 0.5)', borderRadius: 6, padding: '8px 14px', cursor: 'pointer' }}>{copyLabel}</button>
        </div>
        <div style={{ display: 'flex', gap: 28, fontFamily: "'IBM Plex Mono', monospace", fontSize: 15, marginBottom: 44 }}>
          <a href={githubLink} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'oklch(75% 0.01 240)', textDecoration: 'none', borderBottom: '1px solid oklch(40% 0.02 240)' }}><Github size={16} /> github</a>
          <a href={linkedinLink} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'oklch(75% 0.01 240)', textDecoration: 'none', borderBottom: '1px solid oklch(40% 0.02 240)' }}><Linkedin size={16} /> linkedin</a>
        </div>

        <div style={{ maxWidth: 520, background: 'oklch(19% 0.008 240)', border: '1px solid oklch(32% 0.02 240)', borderRadius: 10, padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: 'oklch(60% 0.015 240)', letterSpacing: '0.06em' }}>send a message</div>
          <input name="name" value={formData.name} onChange={handleInputChange} placeholder="name" style={inputStyle} />
          <input name="email" value={formData.email} onChange={handleInputChange} placeholder="your@email.com" style={inputStyle} />
          <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="message..." rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
          <button onClick={submitForm} disabled={formSubmitting} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, color: 'oklch(15% 0.006 240)', background: 'oklch(78% 0.15 195)', border: 'none', borderRadius: 6, padding: '12px 16px', cursor: 'pointer', fontWeight: 600, opacity: formSubmitting ? 0.7 : 1 }}>{formSubmitting ? 'Sending...' : 'Send message'}</button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
