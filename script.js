// Local Database Simulation
let lessons = [
    { id: 1, title: "Introduction to HTML", subject: "ICT", completed: true },
    { id: 2, title: "Number Systems", subject: "Maths", completed: false },
    { id: 3, title: "Chemical Bonds", subject: "Science", completed: false },
    { id: 4, title: "Grammar Basics", subject: "English", completed: false }
];

function renderLessons() {
    const list = document.getElementById('lessonList');
    list.innerHTML = lessons.map(lesson => `
        <div class="lesson-card ${lesson.completed ? 'completed' : ''}">
            <i class="fa-solid fa-book icon"></i>
            <div class="details">
                <h4>${lesson.title}</h4>
                <small>${lesson.subject}</small>
            </div>
            <button class="check-btn" onclick="toggleLesson(${lesson.id})">
                <i class="fa-solid fa-check"></i>
            </button>
        </div>
    `).join('');
    updateProgress();
}

function toggleLesson(id) {
    const lesson = lessons.find(l => l.id === id);
    lesson.completed = !lesson.completed;
    
    // Simulate Points Earning
    if(lesson.completed) {
        let pts = parseInt(document.getElementById('userPoints').innerText);
        document.getElementById('userPoints').innerText = pts + 10;
    }

    renderLessons();
}

function updateProgress() {
    const completedCount = lessons.filter(l => l.completed).length;
    const total = lessons.length;
    const percentage = Math.round((completedCount / total) * 100);

    document.getElementById('progFill').style.width = percentage + "%";
    document.getElementById('progText').innerText = percentage + "%";
}

// Offline Mode Simulation Notice
if (!navigator.onLine) {
    console.log("Offline mode active: Using cached lessons.");
}

// Initial Load
renderLessons();