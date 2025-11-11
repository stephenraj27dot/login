// Firebase is initialized in firebase-config.js
// Make sure to load firebase-config.js before this script

// Check if Firebase is available
if (typeof firebase === 'undefined') {
    console.error('❌ Firebase is not loaded!');
    alert('Error: Firebase not loaded. Please refresh the page.');
} else {
    console.log('✅ Firebase is available');
}

const auth = firebase ? firebase.auth() : null;

if (!auth) {
    console.error('❌ Firebase Auth not available');
}

// Get DOM elements
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const btnLogin = document.getElementById('btnLogin');
const registerRedirect = document.getElementById('registerRedirect');

// Login functionality
btnLogin.addEventListener('click', function() {
    const email = usernameInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }

    // Show loading state
    btnLogin.disabled = true;
    btnLogin.textContent = 'Logging in...';

    console.log('Attempting login with:', email);

    // Sign in with Firebase Authentication
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            // Signed in successfully
            const user = userCredential.user;
            console.log('✅ Login successful! User:', user.email);
            alert('Login Successful! Redirecting to dashboard...');
            
            // Redirect to dashboard page
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 500);
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            
            console.error('❌ Login error:', errorCode, errorMessage);
            
            // Reset button
            btnLogin.disabled = false;
            btnLogin.textContent = 'Login';
            
            if (errorCode === 'auth/wrong-password') {
                alert('Invalid password!');
            } else if (errorCode === 'auth/user-not-found') {
                alert('User not found! Please check your email or register first.');
            } else if (errorCode === 'auth/invalid-email') {
                alert('Invalid email format!');
            } else if (errorCode === 'auth/invalid-credential') {
                alert('Invalid credentials! Please check your email and password.');
            } else {
                alert('Error: ' + errorMessage);
            }
        });
});

// Register redirect functionality
registerRedirect.addEventListener('click', function() {
    // Redirect to registration page
    window.location.href = 'register.html';
});

// Optional: Check if user is already logged in
auth.onAuthStateChanged((user) => {
    if (user) {
        console.log('User is already logged in:', user.email);
        // Redirect to dashboard if already logged in
        window.location.href = 'dashboard.html';
    }
});
