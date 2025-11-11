// Firebase configuration and initialization
// This should be loaded before other scripts

const firebaseConfig = {
    apiKey: "AIzaSyBcfWC7KztzfszA1FdlyW5GHJi9B5JPxl4",
    authDomain: "login-e6b86.firebaseapp.com",
    projectId: "login-e6b86",
    storageBucket: "login-e6b86.firebasestorage.app",
    messagingSenderId: "1053219612727",
    appId: "1:1053219612727:web:f4464f5a0917a66378b7b2",
    measurementId: "G-0E1GPSV3XC"
};

// Check if Firebase SDK is loaded
if (typeof firebase === 'undefined') {
    console.error('❌ Firebase SDK not loaded! Make sure Firebase scripts are included before this file.');
} else {
    // Initialize Firebase
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
        console.log('✅ Firebase initialized successfully');
    } else {
        firebase.app();
        console.log('✅ Firebase already initialized');
    }
}
