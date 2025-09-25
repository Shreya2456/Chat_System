import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Zap, 
  Users, 
  Shield, 
  Star, 
  ChevronDown, 
  ChevronUp,
  CheckCircle,
  Play,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LandingPage = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      company: "TechSolutions Inc.",
      role: "Customer Support Manager",
      content: "This platform revolutionized our customer support. Response times improved by 70%!",
      rating: 5,
      avatar: "SJ"
    },
    {
      id: 2,
      name: "Mike Chen",
      company: "E-Commerce Pro",
      role: "Business Owner",
      content: "The multi-number inbox feature saved our business. Now we manage all customer queries in one place.",
      rating: 5,
      avatar: "MC"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      company: "ServiceFirst",
      role: "Team Lead",
      content: "End-to-end encryption gives us peace of mind while handling sensitive customer data.",
      rating: 5,
      avatar: "ER"
    }
  ];

  const faqs = [
    {
      question: "How does the end-to-end encryption work?",
      answer: "All messages are encrypted before they leave your device and can only be decrypted by the intended recipient. Even we cannot read your conversations."
    },
    {
      question: "Can I connect multiple WhatsApp numbers?",
      answer: "Yes! You can connect unlimited WhatsApp numbers to a single shared inbox. No WhatsApp Business API required."
    },
    {
      question: "Is there a free trial available?",
      answer: "We offer a 14-day free trial with access to all features. No credit card required to get started."
    },
    {
      question: "How many team members can use the platform?",
      answer: "You can add unlimited team members. Each agent gets their own login and can manage conversations simultaneously."
    },
    {
      question: "Can I integrate with other tools?",
      answer: "Yes, we offer integrations with HubSpot, Google Sheets, Zapier, and custom webhooks for any CRM system."
    }
  ];

  const features = [
    {
      icon: <Users className="h-10 w-10" />,
      title: "Multi-Number Inbox",
      description: "Connect unlimited WhatsApp numbers to one shared inbox"
    },
    {
      icon: <Zap className="h-10 w-10" />,
      title: "Workflow Automation",
      description: "Create automated responses and smart workflows"
    },
    {
      icon: <Shield className="h-10 w-10" />,
      title: "End-to-End Encryption",
      description: "Military-grade encryption for all your messages"
    },
    {
      icon: <MessageCircle className="h-10 w-10" />,
      title: "Group Management",
      description: "Manage WhatsApp groups and broadcast lists at scale"
    }
  ];

  const EncryptionAnimation = () => {
    const [step, setStep] = useState(0);
    
    useEffect(() => {
      const timer = setInterval(() => {
        setStep((prev) => (prev + 1) % 3);
      }, 2000);
      return () => clearInterval(timer);
    }, []);

    return (
      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-8 border border-green-800/30">
        <div className="flex items-center justify-center space-x-4 mb-6">
          <div className={`p-4 rounded-lg ${step === 0 ? 'bg-green-500 text-white' : 'bg-gray-700'}`}>
            <MessageCircle className="h-7 w-7" />
          </div>
          <div className="flex-1 h-2 bg-gray-700 relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-green-500"
              initial={{ width: 0 }}
              animate={{ width: step >= 1 ? '50%' : step >= 2 ? '100%' : '0%' }}
              transition={{ duration: 1 }}
            />
          </div>
          <div className={`p-4 rounded-lg ${step === 2 ? 'bg-green-500 text-white' : 'bg-gray-700'}`}>
            <Shield className="h-7 w-7" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-3 text-white">End-to-End Encryption</h3>
          <p className="text-gray-300 text-lg">
            {step === 0 && "Message sent securely from your device"}
            {step === 1 && "Encrypted in transit through our servers"}
            {step === 2 && "Securely delivered to recipient"}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      {/* Navigation */}
      <nav className="px-8 py-5 flex justify-between items-center bg-gray-900/80 backdrop-blur-sm border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <MessageCircle className="h-10 w-10 text-green-500" />
          <span className="text-3xl font-bold text-white">WhatsAppHub</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/login" className="text-gray-300 hover:text-green-400 transition-colors text-lg">Login</Link>
          <Link to="/signup" className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors text-lg font-medium">
            Sign Up for Free
          </Link>
          <button className="border border-green-500 text-green-500 px-8 py-3 rounded-lg hover:bg-green-500/10 transition-colors text-lg font-medium">
            Book a Demo
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      {/* <section className="max-w-7xl mx-auto px-8 py-24 text-center ">
        <motion.h1 
          className="text-6xl md:text-7xl font-bold text-white mb-8 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Manage WhatsApp Groups, Chats and Numbers at scale
        </motion.h1>
        <motion.p 
          className="text-2xl text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Connect multiple numbers, create tasks & tickets, integrate with your systems, 
          and automate your workflows on WhatsApp
        </motion.p>
        <motion.div 
          className="flex flex-col sm:flex-row justify-center space-y-5 sm:space-y-0 sm:space-x-6 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link to="/signup" className="bg-green-600 text-white px-10 py-5 rounded-lg hover:bg-green-700 transition-colors text-xl font-medium">
            Sign Up for Free
          </Link>
          <button className="border border-green-500 text-green-500 px-10 py-5 rounded-lg hover:bg-green-500/10 transition-colors text-xl font-medium flex items-center justify-center">
            <Play className="h-6 w-6 mr-3" />
            Book a Demo
          </button>
        </motion.div>
        
        <motion.p 
          className="text-gray-400 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Connect any WhatsApp Number. No WhatsApp Business API Required.
        </motion.p>
      </section> */}
      <section className="min-h-screen flex items-center justify-center px-8 pt-16 pb-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            className="text-6xl md:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Manage WhatsApp Groups, Chats<br />and Numbers at scale
          </motion.h1>
          <motion.p 
            className="text-2xl text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Connect multiple numbers, create tasks & tickets, integrate with your systems, 
            and automate your workflows on WhatsApp
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row justify-center space-y-5 sm:space-y-0 sm:space-x-6 mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/signup" className="bg-green-600 text-white px-10 py-5 rounded-lg hover:bg-green-700 transition-colors text-xl font-medium">
              Sign Up for Free
            </Link>
            <button className="border border-green-500 text-green-500 px-10 py-5 rounded-lg hover:bg-green-500/10 transition-colors text-xl font-medium flex items-center justify-center">
              <Play className="h-6 w-6 mr-3" />
              Book a Demo
            </button>
          </motion.div>
          
          <motion.p 
            className="text-gray-400 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Connect any WhatsApp Number. No WhatsApp Business API Required.
          </motion.p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-10 rounded-xl shadow-lg border border-gray-700 hover:border-green-500/30 hover:shadow-green-500/10 transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="text-green-500 mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{feature.title}</h3>
              <p className="text-gray-300 text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Encryption Section */}
      <section className="max-w-5xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">Military-Grade Security</h2>
          <p className="text-2xl text-gray-300">Your conversations are protected with end-to-end encryption</p>
        </div>
        <EncryptionAnimation />
      </section>

      {/* Testimonials */}
      <section className="bg-gray-800 py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">What Our Customers Say</h2>
            <p className="text-2xl text-gray-300">Join thousands of businesses trusting us with their WhatsApp communications</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-green-500/30 transition-all"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 font-semibold text-xl mr-6 border border-green-500/30">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-white">{testimonial.name}</h4>
                    <p className="text-lg text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 text-lg italic mb-4">"{testimonial.content}"</p>
                <p className="text-gray-500 text-lg">{testimonial.company}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-900 py-24">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <p className="text-2xl text-gray-300">Everything you need to know about WhatsAppHub</p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 hover:border-green-500/30 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <button
                  className="w-full px-8 py-6 text-left flex justify-between items-center"
                  onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                >
                  <span className="font-semibold text-xl text-white">{faq.question}</span>
                  {activeFAQ === index ? (
                    <ChevronUp className="h-7 w-7 text-green-500" />
                  ) : (
                    <ChevronDown className="h-7 w-7 text-green-500" />
                  )}
                </button>
                <AnimatePresence>
                  {activeFAQ === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-6">
                        <p className="text-gray-300 text-lg">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 py-24">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Start your free trial today!</h2>
          <p className="text-2xl text-green-100 mb-10">No credit card required. Get started in 2 minutes.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-5 sm:space-y-0 sm:space-x-6">
            <Link to="/signup" className="bg-white text-green-600 px-10 py-5 rounded-lg hover:bg-gray-100 transition-colors text-xl font-medium">
              Sign Up for Free
            </Link>
            <button className="border border-white text-white px-10 py-5 rounded-lg hover:bg-white/10 transition-colors text-xl font-medium">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="h-8 w-8 text-green-500" />
                <span className="text-2xl font-bold">WhatsAppHub</span>
              </div>
              <p className="text-gray-400 text-lg">Supercharge your WhatsApp with a powerful CRM, workflow automation and integrations</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-xl mb-6 text-white">Features</h3>
              <ul className="space-y-3 text-gray-400 text-lg">
                <li>Shared Inbox for Multiple WhatsApp Numbers</li>
                <li>Shared WhatsApp Inbox for Multiple Agents</li>
                <li>Manage WhatsApp Groups</li>
                <li>Create Tasks and Tickets on WhatsApp</li>
                <li>Flag Important Messages with AI</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-xl mb-6 text-white">Integrations</h3>
              <ul className="space-y-3 text-gray-400 text-lg">
                <li>Integrate WhatsApp with HubSpot</li>
                <li>Integrate WhatsApp with Google Sheets</li>
                <li>Integrate WhatsApp with Zapier</li>
                <li>Custom WhatsApp API & Webhooks</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-xl mb-6 text-white">Company</h3>
              <ul className="space-y-3 text-gray-400 text-lg">
                <li>Request a Demo</li>
                <li>Blog</li>
                <li>Security</li>
                <li>Privacy</li>
                <li>Cookies</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-lg">
            <p>&copy; 2024 WhatsAppHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;