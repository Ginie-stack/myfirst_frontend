document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset error messages
    document.querySelectorAll('.error-message').forEach(el => {
        el.style.display = 'none';
    });
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('last').value.trim();
    const subject = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Validate name
    if (name === '') {
        document.getElementById('nameError').textContent = 'Name is required';
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    }
    
    // Validate email
    if (email === '') {
        document.getElementById('emailError').textContent = 'Email is required';
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    } else if (!isValidEmail(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    }
    
    // Validate subject
    if (subject === '') {
        document.getElementById('subjectError').textContent = 'Subject is required';
        document.getElementById('subjectError').style.display = 'block';
        isValid = false;
    }
    
    // Validate message
    if (message === '') {
        document.getElementById('messageError').textContent = 'Message is required';
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
    } else if (message.length < 10) {
        document.getElementById('messageError').textContent = 'Message should be at least 10 characters';
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
    }
    
    // If form is valid, submit it (in a real app, you would send to server)
    if (isValid) {
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    }
});

