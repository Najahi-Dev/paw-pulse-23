import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Shield, Calendar, Activity, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <Navbar />
      <main>
        {/* Hero Section */}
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
                  <button className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-medium text-lg hover:shadow-xl transition-all transform hover:scale-105">
                    <span>Start Your Journey</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className="inline-flex items-center justify-center space-x-2 bg-white/80 backdrop-blur-md text-purple-600 px-8 py-4 rounded-full font-medium text-lg border border-purple-200 hover:bg-purple-50 transition-all">
                    <span>Learn More</span>
                  </button>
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

        {/* Features Section */}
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
              {/* Health Tracking */}
              <div className="group bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl group-hover:animate-bounce">🩺</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                  Health Tracking
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Monitor your pet's health records, vaccinations, and medical history in one beautiful dashboard.
                </p>
              </div>

              {/* Smart Scheduling */}
              <div className="group bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl group-hover:animate-bounce">📅</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                  Smart Scheduling
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Never miss an appointment with intelligent reminders and easy vet appointment booking.
                </p>
              </div>

              {/* Activity Monitoring */}
              <div className="group bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl group-hover:animate-bounce">🎾</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                  Activity Monitoring
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Track walks, playtime, and exercise to keep your pet healthy and happy.
                </p>
              </div>

              {/* Secure & Private */}
              <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl group-hover:animate-bounce">🔒</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                  Secure & Private
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Your pet's data is protected with enterprise-grade security and privacy controls.
                </p>
              </div>

              {/* Mobile Friendly */}
              <div className="group bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl group-hover:animate-bounce">📱</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                  Mobile Friendly
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Access your pet's information anywhere, anytime with our responsive design.
                </p>
              </div>

              {/* Family Sharing */}
              <div className="group bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl group-hover:animate-bounce">👨‍👩‍👧‍👦</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                  Family Sharing
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Share pet care responsibilities with family members and trusted caregivers.
                </p>
              </div>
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
                  <button className="inline-flex items-center space-x-2 bg-white text-purple-600 px-8 py-4 rounded-full font-medium text-lg hover:shadow-xl transition-all transform hover:scale-105">
                    <span>Start Free Today</span>
                    <span className="text-2xl">🚀</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;