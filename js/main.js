// --- THEME CONTROLLER ---
const themeToggle = document.getElementById('theme-toggle');
const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
const body = document.body;

function updateThemeUI(isDark) {
    if (themeToggle) {
        if (isDark) {
            themeToggle.innerHTML = `
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width: 20px; height: 20px;">
                    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zM7.05 18.01c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06z"/>
                </svg>
            `;
            themeToggle.setAttribute('aria-label', 'Switch to Light Mode');
            themeToggle.setAttribute('data-tooltip', 'Light Mode');
        } else {
            themeToggle.innerHTML = `
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width: 20px; height: 20px;">
                    <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-8.9 8.2-9.8.5-.1 1 .2 1.2.7.2.5 0 1.1-.4 1.4-2.8 1.9-4.3 5.3-3.6 8.7.7 3.5 3.6 6.1 7.2 6.4 1 .1 1.9-.2 2.7-.8.4-.3.9-.3 1.2.1.3.4.3.9 0 1.2-1.7 1.4-3.9 2.1-6.2 2.1z"/>
                </svg>
            `;
            themeToggle.setAttribute('aria-label', 'Switch to Dark Mode');
            themeToggle.setAttribute('data-tooltip', 'Dark Mode');
        }
    }

    const mToggle = mobileThemeToggle || document.getElementById('mobile-theme-toggle');
    if (mToggle) {
        const iconContainer = mToggle.querySelector('.mobile-theme-icon');
        const textContainer = mToggle.querySelector('.mobile-theme-text');
        if (isDark) {
            if (iconContainer) {
                iconContainer.innerHTML = `
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width: 18px; height: 18px;">
                        <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zM7.05 18.01c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06z"/>
                    </svg>
                `;
            }
            if (textContainer) textContainer.textContent = 'Light Mode';
            mToggle.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
            if (iconContainer) {
                iconContainer.innerHTML = `
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width: 18px; height: 18px;">
                        <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-8.9 8.2-9.8.5-.1 1 .2 1.2.7.2.5 0 1.1-.4 1.4-2.8 1.9-4.3 5.3-3.6 8.7.7 3.5 3.6 6.1 7.2 6.4 1 .1 1.9-.2 2.7-.8.4-.3.9-.3 1.2.1.3.4.3.9 0 1.2-1.7 1.4-3.9 2.1-6.2 2.1z"/>
                    </svg>
                `;
            }
            if (textContainer) textContainer.textContent = 'Dark Mode';
            mToggle.setAttribute('aria-label', 'Switch to Dark Mode');
        }
    }
}
window.updateThemeIcon = updateThemeUI;

// Safe localStorage helper
function safeStorageGet(key) {
    try {
        return localStorage.getItem(key);
    } catch (e) {
        return null;
    }
}

function safeStorageSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {}
}

function applyTheme(isDark, saveManual = true) {
    body.classList.toggle('dark-mode', isDark);
    document.documentElement.classList.toggle('dark-mode', isDark);
    updateThemeUI(isDark);

    if (saveManual) {
        safeStorageSet('theme', isDark ? 'dark' : 'light');
        safeStorageSet('themeManual', 'true');
    }

    if (typeof window.updateGearTheme === 'function') {
        window.updateGearTheme(isDark);
    }
    if (typeof window.updateWeatherObstacles === 'function') {
        window.updateWeatherObstacles();
    }
}
window.setTheme = applyTheme;
window.toggleTheme = () => applyTheme(!body.classList.contains('dark-mode'), true);

// Initialize theme state
const savedTheme = safeStorageGet('theme');
const themeManual = safeStorageGet('themeManual');

if (themeManual === 'true' && savedTheme) {
    applyTheme(savedTheme === 'dark', false);
} else {
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour >= 18;
    applyTheme(isNight, false);
}

if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const currentlyDark = body.classList.contains('dark-mode');
        applyTheme(!currentlyDark, true);
    });
}

const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
if (mobileThemeBtn) {
    mobileThemeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const currentlyDark = body.classList.contains('dark-mode');
        applyTheme(!currentlyDark, true);
    });
}

// --- NAVIGATION & INTERACTIVE CONTROLLERS ---
(function () {
    const navLinks = document.querySelectorAll('.header-middle .nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');
    if (!mobileToggle || !mobileOverlay) return;
    const hamburgerIcon = mobileToggle.querySelector('.hamburger-icon');
    const closeIcon = mobileToggle.querySelector('.close-icon');

    const sections = [
        { 
            id: 'about', 
            link: document.querySelector('.header-middle a[href="#about"]'),
            mobileLink: document.querySelector('.mobile-nav-link[href="#about"]')
        },
        { 
            id: 'quick-links', 
            link: document.querySelector('.header-middle a[href="#quick-links"]'),
            mobileLink: document.querySelector('.mobile-nav-link[href="#quick-links"]')
        },
        { 
            id: 'contact', 
            link: document.querySelector('.header-middle a[href="#contact"]'),
            mobileLink: document.querySelector('.mobile-nav-link[href="#contact"]')
        }
    ];

    const aboutSec = document.querySelector('.main-layout');
    if (aboutSec && !aboutSec.id) aboutSec.id = 'about';

    // Update dynamic footer year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Update live Date & Day of Week displays (no time included)
    function updateDateDisplays() {
        const now = new Date();
        const dayOfWeek = now.toLocaleDateString('en-US', { weekday: 'long' });
        const monthLong = now.toLocaleDateString('en-US', { month: 'long' });
        const monthShort = now.toLocaleDateString('en-US', { month: 'short' });
        const dayNum = now.getDate();
        const year = now.getFullYear();

        const isoDate = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
        const accessibleLabel = `Today is ${dayOfWeek}, ${monthLong} ${dayNum}, ${year}`;

        const dateBadges = document.querySelectorAll('.header-date-badge, .mobile-date-badge, .sidebar-date-badge');
        dateBadges.forEach(badge => {
            if (badge.tagName.toLowerCase() === 'time') {
                badge.setAttribute('datetime', isoDate);
            }
            badge.setAttribute('title', accessibleLabel);
            badge.setAttribute('aria-label', accessibleLabel);

            const dayEl = badge.querySelector('.date-day');
            if (dayEl) dayEl.textContent = dayOfWeek;

            const monthLongEl = badge.querySelector('.date-month-long');
            if (monthLongEl) monthLongEl.textContent = monthLong;

            const monthShortEl = badge.querySelector('.date-month-short');
            if (monthShortEl) monthShortEl.textContent = monthShort;

            const dayNumEl = badge.querySelector('.date-day-num');
            if (dayNumEl) dayNumEl.textContent = dayNum;

            const yearEl = badge.querySelector('.date-year');
            if (yearEl) yearEl.textContent = year;
        });
    }

    updateDateDisplays();
    // Periodic check to update automatically if day changes across midnight
    setInterval(updateDateDisplays, 60000);

    // --- INTERACTIVE CALENDAR CONTROLLER ---
    const dateDropdownContainer = document.getElementById("date-dropdown-container");
    const headerDateBtn = document.getElementById("header-date");
    const sidebarDateBtn = document.getElementById("sidebar-date");
    const mobileDateBtn = document.getElementById("mobile-date");
    const weatherContainer = document.querySelector(".weather-dropdown-container");

    let calViewYear = new Date().getFullYear();
    let calViewMonth = new Date().getMonth(); // 0-11
    let calSelectedDate = new Date();

    function renderCalendarGrid(year, month) {
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        const monthYearTitle = document.getElementById("cal-month-year");
        if (monthYearTitle) {
            monthYearTitle.textContent = `${monthNames[month]} ${year}`;
        }

        const grid = document.getElementById("cal-days-grid");
        if (!grid) return;
        grid.innerHTML = "";

        const today = new Date();
        const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
        const todayDate = today.getDate();

        const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sun
        const totalDays = new Date(year, month + 1, 0).getDate();
        const prevMonthDays = new Date(year, month, 0).getDate();

        // 1. Previous month trailing days
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            const dayNum = prevMonthDays - i;
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = "cal-day-cell cal-day-other";
            cell.textContent = dayNum;
            cell.setAttribute("aria-label", `Previous month, day ${dayNum}`);
            cell.addEventListener("click", (e) => {
                e.stopPropagation();
                calViewMonth--;
                if (calViewMonth < 0) {
                    calViewMonth = 11;
                    calViewYear--;
                }
                renderCalendarGrid(calViewYear, calViewMonth);
            });
            grid.appendChild(cell);
        }

        // 2. Current month days
        for (let day = 1; day <= totalDays; day++) {
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = "cal-day-cell";
            cell.textContent = day;

            const isToday = isCurrentMonth && day === todayDate;
            if (isToday) {
                cell.classList.add("cal-day-today");
                cell.setAttribute("title", "Today");
            }

            const isSelected = calSelectedDate &&
                calSelectedDate.getFullYear() === year &&
                calSelectedDate.getMonth() === month &&
                calSelectedDate.getDate() === day;
            if (isSelected) {
                cell.classList.add("cal-day-selected");
            }

            cell.setAttribute("aria-label", `${monthNames[month]} ${day}, ${year}${isToday ? " (Today)" : ""}`);

            cell.addEventListener("click", (e) => {
                e.stopPropagation();
                calSelectedDate = new Date(year, month, day);
                const dayOfWeek = calSelectedDate.toLocaleDateString("en-US", { weekday: "long" });
                const monthShort = calSelectedDate.toLocaleDateString("en-US", { month: "short" });

                const selectedLabel = document.getElementById("cal-selected-label");
                if (selectedLabel) {
                    selectedLabel.textContent = isToday ? `Today: ${dayOfWeek}, ${monthShort} ${day}` : `${dayOfWeek}, ${monthShort} ${day}`;
                }

                grid.querySelectorAll(".cal-day-selected").forEach(el => el.classList.remove("cal-day-selected"));
                cell.classList.add("cal-day-selected");
            });

            grid.appendChild(cell);
        }

        // 3. Next month leading days (to complete 7-day row)
        const totalRendered = firstDayIndex + totalDays;
        const remainder = (7 - (totalRendered % 7)) % 7;
        for (let day = 1; day <= remainder; day++) {
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = "cal-day-cell cal-day-other";
            cell.textContent = day;
            cell.setAttribute("aria-label", `Next month, day ${day}`);
            cell.addEventListener("click", (e) => {
                e.stopPropagation();
                calViewMonth++;
                if (calViewMonth > 11) {
                    calViewMonth = 0;
                    calViewYear++;
                }
                renderCalendarGrid(calViewYear, calViewMonth);
            });
            grid.appendChild(cell);
        }
    }

    function toggleCalendarDropdown(open) {
        if (!dateDropdownContainer) return;
        const shouldOpen = open !== undefined ? open : !dateDropdownContainer.classList.contains("open");
        if (shouldOpen) {
            if (weatherContainer) weatherContainer.classList.remove("open");
            dateDropdownContainer.classList.add("open");
            if (headerDateBtn) headerDateBtn.setAttribute("aria-expanded", "true");
            renderCalendarGrid(calViewYear, calViewMonth);
        } else {
            dateDropdownContainer.classList.remove("open");
            if (headerDateBtn) headerDateBtn.setAttribute("aria-expanded", "false");
        }
    }

    if (headerDateBtn) {
        headerDateBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleCalendarDropdown();
        });
    }

    if (sidebarDateBtn) {
        sidebarDateBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleCalendarDropdown(true);
        });
    }

    if (mobileDateBtn) {
        mobileDateBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleCalendarDropdown(true);
        });
    }

    const prevMonthBtn = document.getElementById("cal-prev-btn");
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            calViewMonth--;
            if (calViewMonth < 0) {
                calViewMonth = 11;
                calViewYear--;
            }
            renderCalendarGrid(calViewYear, calViewMonth);
        });
    }

    const nextMonthBtn = document.getElementById("cal-next-btn");
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            calViewMonth++;
            if (calViewMonth > 11) {
                calViewMonth = 0;
                calViewYear++;
            }
            renderCalendarGrid(calViewYear, calViewMonth);
        });
    }

    const todayJumpBtn = document.getElementById("cal-today-btn");
    if (todayJumpBtn) {
        todayJumpBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const now = new Date();
            calViewYear = now.getFullYear();
            calViewMonth = now.getMonth();
            calSelectedDate = now;
            renderCalendarGrid(calViewYear, calViewMonth);
            const selectedLabel = document.getElementById("cal-selected-label");
            if (selectedLabel) {
                const dayOfWeek = now.toLocaleDateString("en-US", { weekday: "long" });
                const monthShort = now.toLocaleDateString("en-US", { month: "short" });
                selectedLabel.textContent = `Today: ${dayOfWeek}, ${monthShort} ${now.getDate()}`;
            }
        });
    }

    // Close calendar on outside click
    document.addEventListener("click", (e) => {
        if (dateDropdownContainer && !dateDropdownContainer.contains(e.target)) {
            toggleCalendarDropdown(false);
        }
    });

    // Close calendar on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && dateDropdownContainer && dateDropdownContainer.classList.contains("open")) {
            toggleCalendarDropdown(false);
        }
    });

    // Initial render
    renderCalendarGrid(calViewYear, calViewMonth);

    let isScrollingFromClick = false;
    let clickTimeout = null;

    function setActiveLink(activeSec) {
        if (!activeSec) return;
        
        navLinks.forEach(l => l.classList.remove('active'));
        mobileLinks.forEach(l => l.classList.remove('active'));
        
        if (activeSec.link) activeSec.link.classList.add('active');
        if (activeSec.mobileLink) activeSec.mobileLink.classList.add('active');
    }

    // Close Mobile Menu Overlay
    function closeMobileMenu() {
        mobileOverlay.classList.remove('open');
        document.body.classList.remove('mobile-menu-open');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
        mobileToggle.setAttribute('aria-expanded', 'false');
    }

    // Open Mobile Menu Overlay
    function openMobileMenu() {
        mobileOverlay.classList.add('open');
        document.body.classList.add('mobile-menu-open');
        hamburgerIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
        mobileToggle.setAttribute('aria-expanded', 'true');
    }

    window.closeMobileMenu = closeMobileMenu;

    // Toggle Mobile Menu Overlay
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (mobileOverlay.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    // Close Mobile Menu on backdrop tap
    mobileOverlay.addEventListener('click', (e) => {
        if (e.target === mobileOverlay) {
            closeMobileMenu();
        }
    });

    // Close Mobile Menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileOverlay.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    // Mobile Terminal Shortcut
    const mobileTerminalTrigger = document.getElementById('mobile-terminal-trigger');
    if (mobileTerminalTrigger) {
        mobileTerminalTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileMenu();
            const termTrigger = document.getElementById('terminal-trigger');
            if (termTrigger) termTrigger.click();
        });
    }

    // 1. Click Listener for instant highlight and scroll-spy bypass
    const allLinks = [...navLinks, ...mobileLinks];
    allLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (clickTimeout) clearTimeout(clickTimeout);
            isScrollingFromClick = true;

            // Highlight instantly
            const targetHref = this.getAttribute('href');
            const activeSec = sections.find(s => {
                const href = targetHref === '#' ? '#' : targetHref;
                return href === (targetHref === '#' ? '#' : '#' + s.id);
            });
            
            if (activeSec) {
                setActiveLink(activeSec);
            }
            closeMobileMenu();

            // Allow scroll spy again after smooth scroll finishes
            clickTimeout = setTimeout(() => {
                isScrollingFromClick = false;
            }, 800);
        });
    });

    // Close mobile menu if window is resized above mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && mobileOverlay.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    // 2. Scroll Spy using offsets
    window.addEventListener('scroll', () => {
        if (isScrollingFromClick) return;

        let currentActive = null;
        const scrollPos = window.scrollY + window.innerHeight * 0.45; // trigger line at 45% of viewport

        // Find which section container is currently in focus
        sections.forEach(sec => {
            const el = document.getElementById(sec.id);
            if (el) {
                const top = el.offsetTop;
                const height = el.offsetHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    currentActive = sec;
                }
            }
        });

        // Force active state to Contact if user scrolled to bottom of the page
        if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 20) {
            currentActive = sections.find(s => s.id === 'contact');
        }

        if (currentActive) {
            setActiveLink(currentActive);
        }
    });

    // Mesh Gradient Orbs mousemove parallax
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    if (orb1 && orb2) {
        window.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const x1 = (clientX - window.innerWidth / 2) * 0.08;
            const y1 = (clientY - window.innerHeight / 2) * 0.08;
            const x2 = (clientX - window.innerWidth / 2) * -0.05;
            const y2 = (clientY - window.innerHeight / 2) * -0.05;

            orb1.style.transform = `translate(${x1}px, ${y1}px)`;
            orb2.style.transform = `translate(${x2}px, ${y2}px)`;
        });
    }

    // macOS Dock Magnification Effect
    const dockGrid = document.querySelector('.quick-links-grid');
    const dockCards = document.querySelectorAll('.quick-link-card');

    if (dockGrid && dockCards.length > 0) {
        document.body.classList.add('js-enabled');

        const isHoverSupported = window.matchMedia('(hover: hover)').matches;
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (isHoverSupported && !prefersReducedMotion) {
            const maxScale = 1.4;
            const range = 160; // range of influence in pixels

            dockGrid.addEventListener('mousemove', (e) => {
                const mouseX = e.clientX;
                const mouseY = e.clientY;

                dockCards.forEach(card => {
                    const mark = card.querySelector('.card-mark');
                    if (!mark) return;

                    const rect = card.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;

                    // Calculate 2D distance from cursor to icon center
                    const dist = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2));

                    if (dist < range) {
                        const ratio = dist / range;
                        const factor = Math.cos(ratio * Math.PI / 2); // 1 when close, 0 when far
                        
                        const scale = 1 + (maxScale - 1) * Math.pow(factor, 1.8);
                        const y = -16 * Math.pow(factor, 1.8);
                        mark.style.transform = `translateY(${y}px) scale(${scale})`;
                    } else {
                        mark.style.transform = '';
                    }
                });
            });

            dockGrid.addEventListener('mouseleave', () => {
                dockCards.forEach(card => {
                    const mark = card.querySelector('.card-mark');
                    if (mark) {
                        mark.style.transform = '';
                    }
                });
            });
        }
    }
})();

// --- GREETING TYPEWRITER ---
// Types the greeting one key strike at a time, like an old manual typewriter:
// uneven rhythm, a pause after words, and slightly misaligned letters.
(function () {
    // Lets other features (the Food for Thought tab) wait for the name to finish
    function announceDone() {
        window.greetingTyped = true;
        document.dispatchEvent(new CustomEvent('greeting:typed'));
    }

    const greeting = document.getElementById('bio-greeting');
    if (!greeting) return announceDone();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return announceDone();

    // Wrap every character in a hidden span, keeping the wave and name markup intact
    const chars = [];
    const walker = document.createTreeWalker(greeting, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
        const text = node.textContent.replace(/\s+/g, ' ');
        const frag = document.createDocumentFragment();
        Array.from(text).forEach(ch => {
            const span = document.createElement('span');
            span.className = 'tw-char tw-hidden';
            span.textContent = ch;
            span.style.setProperty('--tw-r', `${(Math.random() - 0.5) * 3}deg`);
            span.style.setProperty('--tw-y', `${(Math.random() - 0.5) * 0.06}em`);
            span.style.setProperty('--tw-ink', (0.82 + Math.random() * 0.18).toFixed(2));
            frag.appendChild(span);
            chars.push(span);
        });
        node.replaceWith(frag);
    });

    // Drop leading/trailing spaces left over from HTML indentation
    while (chars.length && chars[0].textContent === ' ') chars.shift().remove();
    while (chars.length && chars[chars.length - 1].textContent === ' ') chars.pop().remove();

    const caret = document.createElement('span');
    caret.className = 'tw-caret';
    caret.setAttribute('aria-hidden', 'true');
    greeting.setAttribute('aria-label', greeting.textContent.trim());

    let i = 0;
    function typeNext() {
        if (i >= chars.length) {
            setTimeout(() => caret.remove(), 1200);
            announceDone();
            return;
        }
        const span = chars[i++];
        span.classList.remove('tw-hidden');
        span.classList.add('tw-struck');
        span.after(caret);

        // A typist's rhythm: quick strikes, a beat after each word, the odd hesitation
        let delay = 110 + Math.random() * 110;
        if (span.textContent === ' ') delay = 260 + Math.random() * 160;
        else if (Math.random() < 0.08) delay += 250;
        setTimeout(typeNext, delay);
    }

    chars[0].before(caret);
    setTimeout(typeNext, 600);
})();

// --- READING LIST MODAL CONTROLLER ---
(function () {
    const triggers = document.querySelectorAll('.reading-list-btn');
    const modalBackdrop = document.getElementById('reading-modal-backdrop');
    if (!triggers.length || !modalBackdrop) return;

    const closeBtn = document.getElementById('reading-modal-close-btn');
    let activeTrigger = null;

    function openModal(trigger = null) {
        if (typeof window.closeMobileMenu === 'function') {
            window.closeMobileMenu();
        }
        activeTrigger = trigger instanceof HTMLElement
            ? trigger
            : document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
        modalBackdrop.classList.remove('hidden');
        document.body.classList.add('reading-modal-open');
        triggers.forEach(item => {
            item.setAttribute('aria-expanded', String(item === activeTrigger));
        });
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        modalBackdrop.classList.add('hidden');
        document.body.classList.remove('reading-modal-open');
        triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
        const focusTarget = activeTrigger?.closest('.mobile-nav-overlay')
            ? document.getElementById('mobile-menu-toggle')
            : activeTrigger;
        activeTrigger = null;
        if (focusTarget instanceof HTMLElement) focusTarget.focus();
    }

    window.openReadingModal = openModal;
    window.closeReadingModal = closeModal;

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(trigger);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Dismiss when clicking the backdrop outside the modal window
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalBackdrop.classList.contains('hidden')) {
            closeModal();
        }
    });
})();

// --- GEAR LIGHTBOX CONTROLLER ---
// Clicking the gears plays the Happiness / Willpower / Confidence loop animation.
(function () {
    const trigger = document.getElementById('gear-canvas-container');
    const lightbox = document.getElementById('gear-lightbox');
    if (!trigger || !lightbox) return;

    const closeBtn = document.getElementById('gear-lightbox-close');
    const replayBtn = document.getElementById('gear-loop-replay');
    const loop = createGearLoop(document.getElementById('gear-loop'), document.getElementById('gear-loop-caption'));

    function open() {
        lightbox.classList.remove('hidden');
        document.body.classList.add('gear-lightbox-open');
        trigger.setAttribute('aria-expanded', 'true');
        if (loop) loop.play();
        showPause();
        if (closeBtn) closeBtn.focus();
    }

    function close() {
        if (loop) loop.stop();
        lightbox.classList.add('hidden');
        document.body.classList.remove('gear-lightbox-open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
    }

    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', open);
    trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    const pauseBtn = document.getElementById('gear-loop-pause');
    function showPause() {
        if (!pauseBtn || !loop) return;
        const p = loop.isPaused();
        pauseBtn.classList.toggle('is-paused', p);
        pauseBtn.setAttribute('aria-pressed', String(p));
        pauseBtn.setAttribute('aria-label', p ? 'Resume the animation' : 'Pause the animation');
        pauseBtn.title = p ? 'Play' : 'Pause';
    }
    if (pauseBtn && loop) {
        pauseBtn.addEventListener('click', () => {
            if (loop.isPaused()) loop.resume();
            else loop.pause();
            showPause();
        });
    }

    if (replayBtn && loop) {
        replayBtn.addEventListener('click', () => {
            loop.play();
            showPause();
        });
    }

    const muteBtn = document.getElementById('gear-loop-mute');
    function showMute() {
        const muted = loop.isMuted();
        muteBtn.classList.toggle('is-muted', muted);
        muteBtn.setAttribute('aria-pressed', String(muted));
        muteBtn.setAttribute('aria-label', muted ? 'Turn voice-over on' : 'Mute voice-over');
        muteBtn.title = muted ? 'Voice-over off' : 'Voice-over on';
    }
    if (muteBtn && loop) {
        showMute();
        muteBtn.addEventListener('click', () => {
            loop.setMuted(!loop.isMuted());
            showMute();
        });
    }

    // Clicking anywhere outside the picture closes it.
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) close();
    });
})();

// --- GEAR LOOP ANIMATION ---
// Builds the loop one step at a time, starting with Happiness:
//   Happiness -> (fuels) -> Willpower -> (builds) -> Confidence -> (boosts) -> Happiness
// Once the loop is closed, a spark keeps travelling round it, each character
// bouncing as the spark reaches it, and the spark grows a little each lap to
// show the loop reinforcing itself.
function createGearLoop(svg, caption) {
    if (!svg) return null;

    const IMG_SRC = 'images/happiness-willpower-confidence.jpg';
    const q = (sel) => svg.querySelector(sel);
    const chars = {
        happiness: q('.hwc-char[data-step="happiness"]'),
        willpower: q('.hwc-char[data-step="willpower"]'),
        confidence: q('.hwc-char[data-step="confidence"]'),
    };
    const arrows = ['fuels', 'builds', 'boosts'].map((name, i) => ({
        draw: q(`#hwc-m-${name} .hwc-draw`),
        label: q(`.hwc-label[data-step="${name}"]`),
        path: q(`#hwc-path-${name}`),
        target: ['willpower', 'confidence', 'happiness'][i],
    }));
    const typers = {};
    svg.querySelectorAll('.hwc-type').forEach((g) => {
        typers[g.dataset.step] = {
            g,
            clip: q(`#hwc-c-type-${g.dataset.step} rect`),
            caret: g.querySelector('.hwc-caret'),
            start: Number(g.dataset.start),
            ends: g.dataset.ends.split(',').map(Number),
        };
    });
    const sunburst = q('.hwc-sunburst');
    const spark = q('#hwc-spark');
    const sparkCore = q('.hwc-spark-core');

    let timers = [];
    let rafId = null;
    let loaded = false;

    function ensureImage() {
        if (loaded) return;
        svg.querySelectorAll('.hwc-img').forEach((img) => img.setAttribute('href', IMG_SRC));
        loaded = true;
    }

    // Timers that can be frozen by pause() and picked up again by resume().
    function at(ms, fn) {
        const t = { due: performance.now() + ms, id: null };
        t.run = () => {
            timers = timers.filter((x) => x !== t);
            fn();
        };
        t.id = setTimeout(t.run, ms);
        timers.push(t);
    }

    function setCaption(text) {
        if (!caption) return;
        caption.classList.add('is-swapping');
        at(400, () => {
            caption.textContent = text;
            caption.classList.remove('is-swapping');
        });
    }

    // Restart a CSS animation class on an element.
    function retrigger(el, cls) {
        el.classList.remove(cls);
        void el.getBoundingClientRect();
        el.classList.add(cls);
    }

    function bounce(name) {
        retrigger(chars[name], 'is-bounce');
        if (name === 'happiness') retrigger(sunburst, 'is-on');
    }

    // Uncover the first `count` letters of a painted name and park the cursor after them.
    function layoutTyper(t, count) {
        const edge = count ? t.ends[count - 1] : t.start;
        t.clip.setAttribute('width', edge - t.start);
        t.caret.setAttribute('x', edge + 5);
    }

    // Type a name out like someone at a keyboard: uneven gaps between keys,
    // a blinking cursor while idle, gone a moment after the word is done.
    function typeName(name) {
        const t = typers[name];
        if (!t) return;
        Object.values(typers).forEach((o) => o.g.classList.remove('is-typing', 'is-idle'));
        layoutTyper(t, 0);
        t.g.classList.add('is-idle');
        let delay = 450;
        t.ends.forEach((_, i) => {
            delay += 140 + Math.random() * 120 + (i === 0 ? 100 : 0);
            at(delay, () => {
                t.g.classList.remove('is-idle');
                t.g.classList.add('is-typing');
                layoutTyper(t, i + 1);
            });
        });
        at(delay + 120, () => {
            t.g.classList.remove('is-typing');
            t.g.classList.add('is-idle');
        });
        at(delay + 2500, () => t.g.classList.remove('is-idle'));
    }

    function reset() {
        stopAudio();
        timers.forEach((t) => clearTimeout(t.id));
        timers = [];
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        sparkFrame = null;
        sparkStart = null;
        paused = false;
        frozen = [];
        svg.classList.remove('is-static');
        svg.querySelectorAll('.is-on, .is-bounce').forEach((el) => el.classList.remove('is-on', 'is-bounce'));
        spark.style.opacity = '0';
        Object.values(typers).forEach((t) => {
            t.g.classList.remove('is-typing', 'is-idle');
            layoutTyper(t, 0);
        });
    }

    // Voice-over: one track, voiced with Kokoro (voice af_heart, speed 0.9). The
    // opening sentence is its own take; the rest is one continuous take, with pauses
    // added between sentences. Times are seconds into the track, from Whisper word
    // timestamps on the final file.
    const NARRATION = {
        src: 'sounds/happiness-loop.m4a',
        lines: [
            { at: 0.56, text: 'When you are a happy person, you see your life in a positive light.' },
            { at: 5.92, text: 'That positivity gives you the courage to take on new challenges, and it fuels your willpower.' },
            { at: 12.26, text: 'Willpower drives you to do great work, and every piece of great work builds your confidence.' },
            { at: 18.3, text: 'Your newfound confidence, in turn, boosts your happiness.' },
            { at: 23.1, text: 'And so the cycle repeats: a self-reinforcing loop that carries you into a state of flow, until the cycle becomes part of who you are.' },
        ],
        // When each arrow's word is spoken, and when the character it points at is named.
        words: [
            { word: 9.42, arrive: 9.96 }, // fuels -> willpower
            { word: 15.68, arrive: 16.16 }, // builds -> confidence
            { word: 20.76, arrive: 21.16 }, // boosts -> happiness
        ],
    };
    const DRAW = 2.0; // seconds an arrow takes to draw (matches .hwc-draw in styles.css)
    const MUTE_KEY = 'gearLoopMuted';

    let audio = null;
    let clockStart = 0;
    let useAudioClock = false;
    let events = [];
    let schedRaf = null;
    let paused = false;
    let pausedAt = 0;
    let frozen = [];
    let sparkFrame = null;
    let sparkStart = null;

    function isMuted() {
        try {
            return localStorage.getItem(MUTE_KEY) === '1';
        } catch (e) {
            return false;
        }
    }

    function setMuted(m) {
        try {
            localStorage.setItem(MUTE_KEY, m ? '1' : '0');
        } catch (e) {
            /* storage unavailable: keep it for this visit only */
        }
        if (audio) audio.muted = m;
    }

    // Seconds since the sequence began: the audio's own position while it plays,
    // so the pictures follow the voice even if the file starts late.
    function clock() {
        if (useAudioClock && audio) return audio.currentTime;
        return (performance.now() - clockStart) / 1000;
    }

    function runEvents() {
        const t = clock();
        while (events.length && events[0].t <= t) events.shift().fn();
        schedRaf = events.length ? requestAnimationFrame(runEvents) : null;
    }

    function stopAudio() {
        if (schedRaf) cancelAnimationFrame(schedRaf);
        schedRaf = null;
        events = [];
        if (audio) audio.pause();
    }

    function startTimeline(list) {
        events = list.sort((x, y) => x.t - y.t);
        if (!audio) {
            audio = new Audio(NARRATION.src);
            audio.preload = 'auto';
        }
        audio.muted = isMuted();
        audio.currentTime = 0;
        useAudioClock = true;
        audio.play().catch(() => {
            // No audio (blocked, missing, unsupported): run on the wall clock instead.
            useAudioClock = false;
            clockStart = performance.now() - audio.currentTime * 1000;
        });
        runEvents();
    }

    function play() {
        ensureImage();
        reset();
        const list = [];
        const ev = (t, fn) => list.push({ t, fn });

        // Captions follow the voice, a moment early so the fade lands on the first word.
        NARRATION.lines.forEach((line) => ev(Math.max(0, line.at - 0.4), () => setCaption(line.text)));

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            svg.classList.add('is-static');
            Object.values(typers).forEach((t) => layoutTyper(t, t.ends.length));
            startTimeline(list);
            return;
        }

        if (caption) caption.textContent = '';

        ev(NARRATION.lines[0].at, () => {
            chars.happiness.classList.add('is-on');
            typeName('happiness');
        });

        // Each arrow finishes drawing as its word ("fuels", "builds", "boosts") is
        // spoken, and the next character appears as the voice names it.
        arrows.forEach((arrow, i) => {
            const w = NARRATION.words[i];
            ev(w.word - DRAW + 0.15, () => arrow.draw.classList.add('is-on'));
            ev(w.word, () => arrow.label.classList.add('is-on'));
            ev(w.arrive, () => {
                if (arrow.target === 'happiness') bounce('happiness');
                else {
                    chars[arrow.target].classList.add('is-on');
                    typeName(arrow.target);
                }
            });
        });

        // "And so the cycle repeats": the spark starts going round.
        ev(NARRATION.lines[4].at, runSpark);

        startTimeline(list);
    }

    // Spark: travels each arrow in turn, pausing briefly at each character.
    function runSpark() {
        const TRAVEL = 2200;
        const PAUSE = 700;
        const SEG = TRAVEL + PAUSE;
        const lengths = arrows.map((a) => a.path.getTotalLength());
        const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
        let lastSeg = -1;

        function frame(now) {
            if (sparkStart === null) sparkStart = now;
            const elapsed = now - sparkStart;
            const segIndex = Math.floor(elapsed / SEG);
            const lap = Math.floor(segIndex / arrows.length);
            const i = segIndex % arrows.length;
            const local = elapsed - segIndex * SEG;

            // Arrived at the end of the previous arrow: bounce its character.
            if (segIndex !== lastSeg) {
                if (lastSeg >= 0) bounce(arrows[lastSeg % arrows.length].target);
                lastSeg = segIndex;
            }

            const grow = Math.min(lap, 4);
            sparkCore.setAttribute('r', String(9 + grow * 1.5));

            if (local < TRAVEL) {
                const p = arrows[i].path.getPointAtLength(ease(local / TRAVEL) * lengths[i]);
                spark.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${1 + grow * 0.12})`);
                const fade = Math.min(local / 250, (TRAVEL - local) / 250, 1);
                spark.style.opacity = String(Math.max(0, fade));
            } else {
                spark.style.opacity = '0';
            }

            rafId = requestAnimationFrame(frame);
        }

        sparkFrame = frame;
        rafId = requestAnimationFrame(frame);
    }

    // CSS animations and transitions running inside the loop and its caption.
    function runningAnimations() {
        return [svg, caption]
            .filter((el) => el && el.getAnimations)
            .flatMap((el) => el.getAnimations({ subtree: true }))
            .filter((a) => a.playState === 'running');
    }

    // Freeze everything where it stands: voice, scheduled steps, typing,
    // CSS animations and the spark.
    function pause() {
        if (paused) return;
        paused = true;
        pausedAt = performance.now();
        if (schedRaf) cancelAnimationFrame(schedRaf);
        schedRaf = null;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        if (audio) audio.pause();
        timers.forEach((t) => {
            clearTimeout(t.id);
            t.left = Math.max(0, t.due - pausedAt);
        });
        frozen = runningAnimations();
        frozen.forEach((a) => a.pause());
    }

    function resume() {
        if (!paused) return;
        paused = false;
        const now = performance.now();
        const gap = now - pausedAt;
        if (useAudioClock && audio && !audio.ended) {
            audio.play().catch(() => {
                useAudioClock = false;
                clockStart = performance.now() - audio.currentTime * 1000;
            });
        } else {
            clockStart += gap;
        }
        timers.forEach((t) => {
            t.due = now + t.left;
            t.id = setTimeout(t.run, t.left);
        });
        frozen.forEach((a) => a.play());
        frozen = [];
        if (sparkFrame) {
            if (sparkStart !== null) sparkStart += gap;
            rafId = requestAnimationFrame(sparkFrame);
        }
        if (events.length) runEvents();
    }

    return { play, stop: reset, pause, resume, isPaused: () => paused, isMuted, setMuted };
}

// --- CONTACT ENVELOPE ---
// Stamp today's date into the postmark.
(function initContactEnvelope() {
    const postmark = document.getElementById('postmark-date');
    if (!postmark) return;
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = now.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
    postmark.textContent = `${month} ${day}\n${now.getFullYear()}`;
})();
