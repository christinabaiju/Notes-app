// Get DOM elements
const addNoteBtn = document.querySelector('button');
const container = document.querySelector('.container');
const h1 = document.querySelector('h1');

// Array to store notes
let notes = [];

// Load notes from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
});

// Add note functionality
addNoteBtn.addEventListener('click', addNote);

function addNote() {
    // Create input for note title/content
    const inputDiv = document.createElement('div');
    inputDiv.className = 'note-input';
    inputDiv.innerHTML = `
        <input type="text" placeholder="Enter note title..." class="note-title">
        <textarea placeholder="Write your note here..." class="note-text"></textarea>
        <div class="note-actions">
            <button class="save-btn">Save ✅</button>
            <button class="cancel-btn">Cancel ❌</button>
        </div>
    `;
    
    // Insert input after h1
    h1.insertAdjacentElement('afterend', inputDiv);
    container.scrollIntoView({ behavior: 'smooth' });
    
    // Focus on title input
    const titleInput = inputDiv.querySelector('.note-title');
    titleInput.focus();
    
    // Save note
    inputDiv.querySelector('.save-btn').addEventListener('click', () => saveNote(inputDiv));
    
    // Cancel input
    inputDiv.querySelector('.cancel-btn').addEventListener('click', () => {
        inputDiv.remove();
    });
    
    // Save on Enter key in textarea
    inputDiv.querySelector('.note-text').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            saveNote(inputDiv);
        }
    });
}

function saveNote(inputDiv) {
    const title = inputDiv.querySelector('.note-title').value.trim();
    const text = inputDiv.querySelector('.note-text').value.trim();
    
    if (title || text) {
        const note = {
            id: Date.now(),
            title: title || 'Untitled Note',
            text: text,
            date: new Date().toLocaleDateString()
        };
        
        notes.unshift(note); // Add to beginning
        saveToLocalStorage();
        renderNotes();
        inputDiv.remove();
    } else {
        alert('Please add a title or note content!');
    }
}

function renderNotes() {
    // Clear existing notes
    const existingNotes = document.querySelectorAll('.note');
    existingNotes.forEach(note => note.remove());
    
    // Render all notes
    notes.forEach((note, index) => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note';
        noteElement.dataset.id = note.id;
        noteElement.innerHTML = `
            <div class="note-header">
                <h3>${note.title}</h3>
                <span class="note-date">${note.date}</span>
                <button class="delete-btn" data-id="${note.id}">🗑️</button>
            </div>
            <p class="note-content">${note.text}</p>
        `;
        
        container.appendChild(noteElement);
        
        // Delete functionality
        noteElement.querySelector('.delete-btn').addEventListener('click', (e) => {
            const noteId = parseInt(e.target.dataset.id);
            deleteNote(noteId);
        });
    });
}

function deleteNote(noteId) {
    notes = notes.filter(note => note.id !== noteId);
    saveToLocalStorage();
    renderNotes();
}

function saveToLocalStorage() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function loadNotes() {
    const saved = localStorage.getItem('notes');
    if (saved) {
        notes = JSON.parse(saved);
        renderNotes();
    }
}
