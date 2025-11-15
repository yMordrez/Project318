import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Dashboard from './components/Dashboard';
import ExerciseLibrary from './components/ExerciseLibrary';
import { Dumbbell } from 'lucide-react';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Dumbbell className="text-white w-8 h-8" />
            <h1 className="text-2xl font-bold text-white">Fitness Training Planner</h1>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                location.pathname === '/'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/exercises"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                location.pathname === '/exercises'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Exercises
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-green-500">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/exercises" element={<ExerciseLibrary />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

