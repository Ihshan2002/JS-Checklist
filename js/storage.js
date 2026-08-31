const STORAGE_KEY = 'js_react_ready_data';

const DEFAULT_DATA = {
  theme: 'dark',
  topics: {}, // id: { status: 0|1|2, notes: '' } (0: Not Started, 1: Learning, 2: Mastered)
  days: {}, // dayNumber: { completed: boolean, checks: {} }
  projects: {}, // id: { status: 0|1|2 }
  achievements: {}, // id: boolean
  finalAssessment: {} // index: boolean
};

const Storage = {
  getData: () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  },
  saveData: (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
  getTopic: (id) => {
    const data = Storage.getData();
    return data.topics[id] || { status: 0, notes: '' };
  },
  updateTopicStatus: (id) => {
    const data = Storage.getData();
    if (!data.topics[id]) data.topics[id] = { status: 0, notes: '' };
    data.topics[id].status = (data.topics[id].status + 1) % 3;
    Storage.saveData(data);
    return data.topics[id].status;
  },
  saveTopicNotes: (id, notes) => {
    const data = Storage.getData();
    if (!data.topics[id]) data.topics[id] = { status: 0, notes: '' };
    data.topics[id].notes = notes;
    Storage.saveData(data);
  },
  getDayInfo: (dayNum) => {
    const data = Storage.getData();
    return data.days[dayNum] || { completed: false, checks: {} };
  },
  updateDayCheck: (dayNum, checkId, isChecked) => {
    const data = Storage.getData();
    if (!data.days[dayNum]) data.days[dayNum] = { completed: false, checks: {} };
    data.days[dayNum].checks[checkId] = isChecked;
    Storage.saveData(data);
  },
  getTheme: () => {
    const data = Storage.getData();
    return data.theme;
  },
  toggleTheme: () => {
    const data = Storage.getData();
    data.theme = data.theme === 'dark' ? 'light' : 'dark';
    Storage.saveData(data);
    return data.theme;
  },
  getAchievements: () => {
    return Storage.getData().achievements || {};
  },
  unlockAchievement: (id) => {
    const data = Storage.getData();
    if (!data.achievements) data.achievements = {};
    if (!data.achievements[id]) {
      data.achievements[id] = true;
      Storage.saveData(data);
      return true; // Indicates it was newly unlocked
    }
    return false;
  },
  getFinalAssessment: () => {
    return Storage.getData().finalAssessment || {};
  },
  updateFinalAssessment: (index, isChecked) => {
    const data = Storage.getData();
    if (!data.finalAssessment) data.finalAssessment = {};
    data.finalAssessment[index] = isChecked;
    Storage.saveData(data);
  }
};
