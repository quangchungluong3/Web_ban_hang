document.addEventListener('DOMContentLoaded', () => {
    // Mock Data for News Articles
    const articles = [
        {
            id: 1,
            title: "Phát hiện mới về nguồn nước trên Sao Hỏa mang lại hy vọng về sự sống",
            excerpt: "Các nhà khoa học vừa công bố phát hiện những dải băng và dấu vết của nước ngầm có thể là chìa khóa để tìm hiểu về sự sống trên hành tinh đỏ.",
            imageUrl: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            category: "Khoa học",
            date: "14/05/2024",
            isFeatured: true
        },
        {
            id: 2,
            title: "Ngân hàng trung ương quyết định giữ nguyên lãi suất trong tháng 5",
            excerpt: "Quyết định này nhằm ổn định thị trường và kiểm soát lạm phát đang có dấu hiệu tăng nhẹ trong quý vừa qua.",
            imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Kinh doanh",
            date: "14/05/2024",
            isFeatured: false
        },
        {
            id: 3,
            title: "Công nghệ AI mới có thể chẩn đoán bệnh chính xác hơn bác sĩ",
            excerpt: "Một mô hình AI mới được phát triển có khả năng phân tích hình ảnh y tế và đưa ra chẩn đoán chính xác đến 99% trong một số trường hợp.",
            imageUrl: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Công nghệ",
            date: "13/05/2024",
            isFeatured: false
        },
        {
            id: 4,
            title: "Đội tuyển bóng đá quốc gia giành chiến thắng lịch sử tại giải đấu châu lục",
            excerpt: "Trận đấu kịch tính kéo dài 120 phút kết thúc với tỷ số sát nút, mang về chiếc cúp vô địch đầu tiên sau 20 năm chờ đợi.",
            imageUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Thể thao",
            date: "13/05/2024",
            isFeatured: false
        },
        {
            id: 5,
            title: "Lễ hội âm nhạc mùa hè thu hút hàng trăm nghìn người tham dự",
            excerpt: "Sự kiện âm nhạc lớn nhất trong năm đã quy tụ nhiều ngôi sao hàng đầu, mang đến những màn trình diễn sôi động và hoành tráng.",
            imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Giải trí",
            date: "12/05/2024",
            isFeatured: false
        },
        {
            id: 6,
            title: "Xu hướng làm việc từ xa tiếp tục gia tăng sau đại dịch",
            excerpt: "Nhiều công ty đang chuyển sang mô hình làm việc linh hoạt, cho phép nhân viên kết hợp làm việc tại văn phòng và tại nhà.",
            imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "Đời sống",
            date: "12/05/2024",
            isFeatured: false
        }
    ];

    const trendingNews = [
        "Thị trường chứng khoán chao đảo sau tin tức từ FED",
        "Bộ phim bom tấn mới phá kỷ lục phòng vé cuối tuần",
        "Cảnh báo bão mạnh đổ bộ vào bờ biển miền Trung",
        "Giá vàng bất ngờ tăng vọt chạm đỉnh kỷ lục mới",
        "Khám phá điểm du lịch mới nổi đang được giới trẻ săn đón"
    ];

    // DOM Elements
    const featuredNewsContainer = document.getElementById('featured-news-container');
    const latestNewsContainer = document.getElementById('latest-news-container');
    const trendingNewsContainer = document.getElementById('trending-news-container');

    // Function to render Featured News
    function renderFeaturedNews() {
        const featuredArticle = articles.find(article => article.isFeatured);
        if (featuredArticle) {
            const html = `
                <article class="featured-article">
                    <img src="${featuredArticle.imageUrl}" alt="${featuredArticle.title}">
                    <div class="featured-content">
                        <span class="meta">${featuredArticle.category} &bull; ${featuredArticle.date}</span>
                        <h2><a href="#">${featuredArticle.title}</a></h2>
                        <p>${featuredArticle.excerpt}</p>
                    </div>
                </article>
            `;
            featuredNewsContainer.innerHTML = html;
        }
    }

    // Function to render Latest News
    function renderLatestNews() {
        const latestArticles = articles.filter(article => !article.isFeatured);
        let html = '';

        latestArticles.forEach(article => {
            html += `
                <article class="news-card">
                    <img src="${article.imageUrl}" alt="${article.title}">
                    <div class="news-card-content">
                        <span class="meta">${article.category} &bull; ${article.date}</span>
                        <h3><a href="#">${article.title}</a></h3>
                        <p>${article.excerpt}</p>
                    </div>
                </article>
            `;
        });

        latestNewsContainer.innerHTML = html;
    }

    // Function to render Trending News
    function renderTrendingNews() {
        let html = '';
        trendingNews.forEach((news, index) => {
            html += `
                <li class="trending-item">
                    <div class="trending-number">${index + 1}</div>
                    <div class="trending-title"><a href="#">${news}</a></div>
                </li>
            `;
        });
        trendingNewsContainer.innerHTML = html;
    }

    // Initialize rendering
    renderFeaturedNews();
    renderLatestNews();
    renderTrendingNews();
});
