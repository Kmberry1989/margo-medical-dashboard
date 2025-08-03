// Dashboard Application JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard loading...');
    
    // Tab Navigation Functionality
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    console.log('Found', navTabs.length, 'nav tabs');
    console.log('Found', tabContents.length, 'tab contents');

    function switchTab(targetTab) {
        console.log('Switching to tab:', targetTab);
        
        // Remove active class from all tabs and content
        navTabs.forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
            tab.setAttribute('tabindex', '-1');
        });
        
        tabContents.forEach(content => {
            content.classList.remove('active');
            content.setAttribute('aria-hidden', 'true');
        });
        
        // Add active class to target tab and corresponding content
        const activeTab = document.querySelector(`[data-tab="${targetTab}"]`);
        const activeContent = document.getElementById(targetTab);
        
        if (activeTab && activeContent) {
            activeTab.classList.add('active');
            activeTab.setAttribute('aria-selected', 'true');
            activeTab.setAttribute('tabindex', '0');
            
            activeContent.classList.add('active');
            activeContent.setAttribute('aria-hidden', 'false');
            
            console.log('Successfully switched to:', targetTab);
            
            // Initialize chart when vitals tab is activated
            if (targetTab === 'vitals') {
                setTimeout(() => {
                    initializeWeightChart();
                }, 200);
            }
        } else {
            console.error('Could not find tab or content for:', targetTab);
        }
    }

    // Add click event listeners to nav tabs
    navTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.getAttribute('data-tab');
            console.log('Tab clicked:', targetTab);
            switchTab(targetTab);
        });
    });

    // Weight Chart Data and Functionality
    const weightData = [
        { date: '01/22/2025', weight: 8.0, bcs: '5/9', notes: 'Initial exam' },
        { date: '02/07/2025', weight: 7.5, bcs: '5/9', notes: 'Follow-up after ER visit' },
        { date: '02/26/2025', weight: 7.6, bcs: '5/9', notes: 'ER visit - dehydrated' }
    ];

    let weightChart = null;

    function initializeWeightChart() {
        const ctx = document.getElementById('weightChart');
        if (!ctx) {
            console.error('Weight chart canvas not found');
            return;
        }

        console.log('Initializing weight chart...');

        // Destroy existing chart if it exists
        if (weightChart) {
            weightChart.destroy();
            weightChart = null;
        }

        // Prepare chart data
        const labels = weightData.map(data => {
            const date = new Date(data.date);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });
        
        const weights = weightData.map(data => data.weight);

        try {
            weightChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Weight (lbs)',
                        data: weights,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#1FB8CD',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Margo\'s Weight Tracking Over Time',
                            font: {
                                size: 18,
                                weight: 'bold'
                            },
                            padding: 20
                        },
                        legend: {
                            display: true,
                            position: 'top',
                            labels: {
                                font: {
                                    size: 14
                                },
                                padding: 20
                            }
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleColor: '#ffffff',
                            bodyColor: '#ffffff',
                            borderColor: '#1FB8CD',
                            borderWidth: 1,
                            cornerRadius: 8,
                            displayColors: false,
                            callbacks: {
                                title: function(context) {
                                    const index = context[0].dataIndex;
                                    return weightData[index].date;
                                },
                                label: function(context) {
                                    const index = context.dataIndex;
                                    const data = weightData[index];
                                    return [
                                        `Weight: ${data.weight} lbs`,
                                        `BCS: ${data.bcs}`,
                                        `Notes: ${data.notes}`
                                    ];
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            title: {
                                display: true,
                                text: 'Visit Date',
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                }
                            },
                            grid: {
                                display: true,
                                color: 'rgba(0, 0, 0, 0.1)'
                            }
                        },
                        y: {
                            display: true,
                            title: {
                                display: true,
                                text: 'Weight (lbs)',
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                }
                            },
                            min: 7.0,
                            max: 8.5,
                            grid: {
                                display: true,
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            ticks: {
                                stepSize: 0.1,
                                callback: function(value) {
                                    return value.toFixed(1) + ' lbs';
                                }
                            }
                        }
                    }
                }
            });
            console.log('Weight chart initialized successfully');
        } catch (error) {
            console.error('Error initializing weight chart:', error);
        }
    }

    // Add hover effects to interactive elements
    function addInteractiveEffects() {
        // Medication cards
        const medicationCards = document.querySelectorAll('.medication-card');
        medicationCards.forEach(card => {
            card.style.cursor = 'pointer';
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
                this.style.transition = 'all 0.3s ease';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'var(--shadow-sm)';
            });
            
            card.addEventListener('click', function() {
                // Simple feedback for medication card interaction
                this.style.borderColor = 'var(--color-primary)';
                setTimeout(() => {
                    this.style.borderColor = '';
                }, 1000);
            });
        });

        // Timeline items
        const timelineItems = document.querySelectorAll('.timeline-content');
        timelineItems.forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function() {
                // Simple feedback for timeline interaction
                this.style.borderColor = 'var(--color-primary)';
                setTimeout(() => {
                    this.style.borderColor = '';
                }, 1000);
            });
        });

        // Care items
        const careItems = document.querySelectorAll('.care-item');
        careItems.forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function() {
                // Simple feedback for care item interaction
                this.style.backgroundColor = 'var(--color-bg-1)';
                setTimeout(() => {
                    this.style.backgroundColor = '';
                }, 1000);
            });
        });

        // Condition cards
        const conditionCards = document.querySelectorAll('.condition-card');
        conditionCards.forEach(card => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function() {
                // Simple feedback for condition card interaction
                this.style.borderColor = 'var(--color-primary)';
                setTimeout(() => {
                    this.style.borderColor = '';
                }, 1000);
            });
        });
    }

    // Initialize interactive effects
    addInteractiveEffects();

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.altKey && e.key >= '1' && e.key <= '8') {
            e.preventDefault();
            const tabMap = {
                '1': 'overview',
                '2': 'history',
                '3': 'medications',
                '4': 'labs',
                '5': 'vitals',
                '6': 'calendar',
                '7': 'conditions',
                '8': 'emergency'
            };
            
            const tabId = tabMap[e.key];
            if (tabId) {
                switchTab(tabId);
            }
        }
    });

    // Status indicator pulsing animation
    function animateStatusIndicators() {
        const warningIndicators = document.querySelectorAll('.status-indicator.status--warning');
        warningIndicators.forEach(indicator => {
            let opacity = 1;
            setInterval(() => {
                opacity = opacity === 1 ? 0.6 : 1;
                indicator.style.opacity = opacity;
                indicator.style.transition = 'opacity 0.5s ease';
            }, 1500);
        });
    }

    // Mobile navigation support
    function initializeMobileNavigation() {
        const navContainer = document.querySelector('.nav-tabs');
        if (!navContainer) return;

        let isScrolling = false;
        let startX = 0;

        navContainer.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
            isScrolling = false;
        }, { passive: true });

        navContainer.addEventListener('touchmove', function(e) {
            if (!startX) return;
            
            const currentX = e.touches[0].clientX;
            const diffX = Math.abs(startX - currentX);
            
            if (diffX > 10) {
                isScrolling = true;
            }
        }, { passive: true });

        navContainer.addEventListener('touchend', function() {
            setTimeout(() => {
                isScrolling = false;
            }, 100);
        }, { passive: true });

        // Prevent tab activation during scrolling
        navTabs.forEach(tab => {
            tab.addEventListener('touchend', function(e) {
                if (isScrolling) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            });
        });
    }

    // Initialize all features
    animateStatusIndicators();
    initializeMobileNavigation();

    // Ensure overview tab is active on load
    console.log('Setting initial tab to overview...');
    switchTab('overview');
    
    console.log('Margo\'s Medical Dashboard initialized successfully');
});