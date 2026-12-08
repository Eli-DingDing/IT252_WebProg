document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const pageViews = document.querySelectorAll('.page');

    const searchField = document.querySelector('.search-bar input');
    const searchButton = document.getElementById('search-btn');
    const resultsArea = document.getElementById('search-results-container');
    const searchPromptText = document.getElementById('search-query-text');

    const mainModal = document.getElementById('info-modal');
    const modalContentContainer = document.getElementById('modal-body-content');
    const exitModalBtn = document.querySelector('.close-modal');
    const startStoryBtn = document.getElementById('begin-story-btn');

    // Character Bios & Info
    const characterList = {
        julius: {
            name: "Julius Novachrono",
            title: "28th Wizard King",
            magic: "Time Magic",
            grimoire: "Coverless Grimoire",
            age: "42 (Physically 13 after revival)",
            birthday: "October 15",
            squad: "Aqua Deer (Former Captain)",
            bio: "Julius is the 28th Wizard King of Clover Kingdom and a total magic nerd who loves discovering weird spells. His Time Magic lets him steal time from enemies, pause incoming attacks, or rewind fatal damage."
        },
        conrad: {
            name: "Conrad Leto",
            title: "27th Wizard King",
            magic: "Key Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "Deceased / Resurrected",
            birthday: "April 30",
            squad: "White Deer (Former Captain)",
            bio: "Conrad was the 27th Wizard King before Julius. He used Key Magic to unlock, steal, and store spell attributes from other mages. He got sealed away after trying to destroy Clover Kingdom to rebuild it."
        },
        edward: {
            name: "Edward Avalaché",
            title: "20th Wizard King",
            magic: "Ice Wedge Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "Deceased / Resurrected",
            birthday: "December 25",
            squad: "Wizard Kings",
            bio: "Edward was a priest who became the 20th Wizard King to protect commoners and orphans. After seeing how corrupt the nobility was, he joined Conrad's plan. His Ice Wedge Magic builds huge ice fortresses in battle."
        },
        jester: {
            name: "Jester Garandros",
            title: "16th Wizard King",
            magic: "Barrier Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "Deceased / Resurrected",
            birthday: "July 16",
            squad: "Wizard Kings",
            bio: "Jester was the 16th Wizard King and a genius battlefield strategist who led Clover Kingdom through major foreign invasions. He creates tough defense domes and sharp crystal barriers."
        },
        princia: {
            name: "Princia Funnybunny",
            title: "11th Wizard King",
            magic: "Legion Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "Deceased / Resurrected",
            birthday: "August 11",
            squad: "Wizard Kings",
            bio: "Princia was the 11th Wizard King and one of the most feared fighters in kingdom history. Her Legion Magic summons armies of magical chess pieces to overwhelm opponents."
        },
        lemiel: {
            name: "Lemiel Silvamillion Clover",
            title: "1st Wizard King & Clover Prince",
            magic: "Light Magic",
            grimoire: "4-Leaf Clover Grimoire",
            age: "25 (at death)",
            birthday: "February 12",
            squad: "Founder of Magic Knights",
            bio: "Lemiel was a prince who wanted humans and elves to live in peace. He worked with Secre to create magic items and stopped the ancient Demon, becoming revered as the very 1st Wizard King."
        },
        yami: {
            name: "Yami Sukehiro",
            title: "Captain of the Black Bulls",
            magic: "Dark Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "28 -> 29",
            birthday: "September 17",
            squad: "Black Bulls",
            bio: "Yami got shipwrecked on Clover Kingdom from Hino Country when he was younger. Julius recruited him, and he eventually became captain of the Black Bulls. His Dark Magic is one of the few attributes that can damage devils."
        },
        nacht: {
            name: "Nacht Faust",
            title: "Vice-Captain of the Black Bulls",
            magic: "Shadow Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "29",
            birthday: "April 30",
            squad: "Black Bulls",
            bio: "Nacht is the vice-captain of the Black Bulls who works as an undercover spy in Spade Kingdom. He is contracted with four devils and helped train Asta to use Devil Union."
        },
        asta: {
            name: "Asta",
            title: "Junior Magic Knight Rank 1",
            magic: "Anti-Magic",
            grimoire: "5-Leaf Clover Grimoire",
            age: "15 -> 18",
            birthday: "October 4",
            squad: "Black Bulls",
            bio: "Asta grew up as an orphan in Hage Village with zero mana in a world where everyone relies on magic. He trained his physical strength, got a 5-leaf grimoire, and uses heavy Anti-Magic swords to cancel out enemy spells."
        },
        noelle: {
            name: "Noelle Silva",
            title: "Royal Mage of House Silva",
            magic: "Water Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "15 -> 17",
            birthday: "November 15",
            squad: "Black Bulls",
            bio: "Noelle is a royal from House Silva who used to get picked on by her family because she couldn't control her mana. Joining the Black Bulls helped her build confidence and unlock her Valkyrie Dress."
        },
        magna: {
            name: "Magna Swing",
            title: "Junior Magic Knight Rank 5",
            magic: "Fire Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "18 -> 21",
            birthday: "April 7",
            squad: "Black Bulls",
            bio: "Magna is a fiery commoner from Rayaka Village who acts tough but cares a lot about his squad. Despite having lower mana reserves, he invented Soul Chain Death Match to split magic 50/50 with top-tier enemies."
        },
        luck: {
            name: "Luck Voltia",
            title: "Junior Magic Knight Rank 5",
            magic: "Lightning Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "18 -> 21",
            birthday: "October 11",
            squad: "Black Bulls",
            bio: "Luck is a fight-obsessed Black Bull who uses Lightning Magic for quick speed and melee attacks. He trained under Spirit Guardians in Heart Kingdom to master Ultimate Magic."
        },
        charmy: {
            name: "Charmy Pappitson",
            title: "Junior Magic Knight Rank 1",
            magic: "Cotton Magic & Food Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "19 -> 22",
            birthday: "June 3",
            squad: "Black Bulls",
            bio: "Charmy is a food-obsessed squad member who turned out to be a Human-Dwarf hybrid. She uses Cotton Magic to summon chef sheep for mana recovery, and switches to Food Magic when someone ruins her meals."
        },
        finral: {
            name: "Finral Roulacase",
            title: "Junior Magic Knight Rank 1",
            magic: "Spatial Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "21 -> 24",
            birthday: "February 6",
            squad: "Black Bulls",
            bio: "Finral is a noble from House Vaude who uses Spatial Magic to open teleport portals. He serves as tactical support, dropping squadmates right where they need to strike."
        },
        secre: {
            name: "Secre Swallowtail (Nero)",
            title: "Servant to 1st Wizard King",
            magic: "Sealing Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "517 (Sealed)",
            birthday: "May 12",
            squad: "Black Bulls",
            bio: "Secre was Lemiel's assistant 500 years ago. Using forbidden Sealing Magic turned her into an anti-bird named Nero until she helped Asta uncover the magic swords."
        },
        william: {
            name: "William Vangeance",
            title: "Captain of the Golden Dawn",
            magic: "World Tree Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "26",
            birthday: "October 15",
            squad: "Golden Dawn",
            bio: "William leads the Golden Dawn squad. His World Tree Magic absorbs mana across large battlefields to heal allies and summon massive trees."
        },
        yuno: {
            name: "Yuno Grinberryall",
            title: "Spade Prince / Vice-Captain",
            magic: "Wind Magic & Star Magic",
            grimoire: "4-Leaf Clover Grimoire & Spade Grimoire",
            age: "15 -> 18",
            birthday: "October 4",
            squad: "Golden Dawn",
            bio: "Yuno grew up with Asta in Hage Village and turns out to be the prince of Spade Kingdom. Partnered with the Wind Spirit Bell, he wields both Wind Magic and Star Magic."
        },
        mimosa: {
            name: "Mimosa Vermillion",
            title: "Royal Mage of House Vermillion",
            magic: "Plant Magic",
            grimoire: "3-Leaf Clover Grimoire",
            age: "15 -> 17",
            birthday: "August 26",
            squad: "Golden Dawn",
            bio: "Mimosa is a noble from House Vermillion serving in Golden Dawn. She uses Plant Magic for battlefield healing, mapping out areas, and long-range support."
        }
    };

    const arcSummaries = {
        exam: {
            title: "Magic Knights Entrance Exam Arc",
            summary: "Asta and Yuno leave Hage Village to try out for the Magic Knights in the Royal Capital. Yuno lands a spot in Golden Dawn, while Yami picks Asta for the Black Bulls."
        },
        "midnight-sun": {
            title: "Eye of the Midnight Sun Arc",
            summary: "Patry leads a rogue squad trying to collect ancient magic stones across Clover Kingdom. Asta and the Magic Knights clash with Third Eye commanders like Vetto and Fana."
        },
        "elf-reincarnation": {
            title: "Elf Reincarnation Arc",
            summary: "The souls of the ancient Elf Tribe get reincarnated inside human Magic Knights. Squad members team up at the Shadow Palace to take down Zagred."
        },
        "spade-raid": {
            title: "Spade Kingdom Raid Arc",
            summary: "The Dark Triad kidnaps Yami and William to open the Qliphoth Tree to the underworld. Knights from Clover, Heart, and Spade launch a siege on the Spade Kingdom."
        }
    };

    const loreEntries = {
        "magic-types": {
            title: "Magic Types & Attributes",
            summary: "Magic in Black Clover comes from natural mana and stems from four main elements: Fire, Water, Wind, and Earth. Derivatives include Dark, Light, Spatial, Ice, and Time Magic, while Anti-Magic is an anomaly from devils."
        },
        "four-kingdoms": {
            title: "The Four Kingdoms",
            summary: "• Clover Kingdom: Known for diverse magic attributes and nine Magic Knight Squads.<br>• Heart Kingdom: Rich in natural mana and protected by Spirit Guardians.<br>• Diamond Kingdom: Resource-poor region focused on alchemy and forced experiments.<br>• Spade Kingdom: Cold northern kingdom taken over by the Dark Triad."
        }
    };

    const aboutModalTexts = {
        "modal-series-intro": {
            title: "Series Intro",
            text: "Black Clover is a manga by Yūki Tabata published in Weekly Shōnen Jump. It follows orphans Asta and Yuno as they work to become the Wizard King."
        },
        "modal-core-themes": {
            title: "Core Themes",
            text: "• Surpassing Limits: Pushing past physical and mental barriers when backed into a corner.<br>• Merit Over Class: Proving capability regardless of noble or commoner status.<br>• Teamwork: Relying on squad allies to win tough fights."
        },
        "modal-rights-policy": {
            title: "Rights Policy",
            text: "This site is a fan-made educational project. Original character designs and story elements belong to Yūki Tabata, Shueisha, and Studio Pierrot."
        }
    };

    // Switch Page View
    function switchView(targetPageId) {
        pageViews.forEach(p => {
            p.classList.remove('active');
            p.classList.add('hidden');
        });

        const activePage = document.getElementById(targetPageId);
        if (activePage) {
            activePage.classList.remove('hidden');
            activePage.classList.add('active');
        }

        navButtons.forEach(btn => {
            if (btn.getAttribute('data-target') === targetPageId) {
                btn.classList.add('active-link');
            } else {
                btn.classList.remove('active-link');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = btn.getAttribute('data-target');
            if (target) switchView(target);
        });
    });

    if (startStoryBtn) {
        startStoryBtn.addEventListener('click', () => {
            switchView('story-arcs');
            popupModal("Magic Knights Entrance Exam Arc", arcSummaries.exam.summary);
        });
    }

    function popupModal(title, textBody) {
        modalContentContainer.innerHTML = `
            <h3 class="modal-header-title">${title}</h3>
            <div class="modal-bio-text">${textBody}</div>
        `;
        mainModal.classList.remove('hidden');
    }

    // Modal click handler
    document.addEventListener('click', (e) => {
        const charCard = e.target.closest('[data-char]');
        if (charCard) {
            const key = charCard.getAttribute('data-char');
            const data = characterList[key];
            if (data) {
                const modalHtml = `
                    <h3 class="modal-header-title">${data.name}</h3>
                    <p style="color: var(--accent-hover); font-weight: 600;">${data.title}</p>
                    <div class="modal-stats-grid">
                        <div class="stat-item"><span class="stat-label">Magic Attribute</span>${data.magic}</div>
                        <div class="stat-item"><span class="stat-label">Grimoire</span>${data.grimoire}</div>
                        <div class="stat-item"><span class="stat-label">Squad</span>${data.squad}</div>
                        <div class="stat-item"><span class="stat-label">Age</span>${data.age}</div>
                        <div class="stat-item"><span class="stat-label">Birthday</span>${data.birthday}</div>
                    </div>
                    <div class="modal-bio-text"><strong style="color:white;">Biography:</strong><br>${data.bio}</div>
                `;
                modalContentContainer.innerHTML = modalHtml;
                mainModal.classList.remove('hidden');
                return;
            }
        }

        const arcCard = e.target.closest('[data-arc]');
        if (arcCard) {
            const key = arcCard.getAttribute('data-arc');
            const data = arcSummaries[key];
            if (data) {
                popupModal(data.title, data.summary);
                return;
            }
        }

        const loreSection = e.target.closest('[data-lore]');
        if (loreSection) {
            const key = loreSection.getAttribute('data-lore');
            const data = loreEntries[key];
            if (data) {
                popupModal(data.title, data.summary);
                return;
            }
        }

        const aboutCard = e.target.closest('[data-modal]');
        if (aboutCard) {
            const key = aboutCard.getAttribute('data-modal');
            const data = aboutModalTexts[key];
            if (data) {
                popupModal(data.title, data.text);
                return;
            }
        }
    });

    if (exitModalBtn) {
        exitModalBtn.addEventListener('click', () => {
            mainModal.classList.add('hidden');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === mainModal) {
            mainModal.classList.add('hidden');
        }
    });

    // Search bar filter
    function runSearch() {
        const query = searchField.value.trim().toLowerCase();
        if (!query) return;

        resultsArea.innerHTML = '';
        let matches = 0;

        const itemsToSearch = document.querySelectorAll(
            '.card, .content-section, .character-card, .arc-card, .lore-section'
        );

        itemsToSearch.forEach(item => {
            if (item.closest('#search-results')) return;

            let itemText = item.textContent.toLowerCase();

            if (itemText.includes(query)) {
                matches++;
                const clone = item.cloneNode(true);
                resultsArea.appendChild(clone);
            }
        });

        if (searchPromptText) {
            searchPromptText.textContent = `Found ${matches} result(s) for "${query}"`;
        }

        if (matches === 0) {
            resultsArea.innerHTML = `<p style="color: #aaa; text-align: center;">No archive records match your search query.</p>`;
        }

        switchView('search-results');
    }

    if (searchButton) {
        searchButton.addEventListener('click', runSearch);
    }

    if (searchField) {
        searchField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                runSearch();
            }
        });
    }
});