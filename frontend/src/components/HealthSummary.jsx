import React from 'react';
import { Heart, Shield, AlertCircle, CheckCircle } from 'lucide-react';

const HealthSummary = ({ petId, healthRecords }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'Scheduled':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Scheduled':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/20 h-fit">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Health Summary</h3>
          <p className="text-sm text-gray-600">Recent medical records</p>
        </div>
      </div>

      {/* Health Records */}
      <div className="space-y-4">
        {healthRecords.length > 0 ? (
          healthRecords.map((record) => (
            <div key={record.id} className="bg-white/40 rounded-xl p-4 border border-white/30">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(record.status)}
                  <span className="font-medium text-gray-800">{record.type}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                  {record.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{record.date}</p>
              <p className="text-sm text-gray-700">{record.notes}</p>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Shield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No health records yet</p>
            <p className="text-sm text-gray-400">Health records will appear here</p>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t border-white/20">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {healthRecords.filter(r => r.status === 'Completed').length}
            </div>
            <div className="text-xs text-gray-600">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {healthRecords.filter(r => r.status === 'Scheduled').length}
            </div>
            <div className="text-xs text-gray-600">Scheduled</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthSummary;