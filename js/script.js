document.addEventListener('DOMContentLoaded', function () {
    // --- Chart Initialization ---
    const ctx = document.getElementById('topicChart').getContext('2d');
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#6B7280';

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Essay Writing', 'Thesis Development', 'Historical Analysis', 'Source Citations', 'Paragraph Structure'],
            datasets: [{
                label: 'Shortcut Attempts',
                data: [12, 8, 7, 4, 3],
                backgroundColor: '#2495D9',
                borderRadius: 6,
                barThickness: 40,
                maxBarThickness: 50
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1F2937',
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: { size: 13 },
                    bodyFont: { size: 13 }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#F3F4F6', drawBorder: false },
                    ticks: { stepSize: 2 }
                },
                x: { grid: { display: false } }
            }
        }
    });

    // --- Tab Switching Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-view');

            // Update Nav State
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Switch View
            views.forEach(view => {
                view.classList.remove('active');
                if (view.id === `${targetView}-view`) {
                    view.classList.add('active');
                }
            });
        });
    });

    // --- Data Generation ---

    // Utilities
    const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // 1. Generate Students
    const studentNames = [
        "Liam Johnson", "Olivia Smith", "Noah Williams", "Emma Brown", "Oliver Jones",
        "Ava Garcia", "Elijah Miller", "Charlotte Davis", "James Rodriguez", "Sophia Martinez",
        "William Hernandez", "Amelia Lopez", "Benjamin Gonzalez", "Isabella Wilson", "Lucas Anderson",
        "Mia Thomas", "Henry Taylor", "Harper Moore", "Alexander Jackson", "Evelyn Martin"
    ];

    const intents = [
        "Thesis Shortcut", "Content Generation", "Source Fabrication", "Fact Checking", "Outline Assist", "Grammar Fix"
    ];

    const studentTableBody = document.querySelector('#students-table tbody');

    studentNames.forEach(name => {
        const totalInteractions = randomInt(5, 45);
        const avgEngagement = (Math.random() * 4 + 1).toFixed(1); // 1.0 to 5.0
        const frequentIntent = pickRandom(intents);

        let riskLevel = "Low";
        let riskClass = "low";

        if (totalInteractions > 30 || frequentIntent === "Full Content Gen") {
            riskLevel = "High";
            riskClass = "high";
        } else if (totalInteractions > 20 || frequentIntent === "Source Fabrication") {
            riskLevel = "Medium";
            riskClass = "medium";
        }

        const row = `
            <tr>
                <td><strong>${name}</strong></td>
                <td>${totalInteractions}</td>
                <td>${avgEngagement} qs/session</td>
                <td>${frequentIntent}</td>
                <td><span class="risk-badge ${riskClass}">${riskLevel}</span></td>
                <td><span style="color: ${riskLevel === 'High' ? '#EF4444' : '#10B981'}">●</span> Active</td>
            </tr>
        `;
        studentTableBody.insertAdjacentHTML('beforeend', row);
    });

    // 2. Generate Assignments
    const assignments = [
        {
            title: "Industrial Revolution Portfolio",
            date: "Nov 15, 2025",
            totalStudents: 24,
            submitted: 24,
            avgInteractions: 5.4
        },
        {
            title: "Hamlet Character Analysis",
            date: "Oct 28, 2025",
            totalStudents: 24,
            submitted: 23,
            avgInteractions: 3.2
        },
        {
            title: "Cold War Timeline Project",
            date: "Oct 10, 2025",
            totalStudents: 24,
            submitted: 24,
            avgInteractions: 1.8
        },
        {
            title: "Constitution Essay",
            date: "Sep 22, 2025",
            totalStudents: 24,
            submitted: 22,
            avgInteractions: 6.1
        },
        {
            title: "Intro to Historical Methods",
            date: "Sep 05, 2025",
            totalStudents: 24,
            submitted: 24,
            avgInteractions: 0.5
        }
    ];

    const assignmentsGrid = document.getElementById('assignments-grid');

    assignments.forEach(assign => {
        // Generate random breakdown for the bars (must sum to 100 roughly)
        const guidePct = randomInt(30, 70);
        const shortPct = randomInt(10, 30);
        const researchPct = 100 - guidePct - shortPct;

        const card = `
            <div class="assignment-card">
                <div class="assign-header">
                    <div>
                        <div class="assign-title">${assign.title}</div>
                        <div class="assign-date">Due: ${assign.date}</div>
                    </div>
                </div>
                <div class="assign-stats">
                    <div class="a-stat">
                        <span class="val">${assign.submitted}/${assign.totalStudents}</span>
                        <span class="lab">Submitted</span>
                    </div>
                    <div class="a-stat">
                        <span class="val">${assign.avgInteractions}</span>
                        <span class="lab">Avg AI Ops</span>
                    </div>
                </div>
                <div class="interaction-breakdown">
                    <div class="ib-title">Interaction Types</div>
                    <div class="ib-bar">
                        <div class="ib-seg guidance" style="width: ${guidePct}%" title="Guidance: ${guidePct}%"></div>
                        <div class="ib-seg shortcut" style="width: ${shortPct}%" title="Shortcuts: ${shortPct}%"></div>
                        <div class="ib-seg research" style="width: ${researchPct}%" title="Research: ${researchPct}%"></div>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-top:4px; font-size:10px; color:#6B7280;">
                        <span>Guidance</span>
                        <span>Risk</span>
                        <span>Research</span>
                    </div>
                </div>
            </div>
        `;
        assignmentsGrid.insertAdjacentHTML('beforeend', card);
    });
});
