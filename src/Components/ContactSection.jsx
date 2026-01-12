import { Mail, Github, Linkedin } from 'lucide-react';
import { client } from '../sanityClient';
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const ContactSection = () => {
  const [media, setMedia] = useState();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    client.fetch(`*[_type == "media"]{
      title,
      link
    }`)
      .then((data) => setMedia(data))
      .catch(console.error);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Form',
        text: 'Please fill in all fields',
        confirmButtonColor: '#6366f1'
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: 'Please enter a valid email address',
        confirmButtonColor: '#6366f1'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await client.create({
        _type: 'touch',
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'Thank you for your message! I will get back to you soon.',
        confirmButtonColor: '#6366f1'
      });
      
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Something went wrong. Please try again later.',
        confirmButtonColor: '#6366f1'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 z-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-800">
          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 text-gray-100 transition-colors"
                placeholder="Your name"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 text-gray-100 transition-colors"
                placeholder="your@email.com"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Message</label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 text-gray-100 transition-colors"
                placeholder="Your message..."
                disabled={isSubmitting}
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
          <div className="mt-12 flex justify-center gap-6">
            <a href="mailto:hamzaelmouddane2000@gmail.com" className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Mail className="w-8 h-8" />
            </a>
            <a href={media?.[1]?.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Github className="w-8 h-8" />
            </a>
            <a href={media?.[0]?.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Linkedin className="w-8 h-8" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;