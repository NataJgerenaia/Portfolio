
// ----------------------------------------
// PROJECT INFORMATION
// ----------------------------------------

const projects = [
    {
        name: 'ZI TOUR — Travel Website',
        category: 'FRONT-END / BRAND',
        description: 'A website for a travel business offering tours around Georgia, with destination information and an easy way for visitors to get in touch.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        images: [
            'photo-1565008576549-57569a49371d',
            'photo-1569389397653-c04e4c7b8e7a',
            'photo-1564594736624-def7a10ab191',
            'photo-1566404791232-af9fe1f4e9a8',
            'photo-1569949381669-ecf31ae8e613'
        ]
    },

    {
        name: 'Angular RBAC Dashboard',
        category: 'WEB APPLICATION',
        description: 'An Angular dashboard built to explore role-based access control, reusable components, and organized navigation.',
        technologies: ['Angular', 'TypeScript', 'RBAC'],
        images: [
            'photo-1551288049-bebda4e38f71',
            'photo-1460925895917-afdab827c52f',
            'photo-1558655146-9f40138edfeb',
            'photo-1559028006-448665bd7c7f'
        ]
    },

    {
        name: 'Student Management System',
        category: 'DATABASE PROJECT',
        description: 'A database project focused on managing student records, working with relational tables, and writing SQL queries.',
        technologies: ['PostgreSQL', 'SQL', 'Database'],
        images: [
            'photo-1454165804606-c3d57bc86b40',
            'photo-1516321318423-f06f85e504b3',
            'photo-1553877522-43269d4ea984',
            'photo-1551434678-e076c223a692'
        ]
    },

    {
        name: 'Car Price Prediction',
        category: 'MACHINE LEARNING',
        description: 'A machine learning project that uses regression models to predict car prices, with a FastAPI interface concept.',
        technologies: ['Python', 'FastAPI', 'Scikit-learn'],
        images: [
            'photo-1492144534655-ae79c964c9d7',
            'photo-1503376780353-7e6692767b70',
            'photo-1489824904134-891ab64532f1',
            'photo-1507136566006-cfc505b114fc'
        ]
    },

    {
        name: 'Selenium Test Automation',
        category: 'QUALITY ENGINEERING',
        description: 'A Java testing project using Selenium and TestNG, with Page Object Model structure and Allure reports.',
        technologies: ['Java', 'Selenium', 'TestNG', 'Allure'],
        images: [
            'photo-1518770660439-4636190af475',
            'photo-1519389950473-47ba0277781c',
            'photo-1555949963-ff9fe0c870eb',
            'photo-1516321318423-f06f85e504b3'
        ]
    },

    {
        name: 'Budget & Spending Dashboard',
        category: 'DATA / EXCEL',
        description: 'An Excel dashboard for keeping track of expenses, organizing spending categories, and viewing budget information.',
        technologies: ['Excel', 'Dashboard', 'Data'],
        images: [
            'photo-1554224155-6726b3ff858f',
            'photo-1554224154-26032ffc0d07',
            'photo-1460925895917-afdab827c52f',
            'photo-1553729459-afe8f7e134f5'
        ]
    },

    {
        name: 'ZI TOUR Visual Identity',
        category: 'DIGITAL BRANDING',
        description: 'A visual identity concept for a Georgia travel brand, including its color palette, imagery, and social media direction.',
        technologies: ['Visual Design', 'Branding', 'Content'],
        images: [
            'photo-1558655146-d09347e92766',
            'photo-1557683316-973673baf926',
            'photo-1550745165-9bc0b252726f',
            'photo-1558618666-fcd25c85cd64',
            'photo-1557682250-33bd709cbe85'
        ]
    }
];


// ----------------------------------------
// DISPLAY PROJECTS ON THE PAGE
// ----------------------------------------

const projectsContainer = document.querySelector('#projects');

projects.forEach((project, index) => {

    const projectElement = document.createElement('article');

    projectElement.className = 'project reveal';

    projectElement.innerHTML = `
        <div class="preview">

            <span class="project-index">
                ${String(index + 1).padStart(2, '0')} / 07
            </span>

            <img
                src="https://images.unsplash.com/${project.images[0]}?auto=format&fit=crop&w=1200&q=85"
                alt="${project.name} preview"
                loading="lazy"
            >

            <span class="slide-count">
                01 / ${String(project.images.length).padStart(2, '0')}
            </span>

            <div class="progress"></div>

        </div>

        <div class="project-title">
            <h3>${project.name}</h3>
            <span class="project-meta">${project.category}</span>
        </div>

        <p>${project.description}</p>

        <div class="tags">
            ${project.technologies.map(technology =>
                `<span>${technology}</span>`
            ).join('')}
        </div>
    `;

    projectsContainer.appendChild(projectElement);


    // ----------------------------------------
    // AUTOMATIC PROJECT IMAGE SLIDESHOW
    // ----------------------------------------

    let currentImage = 0;
    let slideshowTimer;

    const image = projectElement.querySelector('img');
    const imageCounter = projectElement.querySelector('.slide-count');
    const progressBar = projectElement.querySelector('.progress');


    function showNextImage() {

        currentImage = (currentImage + 1) % project.images.length;

        image.style.opacity = '0.15';

        setTimeout(() => {

            image.src =
                `https://images.unsplash.com/${project.images[currentImage]}?auto=format&fit=crop&w=1200&q=85`;

            image.style.opacity = '1';

        }, 180);


        // Update the image number

        imageCounter.textContent =
            `${String(currentImage + 1).padStart(2, '0')} / ${String(project.images.length).padStart(2, '0')}`;


        // Update the progress bar

        progressBar.style.width =
            `${(currentImage + 1) / project.images.length * 100}%`;
    }


    function startSlideshow() {

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (!reducedMotion) {
            slideshowTimer = setInterval(showNextImage, 2000);
        }
    }


    function stopSlideshow() {
        clearInterval(slideshowTimer);
    }


    // Pause when the visitor moves the mouse over a project

    projectElement.addEventListener('mouseenter', stopSlideshow);

    projectElement.addEventListener('mouseleave', startSlideshow);

    startSlideshow();

});


// ----------------------------------------
// SCROLL REVEAL ANIMATION
// ----------------------------------------

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});


const animatedElements = document.querySelectorAll('.reveal');

animatedElements.forEach(element => {
    observer.observe(element);
});


// ----------------------------------------
// MOBILE NAVIGATION
// ----------------------------------------

const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('nav');


// Open and close the menu

menuButton.addEventListener('click', () => {

    navigation.classList.toggle('open');

});


// Close the menu after clicking a navigation link

const navigationLinks = navigation.querySelectorAll('a');

navigationLinks.forEach(link => {

    link.addEventListener('click', () => {

        navigation.classList.remove('open');

    });

});
