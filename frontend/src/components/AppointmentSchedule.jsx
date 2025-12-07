import React from 'react';
import { Calendar, Clock, User, Plus } from 'lucide-react';

const AppointmentSchedule = ({ petId, appointments }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getAppointmentTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'routine checkup':
        return 'bg-blue-100 text-blue-800';
      case 'vaccination':
        return 'bg-purple-100 text-purple-800';
      case 'follow-up':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const isUpcoming = (dateString) => {
    const appointmentDate = new Date(dateString);
    const today = new Date();
    return appointmentDate >= today;
  };

  const upcomingAppointments = appointments.filter(apt => isUpcoming(apt.date));
  const pastAppointments = appointments.filter(apt => !isUpcoming(apt.date));

  return (
    <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/20 h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Appointments</h3>
            <p className="text-sm text-gray-600">Upcoming & recent visits</p>
          </div>
        </div>
        <button className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center hover:shadow-lg transition-all">
          <Plus className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Upcoming</h4>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAppointmentTypeColor(appointment.type)}`}>
                    {appointment.type}
                  </span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-800">{formatDate(appointment.date)}</div>
                    <div className="text-xs text-gray-600 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {appointment.time}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <User className="w-4 h-4" />
                  <span>{appointment.vet}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Recent</h4>
          <div className="space-y-3">
            {pastAppointments.slice(0, 2).map((appointment) => (
              <div key={appointment.id} className="bg-white/40 rounded-xl p-4 border border-white/30 opacity-75">
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAppointmentTypeColor(appointment.type)}`}>
                    {appointment.type}
                  </span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-600">{formatDate(appointment.date)}</div>
                    <div className="text-xs text-gray-500">{appointment.time}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{appointment.vet}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {appointments.length === 0 && (
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No appointments scheduled</p>
          <p className="text-sm text-gray-400">Book your first appointment</p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t border-white/20">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {upcomingAppointments.length}
            </div>
            <div className="text-xs text-gray-600">Upcoming</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {pastAppointments.length}
            </div>
            <div className="text-xs text-gray-600">Completed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentSchedule;