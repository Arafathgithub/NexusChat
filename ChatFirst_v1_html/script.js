document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const chatForm = document.getElementById('chat-form');
    const messageInput = document.getElementById('message-input');
    const chatMessages = document.getElementById('chat-messages');
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    const performanceChartCanvas = document.getElementById('performance-chart').getContext('2d');
    const addServerBtn = document.getElementById('add-server-btn');
    const serverSelect = document.getElementById('server-select');
    const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    const body = document.body;
    const fullscreenToggleBtn = document.getElementById('fullscreen-toggle-btn');
    const addToDashboardBtn = document.getElementById('add-to-dashboard-btn');
    const chartTypeSelect = document.getElementById('chart-type-select');
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModalOverlay = document.getElementById('settings-modal-overlay');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const dataSourceForm = document.getElementById('data-source-form');
    const projectsBtn = document.getElementById('projects-btn');
    const projectsModalOverlay = document.getElementById('projects-modal-overlay');
    const projectsModalCloseBtn = document.getElementById('projects-modal-close-btn');
    const addProjectBtn = document.getElementById('add-project-btn');
    const workflowRunBtns = document.querySelectorAll('.workflow-run-btn');
    const workflowStatusModalOverlay = document.getElementById('workflow-status-modal-overlay');
    const workflowModalCloseBtn = document.getElementById('workflow-modal-close-btn');
    const workflowModalTitle = document.getElementById('workflow-modal-title');
    const workflowEditBtns = document.querySelectorAll('.workflow-edit-btn');
    const workflowEditorModalOverlay = document.getElementById('workflow-editor-modal-overlay');
    const workflowEditorCloseBtn = document.getElementById('workflow-editor-close-btn');
    const workflowEditorTitle = document.getElementById('workflow-editor-title');
    const workflowCodeEditorEl = document.getElementById('workflow-code-editor');
    let codeMirrorEditor; // To hold the CodeMirror instance
    let performanceChart; // To hold the chart instance

    // --- Initial State ---
    addMessage('bot', 'Hello! I am your assistant. How can I help you monitor your MCP servers today?');

    // --- Chat Functionality ---
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const messageText = messageInput.value.trim();
        if (messageText) {
            addMessage('user', messageText);
            messageInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Simulate bot response
            setTimeout(() => {
                const botResponse = getBotResponse(messageText);
                addMessage('bot', botResponse);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    });

    function addMessage(sender, text) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);

        // Create a span for the message text
        const textElement = document.createElement('span');
        textElement.textContent = text;
        messageElement.appendChild(textElement);

        // Add feedback buttons for bot messages
        if (sender === 'bot') {
            const feedbackContainer = document.createElement('div');
            feedbackContainer.classList.add('feedback-actions');

            const thumbUpBtn = document.createElement('button');
            thumbUpBtn.classList.add('feedback-btn');
            thumbUpBtn.title = 'Good response';
            thumbUpBtn.innerHTML = '👍';

            const thumbDownBtn = document.createElement('button');
            thumbDownBtn.classList.add('feedback-btn');
            thumbDownBtn.title = 'Bad response';
            thumbDownBtn.innerHTML = '👎';

            feedbackContainer.appendChild(thumbUpBtn);
            feedbackContainer.appendChild(thumbDownBtn);
            messageElement.appendChild(feedbackContainer);
        }

        chatMessages.appendChild(messageElement);
    }

    function getBotResponse(userMessage) {
        const lowerCaseMessage = userMessage.toLowerCase();
        if (lowerCaseMessage.includes('status') || lowerCaseMessage.includes('health')) {
            return 'All systems are currently reporting normal operational status. You can view detailed metrics in the Dashboards tab.';
        }
        if (lowerCaseMessage.includes('chart') || lowerCaseMessage.includes('performance')) {
            return 'Switching to the Charts tab for performance visualization. The chart displays the latest API latency data.';
        }
        if (lowerCaseMessage.includes('dashboard')) {
            return 'The Dashboards tab provides a high-level overview of system health and resource utilization.';
        }
        return "I'm processing your request. For specific data, please check the dashboards and charts on the right.";
    }

    // --- Action Panel Tab Functionality ---
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Deactivate all tabs and content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Activate the clicked tab and corresponding content
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // --- Sidebar Toggle Functionality ---
    sidebarToggleBtn.addEventListener('click', () => {
        body.classList.toggle('sidebar-collapsed');
    });

    // --- Right Panel Fullscreen Toggle ---
    fullscreenToggleBtn.addEventListener('click', () => {
        const appContainer = document.querySelector('.app-container');
        appContainer.classList.toggle('right-panel-fullscreen');

        // Change icon and title based on state
        const isFullscreen = appContainer.classList.contains('right-panel-fullscreen');
        fullscreenToggleBtn.innerHTML = isFullscreen ? '⤡' : '⤢'; // Collapse vs Expand icon
        fullscreenToggleBtn.title = isFullscreen ? 'Exit Fullscreen' : 'Toggle Fullscreen';
    });

    // --- Add Server Functionality ---
    addServerBtn.addEventListener('click', () => {
        const newServerName = prompt('Enter the name of the new MCP server:');
        if (newServerName && newServerName.trim() !== '') {
            const serverName = newServerName.trim();
            // Create a new option element
            const newOption = document.createElement('option');
            newOption.value = serverName.toLowerCase().replace(/\s+/g, '-');
            newOption.textContent = serverName.toUpperCase();
            
            // Add it to the select dropdown and select it
            serverSelect.appendChild(newOption);
            serverSelect.value = newOption.value;
        }
    });

    // --- Accordion Functionality ---
    document.querySelectorAll('.accordion-header').forEach(button => {
        button.addEventListener('click', () => {
            const panel = button.nextElementSibling;
            
            button.classList.toggle('active');

            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                panel.style.padding = "0 1.5rem"; // Match CSS for smooth collapse
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
                panel.style.padding = "1.5rem"; // Add padding on expand
            }
        });
    });

    // --- Settings Modal Functionality ---
    function openSettingsModal() {
        settingsModalOverlay.classList.add('active');
    }

    function closeSettingsModal() {
        settingsModalOverlay.classList.remove('active');
    }

    settingsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openSettingsModal();
    });

    modalCloseBtn.addEventListener('click', closeSettingsModal);

    settingsModalOverlay.addEventListener('click', (e) => {
        if (e.target === settingsModalOverlay) {
            closeSettingsModal();
        }
    });

    dataSourceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('New data source added! (Placeholder)');
        closeSettingsModal();
    });

    // --- Projects Modal Functionality ---
    function openProjectsModal() {
        projectsModalOverlay.classList.add('active');
    }

    function closeProjectsModal() {
        projectsModalOverlay.classList.remove('active');
    }

    projectsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openProjectsModal();
    });

    projectsModalCloseBtn.addEventListener('click', closeProjectsModal);

    projectsModalOverlay.addEventListener('click', (e) => {
        if (e.target === projectsModalOverlay) {
            closeProjectsModal();
        }
    });

    addProjectBtn.addEventListener('click', () => {
        alert('Opening form to add a new project! (Placeholder)');
    });

    // --- Workflow Editor Modal ---
    function openWorkflowEditorModal(workflowName) {
        // Lazily initialize the editor the first time the modal is opened
        if (!codeMirrorEditor) {
            codeMirrorEditor = CodeMirror.fromTextArea(workflowCodeEditorEl, {
                mode: 'python',
                theme: 'dracula',
                lineNumbers: true,
                lineWrapping: true,
            });
        }

        workflowEditorTitle.textContent = `Edit Workflow: ${workflowName}`;
        // Mock Python code for the editor
        const mockCode = `# Workflow: ${workflowName}\n\n` +
            `import requests\n\n` +
            `def run():\n` +
            `    print("Executing ${workflowName}...")\n` +
            `    # Add your workflow logic here\n` +
            `    response = requests.get("https://api.example.com/health")\n` +
            `    if response.status_code == 200:\n` +
            `        print("API is healthy.")\n` +
            `    else:\n` +
            `        print(f"API returned status: {response.status_code}")\n` +
            `    print("Workflow finished.")\n\n` +
            `run()`;
        codeMirrorEditor.setValue(mockCode);
        workflowEditorModalOverlay.classList.add('active');
        // Refresh the editor to ensure it renders correctly after the modal is displayed
        setTimeout(() => codeMirrorEditor.refresh(), 10);
    }

    function closeWorkflowEditorModal() {
        workflowEditorModalOverlay.classList.remove('active');
    }

    workflowEditBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const workflowItem = e.target.closest('.workflow-item');
            const workflowName = workflowItem.querySelector('.workflow-name').textContent;
            openWorkflowEditorModal(workflowName);
        });
    });

    workflowEditorCloseBtn.addEventListener('click', closeWorkflowEditorModal);
    workflowEditorModalOverlay.addEventListener('click', (e) => {
        if (e.target === workflowEditorModalOverlay) {
            closeWorkflowEditorModal();
        }
    });
    document.getElementById('save-workflow-btn').addEventListener('click', () => {
        alert('Workflow code saved! (Placeholder)');
        closeWorkflowEditorModal();
    });

    // --- Workflow Status Modal ---
    function openWorkflowStatusModal() {
        workflowStatusModalOverlay.classList.add('active');
    }

    function closeWorkflowStatusModal() {
        workflowStatusModalOverlay.classList.remove('active');
    }

    workflowModalCloseBtn.addEventListener('click', closeWorkflowStatusModal);
    workflowStatusModalOverlay.addEventListener('click', (e) => {
        if (e.target === workflowStatusModalOverlay) {
            closeWorkflowStatusModal();
        }
    });

    function simulateWorkflow(workflowName) {
        workflowModalTitle.textContent = `Status: ${workflowName}`;
        openWorkflowStatusModal();

        const steps = workflowStatusModalOverlay.querySelectorAll('.progress-step');
        
        // Reset states
        steps.forEach(step => {
            step.classList.remove('running', 'completed');
            step.querySelector('.progress-node').textContent = step.dataset.step;
        });

        function setStepState(stepIndex, state) {
            if (steps[stepIndex]) {
                steps[stepIndex].classList.add(state);
                if (state === 'completed') {
                    steps[stepIndex].classList.remove('running');
                }
            }
        }

        // Simulation sequence
        setTimeout(() => setStepState(0, 'running'), 500);
        setTimeout(() => setStepState(0, 'completed'), 2000);
        setTimeout(() => setStepState(1, 'running'), 2500);
        setTimeout(() => setStepState(1, 'completed'), 4000);
        setTimeout(() => setStepState(2, 'running'), 4500);
        setTimeout(() => setStepState(2, 'completed'), 6000);
    }

    workflowRunBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const workflowItem = e.target.closest('.workflow-item');
            const workflowName = workflowItem.querySelector('.workflow-name').textContent;
            simulateWorkflow(workflowName);
        });
    });

    // --- Chart Actions ---
    addToDashboardBtn.addEventListener('click', () => {
        // In a real app, this could open a modal to select a dashboard.
        // For now, we'll just show a confirmation.
        alert('Chart has been added to the dashboard! (Placeholder)');
    });

    // --- Chart Type Change ---
    chartTypeSelect.addEventListener('change', (e) => {
        createOrUpdateChart(e.target.value);
    });

    // --- Chart.js Initialization ---
    const chartDataSource = {
        labels: ['12:00', '12:05', '12:10', '12:15', '12:20', '12:25', '12:30'],
        data: [34, 45, 29, 55, 48, 62, 58]
    };

    function getChartDataForType(type) {
        if (type === 'scatter') {
            // Scatter plots need {x, y} data points
            return chartDataSource.data.map((value, index) => ({ x: index, y: value }));
        }
        return chartDataSource.data;
    }

    function createOrUpdateChart(type = 'line') {
        // Destroy the previous chart instance if it exists
        if (performanceChart) {
            performanceChart.destroy();
        }

        const dataForChart = getChartDataForType(type);

        performanceChart = new Chart(performanceChartCanvas, {
            type: type,
            data: {
                labels: chartDataSource.labels,
                datasets: [{
                    label: 'API Latency (ms)',
                    data: dataForChart,
                    backgroundColor: type === 'pie' 
                        ? [ // Pie charts look better with multiple colors
                            'rgba(77, 121, 255, 0.5)',
                            'rgba(137, 87, 229, 0.5)',
                            'rgba(80, 250, 123, 0.5)',
                            'rgba(255, 184, 108, 0.5)',
                            'rgba(255, 121, 198, 0.5)',
                            'rgba(189, 147, 249, 0.5)',
                            'rgba(241, 250, 140, 0.5)'
                          ]
                        : 'rgba(137, 87, 229, 0.2)',
                    borderColor: 'rgba(137, 87, 229, 1)',
                    borderWidth: type === 'pie' ? 1 : 2,
                    tension: 0.4,
                    fill: type === 'line', // Only fill for line charts
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        display: type !== 'pie', // Hide axes for pie charts
                        beginAtZero: true,
                        ticks: { color: '#a0a0b8' },
                        grid: { color: '#44475a' }
                    },
                    x: {
                        display: type !== 'pie', // Hide axes for pie charts
                        ticks: { color: '#a0a0b8' },
                        grid: { color: '#44475a' }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#e0e0e0'
                        }
                    }
                }
            }
        });
    }

    // Create the initial chart
    createOrUpdateChart();
});