// jQuery Document Ready
$(document).ready(function() {
    // Mobile Menu Toggle
    $('.hamburger').on('click', function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });

    // Close mobile menu when clicking on a link
    $('.nav-menu a').on('click', function() {
        if ($(window).width() <= 768) {
            $('.nav-menu').removeClass('active');
            $('.hamburger').removeClass('active');
        }
    });

    // Smooth Scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 800);
        }
    });

    // Add active class to current page nav link
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    $('.nav-menu a').each(function() {
        var linkPage = $(this).attr('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            $(this).addClass('active');
        }
    });

    // Animate elements on scroll
    function animateOnScroll() {
        $('.feature-card, .experience-item, .project-item, .biodata-section').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('animate-in');
            }
        });
    }

    // Initial check
    animateOnScroll();

    // Check on scroll
    $(window).on('scroll', function() {
        animateOnScroll();
    });

    // Skill tags hover effect
    $('.skill-tag, .tech-tag').on('mouseenter', function() {
        $(this).css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
        $(this).css('transform', 'scale(1)');
    });

    // Experience/Project items click effect
    $('.experience-item, .project-item').on('click', function() {
        $(this).css('transform', 'scale(0.98)');
        setTimeout(() => {
            $(this).css('transform', 'translateX(5px)');
        }, 150);
    });

    // Hobby items animation
    $('.hobby-item').on('mouseenter', function() {
        $(this).find('.hobby-icon').css({
            'transform': 'rotate(10deg) scale(1.2)',
            'transition': 'all 0.3s ease'
        });
    }).on('mouseleave', function() {
        $(this).find('.hobby-icon').css({
            'transform': 'rotate(0deg) scale(1)',
            'transition': 'all 0.3s ease'
        });
    });

    // Navbar scroll effect
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').css({
                'box-shadow': '0 4px 20px rgba(0, 0, 0, 0.2)',
                'transition': 'all 0.3s ease'
            });
        } else {
            $('.navbar').css({
                'box-shadow': '0 2px 10px rgba(0, 0, 0, 0.1)',
                'transition': 'all 0.3s ease'
            });
        }
    });

    // Button ripple effect
    $('.btn').on('click', function(e) {
        var ripple = $('<span class="ripple"></span>');
        var rect = this.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        var x = e.clientX - rect.left - size / 2;
        var y = e.clientY - rect.top - size / 2;

        ripple.css({
            width: size,
            height: size,
            left: x,
            top: y
        });

        $(this).append(ripple);

        setTimeout(function() {
            ripple.remove();
        }, 600);
    });

    // Typing effect for hero text (optional enhancement)
    function typeWriter(element, text, speed = 100) {
        var i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Add loading animation
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });

    // Form validation (if forms are added later)
    $('form').on('submit', function(e) {
        var isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if ($(this).val().trim() === '') {
                isValid = false;
                $(this).addClass('error');
            } else {
                $(this).removeClass('error');
            }
        });
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });

    // Print functionality
    if (window.matchMedia) {
        var mediaQueryList = window.matchMedia('print');
        mediaQueryList.addListener(function(mql) {
            if (mql.matches) {
                $('body').addClass('printing');
            } else {
                $('body').removeClass('printing');
            }
        });
    }

    // Lazy loading for images (if images are added)
    if ('IntersectionObserver' in window) {
        var imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        $('img[data-src]').each(function() {
            imageObserver.observe(this);
        });
    }

    // Console message
    console.log('%cWelcome to My Portfolio!', 'color: #4a90e2; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with HTML, CSS, jQuery, and JavaScript', 'color: #666; font-size: 12px;');
});

// Vanilla JavaScript enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add CSS animation class
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        .btn {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);

    // Add scroll to top button functionality
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #4a90e2;
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
        transition: all 0.3s ease;
    `;
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#357abd';
    });

    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = '#4a90e2';
    });
});

