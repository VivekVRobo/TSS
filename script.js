const output = document.getElementById("output")
const startButton = document.getElementById("startButton")

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    startButton.disabled = true;
    output.textContent = "Speech recognition is not supported in this browser.";
} else {
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;

    startButton.addEventListener('click', () => {
        output.textContent = '';
        recognition.start();
        startButton.textContent = 'Listening...';
    });

    recognition.addEventListener('result', (e) => {
        output.textContent = Array.from(e.results, result => result[0].transcript).join('');
    });

    recognition.addEventListener('end', () => {
        startButton.textContent = 'Start Listening';
    });

    document.addEventListener('keydown', (e) => {
        if (e.key == 'Escape') {
            recognition.stop();
            startButton.textContent = 'Start Listening';
        }
    });
}
