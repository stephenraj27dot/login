// Firebase Registration Script
// Make sure Firebase is initialized before using this

// Get DOM elements (add these to your register.html)
const registerForm = {
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    btnRegister: document.getElementById('btnRegister'),
    loginRedirect: document.getElementById('loginRedirect')
};

// Register new user
if (registerForm.btnRegister) {
    registerForm.btnRegister.addEventListener('click', function(e) {
        e.preventDefault();
        
        const email = registerForm.email.value;
        const password = registerForm.password.value;
        const confirmPassword = registerForm.confirmPassword.value;

        // Validation
        if (!email || !password || !confirmPassword) {
            alert('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long');
            return;
        }

        // Create user with Firebase Authentication
        firebase.auth().createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Registration successful
                const user = userCredential.user;
                alert('Registration Successful!');
                console.log('New user registered:', user.email);
                
                // Redirect to login page
                window.location.href = 'login.html';
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                
                if (errorCode === 'auth/email-already-in-use') {
                    alert('This email is already registered!');
                } else if (errorCode === 'auth/invalid-email') {
                    alert('Invalid email format!');
                } else if (errorCode === 'auth/weak-password') {
                    alert('Password is too weak!');
                } else {
                    alert('Error: ' + errorMessage);
                }
                console.error('Registration error:', errorCode, errorMessage);
            });
    });
}

// Redirect to login page
if (registerForm.loginRedirect) {
    registerForm.loginRedirect.addEventListener('click', function() {
        window.location.href = 'login.html';
    });
}
