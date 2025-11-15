import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Dumbbell, Target, Repeat, Award } from 'lucide-react';
import { getExercises, addExercise } from '../api';

const ExerciseLibrary = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    muscleGroup: '',
    reps: '',
    level: 'Beginner'
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    setLoading(true);
    try {
      const response = await getExercises();
      setExercises(response.data);
    } catch (error) {
      setMessage('Error loading exercises');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.muscleGroup || !formData.reps) {
      setMessage('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await addExercise({
        name: formData.name,
        muscleGroup: formData.muscleGroup,
        reps: parseInt(formData.reps),
        level: formData.level
      });
      setMessage('Exercise added successfully!');
      setFormData({ name: '', muscleGroup: '', reps: '', level: 'Beginner' });
      setShowForm(false);
      await loadExercises();
    } catch (error) {
      setMessage('Error adding exercise');
    } finally {
      setLoading(false);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMuscleGroupColor = (muscleGroup) => {
    const colors = {
      'Arms': 'bg-purple-100 text-purple-800',
      'Legs': 'bg-blue-100 text-blue-800',
      'Chest': 'bg-pink-100 text-pink-800',
      'Core': 'bg-cyan-100 text-cyan-800',
      'Back': 'bg-orange-100 text-orange-800',
      'Full Body': 'bg-indigo-100 text-indigo-800'
    };
    return colors[muscleGroup] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Exercise Library</h1>
            <p className="text-white/80">Browse and manage your workout exercises</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Exercise</span>
          </button>
        </div>

        {/* Add Exercise Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Add New Exercise</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Exercise Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <input
                type="text"
                placeholder="Muscle Group (e.g., Arms, Legs, Chest)"
                value={formData.muscleGroup}
                onChange={(e) => setFormData({ ...formData, muscleGroup: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <input
                type="number"
                placeholder="Repetitions"
                value={formData.reps}
                onChange={(e) => setFormData({ ...formData, reps: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? 'Adding...' : 'Add Exercise'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-400 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-500 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
            {message && (
              <p className="mt-4 text-center text-yellow-300 font-semibold">{message}</p>
            )}
          </motion.div>
        )}

        {/* Exercise Grid */}
        {loading && exercises.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-white text-xl">Loading exercises...</p>
          </div>
        ) : exercises.length === 0 ? (
          <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-2xl">
            <p className="text-white text-xl">No exercises found. Add your first exercise!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-full">
                    <Dumbbell className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white">{exercise.name}</h3>
                    <p className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getMuscleGroupColor(exercise.muscleGroup)}`}>
                      {exercise.muscleGroup}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-white">
                    <Repeat className="w-4 h-4" />
                    <span className="font-semibold">{exercise.reps} reps</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-yellow-300" />
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getLevelColor(exercise.level)}`}>
                      {exercise.level}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ExerciseLibrary;

