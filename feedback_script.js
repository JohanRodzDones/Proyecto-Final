(() => {
const openBtn = document.getElementById('open-feedback');
const closeBtn = document.getElementById('close-feedback');
const overlay = document.getElementById('feedback-overlay');
const voteButtons = document.querySelectorAll('.vote-btn');
const usefulInput = document.getElementById('useful-input');
const feedbackform = document.getElementById('feedback-form');

openBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => overlay.classList.add('hidden'));
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.add('hidden');
});

voteButtons.forEach(button => {
    button.addEventListener('click', () => {
        voteButtons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        usefulInput.value = button.dataset.value;
    });
});

feedbackform.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!usefulInput.value) {
        alert('Please select Yes or No.');
        return;
    }
    alert('Thank you for your feedback!');
    feedbackform.reset();
    voteButtons.forEach(btn => btn.classList.remove('selected'));
    usefulInput.value = '';
    overlay.classList.add('hidden');
});
})();