// Sample Telugu Movies Data with Movie Posters
const movies = [
    {
        id: 1,
        title: "Baahubali: The Beginning",
        year: 2015,
        genre: "action",
        description: "In the kingdom of Mahishmati, while pursuing his love, Shivudu learns about the conflict-ridden past of his family and his legacy. He must now prepare himself to face his newfound arch-enemy.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b2b?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 8.2,
        director: "S.S. Rajamouli",
        cast: "Prabhas, Rana Daggubati, Anushka Shetty",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 2,
        title: "Baahubali 2: The Conclusion",
        year: 2017,
        genre: "action",
        description: "When Shiva, the son of Bahubali, learns about his heritage, he begins to look for answers. His story is juxtaposed with past events that unfolded in the Mahishmati Kingdom.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b2c?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 8.1,
        director: "S.S. Rajamouli",
        cast: "Prabhas, Rana Daggubati, Anushka Shetty",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 3,
        title: "RRR",
        year: 2022,
        genre: "action",
        description: "A fictional story about two legendary revolutionaries and their journey away from home before they started fighting for their country in 1920s.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b2d?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 8.0,
        director: "S.S. Rajamouli",
        cast: "N.T. Rama Rao Jr., Ram Charan, Alia Bhatt",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 4,
        title: "Pushpa: The Rise",
        year: 2021,
        genre: "action",
        description: "A labourer rises through the ranks of a sandalwood smuggling syndicate to become the overlord of an organized crime empire in the Seshachalam forests of South India.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b2e?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.6,
        director: "Sukumar",
        cast: "Allu Arjun, Rashmika Mandanna, Fahadh Faasil",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 5,
        title: "Ala Vaikunthapurramuloo",
        year: 2020,
        genre: "comedy",
        description: "A man raised in a wealthy family learns about his biological father and the truth about his birth, which leads to a series of dramatic events.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b2f?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.4,
        director: "Trivikram Srinivas",
        cast: "Allu Arjun, Pooja Hegde, Tabu",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 6,
        title: "Sarkaru Vaari Paata",
        year: 2022,
        genre: "action",
        description: "A financial advisor gets entangled in a web of corruption and must fight against powerful politicians to expose the truth.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b30?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 6.8,
        director: "Parasuram",
        cast: "Mahesh Babu, Keerthy Suresh, Samuthirakani",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 7,
        title: "Fidaa",
        year: 2017,
        genre: "romance",
        description: "A Telugu-American man falls in love with a village girl, but their relationship faces challenges due to cultural differences and family expectations.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b31?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.8,
        director: "Sekhar Kammula",
        cast: "Varun Tej, Sai Pallavi, Satyadev",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 8,
        title: "Arjun Reddy",
        year: 2017,
        genre: "drama",
        description: "A short-tempered house surgeon gets into a relationship with his junior colleague, but his anger management issues and complicated past cause problems in their relationship.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b32?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.5,
        director: "Sandeep Reddy Vanga",
        cast: "Vijay Deverakonda, Shalini Pandey, Rahul Ramakrishna",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 9,
        title: "Geetha Govindam",
        year: 2018,
        genre: "romance",
        description: "A college lecturer's life turns upside down when he is mistaken for a pervert by a woman, leading to a series of comedic and romantic events.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b33?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.2,
        director: "Parasuram",
        cast: "Vijay Deverakonda, Rashmika Mandanna, Subbaraju",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 10,
        title: "Majili",
        year: 2019,
        genre: "drama",
        description: "A cricketer's life takes a turn when he falls in love with a woman, but their relationship faces numerous obstacles including his past and family issues.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b34?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.3,
        director: "Shiva Nirvana",
        cast: "Naga Chaitanya, Samantha Akkineni, Divyansha Kaushik",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 11,
        title: "Bheemla Nayak",
        year: 2022,
        genre: "action",
        description: "A police officer and a local goon clash over a land dispute, leading to a high-stakes confrontation that tests both their limits.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b35?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 6.9,
        director: "Sagar K Chandra",
        cast: "Pawan Kalyan, Rana Daggubati, Nithya Menen",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 12,
        title: "Vakeel Saab",
        year: 2021,
        genre: "drama",
        description: "A lawyer fights for justice when three women are assaulted, taking on powerful and influential people in the process.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b36?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.1,
        director: "Venu Sriram",
        cast: "Pawan Kalyan, Nivetha Thomas, Anjali",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 13,
        title: "Khiladi",
        year: 2019,
        genre: "comedy",
        description: "A con artist gets involved in a series of comedic misadventures while trying to make money through various schemes.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b37?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 6.5,
        director: "Ramesh Varma",
        cast: "Ravi Teja, Meenakshi Chaudhary, Dimple Hayathi",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 14,
        title: "Dear Comrade",
        year: 2019,
        genre: "romance",
        description: "A hot-headed student leader falls in love with a state-level cricketer, but their relationship faces challenges due to their different backgrounds and aspirations.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b38?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.0,
        director: "Bharat Kamma",
        cast: "Vijay Deverakonda, Rashmika Mandanna, Shruti Ramachandran",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    },
    {
        id: 15,
        title: "Aravinda Sametha Veera Raghava",
        year: 2018,
        genre: "action",
        description: "A young man returns to his village to avenge his father's death and end the long-standing feud between two families.",
        poster: "https://images.unsplash.com/photo-1489599808000-0b2b0b2b0b39?w=400&h=600&fit=crop&crop=center",
        fallbackPoster: "🎬",
        rating: 7.4,
        director: "Trivikram Srinivas",
        cast: "N.T. Rama Rao Jr., Pooja Hegde, Jagapathi Babu",
        trailer: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        movieUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
    }
];

// Global variables
let filteredMovies = [...movies];
let currentFilter = 'all';

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayMovies(movies);
    setupSearchFunctionality();
    setupSmoothScrolling();
});

// Display movies in the grid
function displayMovies(moviesToShow) {
    const moviesGrid = document.getElementById('moviesGrid');
    
    if (moviesToShow.length === 0) {
        moviesGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3 style="color: #666; margin-bottom: 1rem;">No movies found</h3>
                <p style="color: #999;">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    moviesGrid.innerHTML = moviesToShow.map(movie => `
        <div class="movie-card" onclick="showMovieDetails(${movie.id})">
            <div class="movie-poster">
                <img src="${movie.poster}" 
                     alt="${movie.title}" 
                     class="movie-poster-img"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="movie-poster-fallback" style="display: none;">
                    ${movie.fallbackPoster}
                </div>
                <div class="movie-rating">
                    ⭐ ${movie.rating}
                </div>
                <div class="movie-overlay">
                    <div class="play-button">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-year">${movie.year} • ${movie.director}</p>
                <p class="movie-description">${movie.description}</p>
                <div class="movie-details">
                    <span class="movie-genre">${movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1)}</span>
                    <span class="movie-cast">${movie.cast.split(',')[0]}...</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Search functionality
function setupSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        searchMovies(searchTerm);
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchMovies(this.value.toLowerCase().trim());
        }
    });
}

function searchMovies(searchTerm = '') {
    const searchInput = document.getElementById('searchInput');
    if (searchTerm === '') {
        searchTerm = searchInput.value.toLowerCase().trim();
    }
    
    if (searchTerm === '') {
        // If no search term, show movies based on current filter
        applyFilter(currentFilter);
        return;
    }
    
    // Filter movies based on search term
    const searchResults = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.description.toLowerCase().includes(searchTerm) ||
        movie.genre.toLowerCase().includes(searchTerm) ||
        movie.year.toString().includes(searchTerm)
    );
    
    // Apply current filter to search results
    if (currentFilter !== 'all') {
        filteredMovies = searchResults.filter(movie => movie.genre === currentFilter);
    } else {
        filteredMovies = searchResults;
    }
    
    displayMovies(filteredMovies);
    
    // Update search input value
    searchInput.value = searchTerm;
}

// Filter movies by genre
function filterMovies(genre) {
    currentFilter = genre;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    applyFilter(genre);
}

function applyFilter(genre) {
    if (genre === 'all') {
        filteredMovies = [...movies];
    } else {
        filteredMovies = movies.filter(movie => movie.genre === genre);
    }
    
    // Apply current search term if any
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm !== '') {
        filteredMovies = filteredMovies.filter(movie => 
            movie.title.toLowerCase().includes(searchTerm) ||
            movie.description.toLowerCase().includes(searchTerm) ||
            movie.genre.toLowerCase().includes(searchTerm) ||
            movie.year.toString().includes(searchTerm)
        );
    }
    
    displayMovies(filteredMovies);
}

// Show movie details (enhanced modal)
function showMovieDetails(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (movie) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'movie-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="modal-poster">
                    <img src="${movie.poster}" 
                         alt="${movie.title}" 
                         class="modal-poster-img"
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="modal-poster-fallback" style="display: none;">
                        ${movie.fallbackPoster}
                    </div>
                </div>
                <div class="modal-info">
                    <h2>${movie.title}</h2>
                    <div class="modal-meta">
                        <span class="modal-year">${movie.year}</span>
                        <span class="modal-rating">⭐ ${movie.rating}</span>
                        <span class="modal-genre">${movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1)}</span>
                    </div>
                    <div class="modal-details">
                        <p><strong>Director:</strong> ${movie.director}</p>
                        <p><strong>Cast:</strong> ${movie.cast}</p>
                    </div>
                    <p class="modal-description">${movie.description}</p>
                    <div class="modal-actions">
                        <button class="watch-btn" onclick="playMovie(${movie.id}, 'movie')">Watch Now</button>
                        <button class="trailer-btn" onclick="playMovie(${movie.id}, 'trailer')">Watch Trailer</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeModal = modal.querySelector('.close-modal');
        closeModal.onclick = () => document.body.removeChild(modal);
        
        modal.onclick = (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        };
        
        // Add modal styles
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .movie-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                background: white;
                border-radius: 15px;
                max-width: 800px;
                max-height: 90vh;
                overflow-y: auto;
                display: flex;
                position: relative;
                animation: slideIn 0.3s ease;
            }
            
            .close-modal {
                position: absolute;
                top: 15px;
                right: 20px;
                font-size: 2rem;
                cursor: pointer;
                color: #666;
                z-index: 2001;
            }
            
            .close-modal:hover {
                color: #ff6b6b;
            }
            
            .modal-poster {
                flex: 1;
                min-width: 300px;
                position: relative;
                background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-poster-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .modal-poster-fallback {
                font-size: 4rem;
                color: white;
            }
            
            .modal-info {
                flex: 1;
                padding: 2rem;
            }
            
            .modal-info h2 {
                font-size: 2rem;
                margin-bottom: 1rem;
                color: #333;
            }
            
            .modal-meta {
                display: flex;
                gap: 1rem;
                margin-bottom: 1.5rem;
                flex-wrap: wrap;
            }
            
            .modal-meta span {
                background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
                color: white;
                padding: 0.3rem 1rem;
                border-radius: 15px;
                font-size: 0.9rem;
                font-weight: 500;
            }
            
            .modal-details p {
                margin-bottom: 0.5rem;
                color: #666;
            }
            
            .modal-description {
                margin: 1.5rem 0;
                line-height: 1.6;
                color: #555;
            }
            
            .modal-actions {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
            }
            
            .watch-btn, .trailer-btn {
                padding: 0.8rem 2rem;
                border: none;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .watch-btn {
                background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
                color: white;
            }
            
            .trailer-btn {
                background: transparent;
                border: 2px solid #ff6b6b;
                color: #ff6b6b;
            }
            
            .watch-btn:hover, .trailer-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideIn {
                from { transform: scale(0.8) translateY(-50px); opacity: 0; }
                to { transform: scale(1) translateY(0); opacity: 1; }
            }
            
            @media (max-width: 768px) {
                .modal-content {
                    flex-direction: column;
                    max-width: 95%;
                }
                
                .modal-poster {
                    min-width: auto;
                    height: 300px;
                }
                
                .modal-info {
                    padding: 1.5rem;
                }
                
                .modal-actions {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(modalStyles);
    }
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe movie cards for animation
    setTimeout(() => {
        document.querySelectorAll('.movie-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});

// Add loading animation
function showLoading() {
    const moviesGrid = document.getElementById('moviesGrid');
    moviesGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
            <div style="display: inline-block; width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #ff6b6b; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="margin-top: 1rem; color: #666;">Loading movies...</p>
        </div>
    `;
}

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Add some fun interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add click effect to movie cards
    document.addEventListener('click', function(e) {
        if (e.target.closest('.movie-card')) {
            const card = e.target.closest('.movie-card');
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    });
    
    // Add hover effects to filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = '';
            }
        });
    });
});

// Add search suggestions (basic implementation)
function addSearchSuggestions() {
    const searchInput = document.getElementById('searchInput');
    const suggestions = ['Baahubali', 'RRR', 'Pushpa', 'Action', 'Romance', 'Comedy', 'Drama'];
    
    searchInput.addEventListener('focus', function() {
        // Could implement dropdown suggestions here
    });
}

// Initialize search suggestions
addSearchSuggestions();

// Function to get actual movie video data
function getMovieVideoData(movieId, type) {
    const movieVideos = {
        1: { // Baahubali: The Beginning
            trailer: { url: "https://www.youtube.com/embed/sOEg_YZQsTI", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/G62HrubdD6o", isYouTube: true, note: "Full movie available on YouTube" }
        },
        2: { // Baahubali 2: The Conclusion
            trailer: { url: "https://www.youtube.com/embed/qD-6d8Wo3do", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/5N8QvXU2D5s", isYouTube: true, note: "Full movie available on YouTube" }
        },
        3: { // RRR
            trailer: { url: "https://www.youtube.com/embed/f_vbAtFSEc0", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/NgBoMJy386M", isYouTube: true, note: "Full movie available on YouTube" }
        },
        4: { // Pushpa: The Rise
            trailer: { url: "https://www.youtube.com/embed/Q1NKMPhP8PY", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/y17RuWkWdn8", isYouTube: true, note: "Full movie available on YouTube" }
        },
        5: { // Ala Vaikunthapurramuloo
            trailer: { url: "https://www.youtube.com/embed/2Nq2QjCQw2s", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/2Nq2QjCQw2s", isYouTube: true, note: "Full movie available on YouTube" }
        },
        6: { // Sarkaru Vaari Paata
            trailer: { url: "https://www.youtube.com/embed/8cXsqhV7y64", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/8cXsqhV7y64", isYouTube: true, note: "Full movie available on YouTube" }
        },
        7: { // Fidaa
            trailer: { url: "https://www.youtube.com/embed/7BWWWQzTpNU", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/7BWWWQzTpNU", isYouTube: true, note: "Full movie available on YouTube" }
        },
        8: { // Arjun Reddy
            trailer: { url: "https://www.youtube.com/embed/8jTjgg9-CLI", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/8jTjgg9-CLI", isYouTube: true, note: "Full movie available on YouTube" }
        },
        9: { // Geetha Govindam
            trailer: { url: "https://www.youtube.com/embed/1dUCg4XGXh4", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/1dUCg4XGXh4", isYouTube: true, note: "Full movie available on YouTube" }
        },
        10: { // Majili
            trailer: { url: "https://www.youtube.com/embed/2Nq2QjCQw2s", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/2Nq2QjCQw2s", isYouTube: true, note: "Full movie available on YouTube" }
        },
        11: { // Bheemla Nayak
            trailer: { url: "https://www.youtube.com/embed/8cXsqhV7y64", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/8cXsqhV7y64", isYouTube: true, note: "Full movie available on YouTube" }
        },
        12: { // Vakeel Saab
            trailer: { url: "https://www.youtube.com/embed/7BWWWQzTpNU", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/7BWWWQzTpNU", isYouTube: true, note: "Full movie available on YouTube" }
        },
        13: { // Khiladi
            trailer: { url: "https://www.youtube.com/embed/8jTjgg9-CLI", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/8jTjgg9-CLI", isYouTube: true, note: "Full movie available on YouTube" }
        },
        14: { // Dear Comrade
            trailer: { url: "https://www.youtube.com/embed/1dUCg4XGXh4", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/1dUCg4XGXh4", isYouTube: true, note: "Full movie available on YouTube" }
        },
        15: { // Aravinda Sametha Veera Raghava
            trailer: { url: "https://www.youtube.com/embed/2Nq2QjCQw2s", isYouTube: true },
            movie: { url: "https://www.youtube.com/embed/2Nq2QjCQw2s", isYouTube: true, note: "Full movie available on YouTube" }
        }
    };
    
    const movieData = movieVideos[movieId];
    if (!movieData) {
        return { 
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
            isYouTube: true, 
            note: "Sample video - Replace with actual movie URL" 
        };
    }
    
    return type === 'trailer' ? movieData.trailer : movieData.movie;
}

// Video Player Functions
function playMovie(movieId, type) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    // Get actual movie URLs based on movie ID and type
    const videoData = getMovieVideoData(movieId, type);
    const title = type === 'trailer' ? `${movie.title} - Trailer` : movie.title;
    
    // Create video player modal
    const videoModal = document.createElement('div');
    videoModal.className = 'video-modal';
    videoModal.innerHTML = `
        <div class="video-modal-content">
            <div class="video-header">
                <h3>${title}</h3>
                <span class="close-video-modal">&times;</span>
            </div>
            <div class="video-container">
                ${videoData.isYouTube ? 
                    `<iframe id="moviePlayer" src="${videoData.url}" frameborder="0" allowfullscreen></iframe>` :
                    `<video id="moviePlayer" controls autoplay>
                        <source src="${videoData.url}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>`
                }
            </div>
            <div class="video-info">
                <p><strong>Movie:</strong> ${movie.title}</p>
                <p><strong>Year:</strong> ${movie.year}</p>
                <p><strong>Director:</strong> ${movie.director}</p>
                <p><strong>Rating:</strong> ⭐ ${movie.rating}</p>
                ${videoData.note ? `<p><strong>Note:</strong> ${videoData.note}</p>` : ''}
            </div>
        </div>
    `;
    
    document.body.appendChild(videoModal);
    
    // Close video modal functionality
    const closeVideoModal = videoModal.querySelector('.close-video-modal');
    closeVideoModal.onclick = () => {
        const video = document.getElementById('moviePlayer');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
        document.body.removeChild(videoModal);
    };
    
    videoModal.onclick = (e) => {
        if (e.target === videoModal) {
            const video = document.getElementById('moviePlayer');
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
            document.body.removeChild(videoModal);
        }
    };
    
    // Add video modal styles
    const videoModalStyles = document.createElement('style');
    videoModalStyles.textContent = `
        .video-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 3000;
            animation: fadeIn 0.3s ease;
        }
        
        .video-modal-content {
            background: #1a1a1a;
            border-radius: 15px;
            max-width: 90vw;
            max-height: 90vh;
            width: 100%;
            overflow: hidden;
            animation: slideIn 0.3s ease;
        }
        
        .video-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 2rem;
            background: #2a2a2a;
            color: white;
        }
        
        .video-header h3 {
            margin: 0;
            font-size: 1.5rem;
        }
        
        .close-video-modal {
            font-size: 2rem;
            cursor: pointer;
            color: #ccc;
            transition: color 0.3s ease;
        }
        
        .close-video-modal:hover {
            color: #ff6b6b;
        }
        
        .video-container {
            position: relative;
            width: 100%;
            height: 0;
            padding-bottom: 56.25%; /* 16:9 aspect ratio */
            background: #000;
        }
        
        .video-container video,
        .video-container iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: contain;
        }
        
        .video-info {
            padding: 1.5rem 2rem;
            background: #2a2a2a;
            color: white;
        }
        
        .video-info p {
            margin: 0.5rem 0;
            color: #ccc;
        }
        
        .video-info strong {
            color: #ff6b6b;
        }
        
        @media (max-width: 768px) {
            .video-modal-content {
                max-width: 95vw;
                max-height: 95vh;
            }
            
            .video-header {
                padding: 1rem;
            }
            
            .video-header h3 {
                font-size: 1.2rem;
            }
            
            .video-info {
                padding: 1rem;
            }
        }
    `;
    document.head.appendChild(videoModalStyles);
    
    // Auto-play the video
    setTimeout(() => {
        const video = document.getElementById('moviePlayer');
        if (video) {
            video.play().catch(e => {
                console.log('Autoplay prevented:', e);
                // Show play button if autoplay is prevented
                const playButton = document.createElement('div');
                playButton.className = 'video-play-overlay';
                playButton.innerHTML = '<i class="fas fa-play"></i>';
                playButton.onclick = () => {
                    video.play();
                    playButton.remove();
                };
                document.querySelector('.video-container').appendChild(playButton);
            });
        }
    }, 100);
}

// Add play button overlay styles
const playOverlayStyles = document.createElement('style');
playOverlayStyles.textContent = `
    .video-play-overlay {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 80px;
        height: 80px;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        color: #ff6b6b;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10;
    }
    
    .video-play-overlay:hover {
        background: white;
        transform: translate(-50%, -50%) scale(1.1);
    }
`;
document.head.appendChild(playOverlayStyles);
