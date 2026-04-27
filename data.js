
const talksData = [
    {
        id: 'talk1',
        title: 'The Future of AI in Software Development',
        speakers: ['Dr. Alice Johnson'],
        category: ['AI', 'Software Engineering'],
        duration: 60,
        description: 'Explore the revolutionary impact of artificial intelligence on software development cycles, from automated code generation to intelligent debugging. Discover emerging trends and practical applications for developers.',
    },
    {
        id: 'talk2',
        title: 'Building Scalable Microservices with Node.js',
        speakers: ['Bob Williams'],
        category: ['Backend', 'Microservices', 'Node.js'],
        duration: 60,
        description: 'A deep dive into designing and implementing robust, scalable microservices using Node.js. Learn about best practices, common pitfalls, and effective deployment strategies.',
    },
    {
        id: 'talk3',
        title: 'Frontend Performance Optimization for Modern Web Apps',
        speakers: ['Charlie Brown', 'Dana Evans'],
        category: ['Frontend', 'Performance', 'Web Development'],
        duration: 60,
        description: 'Uncover advanced techniques for boosting the performance of your web applications. This talk covers critical rendering path optimization, efficient asset loading, and core web vitals.',
    },
    {
        id: 'lunch',
        title: 'Lunch Break',
        speakers: [],
        category: [],
        duration: 60,
        description: 'Enjoy a delicious lunch and network with fellow attendees.',
    },
    {
        id: 'talk4',
        title: 'Demystifying Cloud-Native Security',
        speakers: ['Eve Davis'],
        category: ['Security', 'Cloud', 'DevOps'],
        duration: 60,
        description: 'Understand the unique security challenges and solutions in cloud-native environments. We will cover container security, Kubernetes hardening, and best practices for secure deployments.',
    },
    {
        id: 'talk5',
        title: 'Data Visualization Best Practices with D3.js',
        speakers: ['Frank White'],
        category: ['Data Science', 'Frontend', 'Visualization'],
        duration: 60,
        description: 'Learn how to create compelling and informative data visualizations using D3.js. This session will cover fundamental concepts, interactive design, and common chart types.',
    },
    {
        id: 'talk6',
        title: 'Getting Started with WebAssembly (Wasm)',
        speakers: ['Grace Taylor'],
        category: ['Web Development', 'Performance', 'New Technologies'],
        duration: 60,
        description: 'An introduction to WebAssembly and its potential to revolutionize web development. Discover how Wasm can bring near-native performance to web applications and enable new use cases.',
    },
];

function calculateSchedule(baseTime, talks) {
    let currentMoment = new Date(`2000-01-01T${baseTime}:00`); // Use a dummy date for time calculations
    const schedule = [];
    const talkOrder = ['talk1', 'talk2', 'talk3', 'lunch', 'talk4', 'talk5', 'talk6'];

    talkOrder.forEach(talkId => {
        const talk = talks.find(t => t.id === talkId);
        if (!talk) return;

        const startTime = currentMoment.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        currentMoment.setMinutes(currentMoment.getMinutes() + talk.duration);
        const endTime = currentMoment.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

        schedule.push({
            ...talk,
            startTime,
            endTime,
        });

        // Add transition time if it's not the last talk or lunch
        if (talkId !== 'talk6' && talk.id !== 'lunch') {
            currentMoment.setMinutes(currentMoment.getMinutes() + 10);
        }
    });
    return schedule;
}

const scheduledTalks = calculateSchedule('10:00', talksData);

// Export for Node.js (build script)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scheduledTalks };
}
// For browser, it will be globally available
