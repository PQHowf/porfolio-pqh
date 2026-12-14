/** English copy for the existing Vietnamese portfolio, including the slide view. */
(() => {
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const en = {
    'Porfolio Phạm Quốc Huy': 'Pham Quoc Huy | Portfolio',
    'Sáng tạo nội dung AI, Biên tập Video và Phát triển Website/Phần mềm.': 'Video editing, AI video creation, and web and software development.',
    'Creative & Developer': 'Video Editor & AI Video Creator',
    'Editor': 'Video Editor',
    'Content Creator': 'AI Content Creator',
    'AI Video & Storytelling': 'AI Video Creation & Visual Storytelling',
    'Workflow / Automation AI': 'AI Workflows & Automation',
    'Fullstack': 'Full-Stack',
    'Fullstack Dev': 'Full-Stack Developer',
    'Fullstack Developer': 'Full-Stack Developer',
    'Fullstack Web Developer': 'Full-Stack Web Developer',
    'Fullstack Web Development': 'Full-Stack Web Development',
    'Frontend & Backend Cloud': 'Frontend & Backend with Cloud Deployment',
    'Web Application & Mobile Responsive': 'Responsive Web Application',
    'SPA & MVC Architecture': 'Single-Page Application (SPA) & MVC Architecture',
    'Storytelling - Vlog': 'AI Storytelling & Vlogs',
    'VFX': 'Visual Effects (VFX)',
    'Affiliate': 'Affiliate Marketing',
    'TVC AsianAcademy': 'AsianAcademy TV Commercial',
    'Trang chủ': 'Home',
    'Thông tin': 'About',
    'Thông tin cá nhân': 'About me',
    'Kinh nghiệm': 'Experience',
    'Kinh nghiệm chuyên môn': 'Experience',
    'Sản phẩm AI': 'AI Video Work',
    'Biên tập video': 'Video Editing',
    'Lập trình': 'Development',
    'Dự án Lập trình': 'Development Projects',
    'Liên hệ': 'Contact',
    'Thông tin Liên hệ': 'Contact',
    'Content Creator • Video Editor • Writer • Software Developer': 'Video Editor • AI Video Creator • Content Writer • Developer',
    'Khám phá Portfolio': 'Explore My Work',
    'Liên hệ hợp tác': 'Get in Touch',
    'Liên hệ hợp tác ↗': 'Get in Touch ↗',
    '1+ Năm': '1+ Years',
    'Kinh nghiệm thực chiến': 'Hands-on Experience',
    'Kỹ thuật & Xu hướng mới': 'New Tools & Trends',
    'Website & Desktop Apps': 'Websites & Desktop Apps',
    'Cuộn xuống': 'Scroll Down',
    'Giới thiệu tổng quan về bản thân, học vấn và định hướng phát triển': 'A little about me, my background, and what I do',
    'Họ và tên': 'Full Name',
    'Ngày sinh': 'Date of Birth',
    'Học vấn': 'Education',
    'Học vấn & Chuyên ngành': 'Education & Major',
    'Đại học Khoa học Huế - Công nghệ thông tin': 'University of Sciences, Hue University — Information Technology',
    'Đam mê công nghệ & Luôn chủ động học hỏi': 'Passionate About Technology & Always Learning',
    'Tốt nghiệp ngành': 'I graduated in',
    'Công nghệ thông tin': 'Information Technology',
    'với sự đam mê công nghệ và luôn chủ động học hỏi. Là người chăm chỉ, có tinh thần trách nhiệm và kiên trì trong công việc. Có thể học và thành thạo với những thứ mới trong khoảng thời gian ngắn. Mong muốn được phát triển bản thân trong môi trường chuyên nghiệp và tích luỹ thêm nhiều kinh nghiệm trong công việc.': 'and have a strong interest in technology and continuous learning. I work with care, take responsibility for my projects, and adapt quickly to new tools. I am looking to keep growing through meaningful creative work and professional collaboration.',
    'Tốt nghiệp ngành Công nghệ thông tin với sự đam mê công nghệ và luôn chủ động học hỏi. Là người chăm chỉ, có tinh thần trách nhiệm và kiên trì trong công việc. Có thể học và thành thạo với những thứ mới trong khoảng thời gian ngắn. Mong muốn được phát triển bản thân trong môi trường chuyên nghiệp và tích luỹ thêm nhiều kinh nghiệm trong công việc.': 'I graduated in Information Technology and have a strong interest in technology and continuous learning. I work with care, take responsibility for my projects, and adapt quickly to new tools. I am looking to keep growing through meaningful creative work and professional collaboration.',
    'Kỹ năng & Công cụ nổi bật:': 'Featured Skills & Tools:',
    'Trong hơn một năm qua, tôi đã tích luỹ được nhiều kinh nghiệm đa dạng khi làm việc với các cá nhân, đội ngũ công ty và các nhà sáng tạo khác.': 'Over the past year, I have gained hands-on experience working with individuals, teams, and fellow creators.',
    'Sáng tạo nội dung video và hình ảnh theo xu hướng bằng AI cho mạng xã hội và nhãn hàng.': 'Create trend-driven, AI-generated videos and images for social media and brands.',
    '✓ Kể chuyện bằng hình ảnh AI (Storytelling)': '✓ Visual storytelling with AI',
    '✓ Nội dung bắt trend đa nền tảng (TikTok, Reels, Shorts)': '✓ Trend-driven content for TikTok, Instagram Reels, and YouTube Shorts',
    '✓ Tối ưu chuyển đổi qua Video Marketing': '✓ Conversion optimization through video marketing',
    'Xem sản phẩm AI ↗': 'View AI Video Work ↗',
    'Biên tập video theo yêu cầu và ứng dụng các xu hướng vào nội dung.': 'Edit videos to a brief while adapting current visual trends to the content.',
    '✓ Dựng phim, cắt ghép và timing nhịp điệu chuyên nghiệp': '✓ Video editing, cutting, and professional pacing',
    '✓ Chỉnh màu (Color Grading) & Thiết kế âm thanh (Sound FX)': '✓ Color grading and sound design',
    '✓ Sản xuất TVC quảng cáo & video thời trang thương hiệu': '✓ TV commercials and branded fashion videos',
    'Xem video biên tập ↗': 'View Edited Videos ↗',
    'Lên ý tưởng và sáng tạo nội dung quảng cáo, thương hiệu và SEO theo yêu cầu khách hàng hoặc định hướng riêng.': 'Develop ideas and write advertising, brand, and SEO content based on each client brief.',
    '✓ Viết kịch bản video viral (Hook, Story, Call-to-action)': '✓ Video scripts with a hook, story, and call to action',
    '✓ Định hướng tiếng nói thương hiệu (Brand Voice)': '✓ Brand voice development',
    '✓ Bài viết chuẩn SEO và nội dung quảng cáo đa kênh': '✓ SEO-optimized articles and cross-channel advertising copy',
    'Phát triển website, app desktop với cả Frontend và Backend, ứng dụng vào quản lý.': 'Build websites and desktop applications, covering both frontend and backend development.',
    '✓ Thiết kế giao diện hiện đại, tối ưu trải nghiệm người dùng': '✓ Modern UI design and UX optimization',
    '✓ Xây dựng hệ thống Backend, Database & Cloud Deployment': '✓ Backend systems, databases, and cloud deployment',
    '✓ Sản phẩm thực tế: quanlychitieu.cloud, coffood.top': '✓ Live projects: quanlychitieu.cloud and coffood.top',
    'Xem dự án website ↗': 'View Web Projects ↗',
    'Các sản phẩm video được sáng tạo bằng AI, tập trung vào storytelling, quảng cáo và nội dung trending cho mạng xã hội.': 'AI-generated videos focused on storytelling, advertising, and trending social media content.',
    'Trình duyệt không hỗ trợ thẻ video.': 'Your browser does not support video playback.',
    'Nghệ thuật kể chuyện bằng AI': 'Visual storytelling with AI',
    'Xem chi tiết ↗': 'Watch Video ↗',
    'Kỹ xảo hình ảnh & Hiệu ứng ảo': 'Visual effects (VFX)',
    'Phim ngắn kinh dị kịch tính': 'A suspenseful horror short',
    'Video tiếp thị sản phẩm chuyển đổi cao': 'Conversion-focused affiliate marketing video',
    'Biên tập và tối ưu video theo yêu cầu, kết hợp xu hướng mới để nâng cao hiệu quả nội dung.': 'Edit and refine videos for each brief, using current styles to make the message clearer and more engaging.',
    'Video chiến dịch truyền thông thương hiệu với kỹ thuật dựng split-screen bắt trend.': 'A brand social campaign video featuring split-screen editing and upbeat trend-driven pacing.',
    'Video thời trang & phong cách thương hiệu cao cấp với nhịp điệu cắt dựng hiện đại.': 'A branded fashion video with a premium aesthetic, modern editing, and rhythmic pacing.',
    'Video TVC giới thiệu học viện với kỹ thuật dựng hình ảnh, âm thanh chuẩn truyền thông chuyên nghiệp.': 'An academy TV commercial with professional video editing and sound design.',
    'Phóng to xem đầy đủ ↗': 'Watch Full Video ↗',
    'Phóng to ↗': 'Expand ↗',
    'Bài gốc ↗': 'Original Post ↗',
    'Bài viết TikTok': 'TikTok Post',
    'lượt xem': 'views',
    '▶ 119.8K lượt xem': '▶ 119.8K views',
    'Thích': 'Likes',
    'Bình luận': 'Comments',
    'Lưu': 'Saves',
    'Chia sẻ': 'Shares',
    'Lượt thích': 'Likes',
    'Lượt lưu': 'Saves',
    'Lượt chia sẻ': 'Shares',
    'Số liệu bài viết': 'Post metrics',
    'Tài khoản đã xác minh': 'Verified account',
    'Xem kênh @vietjetvietnam trên TikTok': 'View @vietjetvietnam on TikTok',
    'Mở bài viết gốc trên TikTok': 'Open original post on TikTok',
    'Truy cập quanlychitieu.cloud ↗': 'Visit quanlychitieu.cloud ↗',
    'Hệ thống quản lý tài chính và chi tiêu thông minh chạy trên nền tảng đám mây. Giúp cá nhân và nhóm theo dõi ngân sách, thống kê dòng tiền với biểu đồ trực quan, đồng bộ dữ liệu bảo mật và hiệu năng mượt mà trên mọi thiết bị.': 'A cloud-based personal finance and expense tracker. Individuals and teams can manage budgets, explore cash flow charts, and sync their data across devices.',
    'Vai trò:': 'Role:',
    'Kiến trúc:': 'Architecture:',
    'Nền tảng:': 'Platform:',
    'Bảo mật:': 'Security:',
    'Xác thực người dùng & Dữ liệu đám mây': 'User authentication & cloud data security',
    'Truy cập quanlychitieu.cloud': 'Visit quanlychitieu.cloud',
    'Đặt hàng dự án tương tự': 'Discuss a Similar Project',
    'Nền tảng khám phá địa điểm ăn uống & cà phê chill chất lượng. Tích hợp tính năng quay ngẫu nhiên "Hôm nay ăn gì?", tìm kiếm thông minh theo món ngon & địa chỉ, bộ lọc theo từng thành phố và hệ thống gợi ý món từ người dùng thật.': 'A food and café discovery platform with a random "What should we eat today?" picker, search by dish or location, city filters, and community recommendations.',
    'Tính năng nổi bật:': 'Key Features:',
    'Quán ăn, Cafe, Vòng quay ngẫu nhiên': 'Restaurants, cafés, and random picker',
    'Giao diện:': 'Interface:',
    'Modern UI/UX, Chuẩn Mobile-First': 'Modern, mobile-first UI/UX',
    'Truy cập coffood.top': 'Visit coffood.top',
    'Truy cập coffood.top ↗': 'Visit coffood.top ↗',
    'Sẵn sàng kết nối và hợp tác trong các dự án sáng tạo nội dung, biên tập video và phát triển phần mềm.': 'Available to collaborate on content creation, video editing, and software projects.',
    'Sao chép': 'Copy',
    'Số điện thoại': 'Phone',
    'Gọi / Sao chép': 'Call / Copy',
    'Khu vực làm việc': 'Location',
    'Huế, Việt Nam': 'Hue, Vietnam',
    'Toàn quốc / Remote': 'Vietnam-wide / Remote',
    'Facebook cá nhân': 'Personal Facebook',
    'Ghé thăm': 'Visit',
    '© 2026 Phạm Quốc Huy • Portfolio cá nhân. All rights reserved.': '© 2026 Pham Quoc Huy • Personal portfolio. All rights reserved.',
    'Về đầu trang ↑': 'Back to Top ↑',
    '✕ Đóng Trình Chiếu': '✕ Close Presentation',
    'Slide Trước': 'Previous Slide',
    'Slide Tiếp': 'Next Slide',
    'Đã sao chép vào bộ nhớ tạm!': 'Copied to clipboard!',
    '• PORTFOLIO • PHẠM QUỐC HUY • CREATIVE • DEVELOPER •': '• PORTFOLIO • PHAM QUOC HUY • VIDEO EDITOR • AI CREATOR •',
    '• PORTFOLIO • PHẠM QUỐC HUY • CREATIVE •': '• PORTFOLIO • PHAM QUOC HUY • CREATIVE •',
    'Main Navigation': 'Main navigation',
    'Mở menu': 'Open menu',
    'Đóng menu': 'Close menu',
    'Cuộn xuống để xem chi tiết': 'Scroll down to explore',
    'Ảnh chân dung Phạm Quốc Huy': 'Portrait of Pham Quoc Huy',
    'Bấm để xem video': 'Click to play video',
    'Bật/Tắt âm thanh': 'Toggle sound',
    'Mở trang web quanlychitieu.cloud': 'Open quanlychitieu.cloud',
    'quanlychitieu.cloud trên màn hình laptop': 'quanlychitieu.cloud on a laptop screen',
    'Mở trang web coffood.top': 'Open coffood.top',
    'coffood.top trên màn hình laptop': 'coffood.top on a laptop screen',
    'Sao chép email': 'Copy email',
    'Sao chép số điện thoại': 'Copy phone number',
    'Mở Facebook': 'Open Facebook',
    'Trở về chế độ Web': 'Return to web view',
    'Slide trước': 'Previous slide',
    'Slide tiếp theo': 'Next slide',
    'Đóng video': 'Close video',
    'Nhấp để bật tiếng': 'Click to turn on sound',
    'Đang ở chế độ Slide Canva. Dùng phím mũi tên ← → để chuyển trang': 'Presentation mode is on. Use the ← → arrow keys to change slides.',
    'Sao chép thất bại, vui lòng chọn thủ công.': 'Copy failed. Please select the text manually.'
  };

  const textNodes = [];
  const attributes = [];
  const translatedAttributes = ['alt', 'aria-label', 'title', 'content', 'data-title'];
  let language = 'vi';

  function translate(value) {
    return language === 'en' ? (en[normalize(value)] || value) : value;
  }

  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'vi';
    document.documentElement.lang = language;
    document.title = language === 'en' ? en['Porfolio Phạm Quốc Huy'] : 'Porfolio Phạm Quốc Huy';

    textNodes.forEach(({ node, original }) => {
      const key = normalize(original);
      if (!en[key]) return;
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      node.textContent = language === 'en' ? `${leading}${en[key]}${trailing}` : original;
    });
    attributes.forEach(({ element, name, original }) => {
      element.setAttribute(name, translate(original));
    });
    document.querySelectorAll('.language-option').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    document.querySelectorAll('.language-switch').forEach(switcher => {
      switcher.setAttribute('aria-label', language === 'en' ? 'Choose language' : 'Chọn ngôn ngữ');
      switcher.dataset.active = language;
    });
    try { localStorage.setItem('portfolio-language', language); } catch (_) { /* Storage may be disabled. */ }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest('script, style, .language-switch')) continue;
      textNodes.push({ node, original: node.textContent });
    }
    document.querySelectorAll('*').forEach(element => {
      translatedAttributes.forEach(name => {
        if (element.hasAttribute(name)) attributes.push({ element, name, original: element.getAttribute(name) });
      });
    });
    let saved = 'vi';
    try { saved = localStorage.getItem('portfolio-language') || 'vi'; } catch (_) { /* Use Vietnamese by default. */ }
    setLanguage(saved);
    document.querySelectorAll('.language-option').forEach(button => {
      button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
  });

  window.portfolioI18n = { get language() { return language; }, setLanguage, t: translate };
})();
