
import { fetchAdvice } from './api.js';
import { showToast } from './ui.js';

const cache = [];
let count = 0;

async function showNotification() {
    count++;
    let text, isCached;
    
    if (count % 3 === 0 && cache.length > 0) {
        text = cache[Math.floor(Math.random() * cache.length)];
        isCached = true;
    } else {
        text = await fetchAdvice();
        cache.push(text);
        isCached = false;
    }
    
    showToast(text, isCached);
}

function schedule() {
    showNotification();
    setTimeout(schedule, 2000 + Math.random() * 3000);
}

schedule();
