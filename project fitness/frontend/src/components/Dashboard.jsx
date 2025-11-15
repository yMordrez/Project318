import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Dumbbell, CheckCircle, Sparkles } from 'lucide-react';
import { getTodayExercise, completeExercise, getUserStatus } from '../api';

const Dashboard = () => {
  const [todayExercise, setTodayExercise] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('Alex');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadUserStatus();
  }, []);

  const loadUserStatus = async () => {
    try {
      const response = await getUserStatus();
      const usersList = response.data;
      setUsers(usersList);
      const user = usersList.find(u => u.username === selectedUser) || { username: selectedUser, currentLevel: 'Beginner', completedExercises: 0 };
      setCurrentUser(user);
    } catch (error) {
      console.error('Error loading user status:', error);
    }
  };

  const handleGetExercise = async () => {
    setLoading(true);
    try {
      const response = await getTodayExercise();
      setTodayExercise(response.data);
      setMessage('');
    } catch (error) {
      setMessage('Error fetching exercise');
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async () => {
    if (!todayExercise) {
      setMessage('Please get an exercise first!');
      return;
    }
    setLoading(true);
    try {
      const response = await completeExercise(selectedUser);
      setCurrentUser(response.data);
      setMessage(`Great job! You're now at ${response.data.currentLevel} level with ${response.data.completedExercises} completed exercises!`);
      await loadUserStatus();
    } catch (error) {
      setMessage('Error completing exercise');
    } finally {
      setLoading(false);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-green-500';
      case 'Intermediate': return 'text-yellow-500';
      case 'Advanced': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getProgressPercentage = () => {
    if (!currentUser) return 0;
    return (currentUser.completedExercises / 5) * 100;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* User Selection */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 shadow-xl">
          <label className="block text-white font-semibold mb-2">Select User:</label>
          <select
            value={selectedUser}
            onChange={(e) => {
              setSelectedUser(e.target.value);
              const user = users.find(u => u.username === e.target.value) || { username: e.target.value, currentLevel: 'Beginner', completedExercises: 0 };
              setCurrentUser(user);
            }}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            {users.map(user => (
              <option key={user.username} value={user.username}>{user.username}</option>
            ))}
            <option value="Alex">Alex (New)</option>
          </select>
        </div>

        {/* User Stats */}
        {currentUser && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-6 shadow-xl"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-white/20 p-4 rounded-full">
                <Trophy className="w-8 h-8 text-yellow-300" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{currentUser.username}</h2>
                <p className={`text-lg font-semibold ${getLevelColor(currentUser.currentLevel)}`}>
                  {currentUser.currentLevel}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-white mb-2">
                  <span className="font-medium">Progress to Next Level</span>
                  <span>{currentUser.completedExercises}/5</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgressPercentage()}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 text-white">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Completed Exercises: {currentUser.completedExercises}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Today's Exercise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-6 shadow-xl"
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Today's Exercise</h2>
            <p className="text-white/80">Get your daily workout challenge</p>
          </div>

          {todayExercise ? (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white rounded-xl p-6 shadow-lg mb-4"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-full">
                  <Dumbbell className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800">{todayExercise.name}</h3>
                  <p className="text-gray-600">{todayExercise.muscleGroup}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Reps</p>
                  <p className="text-2xl font-bold text-blue-600">{todayExercise.reps}</p>
                </div>
                <div className="bg-cyan-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Level</p>
                  <p className="text-2xl font-bold text-cyan-600">{todayExercise.level}</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-8">
              <p className="text-white/60">No exercise yet. Click below to get one!</p>
            </div>
          )}

          <div className="space-y-4">
            <button
              onClick={handleGetExercise}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              <span>{loading ? 'Loading...' : '💪 Get Today\'s Exercise'}</span>
            </button>

            <button
              onClick={handleComplete}
              disabled={!todayExercise || loading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-4 px-6 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <CheckCircle className="w-5 h-5" />
              <span>✅ Mark as Complete</span>
            </button>
          </div>

          {message && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-4 text-yellow-300 font-semibold"
            >
              {message}
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;

