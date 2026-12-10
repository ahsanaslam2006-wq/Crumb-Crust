document.addEventListener("DOMContentLoaded", () => {
    // 1. MOBILE MENU TOGGLE
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            const icon = hamburger.querySelector("i");
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-times");
        });
    }

    // 2. 4-SLIDE HERO CAROUSEL LOGIC
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        if (slides.length === 0) return;
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            if (dots[i]) dots[i].classList.remove("active");
        });

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
        if (dots[currentSlide]) dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    if (slides.length > 0) {
        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                nextSlide();
                resetAutoSlide();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                prevSlide();
                resetAutoSlide();
            });
        }
        dots.forEach((dot, idx) => {
            dot.addEventListener("click", () => {
                showSlide(idx);
                resetAutoSlide();
            });
        });
        startAutoSlide();
    }

    // 3. BAKERY MENU CATEGORY FILTER (For menu.html)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const category = btn.getAttribute("data-filter");
                menuItems.forEach(item => {
                    if (category === "all" || item.getAttribute("data-category") === category) {
                        item.style.display = "block";
                    } else {
                        item.style.display = "none";
                    }
                });
            });
        });
    }

    // 4. CONTACT FORM SUBMISSION (For contact.html)
    const contactForm = document.getElementById("bakeryContactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const statusMsg = document.getElementById("formStatus");
            statusMsg.style.display = "block";
            statusMsg.style.color = "#2E7D32";
            statusMsg.innerHTML = "✅ Shukriya! Aapka message aur bakery inquiry humein mil gayi hai. Hum jald rabta kareinge.";
            contactForm.reset();
        });
    }
});