let currentFilter = 'all';

function init() {
  // Load initial theme
  const theme = Storage.getTheme();
  UI.applyTheme(theme);

  // Initial renders
  UI.renderTopics();
  UI.renderProjects();
  UI.renderAchievements();
  UI.updateProgress();

  setupEventListeners();
}

function setupEventListeners() {
  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const newTheme = Storage.toggleTheme();
    UI.applyTheme(newTheme);
  });

  // Search
  document.getElementById('search-input').addEventListener('input', (e) => {
    const query = e.target.value;
    UI.renderTopics(currentFilter, query);
    UI.renderProjects(query);
  });

  // Filters
  const filterContainer = document.getElementById('topics-filters');
  filterContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      // Update active class
      filterContainer.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      
      currentFilter = e.target.dataset.filter;
      const query = document.getElementById('search-input').value;
      UI.renderTopics(currentFilter, query);
    }
  });

  // Topic Interactions (Event Delegation)
  document.getElementById('topic-list-container').addEventListener('click', (e) => {
    const topicItem = e.target.closest('.topic-item');
    if (!topicItem) return;
    
    const topicId = parseInt(topicItem.dataset.id);

    // If clicking status toggle
    if (e.target.closest('.topic-status')) {
      Storage.updateTopicStatus(topicId);
      const query = document.getElementById('search-input').value;
      UI.renderTopics(currentFilter, query);
      UI.updateProgress();
      UI.renderProjects(query); // Update projects marker colors
      e.stopPropagation();
      return;
    }

    // Otherwise, open modal
    UI.openModal(topicId);
  });

  // Modal Interactions
  document.getElementById('close-modal').addEventListener('click', UI.closeModal);
  
  // Close on outside click
  document.getElementById('topic-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('topic-modal')) {
      UI.closeModal();
    }
  });

  // Save Notes
  document.getElementById('save-notes-btn').addEventListener('click', () => {
    const notesArea = document.getElementById('modal-notes');
    const topicId = parseInt(notesArea.dataset.topicId);
    const notes = notesArea.value;
    
    Storage.saveTopicNotes(topicId, notes);
    
    // Visual feedback
    const btn = document.getElementById('save-notes-btn');
    const originalText = btn.textContent;
    btn.textContent = 'Saved!';
    btn.style.backgroundColor = 'var(--success-color)';
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = 'var(--text-main)';
    }, 1500);
  });

  // Projects Timeline - Day Clicking
  document.getElementById('projects-timeline-container').addEventListener('click', (e) => {
    if (e.target.classList.contains('day-clickable')) {
      const dayNum = parseInt(e.target.dataset.day);
      UI.openDayModal(dayNum);
    }
  });

  // Day Checklist - Task Clicking
  document.getElementById('day-checklist-container').addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') {
      const taskId = e.target.dataset.taskId;
      const dayNum = parseInt(document.getElementById('modal-day-name').dataset.dayNum);
      const isChecked = e.target.checked;
      
      Storage.updateDayCheck(dayNum, taskId, isChecked);
      
      // Check if all tasks for the day are complete
      const dayInfo = Storage.getDayInfo(dayNum);
      const allTasks = ['watch', 'understand', 'inspect', 'break', 'debug', 'modify', 'explain'];
      const isCompleted = allTasks.every(t => dayInfo.checks[t]);
      
      if (dayInfo.completed !== isCompleted) {
        dayInfo.completed = isCompleted;
        Storage.saveData({ ...Storage.getData(), days: { ...Storage.getData().days, [dayNum]: dayInfo }});
        UI.renderProjects(document.getElementById('search-input').value);
        UI.updateProgress(); // To check achievements
      }
    }
  });

  // Close Day Modal
  document.getElementById('close-day-modal').addEventListener('click', UI.closeDayModal);
  document.getElementById('day-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('day-modal')) {
      UI.closeDayModal();
    }
  });

  // Final Assessment - Checkbox Clicking
  document.addEventListener('change', (e) => {
    if (e.target.matches('#assessment-list-container input[type="checkbox"]')) {
      const index = parseInt(e.target.dataset.index);
      Storage.updateFinalAssessment(index, e.target.checked);
      
      // Check if React Ready achievement unlocked
      const assessmentState = Storage.getFinalAssessment();
      const allChecked = Array.from({length: 13}).every((_, i) => assessmentState[i]);
      
      if (allChecked) {
        if(Storage.unlockAchievement('react_ready')) {
          UI.showToast('React Ready');
          UI.renderAchievements();
        }
      }
    }
  });
}

// Start application
init();
