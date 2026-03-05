'use client';

import { Github, Mail, Linkedin, Phone, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link
    const mailtoLink = `mailto:yamlak93@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'yamlak93@gmail.com',
      href: 'mailto:yamlak93@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+251 921 771 273',
      href: 'tel:+251921771273',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Yeamlak Firew',
      href: 'https://www.linkedin.com/in/yeamlak-firew',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@yamlak93',
      href: 'https://github.com/yamlak93',
    },
  ];

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="text-accent">Touch</span>
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            I'm always open to new opportunities, collaborations, and interesting projects. 
            Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-8">Contact Information</h3>

            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                target={info.href.startsWith('mailto:') || info.href.startsWith('tel:') ? undefined : '_blank'}
                rel={info.href.startsWith('mailto:') || info.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                className="group flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/30 transition-colors"
              >
                <div className="mt-1 p-3 rounded-lg bg-secondary text-accent group-hover:text-primary-foreground group-hover:bg-accent transition-all">
                  <info.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-foreground/70 font-medium">{info.label}</p>
                  <p className="text-foreground font-semibold group-hover:text-accent transition-colors">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="p-8 rounded-xl border border-border bg-background">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-accent focus:outline-none transition-colors text-foreground placeholder-foreground/40"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-accent focus:outline-none transition-colors text-foreground placeholder-foreground/40"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-accent focus:outline-none transition-colors text-foreground placeholder-foreground/40"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-accent focus:outline-none transition-colors text-foreground placeholder-foreground/40 resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-accent text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 active:scale-95"
                >
                  {submitted ? 'Opening Email Client...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="text-center pt-12 border-t border-border">
          <p className="text-foreground/70 mb-6">Connect with me on social platforms</p>
          <div className="flex justify-center gap-4">
            {contactInfo.filter((info) => info.icon !== Mail && info.icon !== Phone).map((info, index) => (
              <a
                key={index}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-accent text-primary-foreground hover:shadow-md hover:shadow-accent/30 transition-all duration-300 active:scale-95"
                aria-label={info.label}
              >
                <info.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
