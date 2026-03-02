// 掘金风格博客 - JavaScript交互

// 模拟文章数据
const articles = [
  {
    id: 1,
    title: '深入理解JavaScript闭包与作用域链',
    author: '前端小二',
    avatar: 'https://picsum.photos/40/40?random=1',
    cover: 'https://picsum.photos/320/200?random=11',
    views: '3.2k',
    likes: 245,
    comments: 32,
    tags: ['JavaScript', '前端'],
    time: '2小时前'
  },
  {
    id: 2,
    title: 'React 19 新特性详解：Compiler改变了什么？',
    author: 'React研究者',
    avatar: 'https://picsum.photos/40/40?random=2',
    cover: 'https://picsum.photos/320/200?random=12',
    views: '5.8k',
    likes: 512,
    comments: 89,
    tags: ['React', '前端'],
    time: '4小时前'
  },
  {
    id: 3,
    title: 'Vue3 Composition API 最佳实践指南',
    author: 'Vue大法好',
    avatar: 'https://picsum.photos/40/40?random=3',
    cover: 'https://picsum.photos/320/200?random=13',
    views: '4.1k',
    likes: 328,
    comments: 45,
    tags: ['Vue', '前端'],
    time: '6小时前'
  },
  {
    id: 4,
    title: 'TypeScript 5.3 新特性一览',
    author: 'TypeScript入门',
    avatar: 'https://picsum.photos/40/40?random=4',
    cover: 'https://picsum.photos/320/200?random=14',
    views: '2.9k',
    likes: 189,
    comments: 23,
    tags: ['TypeScript', '前端'],
    time: '8小时前'
  },
  {
    id: 5,
    title: 'Node.js 性能优化实战',
    author: '后端架构师',
    avatar: 'https://picsum.photos/40/40?random=5',
    cover: 'https://picsum.photos/320/200?random=15',
    views: '6.3k',
    likes: 478,
    comments: 67,
    tags: ['Node.js', '后端'],
    time: '10小时前'
  },
  {
    id: 6,
    title: '手写一个简易版Webpack打包器',
    author: '工程化专家',
    avatar: 'https://picsum.photos/40/40?random=6',
    cover: 'https://picsum.photos/320/200?random=16',
    views: '3.7k',
    likes: 267,
    comments: 41,
    tags: ['Webpack', '工程化'],
    time: '12小时前'
  },
  {
    id: 7,
    title: 'GraphQL vs RESTful：如何选择？',
    author: 'API设计师',
    avatar: 'https://picsum.photos/40/40?random=7',
    cover: 'https://picsum.photos/320/200?random=17',
    views: '2.4k',
    likes: 156,
    comments: 28,
    tags: ['GraphQL', 'API'],
    time: '1天前'
  },
  {
    id: 8,
    title: 'Docker容器化部署全流程',
    author: 'DevOps工程师',
    avatar: 'https://picsum.photos/40/40?random=8',
    cover: 'https://picsum.photos/320/200?random=18',
    views: '8.2k',
    likes: 623,
    comments: 95,
    tags: ['Docker', 'DevOps'],
    time: '1天前'
  },
  {
    id: 9,
    title: 'HTTP/3 协议详解与性能提升',
    author: '网络工程师',
    avatar: 'https://picsum.photos/40/40?random=9',
    cover: 'https://picsum.photos/320/200?random=19',
    views: '4.5k',
    likes: 312,
    comments: 38,
    tags: ['HTTP', '网络'],
    time: '2天前'
  }
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  renderArticles();
  initLoadMore();
  initSearch();
});

// ===== 轮播图 =====
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');

function initCarousel() {
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => changeSlide(-1));
    nextBtn.addEventListener('click', () => changeSlide(1));
  }
  
  // 自动轮播
  setInterval(() => changeSlide(1), 5000);
}

function changeSlide(direction) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

// ===== 文章列表 =====
let displayedArticles = 5;

function renderArticles() {
  const articleList = document.getElementById('articleList');
  if (!articleList) return;
  
  const articlesToShow = articles.slice(0, displayedArticles);
  articleList.innerHTML = articlesToShow.map(article => createArticleCard(article)).join('');
}

function createArticleCard(article) {
  return `
    <article class="article-card">
      <div class="article-cover">
        <img src="${article.cover}" alt="${article.title}" loading="lazy">
      </div>
      <div class="article-content">
        <h3 class="article-title">${article.title}</h3>
        <div class="article-meta">
          <div class="article-author">
            <img src="${article.avatar}" alt="${article.author}">
            <span>${article.author}</span>
          </div>
          <div class="article-info">
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
              ${article.views}
            </span>
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              ${article.likes}
            </span>
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/>
              </svg>
              ${article.comments}
            </span>
          </div>
        </div>
        <div class="tag-list-mini">
          ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

// ===== 加载 initLoadMore()更多 =====
function initLoadMore() {
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (!loadMoreBtn) return;
  
  loadMoreBtn.addEventListener('click', () => {
    displayedArticles += 5;
    
    if (displayedArticles >= articles.length) {
      loadMoreBtn.textContent = '没有更多了';
      loadMoreBtn.disabled = true;
    }
    
    renderArticles();
    
    // 滚动到新加载的内容
    const lastArticle = document.querySelector('.article-card:last-child');
    if (lastArticle) {
      lastArticle.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// ===== 搜索功能 =====
function initSearch() {
  const searchInput = document.querySelector('.search-input');
  if (!searchInput) return;
  
  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      const keyword = searchInput.value.trim();
      if (keyword) {
        alert(`搜索功能演示：搜索 "${keyword}"`);
        // 实际项目中这里会调用搜索API
      }
    }
  });
}

// ===== Tab 切换 =====
const tabItems = document.querySelectorAll('.tab-item');
tabItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    tabItems.forEach(t => t.classList.remove('active'));
    item.classList.add('active');
    
    // 模拟切换内容
    const tabName = item.textContent;
    console.log(`切换到: ${tabName}`);
    
    // 重新渲染文章（这里可以加入不同的排序逻辑）
    if (tabName === '最新') {
      // 按时间排序
      displayedArticles = 5;
      renderArticles();
    } else if (tabName === '热榜') {
      // 按热度排序
      displayedArticles = 5;
      renderArticles();
    }
  });
});

// ===== 关注按钮 =====
const followBtn = document.querySelector('.follow-btn');
if (followBtn) {
  followBtn.addEventListener('click', () => {
    const isFollowing = followBtn.textContent === '已关注';
    followBtn.textContent = isFollowing ? '关注作者' : '已关注';
    followBtn.style.background = isFollowing ? '#1475FF' : '#e5e5e5';
    followBtn.style.color = isFollowing ? '#fff' : '#1f1f1f';
  });
}

// ===== 登录按钮 =====
const loginBtn = document.querySelector('.login-btn');
if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    alert('登录功能演示');
  });
}

// ===== 写文章按钮 =====
const writeBtn = document.querySelector('.write-btn');
if (writeBtn) {
  writeBtn.addEventListener('click', () => {
    alert('写文章功能演示');
  });
}

// ===== 平滑滚动 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

console.log('掘金风格博客已加载完成！');
