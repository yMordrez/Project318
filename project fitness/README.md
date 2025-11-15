# 🏋️‍♂️ Fitness Training Planner

A full-stack web application for planning daily workouts, tracking progress, and leveling up as users complete exercises.

## 🚀 Features

- **Daily Exercise Suggestions**: Get a random exercise for today
- **Progress Tracking**: Monitor completed exercises and level up automatically
- **Exercise Library**: Browse all available exercises and add new ones
- **Level System**: Automatically progress from Beginner → Intermediate → Advanced
- **Modern UI**: Beautiful gradient design with animations powered by Framer Motion

## 🏗️ Tech Stack

### Backend
- **Spring Boot 3.5.7**
- **Java 17**
- **Maven**
- In-memory data storage (List-based)

### Frontend
- **React 18** with Vite
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Axios** for API requests
- **React Router** for navigation
- **Lucide React** for icons

## 📁 Project Structure

```
fitness-training-planner/
├── src/
│   └── main/
│       ├── java/com/fitnesstrainingplanner/
│       │   ├── model/
│       │   │   ├── Exercise.java
│       │   │   └── UserProgress.java
│       │   ├── controller/
│       │   │   └── FitnessController.java
│       │   └── FitnessTrainingPlannerApplication.java
│       └── resources/
│           └── application.properties
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   └── ExerciseLibrary.jsx
│   │   ├── api/
│   │   │   └── index.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── pom.xml
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- **Java 17** or higher
- **Node.js 18+** and npm
- **Maven** (included via Maven Wrapper)

### Backend Setup

1. Navigate to the project root:
```bash
cd "E:\demo fit"
```

2. Run the Spring Boot application:
```bash
# Windows
mvnw.cmd spring-boot:run

# Or use Maven directly
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🎯 API Endpoints

### GET /exercises
Returns all available exercises.

**Response:**
```json
[
  {
    "name": "Push-ups",
    "muscleGroup": "Chest",
    "reps": 15,
    "level": "Beginner"
  }
]
```

### POST /exercises/add
Add a new exercise.

**Parameters:**
- `name` - Exercise name
- `muscleGroup` - Target muscle group
- `reps` - Number of repetitions
- `level` - Beginner/Intermediate/Advanced

### GET /exercises/today
Returns a random exercise for today's workout.

**Response:**
```json
{
  "name": "Push-ups",
  "muscleGroup": "Chest",
  "reps": 15,
  "level": "Beginner"
}
```

### POST /user/complete
Mark an exercise as complete for a user.

**Parameters:**
- `username` - The username

**Response:**
```json
{
  "username": "Alex",
  "currentLevel": "Intermediate",
  "completedExercises": 3
}
```

### GET /user/status
Get status of all users.

**Response:**
```json
[
  {
    "username": "Alex",
    "currentLevel": "Intermediate",
    "completedExercises": 3
  }
]
```

## 🎮 How to Use

1. **Start the Backend**: Run `mvnw.cmd spring-boot:run` in the project root
2. **Start the Frontend**: Run `npm run dev` in the `frontend` directory
3. **Open Browser**: Navigate to `http://localhost:3000`
4. **Dashboard**:
   - Select or create a username
   - Click "💪 Get Today's Exercise" to get your daily workout
   - Complete the exercise and click "✅ Mark as Complete"
   - Watch your progress bar fill up!
5. **Exercise Library**:
   - Browse all available exercises
   - Add new exercises with the "Add Exercise" button
   - Filter and view details

## 🎨 Features Detail

### Level System
- **Beginner**: Start here
- **Intermediate**: Unlocked after completing 5 exercises
- **Advanced**: Unlocked after completing 5 more exercises (10 total)

### Progress Tracking
- Visual progress bar shows completion (0/5 to next level)
- Automatic level up when threshold is reached
- Shows completed exercise count

## 📝 Notes

- Data is stored in-memory (resets on server restart)
- CORS is enabled for frontend access
- Backend runs on port 8080
- Frontend runs on port 3000

## 🛠️ Development

### Building the Frontend
```bash
cd frontend
npm run build
```

### Running Tests
```bash
mvn test
```

## 📄 License

This project is a demo application for learning purposes.

