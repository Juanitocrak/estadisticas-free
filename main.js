// script.js
class CharacterStats {
    constructor() {
        this.stats = {
            damage: 85,
            defense: 70,
            mobility: 90,
            health: 75
        };
        
        this.originalStats = {...this.stats};
        this.modifiedStats = 0;
        
        this.initializeEventListeners();
        this.updateTotalPower();
        this.createParticles();
        
        // Verificar tema guardado
        const savedTheme = localStorage.getItem('ff-card-theme');
        if (savedTheme === 'light-mode') {
            document.body.classList.replace('dark-mode', 'light-mode');
            this.updateThemeIcon('light-mode');
        }
    }
    
    initializeEventListeners() {
        // Botones de incremento/decremento
        document.querySelectorAll('.control-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const stat = e.currentTarget.dataset.stat;
                const isPlus = e.currentTarget.classList.contains('plus-btn');
                this.adjustStat(stat, isPlus ? 1 : -1);
                this.playSoundEffect('click');
            });
        });
        
        // Botón de reinicio
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.resetStats();
            this.playSoundEffect('reset');
        });
        
        // Botón de guardar
        document.getElementById('save-btn').addEventListener('click', () => {
            this.saveStats();
            this.playSoundEffect('save');
        });
        
        // Cambio de tema
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.toggleTheme();
            this.playSoundEffect('theme');
        });
        
        // Efectos de hover para botones
        this.initializeButtonEffects();
        
        // Efecto 3D para la tarjeta
        this.initializeCard3DEffect();
    }
    
    adjustStat(stat, change) {
        const newValue = this.stats[stat] + change;
        
        // Validar límites (0-100)
        if (newValue >= 0 && newValue <= 100) {
            this.stats[stat] = newValue;
            this.updateStatDisplay(stat);
            this.updateModifiedStats();
            this.updateTotalPower();
            this.animateStatChange(stat, change);
        }
    }
    
    updateStatDisplay(stat) {
        const valueElement = document.getElementById(`${stat}-value`);
        const barElement = document.getElementById(`${stat}-bar`);
        
        if (valueElement) {
            valueElement.textContent = this.stats[stat];
            valueElement.style.color = this.getStatColor(this.stats[stat]);
            valueElement.style.textShadow = `0 0 10px ${this.getStatColor(this.stats[stat])}`;
        }
        
        if (barElement) {
            barElement.style.width = `${this.stats[stat]}%`;
            barElement.style.background = this.getProgressColor(this.stats[stat]);
        }
    }
    
    getStatColor(value) {
        if (value >= 80) return '#ff4655'; // Rojo Free Fire
        if (value >= 60) return '#00f0ff'; // Azul eléctrico
        if (value >= 40) return '#ffd700'; // Dorado
        return '#ff8c00'; // Naranja
    }
    
    getProgressColor(value) {
        if (value >= 80) return 'linear-gradient(135deg, #ff4655, #ff6b6b)';
        if (value >= 60) return 'linear-gradient(135deg, #00f0ff, #00b8d4)';
        if (value >= 40) return 'linear-gradient(135deg, #ffd700, #ffaa00)';
        return 'linear-gradient(135deg, #ff8c00, #ff6b00)';
    }
    
    animateStatChange(stat, change) {
        const valueElement = document.getElementById(`${stat}-value`);
        if (valueElement) {
            valueElement.style.transform = 'scale(1.3)';
            valueElement.style.color = change > 0 ? '#00ff88' : '#ffaa00';
            
            setTimeout(() => {
                valueElement.style.transform = 'scale(1)';
                valueElement.style.color = this.getStatColor(this.stats[stat]);
            }, 300);
        }
        
        // Efecto de partículas
        this.createStatParticles(stat, change > 0);
    }
    
    updateModifiedStats() {
        let modified = 0;
        Object.keys(this.stats).forEach(stat => {
            if (this.stats[stat] !== this.originalStats[stat]) {
                modified++;
            }
        });
        
        this.modifiedStats = modified;
        document.getElementById('modified-stats').textContent = modified;
        
        // Cambiar color según cantidad de modificaciones
        const element = document.getElementById('modified-stats');
        if (modified === 0) {
            element.style.color = '#b8b8d0';
        } else if (modified <= 2) {
            element.style.color = '#00f0ff';
        } else {
            element.style.color = '#ff4655';
        }
    }
    
    updateTotalPower() {
        const total = Object.values(this.stats).reduce((sum, value) => sum + value, 0);
        document.getElementById('total-power').textContent = total;
        
        // Efecto visual para el total
        const element = document.getElementById('total-power');
        if (total >= 350) {
            element.style.background = 'linear-gradient(135deg, #ff4655, #ffd700)';
        } else if (total >= 300) {
            element.style.background = 'linear-gradient(135deg, #00f0ff, #ff4655)';
        } else {
            element.style.background = 'linear-gradient(135deg, #ff4655, #ff6b6b)';
        }
    }
    
    resetStats() {
        // Animación de confirmación
        const resetBtn = document.getElementById('reset-btn');
        const originalHTML = resetBtn.innerHTML;
        resetBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> REINICIANDO...';
        resetBtn.style.background = '#ffaa00';
        
        // Restaurar estadísticas con animación
        Object.keys(this.stats).forEach((stat, index) => {
            setTimeout(() => {
                this.stats[stat] = this.originalStats[stat];
                this.updateStatDisplay(stat);
            }, index * 150);
        });
        
        setTimeout(() => {
            this.updateTotalPower();
            this.updateModifiedStats();
            
            // Restaurar botón
            resetBtn.innerHTML = originalHTML;
            resetBtn.style.background = '';
            
            // Mostrar mensaje de éxito
            this.showNotification('¡Estadísticas reiniciadas!', 'success');
        }, Object.keys(this.stats).length * 150);
    }
    
    saveStats() {
        const saveBtn = document.getElementById('save-btn');
        const originalHTML = saveBtn.innerHTML;
        
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> GUARDANDO...';
        saveBtn.style.background = '#00ff88';
        
        // Simular guardado
        setTimeout(() => {
            this.originalStats = {...this.stats};
            this.updateModifiedStats();
            
            saveBtn.innerHTML = '<i class="fas fa-check"></i> ¡GUARDADO!';
            
            this.showNotification('¡Cambios guardados exitosamente!', 'success');
            
            // Restaurar botón después de 2 segundos
            setTimeout(() => {
                saveBtn.innerHTML = originalHTML;
                saveBtn.style.background = '';
            }, 2000);
        }, 1000);
    }
    
    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = themeToggle.querySelector('i');
        const themeText = themeToggle.querySelector('span');
        
        if (body.classList.contains('dark-mode')) {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('ff-card-theme', 'light-mode');
            this.updateThemeIcon('light-mode');
        } else {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('ff-card-theme', 'dark-mode');
            this.updateThemeIcon('dark-mode');
        }
        
        // Efecto de transición
        document.documentElement.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 500);
    }
    
    updateThemeIcon(theme) {
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = themeToggle.querySelector('i');
        const themeText = themeToggle.querySelector('span');
        
        if (theme === 'light-mode') {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            themeText.textContent = 'MODO OSCURO';
        } else {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            themeText.textContent = 'MODO CLARO';
        }
    }
    
    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `stats-notification stats-notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
            ${message}
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#00ff88' : '#ffaa00'};
            color: #0a0a12;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: 700;
            z-index: 1000;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            transform: translateX(100%);
            transition: transform 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
            border-left: 4px solid ${type === 'success' ? '#00cc66' : '#ff8800'};
        `;
        
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animación de salida después de 3 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    playSoundEffect(type) {
        // En una implementación real, aquí se reproducirían efectos de sonido
        console.log(`Reproduciendo efecto de sonido: ${type}`);
    }
    
    initializeButtonEffects() {
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('mousedown', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            btn.addEventListener('mouseup', function() {
                this.style.transform = '';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
        });
    }
    
    initializeCard3DEffect() {
        const card = document.querySelector('.character-card');
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 25;
            const rotateX = (centerY - y) / 25;
            
            card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)';
        });
    }
    
    createParticles() {
        const particlesContainer = document.getElementById('particles');
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Propiedades aleatorias
            const size = Math.random() * 6 + 2;
            const left = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 10;
            const colorType = Math.random() > 0.6 ? 'var(--accent-primary)' : 
                             Math.random() > 0.3 ? 'var(--accent-secondary)' : 'var(--accent-tertiary)';
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}vw`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.background = colorType;
            
            particlesContainer.appendChild(particle);
        }
    }
    
    createStatParticles(stat, isPositive) {
        const statElement = document.querySelector(`[data-stat="${stat}"]`).closest('.stat-item');
        const rect = statElement.getBoundingClientRect();
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'stat-particle';
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: ${isPositive ? '#00ff88' : '#ffaa00'};
                border-radius: 50%;
                pointer-events: none;
                z-index: 100;
                left: ${rect.left + rect.width/2}px;
                top: ${rect.top + rect.height/2}px;
                animation: statParticle 1s ease-out forwards;
            `;
            
            // Dirección aleatoria
            const angle = Math.random() * Math.PI * 2;
            const distance = 30 + Math.random() * 40;
            const translateX = Math.cos(angle) * distance;
            const translateY = Math.sin(angle) * distance;
            
            particle.style.setProperty('--translate-x', `${translateX}px`);
            particle.style.setProperty('--translate-y', `${translateY}px`);
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                document.body.removeChild(particle);
            }, 1000);
        }
        
        // Agregar animación CSS para las partículas
        if (!document.getElementById('stat-particle-animation')) {
            const style = document.createElement('style');
            style.id = 'stat-particle-animation';
            style.textContent = `
                @keyframes statParticle {
                    0% {
                        transform: translate(0, 0);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(var(--translate-x), var(--translate-y));
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const characterStats = new CharacterStats();
    console.log('Sistema de tarjetas Free Fire inicializado 🎮');
});