import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Shield } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-200/50 rounded-full blur-xl"></div>
        <div className="absolute top-20 right-20 w-32 h-32 bg-purple-200/50 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-1/4 w-24 h-24 bg-blue-200/50 rounded-full blur-xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-purple-600 fill-purple-600" />
              <span className="text-purple-700 font-medium text-sm">Trusted by 10,000+ Pet Owners</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Pet's Health,
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent block">
                Simplified & Cheerful
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl">
              Track health records, schedule appointments, and monitor activities 
              with PetCarePro - the most joyful way to care for your furry friends.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link 
                to="/dashboard"
                className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-medium text-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/dashboard"
                className="inline-flex items-center justify-center space-x-2 bg-white/80 backdrop-blur-md text-purple-600 px-8 py-4 rounded-full font-medium text-lg border border-purple-200 hover:bg-purple-50 transition-all"
              >
                <span>View Dashboard</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>Veterinarian Approved</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span>Pet Parent Loved</span>
              </div>
            </div>
          </div>

          {/* Visual Content */}
          <div className="relative">
            {/* Main Hero Image Placeholder */}
            <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 lg:p-12">
              {/* Pet Icons */}
              <div className="grid grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl mb-2 mx-auto">
                    🐕
                  </div>
                  <p className="text-sm font-medium text-gray-700">Dogs</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl mb-2 mx-auto">
                    🐱
                  </div>
                  <p className="text-sm font-medium text-gray-700">Cats</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-2 mx-auto">
                    🐰
                  </div>
                  <p className="text-sm font-medium text-gray-700">Rabbits</p>
                </div>
              </div>

              {/* Mock Dashboard Preview */}
              <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/30">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-700">Today's Schedule</span>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-sm">🩺</div>
                    <span className="text-sm text-gray-600">Checkup at 2:00 PM</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-sm">💊</div>
                    <span className="text-sm text-gray-600">Medication reminder</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center text-sm">🎾</div>
                    <span className="text-sm text-gray-600">Play time scheduled</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center text-2xl animate-bounce">
              ⭐
            </div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center text-2xl animate-pulse">
              ❤️
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;