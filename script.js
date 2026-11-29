
const projects = [
    {
        title: 'ZITOUR — Travel Company Website',
        category: 'FRONT-END / BRAND',
        description: 'A branding project focused on creating a consistent visual identity for a Georgia travel business through colors, imagery, and social media content.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        images: [
            './Images/zi-tour01.png',
            './Images/zi-tour02.png',
            './Images/zi-tour03.png'
        ]
    },
    {
        title: 'Tour 4 You — Travel Company Website',
        category: 'WEB APPLICATION',
        description: 'A travel website showcasing tours in Georgia using Angular.',
        technologies: ['Angular', 'TypeScript', 'RBAC', 'jQuery'],
        images: [
            './Images/tour4you-01.png',
            './Images/tour4you-05.png',
            './Images/tour4you-04.png',
            './Images/tour4you-03.png'
        ]
    },
         {
        title: 'Art Gallery',
        category: 'DIGITAL BRANDING',
        description: 'A visual gallery presenting creative artwork, design concepts, and visual inspiration through a curated collection of images.',
        technologies: ['Visual Design', 'Branding', 'Content', 'HTML/CSS'],
        images: [
             './Images/art-01.png',
            './Images/art-02.png',
            './Images/art-03.png',
            './Images/art-04.png',
             './Images/art-05.png'
        
        ]
    },
    {
        title: 'Technologies',
        category: 'Visual Presenting',
        description: 'A technology news platform featuring the latest updates, industry trends, innovations, and developments in the tech world.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        images: [
            './Images/tech-01.png',
            './Images/tech-02.png',
            './Images/tech-03.png',
            './Images/tech-05.png',
            './Images/tech-06.png'
        ]
    },
    {
        title: 'Interior Design',
        category: 'Visual Designer',
        description: 'A collection of interior design concepts showcasing thoughtfully designed spaces, room layouts, furniture arrangements, and modern visual aesthetics.',
        technologies: ['HTML/CSS', 'Figma'],
        images: [
            './Images/room-01.png',
            './Images/room-04.png',
            './Images/room-03.png',
            './Images/room-05.png',
            './Images/room-02.png'
        ]
    },
    {
        title: 'Art Gallery',
        category: 'DIGITAL BRANDING',
        description: 'A digital art gallery showcasing a curated collection of creative works, illustrations, and visual compositions in an elegant and engaging layout.',
        technologies: ['Visual Design', 'Branding', 'Content', 'HTML/CSS'],
        images: [
             './Images/gal-01.png',
            './Images/gal-02.png',
            './Images/gal-03.png',
            './Images/gal-04.png'
        ]
    },
    {
        title: 'Car Price Prediction',
        category: 'MACHINE LEARNING',
        description: 'A machine learning project that predicts car prices by comparing Linear Regression and Random Forest models, with a FastAPI interface concept.',
        technologies: ['Python', 'FastAPI', 'Scikit-learn'],
        images: [
            './Images/car-01.png',
            './Images/car-02.png',
            './Images/car-03.png',
        ]
    },
    {
        title: 'NFT Preview Cards',
        category: 'UI / VISUAL DESIGN',
        description: 'A collection of NFT preview cards designed to showcase digital artwork, combining modern layouts, clean typography, and interactive visual elements.',
        technologies: ['HTML', 'CSS', 'Figma'],
        images: [
            './Images/nft-01.png',
            './Images/nft-02.png',
            './Images/nft-03.png'
    ]
    }
];


function getImageUrl(image) {

    if (image.startsWith('./') || image.startsWith('../')) {
        return image;
    }

    return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1200&q=85`;
}


const projectsContainer = document.querySelector('#projects');


if (!projectsContainer) {
    console.error('Projects container not found. Check that your HTML has id="projects".');
} else {

    projects.forEach((project, index) => {

        const projectElement = document.createElement('article');
        projectElement.className = 'project reveal';

        projectElement.innerHTML = `
            <div class="preview">

                <span class="project-index">
                    0${index + 1} / 07
                </span>

                <img
                    src="${getImageUrl(project.images[0])}"
                    alt="${project.title} preview"
                    loading="lazy"
                >

                <span class="slide-count">
                    01 / ${String(project.images.length).padStart(2, '0')}
                </span>

                <div class="progress"></div>

            </div>

            <div class="project-title">
                <h3>${project.title}</h3>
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


        let currentImage = 0;
        let slideshowTimer = null;

        const projectImage = projectElement.querySelector('img');
        const imageCounter = projectElement.querySelector('.slide-count');
        const progressBar = projectElement.querySelector('.progress');


        function showNextImage() {

            currentImage = (currentImage + 1) % project.images.length;

            projectImage.style.opacity = '0.15';

            setTimeout(() => {

                projectImage.src = getImageUrl(project.images[currentImage]);
                projectImage.style.opacity = '1';

            }, 180);

            imageCounter.textContent =
                `${String(currentImage + 1).padStart(2, '0')} / ${String(project.images.length).padStart(2, '0')}`;

            progressBar.style.width =
                `${((currentImage + 1) / project.images.length) * 100}%`;
        }


        function startSlideshow() {

            const reducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches;

            if (!reducedMotion && !slideshowTimer && project.images.length > 1) {
                slideshowTimer = setInterval(showNextImage, 3000);
            }
        }


        function stopSlideshow() {

            clearInterval(slideshowTimer);
            slideshowTimer = null;
        }


        projectElement.addEventListener('mouseenter', stopSlideshow);

        
        projectElement.addEventListener('mouseleave', startSlideshow);

        startSlideshow();

    });


    const scrollObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('show');

                scrollObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    document.querySelectorAll('.reveal').forEach(project => {
        scrollObserver.observe(project);
    });

}


const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('nav');


if (menuButton && navigation) {

    menuButton.addEventListener('click', () => {
        navigation.classList.toggle('open');
    });


    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {
            navigation.classList.remove('open');
        });

    });

}


console.log(`Total projects displayed: ${projects.length}`);
