/**
 * Api.js - Community Feed Logic
 * Handles GET requests, search, filter, and sorting
 */

let allPosts = [];
let displayedPostsCount = 9;
const POSTS_INCREMENT = 6;

document.addEventListener('DOMContentLoaded', () => {
    const postsGrid = document.getElementById('posts-grid');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const loadMoreBtn = document.getElementById('load-more-btn');

    // Initial Fetch
    fetchPosts();

    // Event Listeners
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            filterAndRenderPosts();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            filterAndRenderPosts();
        });
    }

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            displayedPostsCount += POSTS_INCREMENT;
            filterAndRenderPosts();
        });
    }
});

/**
 * Fetch posts from API
 */
function fetchPosts() {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch posts');
            return response.json();
        })
        .then(data => {
            // Transform data to add some "MindSpace" flavor (categories, dates)
            allPosts = data.map(post => ({
                ...post,
                category: getRandomCategory(),
                date: getRandomDate(),
                author: `Student #${post.userId}${post.id}`
            }));
            filterAndRenderPosts();
        })
        .catch(error => {
            console.error('Error fetching posts:', error);
            const grid = document.getElementById('posts-grid');
            Components.showError(grid, 'We couldn\'t load the community feed. Please try again later.');
        });
}

/**
 * Filter, Sort and Render posts
 */
function filterAndRenderPosts() {
    const grid = document.getElementById('posts-grid');
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const sortBy = document.getElementById('sort-select').value;
    const loadMoreBtn = document.getElementById('load-more-btn');

    // Filter
    let filtered = allPosts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) || 
        post.body.toLowerCase().includes(searchTerm)
    );

    // Sort
    if (sortBy === 'alphabetical') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'oldest') {
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else { // newest
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Slice for "Load More"
    const visiblePosts = filtered.slice(0, displayedPostsCount);

    // Render
    if (visiblePosts.length === 0) {
        grid.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1; padding: 50px;">
                <h3>No insights found matching "${searchTerm}"</h3>
                <p>Try searching for different keywords or clear the search.</p>
            </div>
        `;
        loadMoreBtn.style.display = 'none';
        return;
    }

    grid.innerHTML = visiblePosts.map(post => `
        <article class="glass-card api-card fade-up visible">
            <span class="badge ${getCategoryClass(post.category)} mb-1">${post.category}</span>
            <h3 class="mb-1">${truncate(post.title, 40)}</h3>
            <p class="muted-text mb-2">${truncate(post.body, 100)}</p>
            <div class="card-footer">
                <span style="font-size: 0.85rem; font-weight: 600;">${post.author}</span>
                <span style="font-size: 0.8rem; color: var(--muted-text);">${formatDate(post.date)}</span>
            </div>
        </article>
    `).join('');

    // Toggle Load More button
    if (displayedPostsCount >= filtered.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// Helpers
function getRandomCategory() {
    const cats = ['Productivity', 'Mental Health', 'Study Tips', 'Wellness', 'Motivation'];
    return cats[Math.floor(Math.random() * cats.length)];
}

function getCategoryClass(cat) {
    switch(cat) {
        case 'Productivity': return 'badge-primary';
        case 'Mental Health': return 'badge-secondary';
        case 'Wellness': return 'badge-accent';
        default: return 'badge-primary';
    }
}

function getRandomDate() {
    const start = new Date(2024, 0, 1);
    const end = new Date();
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function truncate(str, n) {
    return (str.length > n) ? str.substr(0, n - 1) + '...' : str;
}
