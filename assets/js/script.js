$(document).ready(function() {
    const body = $('body');
    const themeToggle = $('#themeToggle');
    const icon = themeToggle.find('i');


    if (localStorage.getItem('theme') === 'dark') {
        body.addClass('dark-mode');
        icon.removeClass('fa-moon').addClass('fa-sun');
    }

    themeToggle.on('click', function() {
        body.toggleClass('dark-mode');
        
        if (body.hasClass('dark-mode')) {
            icon.removeClass('fa-moon').addClass('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.removeClass('fa-sun').addClass('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });


    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }


    function animateSections() {
        const animatedSections = document.querySelectorAll('.fade-in-section');
        animatedSections.forEach(section => {
            if (isElementInViewport(section)) {
                section.classList.add('is-visible');
            }
        });
    }


    $(window).on('scroll', animateSections);
    animateSections();


    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const successMessage = document.getElementById('formSuccessMessage');


    function validateField(inputElement) {
        if (!inputElement.checkValidity()) {
            inputElement.classList.add('is-invalid');
            inputElement.classList.remove('is-valid');
            return false;
        } else {
            inputElement.classList.remove('is-invalid');
            inputElement.classList.add('is-valid');
            return true;
        }
    }
    

    function validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    

    emailInput.addEventListener('input', function() {
        if (!validateEmail(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            emailInput.classList.remove('is-valid');
        } else {
            validateField(emailInput);
        }
    });
    

    nameInput.addEventListener('input', () => validateField(nameInput));
    messageInput.addEventListener('input', () => validateField(messageInput));



    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();


        const isNameValid = validateField(nameInput);
        const isEmailValid = validateField(emailInput) && validateEmail(emailInput.value);
        const isMessageValid = validateField(messageInput);

        if (isNameValid && isEmailValid && isMessageValid) {
            successMessage.classList.remove('d-none');
            contactForm.reset();
            nameInput.classList.remove('is-valid');
            emailInput.classList.remove('is-valid');
            messageInput.classList.remove('is-valid');
            
            setTimeout(() => {
                successMessage.classList.add('d-none');
            }, 5000);
            
        } else {
        }
    });


    
    $('#colorChanger').on('click', function() {
        const habilidadesSection = $('#habilidades');
        habilidadesSection.toggleClass('highlighted');
        
        if (habilidadesSection.hasClass('highlighted')) {
                        setTimeout(() => {
                habilidadesSection.removeClass('highlighted');
            }, 3000);
        }
    });

});