class ThemeController {
    constructor() {
        this.themeToggleBtn = document.getElementById('theme-toggle');
        this.icon = this.themeToggleBtn ? this.themeToggleBtn.querySelector('i') : null;
        this.initTheme();
        this.bindEvents();
    }

    initTheme() {
        const savedTheme = localStorage.getItem('donaMariaTheme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            if (this.icon) {
                this.icon.classList.remove('fa-moon');
                this.icon.classList.add('fa-sun');
            }
        }
    }

    bindEvents() {
        if (!this.themeToggleBtn) return;
        
        this.themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            
            if (isDark) {
                localStorage.setItem('donaMariaTheme', 'dark');
                this.icon.classList.remove('fa-moon');
                this.icon.classList.add('fa-sun');
            } else {
                localStorage.setItem('donaMariaTheme', 'light');
                this.icon.classList.remove('fa-sun');
                this.icon.classList.add('fa-moon');
            }
        });
    }
}

window.themeController = new ThemeController();