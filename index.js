// Blog Post Manager

// Initialize theme from localStorage
let currentTheme = localStorage.getItem('blogTheme') || 'light';
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeButton();
}

// Initialize posts from localStorage
let posts = JSON.parse(localStorage.getItem('blogPosts')) || [
    {
        id: 1,
        title: 'The Midnight Garden',
        author: 'Joyce',
        type: 'poem',
        date: '2026-03-01',
        content: 'In the silence of midnight hour,\nWhere shadows dance with silver light,\nA garden blooms with hidden power,\nWith flowers of emerald and night.\n\nThe petals whisper ancient tales,\nOf dreams forgotten, love once known,\nAs moonlight weaves its silver trails,\nThrough gardens wild, forever sown.'
    },
    {
        id: 2,
        title: 'Echoes of Tomorrow',
        author: 'Washington',
        type: 'novel',
        date: '2026-02-28',
        content: 'In a world where reality bends and technology speaks, there lived a young writer named Maya. Her fingers danced across the keyboard each night, weaving tales of futures yet unseen. The city below hummed with life, but Maya existed in the spaces between words, in the silence between chapters. She discovered that every keystroke was a portal to another universe, and within those digital realms, she found herself.'
    },
    {
        id: 3,
        title: 'The Forgotten Library',
        author: 'Sarah Moon',
        type: 'novel',
        date: '2026-02-25',
        content: 'Behind the iron gates of a forgotten library lies a secret that has been kept for centuries. When young scholar Emma finds an ancient key in her grandmother\'s attic, her life changes forever. The library reveals itself, and within its countless shelves, she discovers books that tell stories of people she knows, people she loves, and people yet to be born. Each volume holds a truth about the interconnected nature of all souls.'
    },
    {
        id: 4,
        title: 'Whispers of the Ancient Woods',
        author: 'James Rivers',
        type: 'novel',
        date: '2026-02-20',
        content: 'Deep within the ancient woods, where sunlight struggles to penetrate the dense canopy, lives a community untouched by modern civilization. But when a stranger arrives with a map and a mission, everything changes. The forest has been protecting something precious for millennia, and now its guardians must decide whether to trust the outsider or defend their sacred homeland with everything they have.'
    }
];

let currentCategory = 'all';
let currentNovelIndex = 0;
let postIdCounter = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;

// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const postForm = document.getElementById('postForm');
const formSection = document.getElementById('addPostSection');
const allPostsSection = document.getElementById('allPostsSection');
const poemsSection = document.getElementById('poemsSection');
const novelsSection = document.getElementById('novelsSection');
const postFullView = document.getElementById('postFullView');
const novelExploreView = document.getElementById('novelExploreView');
// Theme Toggle Function
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('blogTheme', currentTheme);
    
    document.body.classList.toggle('dark-mode');
    updateThemeButton();
}

function updateThemeButton() {
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    
    if (currentTheme === 'dark') {
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light';
    } else {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark';
    }
}

// Event Listeners
navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        navButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        switchCategory(e.target.dataset.category);
    });
});

postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addPost();
});

// Switch between categories
function switchCategory(category) {
    currentCategory = category;
    
    // Hide all sections
    formSection.classList.remove('active');
    allPostsSection.classList.remove('active');
    poemsSection.classList.remove('active');
    novelsSection.classList.remove('active');

    // Show selected section
    switch(category) {
        case 'all':
            allPostsSection.classList.add('active');
            renderPosts('all', 'allPostsGrid');
            break;
        case 'poems':
            poemsSection.classList.add('active');
            renderPosts('poem', 'poemsGrid');
            break;
        case 'novels':
            novelsSection.classList.add('active');
            renderPosts('novel', 'novelsGrid');
            break;
        case 'add':
            formSection.classList.add('active');
            break;
    }
}

// Add new post
function addPost() {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const type = document.getElementById('type').value;
    const date = document.getElementById('date').value;
    const content = document.getElementById('content').value;

    if (!title || !author || !type || !date || !content) {
        alert('Please fill in all fields');
        return;
    }

    const newPost = {
        id: postIdCounter++,
        title,
        author,
        type,
        date,
        content
    };

    posts.unshift(newPost);
    localStorage.setItem('blogPosts', JSON.stringify(posts));

    // Reset form
    postForm.reset();
    alert('Post published successfully! 🎉');

    // Switch to all posts view
    document.querySelector('[data-category="all"]').click();
}

// Render posts
function renderPosts(type, gridId) {
    const grid = document.getElementById(gridId);
    const filteredPosts = type === 'all' ? posts : posts.filter(p => p.type === type);

    if (filteredPosts.length === 0) {
        grid.innerHTML = '<div class="empty-message">No posts yet. Be the first to share! ✨</div>';
        return;
    }

    if (type === 'novel') {
        // For novels, just show the explore button
        grid.innerHTML = '<button onclick="openNovelExplore()" style="background: linear-gradient(135deg, var(--green-dark) 0%, var(--purple-dark) 100%); color: white; padding: 15px 40px; font-size: 1.1em; border: none; border-radius: 8px; cursor: pointer; transition: all 0.3s;">📖 Explore Novels</button>';
        return;
    }

    grid.innerHTML = filteredPosts.map(post => `
        <div class="post-card ${post.type}">
            <div class="post-header">
                <h3>${escapeHtml(post.title)}</h3>
                <div class="post-meta">
                    <span class="post-type ${post.type}">${post.type.toUpperCase()}</span>
                    <span>${formatDate(post.date)}</span>
                </div>
                <div style="margin-top: 8px; color: var(--text-secondary); font-size: 0.95em;">By ${escapeHtml(post.author)}</div>
            </div>
            <div class="post-content">
                ${escapeHtml(post.content).replace(/\n/g, '<br>')}
            </div>
            <div class="post-footer">
                <button onclick="viewPost(${post.id})">Read More</button>
                <button class="delete" onclick="deletePost(${post.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// View full post on screen
function viewPost(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const titleEl = document.getElementById('fullTitle');
    const contentEl = document.getElementById('fullContent');

    titleEl.textContent = post.title;
    contentEl.innerHTML = `
        <div style="display: flex; gap: 15px; margin-bottom: 15px; flex-wrap: wrap;">
            <span class="post-type ${post.type}">${post.type.toUpperCase()}</span>
            <span style="color: var(--text-secondary);">By ${escapeHtml(post.author)}</span>
            <span style="color: var(--text-secondary);">${formatDate(post.date)}</span>
        </div>
        <hr style="border: none; border-top: 2px solid var(--border-color); margin: 15px 0;">
        <div style="line-height: 1.8; white-space: pre-wrap;">
            ${escapeHtml(post.content)}
        </div>
    `;

    postFullView.classList.add('active');
} 

// Close full-screen view
function closeFullView() {
    postFullView.classList.remove('active');
} 

// Delete post
function deletePost(postId) {
    if (confirm('Are you sure you want to delete this post?')) {
        posts = posts.filter(p => p.id !== postId);
        localStorage.setItem('blogPosts', JSON.stringify(posts));
        
        // Re-render current category
        const categoryBtn = document.querySelector(`[data-category="${currentCategory}"]`);
        if (categoryBtn) categoryBtn.click();
    }
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Close views when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === postFullView) {
        closeFullView();
    }
    if (e.target === novelExploreView) {
        closeNovelExplore();
    }
});

// Novel Explore Functions
function openNovelExplore() {
    const novels = posts.filter(p => p.type === 'novel');
    if (novels.length === 0) {
        alert('No novels available yet. Create one first!');
        return;
    }
    currentNovelIndex = 0;
    novelExploreView.classList.add('active');
    displayNovelCard();
}

function closeNovelExplore() {
    novelExploreView.classList.remove('active');
}

function displayNovelCard() {
    const novels = posts.filter(p => p.type === 'novel');
    if (novels.length === 0) return;

    const novel = novels[currentNovelIndex];
    const cardLarge = document.getElementById('novelCardLarge');
    const counter = document.getElementById('novelCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = currentNovelIndex === 0;
    nextBtn.disabled = currentNovelIndex === novels.length - 1;

    cardLarge.innerHTML = `
        <h3>${escapeHtml(novel.title)}</h3>
        <div class="by-author">by ${escapeHtml(novel.author)}</div>
        <div class="card-date">${formatDate(novel.date)}</div>
        <div class="content-preview">${escapeHtml(novel.content).replace(/\n/g, '<br>')}</div>
        <div class="card-actions">
            <button onclick="viewPost(${novel.id})">View Full</button>
            <button class="delete" onclick="deleteNovelFromExplore(${novel.id})">Delete</button>
        </div>
    `;

    counter.textContent = `${currentNovelIndex + 1} / ${novels.length}`;
}

function nextNovel() {
    const novels = posts.filter(p => p.type === 'novel');
    if (currentNovelIndex < novels.length - 1) {
        currentNovelIndex++;
        displayNovelCard();
    }
}

function previousNovel() {
    if (currentNovelIndex > 0) {
        currentNovelIndex--;
        displayNovelCard();
    }
}

function deleteNovelFromExplore(novelId) {
    if (confirm('Are you sure you want to delete this novel?')) {
        posts = posts.filter(p => p.id !== novelId);
        localStorage.setItem('blogPosts', JSON.stringify(posts));
        
        const novels = posts.filter(p => p.type === 'novel');
        if (novels.length === 0) {
            closeNovelExplore();
            document.querySelector('[data-category="novels"]').click();
        } else {
            if (currentNovelIndex >= novels.length) {
                currentNovelIndex = novels.length - 1;
            }
            displayNovelCard();
        }
    }
}

// Keyboard navigation for novel explore
document.addEventListener('keydown', (e) => {
    if (novelExploreView.classList.contains('active')) {
        if (e.key === 'ArrowLeft') previousNovel();
        if (e.key === 'ArrowRight') nextNovel();
        if (e.key === 'Escape') closeNovelExplore();
    }
});
