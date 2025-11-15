# 🚀 Quick Start Guide

## Step 1: Start the Backend

Open a terminal in the project root and run:

```bash
# Windows
mvnw.cmd spring-boot:run

# Or if you have Maven installed
mvn spring-boot:run
```

Wait for the message: `Started FitnessTrainingPlannerApplication`

The backend API will be running at `http://localhost:8080`

## Step 2: Start the Frontend (New Terminal)

Open a **new terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

Wait for: `Local: http://localhost:3000`

## Step 3: Open in Browser

Open `http://localhost:3000` in your browser.

## 🎯 Test the Application

### Dashboard
1. You'll see "Alex" as the selected user
2. Click **"💪 Get Today's Exercise"** to get a random exercise
3. Click **"✅ Mark as Complete"** to complete it
4. Watch your progress bar fill up!
5. After 5 completions, you'll level up to "Intermediate"

### Exercise Library
1. Click **"Exercises"** in the navbar
2. Browse all available exercises
3. Click **"+ Add Exercise"** to add new ones
4. Fill in the form and submit

## 📋 Example Data

The app comes with 4 pre-loaded exercises:
- Push-ups (Chest, 15 reps, Beginner)
- Squats (Legs, 20 reps, Beginner)
- Plank (Core, 30 sec, Intermediate)
- Burpees (Full Body, 12 reps, Advanced)

## 🔧 Troubleshooting

### Frontend can't connect to backend
- Make sure backend is running on port 8080
- Check console for CORS errors
- Verify `http://localhost:8080` is accessible

### Port already in use
- Backend: Change `server.port` in `src/main/resources/application.properties`
- Frontend: Change port in `frontend/vite.config.js`

### npm install fails
- Make sure Node.js 18+ is installed
- Try deleting `node_modules` and running `npm install` again

## 📝 Notes

- All data is stored in memory (will reset when backend restarts)
- No database required
- Perfect for learning and testing!

Happy Training! 💪

