const UI = {
  renderTopics: (filter = 'all', searchQuery = '') => {
    const container = document.getElementById('topic-list-container');
    container.innerHTML = '';

    const lowerQuery = searchQuery.toLowerCase();

    TOPICS.forEach(topic => {
      const topicData = Storage.getTopic(topic.id);
      
      // Filter logic
      if (filter !== 'all') {
        const filterStatus = parseInt(filter.split('-')[1]);
        if (topicData.status !== filterStatus) return;
      }
      if (searchQuery && !topic.name.toLowerCase().includes(lowerQuery)) return;

      const item = document.createElement('div');
      item.className = `topic-item status-${topicData.status} glass`;
      item.dataset.id = topic.id;

      let statusText = 'Not Started';
      if (topicData.status === 1) statusText = 'Learning';
      if (topicData.status === 2) statusText = 'Mastered';

      item.innerHTML = `
        <div class="topic-number">${topic.id.toString().padStart(2, '0')}</div>
        <div class="topic-name">${topic.name}</div>
        <div class="topic-status" data-action="toggle-status">
          <div class="status-indicator"></div>
          ${statusText}
        </div>
      `;
      container.appendChild(item);
    });
  },

  renderProjects: (searchQuery = '') => {
    const container = document.getElementById('projects-timeline-container');
    container.innerHTML = '';

    const lowerQuery = searchQuery.toLowerCase();

    PROJECTS.forEach(project => {
      // Find connected topics
      const connectedTopics = TOPICS.filter(t => t.projectId === project.id);
      
      if (searchQuery && 
          !project.title.toLowerCase().includes(lowerQuery) &&
          !connectedTopics.some(t => t.name.toLowerCase().includes(lowerQuery))) {
        return;
      }

      const node = document.createElement('div');
      node.className = 'project-node';

      const isCompleted = connectedTopics.length > 0 && connectedTopics.every(t => Storage.getTopic(t.id).status === 2);
      const markerStyle = isCompleted ? 'border-color: var(--success-color); color: var(--success-color);' : '';

      const tagsHtml = connectedTopics.map(t => `<span class="concept-tag">${t.name}</span>`).join('');

      let daysHtml = project.days.map(dayNum => {
        const dayInfo = Storage.getDayInfo(dayNum);
        const compClass = dayInfo.completed ? 'completed' : '';
        return `<span class="day-clickable ${compClass}" data-day="${dayNum}">Day ${dayNum}</span>`;
      }).join('');

      node.innerHTML = `
        <div class="project-marker" style="${markerStyle}">${project.id}</div>
        <div class="project-content glass">
          <h4>${project.title}</h4>
          <div class="project-days" style="margin-bottom: 0.5rem;">${daysHtml}</div>
          <div class="project-concepts">
            ${tagsHtml}
          </div>
        </div>
      `;
      container.appendChild(node);
    });
  },

  updateProgress: () => {
    let masteredCount = 0;
    let totalScore = 0;
    let earnedScore = 0;

    TOPICS.forEach(topic => {
      const status = Storage.getTopic(topic.id).status;
      if (status === 2) masteredCount++;
      
      totalScore += topic.weight;
      if (status === 2) {
        earnedScore += topic.weight;
      } else if (status === 1) {
        earnedScore += topic.weight * 0.3; // Partial credit for learning
      }
    });

    // JS Progress
    const jsPercent = Math.round((masteredCount / TOPICS.length) * 100);
    document.getElementById('js-progress-score').textContent = `${jsPercent}%`;
    document.getElementById('js-progress-bar').style.width = `${jsPercent}%`;
    document.getElementById('js-progress-text').textContent = `${masteredCount} / 21 Core Topics Mastered`;

    // React Readiness Score (weighted)
    const reactPercent = Math.round((earnedScore / totalScore) * 100);
    document.getElementById('react-readiness-score').textContent = `${reactPercent}%`;
    document.getElementById('react-readiness-bar').style.width = `${reactPercent}%`;
    
    const reactText = document.getElementById('react-readiness-text');
    if (reactPercent === 100) {
      reactText.textContent = "You are React Ready! ⚛️";
      reactText.style.color = "var(--success-color)";
    } else if (reactPercent >= 75) {
      reactText.textContent = "Almost there, finish strong!";
      reactText.style.color = "var(--warning-color)";
    } else {
      reactText.textContent = "You're building the foundation.";
      reactText.style.color = "var(--text-muted)";
    }

    // Projects timeline progress
    const completedProjectsCount = PROJECTS.filter(p => {
      const connected = TOPICS.filter(t => t.projectId === p.id);
      return connected.length > 0 && connected.every(t => Storage.getTopic(t.id).status === 2);
    }).length;
    
    document.getElementById('timeline-progress-score').textContent = `${completedProjectsCount} / 10`;
    document.getElementById('timeline-progress-bar').style.width = `${(completedProjectsCount / 10) * 100}%`;
    document.getElementById('timeline-progress-text').textContent = `Projects Completed`;
    
    UI.checkAchievements(masteredCount, completedProjectsCount, reactPercent);
    UI.checkFinalAssessment(reactPercent, completedProjectsCount);
  },

  checkAchievements: (masteredCount, completedProjectsCount, reactPercent) => {
    const unlocked = Storage.getAchievements();
    const unlocksToToast = [];
    
    // First Step
    if (masteredCount >= 1 && !unlocked['first_step']) {
      if(Storage.unlockAchievement('first_step')) unlocksToToast.push('first_step');
    }
    
    // 7 Day Warrior
    let completedDays = 0;
    for(let i=1; i<=30; i++) if(Storage.getDayInfo(i).completed) completedDays++;
    if (completedDays >= 7 && !unlocked['seven_day']) {
      if(Storage.unlockAchievement('seven_day')) unlocksToToast.push('seven_day');
    }
    
    // Function Master (Topic 2 & 3)
    if (Storage.getTopic(2).status === 2 && Storage.getTopic(3).status === 2 && !unlocked['function_master']) {
      if(Storage.unlockAchievement('function_master')) unlocksToToast.push('function_master');
    }

    // Array Beast (Topic 10)
    if (Storage.getTopic(10).status === 2 && !unlocked['array_beast']) {
      if(Storage.unlockAchievement('array_beast')) unlocksToToast.push('array_beast');
    }

    // Browser Builder (Project 1 completed, which is Topics 1,2)
    if (Storage.getTopic(1).status === 2 && Storage.getTopic(2).status === 2 && !unlocked['browser_builder']) {
      if(Storage.unlockAchievement('browser_builder')) unlocksToToast.push('browser_builder');
    }

    // Async Warrior (Topic 15 & 17)
    if (Storage.getTopic(15).status === 2 && Storage.getTopic(17).status === 2 && !unlocked['async_warrior']) {
      if(Storage.unlockAchievement('async_warrior')) unlocksToToast.push('async_warrior');
    }

    // Project Finisher
    if (completedProjectsCount === 10 && !unlocked['project_finisher']) {
      if(Storage.unlockAchievement('project_finisher')) unlocksToToast.push('project_finisher');
    }

    // React Ready (Final Assessment) - this triggers when we pass assessment
    
    UI.renderAchievements();
    
    if (unlocksToToast.length > 0) {
      UI.showToast(ACHIEVEMENTS.find(a => a.id === unlocksToToast[0]).title);
    }
  },

  checkFinalAssessment: (reactPercent, completedProjectsCount) => {
    const finalSection = document.getElementById('final-assessment-section');
    if (reactPercent === 100 && completedProjectsCount === 10) {
      finalSection.style.display = 'block';
      UI.renderFinalAssessment();
    } else {
      finalSection.style.display = 'none';
    }
  },

  renderAchievements: () => {
    const container = document.getElementById('achievements-container');
    container.innerHTML = '';
    const unlocked = Storage.getAchievements();

    ACHIEVEMENTS.forEach(ach => {
      const isUnlocked = unlocked[ach.id];
      const html = `
        <div class="achievement-card glass ${isUnlocked ? 'unlocked' : ''}">
          <div class="achievement-icon">${ach.icon}</div>
          <div>
            <div class="achievement-title">${ach.title}</div>
            <div class="achievement-desc">${ach.desc}</div>
          </div>
        </div>
      `;
      container.innerHTML += html;
    });
  },

  renderFinalAssessment: () => {
    const container = document.getElementById('assessment-list-container');
    if(container.innerHTML.trim() !== '') return; // Already rendered
    
    const assessmentState = Storage.getFinalAssessment();

    FINAL_ASSESSMENT.forEach((task, idx) => {
      const isChecked = assessmentState[idx] ? 'checked' : '';
      const html = `
        <label class="assessment-item">
          <input type="checkbox" data-index="${idx}" ${isChecked}>
          <span>${task}</span>
        </label>
      `;
      container.innerHTML += html;
    });
  },

  openDayModal: (dayNum) => {
    const dayInfo = Storage.getDayInfo(dayNum);
    document.getElementById('modal-day-name').textContent = `DAY ${dayNum}`;
    document.getElementById('modal-day-name').dataset.dayNum = dayNum;
    
    const container = document.getElementById('day-checklist-container');
    container.innerHTML = '';
    
    DAILY_TASKS.forEach(task => {
      const isChecked = dayInfo.checks[task.id] ? 'checked' : '';
      const html = `
        <label class="check-item">
          <input type="checkbox" data-task-id="${task.id}" ${isChecked}>
          <span>${task.label}</span>
        </label>
      `;
      container.innerHTML += html;
    });
    
    document.getElementById('day-modal').classList.add('active');
  },

  closeDayModal: () => {
    document.getElementById('day-modal').classList.remove('active');
  },

  showToast: (achievementName) => {
    const toast = document.getElementById('achievement-toast');
    document.getElementById('toast-desc').textContent = achievementName;
    toast.style.display = 'block';
    toast.style.opacity = '1';
    
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.style.display = 'none', 300);
    }, 4000);
  },

  openModal: (topicId) => {
    const topic = TOPICS.find(t => t.id === topicId);
    if (!topic) return;

    const topicData = Storage.getTopic(topicId);
    const project = PROJECTS.find(p => p.id === topic.projectId);

    document.getElementById('modal-topic-name').textContent = `${topic.id.toString().padStart(2, '0')} ${topic.name}`;
    document.getElementById('modal-react-relevance').textContent = `React Relevance: ${'🔥'.repeat(topic.reactRelevance)}`;
    document.getElementById('modal-project').textContent = `Used In: ${project ? project.title : 'N/A'}`;
    
    const notesArea = document.getElementById('modal-notes');
    notesArea.value = topicData.notes;
    notesArea.dataset.topicId = topicId;

    document.getElementById('topic-modal').classList.add('active');
  },

  closeModal: () => {
    document.getElementById('topic-modal').classList.remove('active');
  },

  applyTheme: (theme) => {
    document.body.setAttribute('data-theme', theme);
  }
};
