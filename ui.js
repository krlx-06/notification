// ui.js
export function showToast(text, isCached) {
    const toast = document.createElement('div');
    toast.className = 'toast' + (isCached ? ' cached' : '');
    toast.innerHTML = `
        <button class="toast-close">×</button>
        <p>${text}</p>
    `;
    
    document.getElementById('toast-container').appendChild(toast);
    
    toast.querySelector('.toast-close').onclick = () => toast.remove();
    
    setTimeout(() => toast.remove(), 3000 + Math.random() * 4000);
}
