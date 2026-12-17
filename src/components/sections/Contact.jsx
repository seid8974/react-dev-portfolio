import { Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';

const Contact = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ type: 'error', message: 'Please fill in all fields' });
            return;
        }

        const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        if (!emailRegex.test(formData.email)) {
            setStatus({ type: 'error', message: 'Please enter a valid email' });
            return;
        }

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus({ type: 'error', message: 'The contact form is not configured yet. Please email me directly.' });
            return;
        }

        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    service_id: serviceId,
                    template_id: templateId,
                    user_id: publicKey,
                    template_params: {
                        name: formData.name.trim(),
                        email: formData.email.trim(),
                        message: formData.message.trim(),
                    },
                }),
            });

            if (!response.ok) throw new Error('EmailJS request failed');

            setFormData({ name: '', email: '', message: '' });
            navigate('/thank-you');
        } catch {
            setStatus({ type: 'error', message: 'Your message could not be sent. Please try again or email me directly.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const socialIcons = {
        github: FaGithub,
        linkedin: FaLinkedin,
        telegram: FaTelegram
    };

    return (
        <section id="contact" className="relative py-20 bg-black overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-3xl opacity-30 rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 blur-3xl opacity-30 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 blur-3xl opacity-30 rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn delay={0}>
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8">
                            <MessageSquare className='w-4 h-4 text-primary' />
                            <span className="text-sm text-primary font-medium tracking-wider uppercase">Get In Touch</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
                            Let's Work Together
                        </h2>
                        <p className="text-lg text-white/60 max-w-xl mx-auto">
                            Have a project in mind? Let's discuss how we can bring your ideas to life.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-12">
                    <FadeIn delay={100}>
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">Name</label>
                                    <input
                                        type="text"
                                        id='name'
                                        name='name'
                                        value={formData.name}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300'
                                        placeholder='Your Name'
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">Email</label>
                                    <input
                                        type="email"
                                        id='email'
                                        name='email'
                                        value={formData.email}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300'
                                        placeholder='Your Email'
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">Message</label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none'
                                        placeholder='Tell Me About Your Project...'
                                    />
                                </div>

                                <button
                                    type='submit'
                                    disabled={isSubmitting}
                                    className='w-full px-6 py-3 bg-gradient-to-r from-primary/10 to-primary rounded-xl text-white hover:shadow-2xl hover:shadow-primary/30 flex items-center justify-center gap-2 group transition-all duration-300'
                                >
                                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                                    <Send className='w-5 h-5 group-hover:translate-x-1 transition-transform duration-300' />
                                </button>

                                {status.message && (
                                    <div className={`p-4 rounded-xl ${status.type === 'success'
                                        ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                                        : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}>
                                        {status.message}
                                    </div>
                                )}
                            </form>
                        </div>
                    </FadeIn>

                    <FadeIn delay={200}>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl font-semibold text-white mb-4">Let's Connect</h3>
                                <p className="text-white/60 leading-relaxed">
                                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-xl">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-white/60 mb-1">Email</p>
                                            <a
                                                href={`mailto:${PERSONAL_INFO.email}`}
                                                className='font-medium text-white hover:text-[#ABFF80] transition-colors'
                                            >
                                                {PERSONAL_INFO.email}
                                            </a>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none" />
                                </div>

                                <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-xl">
                                            <MapPin className='w-6 h-6 text-primary' />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-white/60 mb-1">Location</p>
                                            <p className="font-medium text-white">{PERSONAL_INFO.location}</p>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none" />
                                </div>

                                <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-xl">
                                            <Phone className='w-6 h-6 text-primary' />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-white/60 mb-1">Phone</p>
                                            <a
                                                href={`tel:${PERSONAL_INFO.phone}`}
                                                className='font-medium text-white hover:text-[#ABFF80] transition-colors'
                                            >
                                                {PERSONAL_INFO.phone}
                                            </a>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none" />
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-white/60 mb-4">Connect With Me</p>
                                <div className="flex gap-4">
                                    {SOCIAL_LINKS.slice(0, 3).map((social) => {
                                        const Icon = socialIcons[social.id];
                                        return Icon ? (
                                            <a
                                                key={social.id}
                                                href={social.url}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className='p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 hover:scale-110 transition-all duration-300 group'
                                                aria-label={social.label}
                                            >
                                                <Icon className='w-6 h-6 text-white/60 group-hover:text-primary transition-colors' />
                                            </a>
                                        ) : null;
                                    })}
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    )
}

export default Contact
