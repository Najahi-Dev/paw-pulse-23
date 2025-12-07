import React, { useState, useEffect } from 'react';
import HealthSummary from '../components/HealthSummary';
import AppointmentSchedule from '../components/AppointmentSchedule';
import ActivityTracker from '../components/ActivityTracker';
import PetProfile from '../components/PetProfile';
import { Heart, Calendar, Activity, User } from 'lucide-react';

const UserDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    pets: [],
    healthRecords: [],
    appointments: [],
    activities: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedPet, setSelectedPet] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // TODO: Connect to backend API when ready
      // const response = await fetch('http://localhost:8000/api/userDashboard');
      // const data = await response.json();
      // setDashboardData(data);
      
      // Mock data for demonstration
      const mockData = {
        pets: [
          { id: 1, name: 'Buddy', species: 'Dog', breed: 'Golden Retriever', age: 3, avatar: '🐕', color: 'bg-orange-100' },
          { id: 2, name: 'Whiskers', species: 'Cat', breed: 'Persian', age: 2, avatar: '🐱', color: 'bg-purple-100' },
          { id: 3, name: 'Charlie', species: 'Dog', breed: 'Beagle', age: 5, avatar: '🐶', color: 'bg-blue-100' }
        ],
        healthRecords: [
          { id: 1, petId: 1, type: 'Vaccination', date: '2024-01-15', status: 'Completed', notes: 'Annual vaccinations up to date' },
          { id: 2, petId: 2, type: 'Checkup', date: '2024-01-10', status: 'Completed', notes: 'Healthy weight, good condition' },
          { id: 3, petId: 1, type: 'Dental Cleaning', date: '2024-02-01', status: 'Scheduled', notes: 'Preventive dental care' }
        ],
        appointments: [
          { id: 1, petId: 1, date: '2024-02-15', time: '10:00 AM', type: 'Routine Checkup', vet: 'Dr. Smith' },
          { id: 2, petId: 2, date: '2024-02-18', time: '2:30 PM', type: 'Vaccination', vet: 'Dr. Johnson' },
          { id: 3, petId: 3, date: '2024-02-20', time: '11:15 AM', type: 'Follow-up', vet: 'Dr. Brown' }
        ],
        activities: [
          { id: 1, petId: 1, type: 'Walk', duration: 45, date: '2024-01-30', calories: 120 },
          { id: 2, petId: 2, type: 'Play', duration: 30, date: '2024-01-30', calories: 80 },
          { id: 3, petId: 1, type: 'Training', duration: 25, date: '2024-01-29', calories: 60 }
        ]
      };
      
      setDashboardData(mockData);
      setSelectedPet(mockData.pets[0]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your pet dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Pet Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome back!</span>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pet Selection */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Select Your Pet</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dashboardData.pets.map((pet) => (
              <PetProfile
                key={pet.id}
                pet={pet}
                isSelected={selectedPet?.id === pet.id}
                onClick={() => setSelectedPet(pet)}
              />
            ))}
          </div>
        </div>

        {selectedPet && (
          <>
            {/* Selected Pet Info */}
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{selectedPet.avatar}</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedPet.name}</h2>
                  <p className="text-gray-600">{selectedPet.breed} • {selectedPet.age} years old</p>
                </div>
              </div>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {/* Health Summary */}
              <div className="xl:col-span-1">
                <HealthSummary 
                  petId={selectedPet.id}
                  healthRecords={dashboardData.healthRecords.filter(record => record.petId === selectedPet.id)}
                />
              </div>

              {/* Appointment Schedule */}
              <div className="xl:col-span-1">
                <AppointmentSchedule 
                  petId={selectedPet.id}
                  appointments={dashboardData.appointments.filter(apt => apt.petId === selectedPet.id)}
                />
              </div>

              {/* Activity Tracker */}
              <div className="xl:col-span-1">
                <ActivityTracker 
                  petId={selectedPet.id}
                  activities={dashboardData.activities.filter(activity => activity.petId === selectedPet.id)}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;