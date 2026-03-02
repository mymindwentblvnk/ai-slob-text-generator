// Character substitution map (visually similar characters)
const charSubstitutions = {
    'a': ['@', 'á', 'à', 'ä', '4'],
    'e': ['3', 'é', 'è', 'ë', 'ê'],
    'i': ['1', '!', 'í', 'ì', 'î'],
    'o': ['0', 'ó', 'ò', 'ö', 'ô'],
    's': ['$', '5', 'ś', 'š'],
    'l': ['1', '|', 'ł'],
    't': ['7', 'ť'],
    'g': ['9', 'ğ'],
    'b': ['8', 'ß'],
    'z': ['2', 'ź', 'ż']
};

let chaosLevel = 50;

// Update chaos level display
document.getElementById('chaos-level').addEventListener('input', (e) => {
    chaosLevel = e.target.value;
    document.getElementById('chaos-value').textContent = chaosLevel;
});

// Generate button click handler
document.getElementById('generate-btn').addEventListener('click', () => {
    const inputText = document.getElementById('input-text').value;
    if (!inputText.trim()) {
        alert('Please enter some text first!');
        return;
    }

    const misspelled = generateMisspelling(inputText, chaosLevel);
    const outputBox = document.getElementById('output-text');
    outputBox.textContent = misspelled;
    outputBox.classList.add('has-content');
    document.getElementById('copy-btn').style.display = 'block';
});

// Copy button click handler
document.getElementById('copy-btn').addEventListener('click', () => {
    const outputText = document.getElementById('output-text').textContent;
    navigator.clipboard.writeText(outputText).then(() => {
        const btn = document.getElementById('copy-btn');
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
});

// Enter key in textarea
document.getElementById('input-text').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        document.getElementById('generate-btn').click();
    }
});

function generateMisspelling(text, chaos) {
    const words = text.split(/\s+/);
    const chaosMultiplier = chaos / 100;

    const misspelledWords = words.map(word => {
        // Skip very short words sometimes
        if (word.length <= 2 && Math.random() > chaosMultiplier) {
            return word;
        }

        // Decide if this word should be misspelled
        if (Math.random() > chaosMultiplier * 0.8) {
            return word;
        }

        return misspellWord(word, chaosMultiplier);
    });

    return misspelledWords.join(' ');
}

function misspellWord(word, intensity) {
    if (word.length === 0) return word;

    let result = word;
    const numMutations = Math.max(1, Math.floor(word.length * intensity * 0.5));

    for (let i = 0; i < numMutations; i++) {
        const mutation = Math.random();

        if (mutation < 0.2) {
            // Swap adjacent letters
            result = swapRandomLetters(result);
        } else if (mutation < 0.35) {
            // Duplicate a random letter
            result = duplicateLetter(result);
        } else if (mutation < 0.5) {
            // Remove a random letter
            result = removeLetter(result);
        } else if (mutation < 0.65) {
            // Insert a random letter
            result = insertRandomLetter(result);
        } else if (mutation < 0.8) {
            // Substitute with similar looking character
            result = substituteCharacter(result);
        } else {
            // Random case change
            result = randomCaseChange(result);
        }
    }

    return result;
}

function swapRandomLetters(word) {
    if (word.length < 2) return word;
    const pos = Math.floor(Math.random() * (word.length - 1));
    const chars = word.split('');
    [chars[pos], chars[pos + 1]] = [chars[pos + 1], chars[pos]];
    return chars.join('');
}

function duplicateLetter(word) {
    if (word.length === 0) return word;
    const pos = Math.floor(Math.random() * word.length);
    return word.slice(0, pos + 1) + word[pos] + word.slice(pos + 1);
}

function removeLetter(word) {
    if (word.length <= 1) return word;
    const pos = Math.floor(Math.random() * word.length);
    return word.slice(0, pos) + word.slice(pos + 1);
}

function insertRandomLetter(word) {
    const randomChar = String.fromCharCode(97 + Math.floor(Math.random() * 26));
    const pos = Math.floor(Math.random() * (word.length + 1));
    return word.slice(0, pos) + randomChar + word.slice(pos);
}

function substituteCharacter(word) {
    if (word.length === 0) return word;
    const pos = Math.floor(Math.random() * word.length);
    const char = word[pos].toLowerCase();

    if (charSubstitutions[char] && Math.random() < 0.7) {
        const substitutes = charSubstitutions[char];
        const newChar = substitutes[Math.floor(Math.random() * substitutes.length)];
        return word.slice(0, pos) + newChar + word.slice(pos + 1);
    }

    return word;
}

function randomCaseChange(word) {
    if (word.length === 0) return word;
    const chars = word.split('');
    const numChanges = Math.max(1, Math.floor(word.length * 0.3));

    for (let i = 0; i < numChanges; i++) {
        const pos = Math.floor(Math.random() * word.length);
        if (chars[pos].match(/[a-z]/i)) {
            chars[pos] = Math.random() < 0.5
                ? chars[pos].toUpperCase()
                : chars[pos].toLowerCase();
        }
    }

    return chars.join('');
}
