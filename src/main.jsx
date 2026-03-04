// Digital Confidence for Seniors - Main Entry Point

console.log('App loaded successfully');

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM is ready');
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = '<p>Welcome to Digital Confidence for Seniors</p>';
  }
});
