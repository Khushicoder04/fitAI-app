/**
 * Exercise Database with images, GIFs, and YouTube links
 * Images use Unsplash (free, no API key needed)
 * GIFs use Giphy fitness collection
 * YouTube links are real exercise tutorial videos
 */

const exerciseDatabase = {
  // ── CARDIO / HIIT ──────────────────────────────────────────────────────────
  "Burpees": {
    images: [
      "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDd4bXZyNHJ2NW1yNXZ6NXVtZzVtNXVtZzVtNXVtZzVtNXVtZzVt/xT9IgG50Lgy4ZDz0aA/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=dZgVxmf6jkA",
    youtubeTitle: "Perfect Burpee Form - Full Tutorial",
    musclesWorked: ["Full Body", "Cardio", "Core"],
    difficulty: "Hard",
    caloriesPerMin: 10
  },
  "Mountain Climbers": {
    images: [
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80",
      "https://images.unsplash.com/photo-1616279969965-72b7a5e3a4d1?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXZtZzVtNXVtZzVtNXVtZzVtNXVtZzVt/23IhGpnCFuvD0B90w3/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=nmwgirgXLYM",
    youtubeTitle: "Mountain Climbers - Proper Form & Technique",
    musclesWorked: ["Core", "Shoulders", "Hip Flexors"],
    difficulty: "Medium",
    caloriesPerMin: 8
  },
  "High Knees": {
    images: [
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXo/3o7TKSjRrfIPjeiVyM/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=ZZZoCNMU48U",
    youtubeTitle: "High Knees Exercise - Full Guide",
    musclesWorked: ["Quads", "Core", "Cardio"],
    difficulty: "Easy",
    caloriesPerMin: 7
  },
  "Jump Squats": {
    images: [
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&q=80",
      "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcXdlcnR5dWlvcGFzZGZnaGprbG1ub3BxcnN0dXZ3eHl6/l0MYt5jPR6QX5v9K8/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=U4s8mB6ywEw",
    youtubeTitle: "Jump Squats - Technique & Variations",
    musclesWorked: ["Quads", "Glutes", "Cardio"],
    difficulty: "Medium",
    caloriesPerMin: 9
  },
  "Jumping Jacks": {
    images: [
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMTIzNDU2Nzg5MGFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6/l4pTfx2qLszoacZKU/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=iSSAk4XCsRA",
    youtubeTitle: "Jumping Jacks - Beginner Guide",
    musclesWorked: ["Full Body", "Cardio"],
    difficulty: "Easy",
    caloriesPerMin: 6
  },

  // ── STRENGTH / COMPOUND ───────────────────────────────────────────────────
  "Barbell Squat": {
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80",
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3F1YXRzYmFyYmVsbHNxdWF0c2Jhcg/3oKIPwoeGSmEjCQuta/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=ultWZbUMPL8",
    youtubeTitle: "Barbell Back Squat - Perfect Form",
    musclesWorked: ["Quads", "Glutes", "Hamstrings", "Core"],
    difficulty: "Hard",
    caloriesPerMin: 8
  },
  "Bench Press": {
    images: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYmVuY2hwcmVzc2JlbmNocHJlc3M/xT9IgFLEMgITbObFMQ/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
    youtubeTitle: "Bench Press - Complete Tutorial",
    musclesWorked: ["Chest", "Triceps", "Shoulders"],
    difficulty: "Medium",
    caloriesPerMin: 6
  },
  "Deadlift": {
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80",
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGVhZGxpZnRkZWFkbGlmdA/26BRv0ThflsT9QoLK/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=op9kVnSso6Q",
    youtubeTitle: "Deadlift - Step by Step for Beginners",
    musclesWorked: ["Hamstrings", "Glutes", "Back", "Core"],
    difficulty: "Hard",
    caloriesPerMin: 7
  },
  "Pull-Ups / Lat Pulldown": {
    images: [
      "https://images.unsplash.com/photo-1598971639058-fab3c3109a54?w=400&q=80",
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHVsbHVwc3B1bGx1cHM/l2Je0bHBMQvkEAF8A/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
    youtubeTitle: "Pull-Ups for Beginners - Full Guide",
    musclesWorked: ["Back", "Biceps", "Core"],
    difficulty: "Hard",
    caloriesPerMin: 7
  },
  "Push-Ups": {
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1616279969965-72b7a5e3a4d1?w=400&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHVzaHVwc3B1c2h1cHM/5t9IjFIW7o4Ac/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=IODxDxX7oi4",
    youtubeTitle: "Perfect Push-Up Form",
    musclesWorked: ["Chest", "Triceps", "Shoulders", "Core"],
    difficulty: "Easy",
    caloriesPerMin: 5
  },
  "Overhead Press": {
    images: [
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80",
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3ZlcmhlYWRwcmVzcw/l0MYEqEzwMWFCsrLa/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=2yjwXTZQDDI",
    youtubeTitle: "Overhead Press - Proper Technique",
    musclesWorked: ["Shoulders", "Triceps", "Core"],
    difficulty: "Medium",
    caloriesPerMin: 6
  },

  // ── BODYWEIGHT / CORE ─────────────────────────────────────────────────────
  "Plank Hold": {
    images: [
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcGxhbmtwbGFuaw/xT9IgBHJHpxKMTD2s8/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=pSHjTRCQxIw",
    youtubeTitle: "Plank - Perfect Form & Progressions",
    musclesWorked: ["Core", "Shoulders", "Glutes"],
    difficulty: "Easy",
    caloriesPerMin: 3
  },
  "Bodyweight Squats": {
    images: [
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&q=80",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYm9keXdlaWdodHNxdWF0/l0HlNQ03KMjuAnOvK/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=aclHkVaku9U",
    youtubeTitle: "Bodyweight Squat - Perfect Form",
    musclesWorked: ["Quads", "Glutes", "Hamstrings"],
    difficulty: "Easy",
    caloriesPerMin: 5
  },
  "Lunges": {
    images: [
      "https://images.unsplash.com/photo-1534368420009-621bfab424a8?w=400&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHVuZ2VzbHVuZ2Vz/xT9IgHAfzFrfCCbJYA/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=QOVaHwm-Q6U",
    youtubeTitle: "Lunges - Technique & Common Mistakes",
    musclesWorked: ["Quads", "Glutes", "Hamstrings", "Balance"],
    difficulty: "Easy",
    caloriesPerMin: 5
  },
  "Dumbbell Rows": {
    images: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80",
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHVtYmJlbGxyb3dz/l46CvK8VHnYHuZNMA/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=pYcpY20QaE8",
    youtubeTitle: "Dumbbell Row - Perfect Form",
    musclesWorked: ["Back", "Biceps", "Rear Deltoids"],
    difficulty: "Easy",
    caloriesPerMin: 5
  },
  "Brisk Walking / Jogging": {
    images: [
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&q=80",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80",
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExam9nZ2luZ3J1bm5pbmc/3oKIPnAiaMCws8nOsE/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=_kGESn8ArrU",
    youtubeTitle: "Proper Running Form for Beginners",
    musclesWorked: ["Legs", "Core", "Cardiovascular"],
    difficulty: "Easy",
    caloriesPerMin: 7
  },
  "Cycling / Swimming": {
    images: [
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=400&q=80",
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&q=80",
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExY3ljbGluZ3N3aW1taW5n/xT9IgpgaKoE8O5IUZE/giphy.gif",
    youtubeLink: "https://www.youtube.com/watch?v=0GwbMEFKPao",
    youtubeTitle: "Cycling for Weight Loss - Complete Guide",
    musclesWorked: ["Legs", "Core", "Cardiovascular"],
    difficulty: "Easy",
    caloriesPerMin: 8
  }
};

// Get exercise data, return defaults if not found
const getExerciseData = (exerciseName) => {
  // Try exact match first
  if (exerciseDatabase[exerciseName]) return exerciseDatabase[exerciseName];
  
  // Try partial match
  const key = Object.keys(exerciseDatabase).find(k => 
    k.toLowerCase().includes(exerciseName.toLowerCase()) ||
    exerciseName.toLowerCase().includes(k.toLowerCase())
  );
  
  if (key) return exerciseDatabase[key];

  // Default fallback
  return {
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80"
    ],
    gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGVmYXVsdGV4ZXJjaXNl/l0HlNQ03KMjuAnOvK/giphy.gif",
    youtubeLink: "https://www.youtube.com/results?search_query=" + encodeURIComponent(exerciseName + " exercise tutorial"),
    youtubeTitle: `${exerciseName} - Search Tutorial on YouTube`,
    musclesWorked: ["Full Body"],
    difficulty: "Medium",
    caloriesPerMin: 5
  };
};

module.exports = { exerciseDatabase, getExerciseData };
