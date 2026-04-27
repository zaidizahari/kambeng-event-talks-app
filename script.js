document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const categoryFilter = document.getElementById('category-filter');

    // This `scheduledTalks` array will be populated by the build script
    // with the actual talk data embedded directly into the HTML.
    const talks = window.scheduledTalks || [];

    // Extract unique categories for the filter dropdown
    const allCategories = new Set();
    talks.forEach(talk => {
        if (talk.id !== 'lunch') { // Exclude lunch from categories
            talk.category.forEach(cat => allCategories.add(cat));
        }
    });
    const sortedCategories = Array.from(allCategories).sort();

    // Populate category filter dropdown
    sortedCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });

    function renderSchedule(filterCategory = '') {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        const filteredTalks = talks.filter(talk => {
            if (!filterCategory) return true; // No filter, show all
            if (talk.id === 'lunch') return true; // Always show lunch
            return talk.category.includes(filterCategory);
        });

        filteredTalks.forEach(talk => {
            const talkCard = document.createElement('div');
            talkCard.classList.add('talk-card');
            if (talk.id === 'lunch') {
                talkCard.classList.add('lunch');
            }

            let speakersHtml = '';
            if (talk.speakers && talk.speakers.length > 0) {
                speakersHtml = `<p class="speakers"><strong>Speakers:</strong> ${talk.speakers.join(', ')}</p>`;
            }

            let categoryHtml = '';
            if (talk.category && talk.category.length > 0) {
                categoryHtml = `<p class="category"><strong>Category:</strong> ${talk.category.join(', ')}</p>`;
            }

            talkCard.innerHTML = `
                <h3>${talk.title}</h3>
                <p class="time">${talk.startTime} - ${talk.endTime}</p>
                ${speakersHtml}
                ${categoryHtml}
                <p class="description">${talk.description}</p>
            `;
            scheduleContainer.appendChild(talkCard);
        });

        if (filteredTalks.length === 0) {
            scheduleContainer.innerHTML = '<p>No talks found for this category.</p>';
        }
    }

    // Initial render
    renderSchedule();

    // Event listener for filter changes
    categoryFilter.addEventListener('change', (event) => {
        renderSchedule(event.target.value);
    });
});
