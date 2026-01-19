// ===== Content Data =====
const itemContent = {
    1: {
        title: "The Dedication Rock",
        content: "Travel Town was dedicated in 1952, and it basically started because one determined City employee, Charley Atkins, thought kids should be able to see real transportation up close — not behind velvet ropes. He kept asking railroads for retired equipment, and the idea snowballed into a whole outdoor museum. If you're standing here, you're at the \"origin story\" of why all this stuff exists in the first place."
    },
    2: {
        title: "Iron Mike, the \"Spirit of the CCC\" statue",
        content: "During the Great Depression, the U.S. created the Civilian Conservation Corps (CCC) to put people to work building and improving parks and forests — and Griffith Park benefitted directly. What's wild is that the original Iron Mike statue (installed in the 1930s) disappeared, and nobody truly knows what happened to it; the one here is a later bronze reproduction meant to honor the CCC's work and the era when parks were being built by hand, at huge scale."
    },
    3: {
        title: "No. 1 \"Mariposa\" — the old-old locomotive",
        content: "This is Travel Town's oldest locomotive — built in 1864, back when the U.S. did not yet have rails connecting east to west. It even reached California by sailing ship (around Cape Horn), and then went on to help build the first transcontinental railroad, completed in 1869. Finding Mariposa is like finding a surviving tool from one of the biggest construction projects in American history."
    },
    4: {
        title: "Southern Pacific 3025 — the \"100 mph\" era",
        content: "SP 3025 was built in 1904 as a high-speed passenger engine, and its 81-inch driving wheels were made for speed — the tour notes it could reach up to ~100 mph. It's also historically important to Travel Town itself: it was the first locomotive delivered to Griffith Park for the brand-new museum in 1952. So it's both \"fast train history\" and \"Travel Town history\" in one artifact."
    },
    5: {
        title: "\"Electra\" — the earthquake clean-up locomotive",
        content: "Electra is a one-of-a-kind electric locomotive built in 1902 and powered from overhead wire (600 volts). Its weird sloped ends weren't just for style — they were fabricated from old steam locomotive tender tanks and then filled with water/sand as ballast for traction. It wasn't perfect (it could draw so much power that other cars slowed down), but it played a real role after the 1906 San Francisco earthquake, hauling debris during the massive clean-up. Later it worked in the LA region, including on construction jobs like a streetcar tunnel project in the 1920s."
    },
    6: {
        title: "The Rio Vista Waiting Station",
        content: "This little structure is a leftover piece of the Pacific Electric \"Red Car\" world — LA once had an enormous streetcar network, and this was a trackside waiting station from a line through the San Fernando Valley. Its original location was near Vineland Blvd by the LA River (near today's Universal Studios area), and the name \"Rio Vista\" basically means \"river view.\" It's a reminder that LA didn't always mean highways-first; a lot of it used to run on rails."
    },
    7: {
        title: "San Francisco Cable Car No. 21",
        content: "Cable cars are sneaky engineering: they don't carry their own motor. Instead, they \"grip\" an endlessly moving cable running in a channel under the street — grip to go, release to stop. Lots of cities had cable cars (LA got them in the 1880s), but almost all systems were replaced by electric trolleys and then buses; San Francisco is the famous survivor. This specific car type is double-ended, meaning it can run either direction without needing to be turned around."
    },
    8: {
        title: "Arcadia Freight Depot building",
        content: "This depot is older than it looks: built around 1893, it started life in Arcadia as a Southern Pacific freight station — basically the rail-era version of a local shipping hub for merchandise and farm equipment. The building didn't just sit in one place forever; it was moved, and eventually came to Travel Town in the 1950s. It's a good \"time travel\" object because it proves how railroads weren't only about passengers — they were the original logistics network."
    },
    9: {
        title: "Motorcar M.177 — the \"Doodlebug\"",
        content: "This is a \"Doodlebug,\" a nickname for rail motorcars that combined three jobs into one: engine + passengers + baggage/mail/express. M.177 was built in 1929 as a Pullman + GM Electro-Motive project, with a 400-horsepower engine. These vehicles were a practical hack for lightly-used branch lines: instead of dragging a whole train around half empty, you send one efficient multi-purpose unit. It's basically the Swiss Army knife of rail travel."
    },
    10: {
        title: "The Shay geared locomotive",
        content: "Most steam engines connect their pistons to wheels directly — great for speed on smooth track. A geared locomotive is different: it's built for steep grades, rough track, and tight curves (think logging roads, mining spurs, construction lines). The Shay design became famous because it could move heavy loads slowly but relentlessly — the tour notes an example figure of hauling 167 tons up a 6% grade, which is brutally steep in railroad terms. It's the off-road truck of steam locomotives."
    },
    11: {
        title: "The Heisler geared locomotive",
        content: "The Heisler is like the Shay's cousin with a different \"engine layout.\" Instead of Shay's arrangement, Heisler uses two cylinders angled inward in a V shape that turn a central driveshaft. About 625 Heislers were produced across decades, which is a lot for such a specialized machine. This one's a great find because it turns the museum into a real-world compare/contrast lab: stand between the Shay and Heisler and you can literally see two competing solutions to the same problem — traction and flexibility on ugly mountain track."
    },
    12: {
        title: "American Crane No. 1887 — the rail-mounted heavy lifter",
        content: "This is a 50-ton locomotive crane built in 1943 for the U.S. Navy — a piece of wartime industrial muscle. What makes it extra cool is that it's essentially a self-propelled multi-tool: one diesel engine powered the crane's movements and drove it along the tracks. Over time it ended up supporting aircraft manufacturing operations in Southern California before being donated to Travel Town, and it's maintained in operating condition — meaning it's not just a dead exhibit; it's a preserved working machine."
    },
    13: {
        title: "Boxcar 30036 — the \"everything in a rectangle\" freight car",
        content: "Boxcars were the all-purpose shipping container of their time — apples, grain, machinery, you name it. This one is especially interesting because it comes from a transition era: it has steel in key structural parts but still uses wood sides, showing the shift from all-wood construction toward all-steel freight cars. The tour even notes Southern Pacific received 3,375 new boxcars in 1924 — a number that hints at just how massive rail freight was at peak scale."
    },
    14: {
        title: "Santa Fe Snack Car 3355 — the roof that's a built-in ventilator",
        content: "Before air conditioning, passenger comfort was literally built into the shape of the car. The raised center roof (the clerestory) included openings/vents to push light and air through the interior. Car 3355 started life as a chair car, then in 1948 it was converted into a snack car for special trains — including seasonal runs tied to events like racing season — and later it became a display space for model trains after it was donated to Travel Town. It's a great \"design tells you the era\" artifact: you can read the climate-control solution just by looking up."
    },
    15: {
        title: "\"The Little Nugget\" — a lounge car built as a celebrity magnet",
        content: "The Little Nugget was built in 1937 as a club-lounge car for Union Pacific's streamliner City of Los Angeles, and it was intentionally over-the-top — the whole point was to make train travel feel glamorous for first-class riders and publicity. The tour notes that in the late 1930s, top streamliners could run Chicago-to-LA in 39¾ hours, which is a jaw-dropper for the pre–jet age. Today it's recognized as Los Angeles Historic-Cultural Landmark No. 474, basically a \"historic building\" designation… for a railcar."
    }
};

// ===== State Management =====
const STORAGE_KEY = 'asher-scavenger-hunt-found';

function getFoundItems() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

function saveFoundItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function addFoundItem(id) {
    const found = getFoundItems();
    if (!found.includes(id)) {
        found.push(id);
        saveFoundItems(found);
    }
    return found;
}

// ===== DOM Elements =====
const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const resetBtn = document.getElementById('reset-btn');
const cards = document.querySelectorAll('.card-container');

// ===== Progress Update =====
function updateProgress() {
    const found = getFoundItems();
    const count = found.length;
    const percentage = (count / 15) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${count} / 15 found`;
    
    // Check for completion
    if (count === 15) {
        document.body.classList.add('all-found');
        showCompletionMessage();
        triggerConfetti();
    }
}

// ===== Card Initialization =====
function initializeCards() {
    const found = getFoundItems();
    
    cards.forEach(container => {
        const id = parseInt(container.dataset.id);
        const searchTerm = container.dataset.search;
        
        // Mark already-found items
        if (found.includes(id)) {
            container.classList.add('found');
        }
        
        // "I found it!" button handler
        const foundBtn = container.querySelector('.btn-found');
        if (foundBtn) {
            foundBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                handleFoundClick(container, id);
            });
        }
        
        // "I need a clue" button handler
        const clueBtn = container.querySelector('.btn-clue');
        if (clueBtn) {
            clueBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openGoogleImageSearch(searchTerm);
            });
        }
        
        // Card back click handler (to show modal)
        const cardBack = container.querySelector('.card-back');
        if (cardBack) {
            cardBack.addEventListener('click', () => {
                showModal(id);
                
                // If card is flipped but not yet marked as found, mark it
                if (container.classList.contains('flipped') && !container.classList.contains('found')) {
                    container.classList.remove('flipped');
                    container.classList.add('found');
                    addFoundItem(id);
                    updateProgress();
                }
            });
        }
        
        // Also allow clicking found cards to see the info again
        container.addEventListener('click', (e) => {
            if (container.classList.contains('found') && !e.target.closest('.btn-found') && !e.target.closest('.btn-clue')) {
                showModal(id);
            }
        });
    });
    
    updateProgress();
}

// ===== Button Handlers =====
function handleFoundClick(container, id) {
    if (container.classList.contains('found')) return;
    
    // Flip the card
    container.classList.add('flipped');
}

function openGoogleImageSearch(searchTerm) {
    const query = encodeURIComponent(`Travel Town Transportation Museum ${searchTerm}`);
    const url = `https://www.google.com/search?tbm=isch&q=${query}`;
    window.open(url, '_blank');
}

// ===== Modal Functions =====
function showModal(id) {
    const data = itemContent[id];
    if (data) {
        modalTitle.textContent = data.title;
        modalContent.textContent = data.content;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Modal close handlers
modalClose.addEventListener('click', hideModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        hideModal();
    }
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        hideModal();
    }
});

// ===== Reset Function =====
resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all progress? This will clear all found items.')) {
        localStorage.removeItem(STORAGE_KEY);
        cards.forEach(container => {
            container.classList.remove('found', 'flipped');
        });
        document.body.classList.remove('all-found');
        
        // Remove completion message if exists
        const completionMsg = document.querySelector('.completion-message');
        if (completionMsg) {
            completionMsg.remove();
        }
        
        updateProgress();
    }
});

// ===== Completion Celebration =====
function showCompletionMessage() {
    // Check if message already exists
    if (document.querySelector('.completion-message')) return;
    
    const message = document.createElement('div');
    message.className = 'completion-message';
    message.innerHTML = '🎉 Amazing job, Asher! You found ALL 15 treasures! 🚂';
    
    const header = document.querySelector('header');
    header.insertAdjacentElement('afterend', message);
}

function triggerConfetti() {
    const colors = ['#e8a838', '#4a7c59', '#7cb587', '#ffd666', '#f5f0e6'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            document.body.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', initializeCards);
