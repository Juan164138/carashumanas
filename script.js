document.addEventListener('DOMContentLoaded', () => {
    // Configuración de velocidades de órbita
    const orbitSpeeds = {
        mercury: 4.1,
        venus: 1.6,
        earth: 1,
        mars: 0.5,
        jupiter: 0.08,
        saturn: 0.03,
        uranus: 0.01,
        neptune: 0.006
    };

    // Iniciar animaciones de órbita
    initOrbitAnimations();

    // Agregar eventos de clic a los planetas
    const planets = document.querySelectorAll('.planet');
    planets.forEach(planet => {
        planet.addEventListener('click', () => transformToFace(planet));
    });

    // Botón para reiniciar
    const resetBtn = document.getElementById('reset-btn');
    resetBtn.addEventListener('click', resetPlanets);

    // Función para iniciar las animaciones de órbita
    function initOrbitAnimations() {
        const orbits = document.querySelectorAll('.orbit');
        
        orbits.forEach(orbit => {
            const planetName = orbit.classList[1].split('-')[0];
            const speed = orbitSpeeds[planetName];
            
            // Aplicar animación con duración basada en la velocidad relativa
            orbit.style.animation = `orbit ${Math.round(365 / speed)}s linear infinite`;
        });
    }

    // Función para transformar un planeta en una cara
    function transformToFace(planet) {
        // Si ya es una cara, no hacer nada
        if (planet.classList.contains('face')) return;
        
        // Guardar tamaño original para restaurar después
        const originalWidth = planet.offsetWidth;
        const originalHeight = planet.offsetHeight;
        const planetName = planet.dataset.planet;
        
        // Animar la transformación
        planet.style.animation = 'transform-to-face 0.5s';
        
        // Después de la animación, cambiar a cara
        setTimeout(() => {
            // Limpiar clases y contenido
            planet.className = 'planet face';
            planet.dataset.originalPlanet = planetName;
            
            // Ajustar tamaño (hacer la cara un poco más grande que el planeta)
            const faceSize = Math.max(originalWidth * 1.5, 30);
            planet.style.width = `${faceSize}px`;
            planet.style.height = `${faceSize}px`;
            
            // Generar características faciales aleatorias
            planet.innerHTML = generateRandomFace();
            
            // Detener la animación de órbita temporalmente
            const orbit = planet.parentElement;
            orbit.style.animationPlayState = 'paused';
        }, 500);
    }

    // Función para generar una cara aleatoria
    function generateRandomFace() {
        // Colores de ojos aleatorios
        const eyeColors = ['#1a1a1a', '#634e34', '#2e536f', '#3d671d', '#a85307'];
        const eyeColor = eyeColors[Math.floor(Math.random() * eyeColors.length)];
        
        // Expresiones faciales aleatorias
        const expressions = ['normal', 'happy', 'surprised', 'angry'];
        const expression = expressions[Math.floor(Math.random() * expressions.length)];
        
        // Generar HTML para la cara según la expresión
        let eyesHTML, mouthHTML;
        
        switch(expression) {
            case 'happy':
                eyesHTML = `
                    <div class="eyes">
                        <div class="eye" style="height: 15px;">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                        <div class="eye" style="height: 15px;">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                    </div>
                `;
                mouthHTML = `<div class="mouth" style="height: 40%; border-bottom: 2px solid #333; border-radius: 50%;"></div>`;
                break;
            case 'surprised':
                eyesHTML = `
                    <div class="eyes">
                        <div class="eye" style="height: 30px; width: 30px;">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                        <div class="eye" style="height: 30px; width: 30px;">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                    </div>
                `;
                mouthHTML = `<div class="mouth" style="height: 40%; width: 40%; border: 2px solid #333; border-radius: 50%;"></div>`;
                break;
            case 'angry':
                eyesHTML = `
                    <div class="eyes">
                        <div class="eye" style="height: 15px; transform: rotate(-10deg);">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                        <div class="eye" style="height: 15px; transform: rotate(10deg);">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                    </div>
                `;
                mouthHTML = `<div class="mouth" style="height: 20%; border-top: 2px solid #333; border-radius: 50%; bottom: 25%;"></div>`;
                break;
            default: // normal
                eyesHTML = `
                    <div class="eyes">
                        <div class="eye">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                        <div class="eye">
                            <div class="pupil" style="background-color: ${eyeColor};"></div>
                        </div>
                    </div>
                `;
                mouthHTML = `<div class="mouth"></div>`;
        }
        
        // Agregar cejas para algunas expresiones
        let eyebrowsHTML = '';
        if (expression === 'angry' || expression === 'surprised') {
            const eyebrowStyle = expression === 'angry' 
                ? 'top: 30%; width: 25%; height: 5%; background-color: #333; position: absolute;'
                : 'top: 25%; width: 25%; height: 5%; background-color: #333; position: absolute;';
                
            eyebrowsHTML = `
                <div style="${eyebrowStyle} left: 20%; transform: rotate(${expression === 'angry' ? '25' : '-15'}deg);"></div>
                <div style="${eyebrowStyle} right: 20%; transform: rotate(${expression === 'angry' ? '-25' : '15'}deg);"></div>
            `;
        }
        
        return eyebrowsHTML + eyesHTML + mouthHTML;
    }

    // Función para reiniciar todos los planetas
    function resetPlanets() {
        const faces = document.querySelectorAll('.face');
        
        faces.forEach(face => {
            // Obtener el nombre original del planeta
            const originalPlanet = face.dataset.originalPlanet;
            
            // Restaurar la clase original
            face.className = `planet ${originalPlanet}`;
            
            // Limpiar el contenido (eliminar características faciales)
            face.innerHTML = originalPlanet === 'saturn' ? '<div class="saturn-ring"></div>' : '';
            
            // Restaurar tamaño original
            face.style.width = '';
            face.style.height = '';
            
            // Reanudar la animación de órbita
            const orbit = face.parentElement;
            orbit.style.animationPlayState = 'running';
        });
    }
});