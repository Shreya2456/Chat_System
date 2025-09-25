import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Shield, CheckCircle } from 'lucide-react';

const EncryptionAnimation = () => {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { icon: MessageCircle, text: "Message Sent", color: "blue" },
    { icon: Shield, text: "Encrypted in Transit", color: "green" },
    { icon: CheckCircle, text: "Securely Delivered", color: "purple" },
    { icon: Shield, text: "End-to-End Protected", color: "green" }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        {steps.map((stepItem, index) => {
          const IconComponent = stepItem.icon;
          return (
            <div key={index} className="flex flex-col items-center">
              <div className={`p-3 rounded-lg ${
                step >= index ? `bg-${stepItem.color}-500 text-white` : 'bg-gray-200'
              }`}>
                <IconComponent className="h-6 w-6" />
              </div>
              <span className={`text-sm mt-2 ${
                step >= index ? `text-${stepItem.color}-600 font-semibold` : 'text-gray-400'
              }`}>
                {stepItem.text}
              </span>
            </div>
          );
        })}
      </div>
      <div className="relative h-2 bg-gray-200 rounded-full">
        <motion.div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: step === 0 ? '25%' : step === 1 ? '50%' : step === 2 ? '75%' : '100%' }}
          transition={{ duration: 1 }}
        />
      </div>
    </div>
  );
};

export default EncryptionAnimation;