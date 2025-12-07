import React from 'react';
import { Heart, Calendar, Activity, Shield, Smartphone, Users } from 'lucide-react';

const FeatureCards = () => {
  const features = [
    {
      icon: Heart,
      title: 'Health Tracking',
      description: 'Monitor your pet\'s health records, vaccinations, and medical history in one beautiful dashboard.',
      color: 'from-red-400 to-pink-500',
      bgColor: 'from-red-50 to-pink-50',
      emoji: '🩺'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Never miss an appointment with intelligent reminders and easy vet appointment booking.',
      color: 'from-purple-400 to-blue-500',
      bgColor: 'from-purple-50 to-blue-50',
      emoji: '📅'
    },
    {
      icon: Activity,
      title: 'Activity Monitoring',
      description: 'Track walks, playtime, and exercise to keep your pet healthy and happy.',
      color: 'from-green-400 to-blue-500',
      bgColor: 'from-green-50 to-blue-50',
      emoji: '🎾'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your pet\'s data is protected with enterprise-grade security and privacy controls.',
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50',
      emoji: '🔒'
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      description: 'Access your pet\'s information anywhere, anytime with our responsive design.',
      color: 'from-indigo-400 to-purple-500',
      bgColor: 'from-indigo-50 to-purple-50',
      emoji: '📱'
    },
    {
      icon: Users,
      title: 'Family Sharing',
      description: 'Share pet care responsibilities with family members and trusted caregivers.',
      color: 'from-orange-400 to-red-500',
      bgColor: 'from-orange-50 to-red-50',
      emoji: '👨‍👩‍👧‍👦'
    }
  ];

  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">🐾</span>
            <span className="text-purple-700 font-medium text-sm">Why Choose PetCarePro</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for
            <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent block">
              Happy, Healthy Pets
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines powerful features with delightful design 
            to make pet care enjoyable and stress-free.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="group">
                <div className={`bg-gradient-to-br ${feature.bgColor} rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}>
                  {/* Icon */}
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl group-hover:animate-bounce">{feature.emoji}</span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Effect */}
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center text-purple-600 font-medium text-sm">
                      <span>Learn more</span>
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-4 left-4 text-4xl">🐕</div>
              <div className="absolute top-8 right-8 text-3xl">🐱</div>
              <div className="absolute bottom-4 left-8 text-3xl">🐰</div>
              <div className="absolute bottom-8 right-4 text-4xl">🐾</div>
            </div>
            
            <div className="relative">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Ready to Transform Your Pet Care Experience?
              </h3>
              <p className="text-lg mb-8 opacity-90">
                Join thousands of happy pet parents who trust PetCarePro with their furry family members.
              </p>
              <a 
                href="/dashboard"
                className="inline-flex items-center space-x-2 bg-white text-purple-600 px-8 py-4 rounded-full font-medium text-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <span>Start Free Today</span>
                <span className="text-2xl">🚀</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;