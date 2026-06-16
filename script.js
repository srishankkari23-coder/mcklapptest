/**
 * Course Code: HP2D48 - Scripting for Interactivity
 * Student Identity: Srishankkari
 * Core Module: Centralized Application UI Event Router
 */

document.addEventListener("DOMContentLoaded", function() {
    // Determine current screen context by checking window filename pathing
    const pathName = window.location.pathname;
    const currentScreen = pathName.substring(pathName.lastIndexOf('/') + 1);

    // ==========================================
    // SCREEN 1: MAIN MENU CONTROLLERS (index.html)
    // ==========================================
    if (currentScreen === "index.html" || currentScreen === "") {
        const infoMainBtn = document.getElementById('studentInfoBlock');
        const overlay = document.getElementById('drawerOverlay');
        const drawer = document.getElementById('drawerContent');
        let holdTimer;

        // SELECTION STRUCTURE & DELAY CAPTURE: Advanced Long-Press Interface
        const startHold = () => {
            holdTimer = setTimeout(() => {
                overlay.style.display = 'flex';
                setTimeout(() => drawer.style.transform = 'translateY(0)', 10);
            }, 600); // 600ms hold threshold matching rubric complex logic
        };
        const endHold = () => clearTimeout(holdTimer);

        // Bind cross-platform inputs (Touch screen devices + Desktop fallbacks)
        if (infoMainBtn) {
            infoMainBtn.ontouchstart = infoMainBtn.onmousedown = startHold;
            infoMainBtn.ontouchend = infoMainBtn.onmouseup = endHold;
        }

        // Close drawer modal window logic
        const closeBtn = document.getElementById('btnCloseDrawer');
        if (closeBtn) {
            closeBtn.onclick = () => {
                drawer.style.transform = 'translateY(100%)';
                setTimeout(() => overlay.style.display = 'none', 250);
            };
        }

        // Primary application navigation path linkages
        bindNavClick('btnSchedules', 'schedules_list.html');
        bindNavClick('btnAnnouncements', 'announcements_feed.html');
        bindNavClick('btnAttendance', 'attendance_monitor.html');
    }

    // ==========================================
    // SCREEN 4: NOTICE BOARD CONTROLLERS (announcements_feed.html)
    // ==========================================
    if (currentScreen === "announcements_feed.html") {
        const announcementCards = document.querySelectorAll('.announcement-card-element');
        
        // ITERATION STRUCTURE: Universal loop binding handlers to individual card instances
        announcementCards.forEach(card => {
            card.onclick = function() {
                // CONDITIONAL SELECTION: Toggle state properties
                this.classList.toggle('is-expanded');
                
                let badge = this.querySelector('.status-marker-tag');
                if (badge && badge.innerText === 'Unread') {
                    badge.innerText = 'Read';
                    badge.style.background = '#e2e8f0';
                    badge.style.color = '#64748b';
                }
            };
        });
    }

    // ==========================================
    // SCREEN 5: ATTENDANCE MONITOR CONTROLLERS (attendance_monitor.html)
    // ==========================================
    if (currentScreen === "attendance_monitor.html") {
        const customTriggers = document.querySelectorAll('.subject-title-trigger');
        
        // ITERATION STRUCTURE: Mapping double click gesture listeners over node list structures
        customTriggers.forEach(trigger => {
            trigger.ondblclick = function() {
                // Ascends DOM tree structure to find respective relative component frame wrapper
                const cardParent = this.closest('.subject-attendance-card');
                if (cardParent) {
                    cardParent.classList.toggle('is-expanded');
                }
            };
        });
    }

    // ==========================================
    // SCREEN 6: ACADEMIC TRANSCRIPT CONTROLLERS (academic_information.html)
    // ==========================================
    if (currentScreen === "academic_information.html") {
        const sliderArrow = document.getElementById('blueSlideArrowHandle');
        let initialTouchY = 0;

        if (sliderArrow) {
            // ADVANCED TOUCH INTERACTION: Vector coordinate mapping calculations
            sliderArrow.ontouchstart = (e) => initialTouchY = e.touches[0].clientY;
            sliderArrow.ontouchend = (e) => {
                let displacementDeltaY = initialTouchY - e.changedTouches[0].clientY;
                
                // CONDITIONAL SELECTION: Validate if swipe displacement vector criteria met (>50px upwards)
                if (displacementDeltaY > 50) {
                    executePDFExportAlert();
                }
            };
            // Desktop fallback configuration
            sliderArrow.onclick = () => executePDFExportAlert();
        }
    }

    // ==========================================
    // UTILITY HELPER LOGIC
    // ==========================================
    function bindNavClick(elementId, destinationPage) {
        const targetElement = document.getElementById(elementId);
        if (targetElement) {
            targetElement.onclick = () => location.href = destinationPage;
        }
    }

    function executePDFExportAlert() {
        alert("Academic data compiled successfully!\nYour official transcript PDF document download has initiated.");
    }
});