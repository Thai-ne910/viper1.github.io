document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS with error handling
    try {
        if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        once: true,
                offset: 100,
                disable: 'mobile' // Disable on mobile for better performance
    });
        }
    } catch (error) {
        console.warn('AOS library not loaded or error occurred:', error);
    }

    // Cache DOM elements for better performance
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    const progressBar = document.getElementById('progressBar');
    const contactForm = document.getElementById('contactForm');

    // Validate DOM elements exist
    if (!navMenu || !hamburger) {
        console.error('Required navigation elements not found');
        return;
    }

    // Hàm để hiển thị section được chỉ định và ẩn các section khác
// Hàm để hiển thị section được chỉ định và ẩn các section khác
function showSection(targetId) {
    if (!targetId || typeof targetId !== 'string') {
        console.warn('Invalid targetId provided:', targetId);
        return;
    }

    // Ẩn tất cả các section và xóa class animation cũ
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.display = 'none';
        section.classList.remove('section-fade-in'); // Xóa class để animation có thể chạy lại lần sau
    });

    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        // Sử dụng display 'flex' cho trang chủ và 'block' cho các trang khác
        const displayStyle = targetId === '#home' ? 'flex' : 'block';
        targetSection.style.display = displayStyle;

        // Thêm class để kích hoạt animation FADE IN
        targetSection.classList.add('section-fade-in');

        // Kích hoạt lại animation cho thanh kỹ năng khi chuyển đến trang Sở thích
        if (targetId === '#skills') {
            const skillBars = targetSection.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                if (bar && bar.getAttribute('data-width')) {
                    bar.style.width = '0%'; // Reset trước
                    // Use requestAnimationFrame for smoother animations
                    requestAnimationFrame(() => {
                        setTimeout(() => {
                            bar.style.width = bar.getAttribute('data-width');
                        }, 200);
                    });
                }
            });
        }

        // Kích hoạt lại AOS animation cho section được hiển thị
        if (typeof AOS !== 'undefined') {
            try {
                AOS.refresh();
            } catch (error) {
                console.warn('Error refreshing AOS:', error);
            }
        }

        // Update URL hash without scrolling
        if (history.pushState) {
            history.pushState(null, null, targetId);
        }
    } else {
        console.warn('Target section not found:', targetId);
    }
}

    // Gắn sự kiện click cho tất cả các link điều hướng (bao gồm cả các nút trong hero)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Ngăn hành vi mặc định của thẻ <a>
            const targetId = this.getAttribute('href');
            
            if (targetId) {
            showSection(targetId);

            // Tự động đóng menu trên mobile khi chọn một mục
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // Mobile menu toggle with accessibility
    hamburger.addEventListener('click', () => {
        const isActive = navMenu.classList.contains('active');
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', !isActive);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Typing effect for hero subtitle with error handling
    const subtitle = document.querySelector('.hero .subtitle');
    if (subtitle) {
    const text = 'Nttu Dev'; // Giữ nguyên text gốc từ HTML
    let index = 0;
        let typingInterval;

    function typeWriter() {
        if (index < text.length) {
            subtitle.innerHTML = text.slice(0, index + 1) + '<span class="cursor">|</span>';
            index++;
                typingInterval = setTimeout(typeWriter, 100);
        } else {
            // Ẩn con trỏ sau khi gõ xong
            const cursor = subtitle.querySelector('.cursor');
            if (cursor) {
                cursor.style.display = 'none';
            }
        }
    }

    // Bắt đầu hiệu ứng gõ chữ
    setTimeout(typeWriter, 1000);

        // Cleanup typing effect when section changes
        const cleanupTyping = () => {
            if (typingInterval) {
                clearTimeout(typingInterval);
            }
        };

        // Add cleanup to showSection function
        const originalShowSection = showSection;
        showSection = function(targetId) {
            cleanupTyping();
            originalShowSection(targetId);
        };
    }

    // Contact form submission with validation
    if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
            
            // Basic form validation
            const formData = new FormData(this);
            const name = formData.get('name')?.trim();
            const email = formData.get('email')?.trim();
            const subject = formData.get('subject')?.trim();
            const message = formData.get('message')?.trim();

            if (!name || !email || !subject || !message) {
                alert('Vui lòng điền đầy đủ thông tin!');
                return;
            }

            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Vui lòng nhập email hợp lệ!');
                return;
            }

            // Show success message
        alert('Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi trong thời gian sớm nhất.');
        contactForm.reset();
    });
    }
    
    // Mặc định, khi tải trang, chỉ hiển thị trang chủ
    showSection('#home');

    // Thêm event listener cho các project card để đảm bảo chúng hoạt động
    document.addEventListener('click', function(e) {
        // Kiểm tra nếu click vào project link
        if (e.target.closest('.project-link')) {
            const link = e.target.closest('.project-link');
            const href = link.getAttribute('href');
            
            // Nếu có href và không phải là anchor link
            if (href && !href.startsWith('#')) {
                // Mở link trong tab mới
                window.open(href, '_blank', 'noopener,noreferrer');
            }
        }

        // Thêm click event cho toàn bộ project card
        if (e.target.closest('.project-card')) {
            const card = e.target.closest('.project-card');
            const links = card.querySelectorAll('.project-link');
            
            // Nếu click vào card nhưng không phải vào link, mở link đầu tiên
            if (!e.target.closest('.project-link') && links.length > 0) {
                const firstLink = links[0];
                const href = firstLink.getAttribute('href');
                if (href && !href.startsWith('#')) {
                    window.open(href, '_blank', 'noopener,noreferrer');
                }
            }
        }
    });

    // Progress bar functionality
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.offsetHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        // Escape key to close mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    // Performance optimization: Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Handle scroll-based animations or effects here
        }, 16); // ~60fps
    });

    // Ensure AOS works correctly when switching sections
    document.addEventListener('aos:in', function(e) {
        // Animation đã hoàn thành
    });

    document.addEventListener('aos:out', function(e) {
        // Animation đã kết thúc
    });

    // Cleanup function for memory management
    window.addEventListener('beforeunload', () => {
        if (typingInterval) {
            clearTimeout(typingInterval);
        }
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
    });
});