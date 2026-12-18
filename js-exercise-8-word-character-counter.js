const textInput = document.getElementById('textInput');
const wordCount = document.getElementById('wordCount');
const charCount = document.getElementById('charCount');

function updateCounts() {
    const text = textInput.value.trim();
    let chars = 0;
    let words = 0;
    if (text.trim().length === 0) return;
    words = text.split(/\s+/).length;
    chars = text.replace(/\s+/g, '').length;

    wordCount.textContent = `Words: ${words}`;
    charCount.textContent = `Characters: ${chars}`;
}

textInput.addEventListener('input', updateCounts);