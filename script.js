// データストレージ
let birthday = null;
let goals = [];
let achievements = [];
let habits = [];
let achievedMilestones = []; // 達成済みマイルストーンを記録（重複防止用）
let milestoneGoals = {}; // 各年齢ごとの目標 { 20: "目標テキスト", 21: "...", ... }

// 名言データベース
const quotes = [
    { text: "30歳までに成し遂げたことで、その後の人生のスケールが決まる", author: "未知" },
    { text: "若いうちに失敗することは、失敗ですらない。それは学びである。", author: "スティーブ・ジョブズ" },
    { text: "20代は種まきの時期、30代は収穫の時期", author: "ビジネス格言" },
    { text: "昨日の自分より今日の自分が成長していればいい", author: "未知" },
    { text: "時間は最も価値のある資産である。賢く使え。", author: "ベンジャミン・フランクリン" },
    { text: "夢を見るのに年齢は関係ないが、実現するには行動が必要だ", author: "ウォルト・ディズニー" },
    { text: "人生において最も難しいことは、自分自身になることである", author: "未知" },
    { text: "成功は終わりではなく、失敗は致命的ではない。大切なのは続ける勇気だ。", author: "ウィンストン・チャーチル" },
    { text: "1年後、あなたは今日始めたことを始めていなかったことを後悔する", author: "カレン・ラム" },
    { text: "偉大なことを成し遂げるには、行動するだけでなく夢を見ることも必要だ", author: "アナトール・フランス" }
];

let currentQuoteIndex = 0;

// 初期化
function init() {
    loadData();
    if (birthday) {
        document.getElementById('birthdaySection').style.display = 'none';
        document.getElementById('mainDashboard').style.display = 'block';
        checkAgeMilestone(); // マイルストーンチェック
        updateCountdown();
        setInterval(updateCountdown, 1000);
        renderGoals();
        renderAchievements();
        renderHabits();
        renderMilestones();
        displayQuote();
    }
}

// LocalStorageからデータを読み込み
function loadData() {
    const savedBirthday = localStorage.getItem('birthday');
    if (savedBirthday) {
        birthday = new Date(savedBirthday);
    }

    const savedGoals = localStorage.getItem('goals');
    if (savedGoals) {
        goals = JSON.parse(savedGoals);
    }

    const savedAchievements = localStorage.getItem('achievements');
    if (savedAchievements) {
        achievements = JSON.parse(savedAchievements);
    }

    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
        habits = JSON.parse(savedHabits);
    }

    const savedMilestones = localStorage.getItem('achievedMilestones');
    if (savedMilestones) {
        achievedMilestones = JSON.parse(savedMilestones);
    }

    const savedMilestoneGoals = localStorage.getItem('milestoneGoals');
    if (savedMilestoneGoals) {
        milestoneGoals = JSON.parse(savedMilestoneGoals);
    }
}

// データを保存
function saveData() {
    if (birthday) {
        localStorage.setItem('birthday', birthday.toISOString());
    }
    localStorage.setItem('goals', JSON.stringify(goals));
    localStorage.setItem('achievements', JSON.stringify(achievements));
    localStorage.setItem('habits', JSON.stringify(habits));
    localStorage.setItem('achievedMilestones', JSON.stringify(achievedMilestones));
    localStorage.setItem('milestoneGoals', JSON.stringify(milestoneGoals));
}

// 生年月日設定
function setBirthday() {
    const input = document.getElementById('birthdayInput').value;
    if (!input) {
        alert('生年月日を入力してください');
        return;
    }

    birthday = new Date(input);
    const age = getAge(birthday);

    if (age >= 30) {
        alert('既に30歳を超えています。30歳未満の生年月日を入力してください。');
        return;
    }

    saveData();
    document.getElementById('birthdaySection').style.display = 'none';
    document.getElementById('mainDashboard').style.display = 'block';
    checkAgeMilestone(); // マイルストーンチェック
    updateCountdown();
    setInterval(updateCountdown, 1000);
    renderMilestones();
    renderGoals();
    renderAchievements();
    renderHabits();
    displayQuote();
}

// 現在の年齢を計算
function getAge(birthDate) {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

// カウントダウン更新
function updateCountdown() {
    if (!birthday) return;

    const now = new Date();
    const thirtyBirthday = new Date(birthday);
    thirtyBirthday.setFullYear(birthday.getFullYear() + 30);

    const diff = thirtyBirthday - now;

    if (diff <= 0) {
        document.querySelector('.countdown-section').innerHTML = '<h2>30歳に到達しました！</h2><p>新しい人生のステージへようこそ</p>';
        return;
    }

    // 時間計算
    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // 表示更新
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    // 0の値を持つ項目を非表示
    document.getElementById('yearsItem').style.display = years > 0 ? 'flex' : 'none';
    document.getElementById('monthsItem').style.display = months > 0 ? 'flex' : 'none';

    // 進捗バー更新
    const totalTime = thirtyBirthday - birthday;
    const elapsed = now - birthday;
    const percentage = (elapsed / totalTime) * 100;

    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `30歳までの${percentage.toFixed(2)}%が経過`;

    // 統計更新
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    const weekDays = Math.floor(totalDays * 5 / 7); // 概算
    const weekends = Math.floor(totalDays / 7) * 2;

    document.getElementById('totalDays').textContent = totalDays;
    document.getElementById('weekDays').textContent = weekDays;
    document.getElementById('weekends').textContent = weekends;

    // マイルストーン到達チェック
    checkAgeMilestone();
}

// 年齢マイルストーンをチェックして達成記録に追加
function checkAgeMilestone() {
    if (!birthday) return;

    const currentAge = getAge(birthday);
    const milestoneAges = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29];

    milestoneAges.forEach(age => {
        // 現在の年齢がマイルストーン年齢に達していて、まだ記録されていない場合
        if (currentAge >= age && !achievedMilestones.includes(age)) {
            achievedMilestones.push(age);
            addAchievementAuto(
                `${age}歳に到達しました！`,
                `30歳までのマイルストーンを達成`,
                `milestone_${age}`
            );
            saveData();
        }
    });
}

// マイルストーン表示
function renderMilestones() {
    if (!birthday) return;

    const currentAge = getAge(birthday);
    const milestoneAges = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29];
    const milestonesContainer = document.getElementById('milestones');

    milestonesContainer.innerHTML = '';

    // 達成済みと未達成を分ける
    const achievedMilestones = milestoneAges.filter(age => currentAge >= age);
    const upcomingMilestones = milestoneAges.filter(age => currentAge < age);

    // 達成済みマイルストーンセクション
    if (achievedMilestones.length > 0) {
        const achievedSection = document.createElement('div');
        achievedSection.className = 'milestone-section-achieved';
        achievedSection.innerHTML = `
            <div class="milestone-section-header" onclick="toggleAchievedMilestones()">
                <span>達成済みマイルストーン (${achievedMilestones.length}件)</span>
                <span class="toggle-icon" id="achievedToggleIcon">▼</span>
            </div>
            <div class="milestone-section-content" id="achievedMilestonesContent" style="display: none;">
            </div>
        `;
        milestonesContainer.appendChild(achievedSection);

        const achievedContent = achievedSection.querySelector('.milestone-section-content');
        achievedMilestones.forEach(age => {
            achievedContent.appendChild(createMilestoneItem(age, true, currentAge));
        });
    }

    // 未達成マイルストーン
    if (upcomingMilestones.length > 0) {
        const upcomingSection = document.createElement('div');
        upcomingSection.className = 'milestone-section-upcoming';
        upcomingSection.innerHTML = `
            <div class="milestone-section-header upcoming-header">
                <span>これからのマイルストーン</span>
            </div>
        `;
        milestonesContainer.appendChild(upcomingSection);

        upcomingMilestones.forEach(age => {
            upcomingSection.appendChild(createMilestoneItem(age, false, currentAge));
        });
    }
}

// マイルストーンアイテムを作成
function createMilestoneItem(age, isAchieved, currentAge) {
    const milestoneDate = new Date(birthday);
    milestoneDate.setFullYear(birthday.getFullYear() + age);

    const now = new Date();
    const diff = milestoneDate - now;
    const daysUntil = Math.floor(diff / (1000 * 60 * 60 * 24));
    const goalText = milestoneGoals[age] || '';

    const milestoneDiv = document.createElement('div');
    milestoneDiv.className = 'milestone-item' + (isAchieved ? ' achieved' : '');
    milestoneDiv.innerHTML = `
        <div style="flex: 1;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <div>
                    <span class="milestone-age">${age}歳</span>
                    <span style="margin-left: 15px; color: #666;">
                        ${isAchieved ? '達成済み' : `あと${daysUntil}日`}
                    </span>
                </div>
                <span class="milestone-status">${isAchieved ? '完了' : '未達成'}</span>
            </div>
            <input
                type="text"
                class="milestone-goal-input"
                placeholder="この年齢での目標を入力（任意）"
                value="${goalText}"
                onchange="saveMilestoneGoal(${age}, this.value)"
                onblur="saveMilestoneGoal(${age}, this.value)"
            >
        </div>
    `;
    return milestoneDiv;
}

// 達成済みマイルストーンの表示切り替え
function toggleAchievedMilestones() {
    const content = document.getElementById('achievedMilestonesContent');
    const icon = document.getElementById('achievedToggleIcon');

    if (content.style.display === 'none') {
        content.style.display = 'block';
        icon.textContent = '▲';
    } else {
        content.style.display = 'none';
        icon.textContent = '▼';
    }
}

// マイルストーン目標を保存
function saveMilestoneGoal(age, goalText) {
    const trimmed = goalText.trim();
    if (trimmed) {
        milestoneGoals[age] = trimmed;
    } else {
        delete milestoneGoals[age];
    }
    saveData();
}

// 名言表示
function displayQuote() {
    const quote = quotes[currentQuoteIndex];
    document.getElementById('quoteText').textContent = `"${quote.text}"`;
    document.getElementById('quoteAuthor').textContent = `- ${quote.author}`;
}

function changeQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    displayQuote();
}

// 目標追加
function addGoal() {
    const input = document.getElementById('goalInput');
    const category = document.getElementById('goalCategory').value;
    const text = input.value.trim();

    if (!text) {
        alert('目標を入力してください');
        return;
    }

    goals.push({
        id: Date.now(),
        text: text,
        category: category,
        completed: false,
        createdAt: new Date().toISOString()
    });

    input.value = '';
    saveData();
    renderGoals();
}

// 目標表示
function renderGoals() {
    const goalsContainer = document.getElementById('goalsList');
    goalsContainer.innerHTML = '';

    if (goals.length === 0) {
        goalsContainer.innerHTML = '<p style="text-align: center; color: #999;">まだ目標がありません</p>';
        return;
    }

    goals.forEach(goal => {
        const goalDiv = document.createElement('div');
        goalDiv.className = 'goal-item' + (goal.completed ? ' completed' : '');
        goalDiv.innerHTML = `
            <div class="goal-content">
                <input type="checkbox" class="goal-checkbox" ${goal.completed ? 'checked' : ''}
                    onchange="toggleGoal(${goal.id})">
                <span class="goal-text">${goal.text}</span>
                <span class="goal-category">${goal.category}</span>
            </div>
            <button class="delete-btn" onclick="deleteGoal(${goal.id})">削除</button>
        `;
        goalsContainer.appendChild(goalDiv);
    });
}

// 目標の完了状態切り替え
function toggleGoal(id) {
    const goal = goals.find(g => g.id === id);
    if (goal) {
        const wasCompleted = goal.completed;
        goal.completed = !goal.completed;

        // 完了にチェックした時のみ達成記録に追加
        if (!wasCompleted && goal.completed) {
            addAchievementAuto(
                `目標達成: ${goal.text}`,
                `カテゴリ: ${goal.category}`,
                `goal_${id}`
            );
        }

        saveData();
        renderGoals();
    }
}

// 目標削除
function deleteGoal(id) {
    if (confirm('この目標を削除しますか？')) {
        goals = goals.filter(g => g.id !== id);
        saveData();
        renderGoals();
    }
}

// 達成記録追加
function addAchievement() {
    const input = document.getElementById('achievementInput');
    const noteInput = document.getElementById('achievementNote');
    const text = input.value.trim();

    if (!text) {
        alert('達成内容を入力してください');
        return;
    }

    achievements.unshift({
        id: Date.now(),
        text: text,
        note: noteInput.value.trim(),
        date: new Date().toISOString(),
        auto: false
    });

    input.value = '';
    noteInput.value = '';
    saveData();
    renderAchievements();
}

// 達成記録を自動追加（重複チェック付き）
function addAchievementAuto(text, note = '', uniqueKey = null) {
    // ユニークキーが指定されている場合、重複チェック
    if (uniqueKey) {
        const exists = achievements.some(a => a.uniqueKey === uniqueKey);
        if (exists) {
            return; // 既に存在する場合は追加しない
        }
    }

    achievements.unshift({
        id: Date.now(),
        text: text,
        note: note,
        date: new Date().toISOString(),
        auto: true,
        uniqueKey: uniqueKey
    });

    saveData();
    renderAchievements();
}

// 達成記録表示
function renderAchievements() {
    const container = document.getElementById('achievementsTimeline');
    container.innerHTML = '';

    if (achievements.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">まだ達成記録がありません</p>';
        return;
    }

    // 月ごとにグループ化
    const groupedByMonth = {};
    achievements.forEach(achievement => {
        const date = new Date(achievement.date);
        const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        if (!groupedByMonth[yearMonth]) {
            groupedByMonth[yearMonth] = [];
        }
        groupedByMonth[yearMonth].push(achievement);
    });

    // 現在の年月を取得
    const now = new Date();
    const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    // 月を新しい順にソート
    const sortedMonths = Object.keys(groupedByMonth).sort().reverse();

    sortedMonths.forEach(yearMonth => {
        const monthAchievements = groupedByMonth[yearMonth];
        const [year, month] = yearMonth.split('-');
        const isCurrentMonth = yearMonth === currentYearMonth;

        // 月別セクション作成
        const monthSection = document.createElement('div');
        monthSection.className = 'achievement-month-section';

        const monthHeader = document.createElement('div');
        monthHeader.className = 'achievement-month-header';
        monthHeader.onclick = () => toggleAchievementMonth(yearMonth);
        monthHeader.innerHTML = `
            <span>${year}年${parseInt(month)}月 (${monthAchievements.length}件)</span>
            <span class="toggle-icon" id="achievement-toggle-${yearMonth}">${isCurrentMonth ? '▲' : '▼'}</span>
        `;

        const monthContent = document.createElement('div');
        monthContent.className = 'achievement-month-content';
        monthContent.id = `achievement-content-${yearMonth}`;
        monthContent.style.display = isCurrentMonth ? 'block' : 'none';

        // 各達成記録を追加
        monthAchievements.forEach(achievement => {
            const date = new Date(achievement.date);
            const dateStr = `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

            const achievementDiv = document.createElement('div');
            achievementDiv.className = 'achievement-item';
            achievementDiv.innerHTML = `
                <div class="achievement-header">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span class="achievement-text">${achievement.text}</span>
                        ${achievement.auto ? '<span class="auto-badge">自動</span>' : ''}
                    </div>
                    <span class="achievement-date">${dateStr}</span>
                </div>
                ${achievement.note ? `<div class="achievement-note">${achievement.note}</div>` : ''}
                <button class="delete-btn" style="margin-top: 10px;" onclick="deleteAchievement(${achievement.id})">削除</button>
            `;
            monthContent.appendChild(achievementDiv);
        });

        monthSection.appendChild(monthHeader);
        monthSection.appendChild(monthContent);
        container.appendChild(monthSection);
    });
}

// 達成記録の月別セクション切り替え
function toggleAchievementMonth(yearMonth) {
    const content = document.getElementById(`achievement-content-${yearMonth}`);
    const icon = document.getElementById(`achievement-toggle-${yearMonth}`);

    if (content.style.display === 'none') {
        content.style.display = 'block';
        icon.textContent = '▲';
    } else {
        content.style.display = 'none';
        icon.textContent = '▼';
    }
}

// 達成記録削除
function deleteAchievement(id) {
    if (confirm('この達成記録を削除しますか？')) {
        achievements = achievements.filter(a => a.id !== id);
        saveData();
        renderAchievements();
    }
}

// 習慣追加
function addHabit() {
    const input = document.getElementById('habitInput');
    const name = input.value.trim();

    if (!name) {
        alert('習慣名を入力してください');
        return;
    }

    habits.push({
        id: Date.now(),
        name: name,
        streak: 0,
        lastChecked: null,
        history: []
    });

    input.value = '';
    saveData();
    renderHabits();
}

// 習慣表示
function renderHabits() {
    const container = document.getElementById('habitsList');
    container.innerHTML = '';

    if (habits.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">まだ習慣がありません</p>';
        return;
    }

    habits.forEach(habit => {
        const today = new Date().toDateString();
        const lastChecked = habit.lastChecked ? new Date(habit.lastChecked).toDateString() : null;
        const checkedToday = lastChecked === today;

        const habitDiv = document.createElement('div');
        habitDiv.className = 'habit-item';
        habitDiv.innerHTML = `
            <div class="habit-header">
                <span class="habit-name">${habit.name}</span>
                <span class="habit-streak">${habit.streak}日連続</span>
            </div>
            <div class="habit-actions">
                <button class="habit-btn check-btn ${checkedToday ? 'checked-today' : ''}"
                    onclick="checkHabit(${habit.id})" ${checkedToday ? 'disabled' : ''}>
                    ${checkedToday ? '今日は完了' : '今日完了'}
                </button>
                <button class="habit-btn delete-btn" onclick="deleteHabit(${habit.id})">削除</button>
            </div>
        `;
        container.appendChild(habitDiv);
    });
}

// 習慣チェック
function checkHabit(id) {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    const today = new Date().toDateString();
    const lastChecked = habit.lastChecked ? new Date(habit.lastChecked).toDateString() : null;

    if (lastChecked === today) {
        alert('今日は既に完了しています');
        return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (lastChecked === yesterdayStr) {
        habit.streak++;
    } else if (lastChecked !== null) {
        habit.streak = 1;
    } else {
        habit.streak = 1;
    }

    habit.lastChecked = new Date().toISOString();
    habit.history.push(new Date().toISOString());

    // ストリーク節目で達成記録に自動追加
    const milestones = [7, 14, 30, 50, 100, 365];
    if (milestones.includes(habit.streak)) {
        addAchievementAuto(
            `習慣継続達成: ${habit.name}`,
            `${habit.streak}日連続達成しました！`,
            `habit_${id}_${habit.streak}`
        );
    }

    saveData();
    renderHabits();
}

// 習慣削除
function deleteHabit(id) {
    if (confirm('この習慣を削除しますか？')) {
        habits = habits.filter(h => h.id !== id);
        saveData();
        renderHabits();
    }
}

// アプリリセット
function resetApp() {
    if (confirm('生年月日を変更すると、全てのデータがリセットされます。よろしいですか？')) {
        localStorage.clear();
        location.reload();
    }
}

// ページ読み込み時に初期化
window.addEventListener('load', init);