// DOM Manipulation Examples - Comprehensive Guide

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed!');
    initializeEventHandlers();
    logDOMStructure();
});

// =================
// 1. ELEMENT SELECTION METHODS
// =================

function demonstrateSelectors() {
    const resultsDiv = document.getElementById('selector-results');
    let output = '<h4>Selection Methods Results:</h4>';
    
    // Clear previous results
    resultsDiv.innerHTML = '';
    
    // Method 1: getElementById
    const uniqueElement = document.getElementById('unique-paragraph');
    output += `<div><strong>getElementById:</strong> Found element with ID "${uniqueElement.id}"</div>`;
    
    // Method 2: getElementsByClassName
    const classElements = document.getElementsByClassName('highlight-text');
    output += `<div><strong>getElementsByClassName:</strong> Found ${classElements.length} elements with class "highlight-text"</div>`;
    
    // Method 3: getElementsByTagName
    const paragraphs = document.getElementsByTagName('p');
    output += `<div><strong>getElementsByTagName:</strong> Found ${paragraphs.length} paragraph elements in total</div>`;
    
    // Method 4: querySelector (returns first match)
    const firstHighlight = document.querySelector('.highlight-text');
    output += `<div><strong>querySelector:</strong> Found first element with class "highlight-text": "${firstHighlight.textContent}"</div>`;
    
    // Method 5: querySelectorAll (returns all matches)
    const allHighlights = document.querySelectorAll('.highlight-text');
    output += `<div><strong>querySelectorAll:</strong> Found ${allHighlights.length} elements with class "highlight-text"</div>`;
    
    // Method 6: querySelector with attribute
    const customAttr = document.querySelector('[data-info="custom-attribute"]');
    output += `<div><strong>querySelector with attribute:</strong> Found element with data-info attribute</div>`;
    
    // Visual feedback - highlight selected elements
    document.querySelectorAll('.example-elements p, .example-elements div').forEach(el => {
        el.classList.remove('selected-element');
    });
    
    setTimeout(() => {
        uniqueElement.classList.add('selected-element');
        allHighlights.forEach(el => el.classList.add('selected-element'));
        customAttr.classList.add('selected-element');
    }, 100);
    
    resultsDiv.innerHTML = output;
}

// =================
// 2. CONTENT MANIPULATION
// =================

let originalContent = '<p>Original content here</p>';

function changeContent() {
    const target = document.getElementById('content-target');
    
    // Using textContent - sets plain text
    target.textContent = 'Content changed using textContent! This is plain text only.';
    
    console.log('Content changed using textContent');
}

function changeHTML() {
    const target = document.getElementById('content-target');
    
    // Using innerHTML - can include HTML tags
    target.innerHTML = `
        <h3>Content changed using innerHTML!</h3>
        <p>This allows <strong>HTML tags</strong> and <em>formatting</em>.</p>
        <ul>
            <li>First item</li>
            <li>Second item</li>
        </ul>
        <p style="color: #667eea;">This text is styled!</p>
    `;
    
    console.log('Content changed using innerHTML');
}

function resetContent() {
    const target = document.getElementById('content-target');
    target.innerHTML = originalContent;
    console.log('Content reset to original');
}

// =================
// 3. STYLE MANIPULATION
// =================

function changeStyles() {
    const target = document.getElementById('style-target');
    
    // Method 1: Using style property (inline styles)
    target.style.backgroundColor = '#ff6b6b';
    target.style.color = 'white';
    target.style.padding = '20px';
    target.style.borderRadius = '15px';
    target.style.fontSize = '1.2rem';
    target.style.boxShadow = '0 10px 20px rgba(255, 107, 107, 0.3)';
    target.style.transform = 'scale(1.05)';
    target.style.transition = 'all 0.3s ease';
    
    console.log('Styles changed using style property');
}

function toggleClass() {
    const target = document.getElementById('style-target');
    
    // Method 2: Using CSS classes (recommended approach)
    target.classList.toggle('dynamic-style');
    
    console.log('CSS class toggled:', target.classList.contains('dynamic-style') ? 'Added' : 'Removed');
}

function resetStyles() {
    const target = document.getElementById('style-target');
    
    // Clear inline styles
    target.removeAttribute('style');
    
    // Remove CSS classes
    target.classList.remove('dynamic-style');
    
    console.log('Styles reset');
}

// =================
// 4. CREATING AND REMOVING ELEMENTS
// =================

let elementCounter = 0;

function createElement() {
    const container = document.getElementById('dynamic-container');
    
    // Create new element
    const newElement = document.createElement('div');
    newElement.className = 'dynamic-element';
    newElement.textContent = `Dynamic Element #${++elementCounter}`;
    newElement.id = `dynamic-${elementCounter}`;
    
    // Add click event to the new element
    newElement.addEventListener('click', function() {
        this.style.backgroundColor = getRandomColor();
        logEvent(`Clicked on ${this.textContent}`);
    });
    
    // Append to container
    container.appendChild(newElement);
    
    console.log(`Created element #${elementCounter}`);
}

function removeElement() {
    const container = document.getElementById('dynamic-container');
    const lastElement = container.lastElementChild;
    
    if (lastElement) {
        container.removeChild(lastElement);
        console.log('Removed last element');
    } else {
        console.log('No elements to remove');
    }
}

function clearContainer() {
    const container = document.getElementById('dynamic-container');
    container.innerHTML = '';
    elementCounter = 0;
    console.log('Container cleared');
}

// =================
// 5. EVENT HANDLING
// =================

function initializeEventHandlers() {
    // Button click event
    const eventButton = document.getElementById('event-button');
    eventButton.addEventListener('click', function(event) {
        logEvent('Button clicked!');
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Input events
    const textInput = document.getElementById('text-input');
    textInput.addEventListener('input', function(event) {
        logEvent(`Text input changed: "${event.target.value}"`);
    });
    
    textInput.addEventListener('focus', function() {
        logEvent('Text input focused');
    });
    
    textInput.addEventListener('blur', function() {
        logEvent('Text input lost focus');
    });
    
    // Mouse events
    const hoverArea = document.getElementById('hover-area');
    hoverArea.addEventListener('mouseenter', function() {
        logEvent('Mouse entered hover area');
    });
    
    hoverArea.addEventListener('mouseleave', function() {
        logEvent('Mouse left hover area');
    });
    
    hoverArea.addEventListener('click', function() {
        logEvent('Hover area clicked');
        this.textContent = 'Clicked! ' + new Date().toLocaleTimeString();
    });
    
    // Keyboard events
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            logEvent('Escape key pressed - clearing event log');
            clearEventLog();
        }
    });
}

function logEvent(message) {
    const eventLog = document.getElementById('event-log');
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.textContent = `[${timestamp}] ${message}`;
    logEntry.style.marginBottom = '5px';
    logEntry.style.padding = '5px';
    logEntry.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
    logEntry.style.borderRadius = '3px';
    
    // Add after the header
    const header = eventLog.querySelector('h4');
    if (header && header.nextSibling) {
        eventLog.insertBefore(logEntry, header.nextSibling);
    } else {
        eventLog.appendChild(logEntry);
    }
    
    // Keep only last 10 entries
    const entries = eventLog.querySelectorAll('div:not(h4)');
    if (entries.length > 10) {
        entries[entries.length - 1].remove();
    }
}

function clearEventLog() {
    const eventLog = document.getElementById('event-log');
    const header = eventLog.querySelector('h4');
    eventLog.innerHTML = '';
    eventLog.appendChild(header);
}

// =================
// 6. DOM TREE NAVIGATION
// =================

function navigateDOM() {
    const resultsDiv = document.getElementById('navigation-results');
    const demoElement = document.querySelector('.tree-demo .parent');
    let output = '<h4>DOM Navigation Results:</h4>';
    
    // Parent-child relationships
    output += `<div><strong>Element:</strong> ${demoElement.className}</div>`;
    output += `<div><strong>Parent:</strong> ${demoElement.parentElement.tagName.toLowerCase()}</div>`;
    output += `<div><strong>Children count:</strong> ${demoElement.children.length}</div>`;
    
    // Navigate children
    Array.from(demoElement.children).forEach((child, index) => {
        output += `<div><strong>Child ${index + 1}:</strong> ${child.className} - "${child.textContent}"</div>`;
    });
    
    // Siblings
    const firstChild = demoElement.firstElementChild;
    if (firstChild) {
        output += `<div><strong>First child:</strong> "${firstChild.textContent}"</div>`;
        if (firstChild.nextElementSibling) {
            output += `<div><strong>First child's next sibling:</strong> "${firstChild.nextElementSibling.textContent}"</div>`;
        }
    }
    
    const lastChild = demoElement.lastElementChild;
    if (lastChild) {
        output += `<div><strong>Last child:</strong> "${lastChild.textContent}"</div>`;
        if (lastChild.previousElementSibling) {
            output += `<div><strong>Last child's previous sibling:</strong> "${lastChild.previousElementSibling.textContent}"</div>`;
        }
    }
    
    resultsDiv.innerHTML = output;
    
    // Visual feedback
    demoElement.style.border = '3px solid #667eea';
    setTimeout(() => {
        demoElement.style.border = '2px solid #38b2ac';
    }, 2000);
}

// =================
// 7. FORM MANIPULATION
// =================

function getFormData() {
    const form = document.getElementById('demo-form');
    const resultsDiv = document.getElementById('form-results');
    
    // Method 1: Using FormData API
    const formData = new FormData(form);
    let output = '<h4>Form Data Retrieved:</h4>';
    
    for (let [key, value] of formData.entries()) {
        output += `<div><strong>${key}:</strong> "${value}"</div>`;
    }
    
    // Method 2: Direct element access
    const nameValue = document.getElementById('name-input').value;
    const emailValue = document.getElementById('email-input').value;
    const colorValue = document.getElementById('color-select').value;
    
    output += '<div><strong>Direct Access:</strong></div>';
    output += `<div>Name: "${nameValue}"</div>`;
    output += `<div>Email: "${emailValue}"</div>`;
    output += `<div>Color: "${colorValue}"</div>`;
    
    resultsDiv.innerHTML = output;
}

function setFormData() {
    // Set form values programmatically
    document.getElementById('name-input').value = 'John Doe';
    document.getElementById('email-input').value = 'john.doe@example.com';
    document.getElementById('color-select').value = 'blue';
    
    // Trigger events to show the change
    document.getElementById('name-input').dispatchEvent(new Event('input'));
    
    logEvent('Form data set programmatically');
}

// =================
// UTILITY FUNCTIONS
// =================

function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function logDOMStructure() {
    console.log('=== DOM Structure Analysis ===');
    console.log('Document Title:', document.title);
    console.log('Document URL:', document.URL);
    console.log('Number of elements:', document.getElementsByTagName('*').length);
    console.log('Body children:', document.body.children.length);
    
    // Log section structure
    const sections = document.querySelectorAll('.demo-section');
    console.log('Demo sections found:', sections.length);
    sections.forEach((section, index) => {
        const heading = section.querySelector('h2');
        console.log(`Section ${index + 1}: ${heading.textContent}`);
    });
}

// =================
// ADVANCED DOM CONCEPTS
// =================

// Observer pattern - Watch for DOM changes
function setupMutationObserver() {
    const targetNode = document.getElementById('dynamic-container');
    
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                console.log('DOM children changed:', mutation);
                logEvent(`DOM mutation detected: ${mutation.addedNodes.length} nodes added, ${mutation.removedNodes.length} nodes removed`);
            }
        });
    });
    
    observer.observe(targetNode, {
        childList: true,
        subtree: true
    });
}

// Initialize mutation observer
setupMutationObserver();

// Document ready state monitoring
console.log('Initial document ready state:', document.readyState);

document.addEventListener('readystatechange', function() {
    console.log('Document ready state changed to:', document.readyState);
});

// Window load event (fires after all resources are loaded)
window.addEventListener('load', function() {
    console.log('Window fully loaded (all resources including images)');
    logEvent('Page fully loaded');
});

// =================
// PERFORMANCE OPTIMIZATION
// =================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Example usage of debounced function
const debouncedResize = debounce(function() {
    logEvent('Window resized');
}, 300);

window.addEventListener('resize', debouncedResize);

// =================
// ACCESSIBILITY HELPERS
// =================

// Add ARIA attributes dynamically
function enhanceAccessibility() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            button.setAttribute('aria-label', button.textContent);
        }
    });
    
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        if (!input.getAttribute('aria-describedby')) {
            const label = document.querySelector(`label[for="${input.id}"]`);
            if (label) {
                input.setAttribute('aria-describedby', label.id);
            }
        }
    });
}

// Initialize accessibility enhancements
enhanceAccessibility();

console.log('DOM manipulation script fully loaded! 🚀');
console.log('Try interacting with the page to see DOM concepts in action.');
console.log('Press Escape to clear the event log.');

