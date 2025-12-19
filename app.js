// Données simulées pour la démo
const tempElement = document.querySelector('.temperature h1');
const humElement = document.querySelector('.meteo > div:nth-child(1) .value');
const co2Element = document.querySelector('.meteo > div:nth-child(2) .value');
const villeElement = document.getElementById("ville");

// Simuler des valeurs de démonstration
function simulerDonnees() {
    // Température aléatoire entre 18 et 30
    const temp = Math.floor(Math.random() * 13) + 18;
    tempElement.innerHTML = `${temp}<span class="unit">°C</span>`;
    
    // Humidité aléatoire entre 40% et 80%
    const hum = Math.floor(Math.random() * 41) + 40;
    humElement.innerHTML = `${hum}<span class="unit">%</span>`;
    document.querySelector('.humidity-fill').style.width = `${hum}%`;
    
    // CO2 aléatoire entre 350 et 600
    const co2 = Math.floor(Math.random() * 251) + 350;
    co2Element.innerHTML = `${co2}<span class="unit">ppm</span>`;
    document.querySelector('.co2-fill').style.width = `${(co2-350)/2.5}%`;
}

// Initialiser avec des valeurs
simulerDonnees();

// Mettre à jour les données toutes les 10 secondes (simulation)
setInterval(simulerDonnees, 10000);

// Récupérer la localisation réelle
navigator.geolocation.getCurrentPosition(
    (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
            .then(res => res.json())
            .then(data => {
                const ville = data.address.city 
                    || data.address.town 
                    || data.address.village 
                    || "Ville inconnue";
                
                // Afficher la ville avec une animation
                villeElement.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${ville}`;
                villeElement.style.animation = "fadeIn 0.5s ease-out";
            })
            .catch(() => {
                villeElement.innerHTML = `<i class="fas fa-map-marker-alt"></i> Paris, France`;
            });
    },
    () => {
        // Si la localisation est refusée, afficher une ville par défaut
        villeElement.innerHTML = `<i class="fas fa-map-marker-alt"></i> Paris, France`;
    }
);

// Animation pour les indicateurs de qualité
function animerIndicateurs() {
    const indicateurs = document.querySelectorAll('.quality-fill');
    indicateurs.forEach(indicateur => {
        const largeur = indicateur.style.width;
        indicateur.style.width = '0%';
        setTimeout(() => {
            indicateur.style.width = largeur;
        }, 300);
    });
}

// Animer les indicateurs au chargement
setTimeout(animerIndicateurs, 1000);
// 
