document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        e.preventDefault();
        goBack();
    }
});
document.addEventListener('visibilitychange', () => {
    if (document.hidden)
        stopSpeech();
});
function deviceBack() {
    if (document.querySelector('.dash') || document.querySelector('.ageInput') || typeof goBack !== 'function')
        return false;
    goBack();
    return true;
}
