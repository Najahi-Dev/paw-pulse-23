import React from 'react';
import { Activity, Zap, Clock, TrendingUp } from 'lucide-react';

const ActivityTracker = ({ petId, activities }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const getActivityIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'walk':
        return '🚶';
      case 'play':
        return '🎾';
      case 'training':
        return '🎯';
      case 'run':
        return '🏃';
      default:
        return '🐾';
    }
  };

  const getActivityColor = (type) => {
    switch (type.toLowerCase()) {
      case 'walk':
        return 'bg-green-100 text-green-800';
      case 'play':
        return 'bg-yellow-100 text-yellow-800';
      case 'training':
        return 'bg-blue-100 text-blue-800';
      case 'run':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalMinutes = activities.reduce((sum, activity) => sum + activity.duration, 0);
  const totalCalories = activities.reduce((sum, activity) => sum + activity.calories, 0);
  const averageDaily = activities.length > 0 ? Math.round(totalMinutes / 7) : 0;

  return (
    <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/20 h-fit">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Activity Tracker</h3>
          <p className="text-sm text-gray-600">Recent activities & stats</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white/40 rounded-xl p-3 text-center border border-white/30">
          <div className="text-lg font-bold text-orange-600">{totalMinutes}</div>
          <div className="text-xs text-gray-600">Total Minutes</div>
        </div>
        <div className="bg-white/40 rounded-xl p-3 text-center border border-white/30">
          <div className="text-lg font-bold text-red-600">{totalCalories}</div>
          <div className="text-xs text-gray-600">Calories</div>
        </div>
        <div className="bg-white/40 rounded-xl p-3 text-center border border-white/30">
          <div className="text-lg font-bold text-blue-600">{averageDaily}</div>
          <div className="text-xs text-gray-600">Daily Avg</div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Recent Activities</h4>
        {activities.length > 0 ? (
          activities.slice(0, 4).map((activity) => (
            <div key={activity.id} className="bg-white/40 rounded-xl p-4 border border-white/30">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getActivityIcon(activity.type)}</span>
                  <div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActivityColor(activity.type)}`}>
                      {activity.type}
                    </span>
                  </div>
                </div>
                <span className="text-sm text-gray-600">{formatDate(activity.date)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{activity.duration} min</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Zap className="w-4 h-4" />
                    <span>{activity.calories} cal</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No activities recorded</p>
            <p className="text-sm text-gray-400">Start tracking your pet's activities</p>
          </div>
        )}
      </div>

      {/* Weekly Goal */}
      <div className="mt-6 pt-6 border-t border-white/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">Weekly Goal</span>
          <TrendingUp className="w-4 h-4 text-green-500" />
        </div>
        <div className="bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-orange-400 to-red-500 h-3 rounded-full transition-all" 
            style={{ width: `${Math.min((totalMinutes / 210) * 100, 100)}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>{totalMinutes} / 210 minutes</span>
          <span>{Math.round((totalMinutes / 210) * 100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default ActivityTracker;