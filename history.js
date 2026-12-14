// Store the actual visited scenes in this browser tab.
const key = 'graduation-scenes';
const steps = [["index"], ["nsch", "sch"], ["reh"], ["nstair1", "stair1"], ["class1"], ["nstair2", "stair2"], ["class2"], ["ngrad", "grad"]];
const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
function readHistory() {
    try { return JSON.parse(sessionStorage.getItem(key) || '[]'); }
    catch { return []; }
}
function recordScene() {
    const img = document.querySelector('.scene img');
    const step = steps.findIndex(group => group.includes(page));
    if (!img || step < 0) return;
    let history = step === 0 ? [] : readHistory().slice(0, step);
    history[step] = { src: img.getAttribute('src'), alt: img.alt };
    sessionStorage.setItem(key, JSON.stringify(history));
}
function showResult() {
    const grid = document.querySelector('.result-grid');
    if (!grid) return;
    grid.replaceChildren();
    for (const scene of readHistory()) {
        if (!scene) continue;
        const img = document.createElement('img');
        img.src = scene.src;
        img.alt = scene.alt;
        grid.appendChild(img);
    }
}
// pageshow also handles browser back/forward navigation.
window.addEventListener('pageshow', () => {
    if (page === 'result') showResult();
    else recordScene();
});
