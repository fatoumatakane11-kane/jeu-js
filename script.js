
        // Données des mots par thème avec indices
        const wordsData = {
            animaux: [
                { word: "ELEPHANT", hint: "Le plus grand mammifère terrestre" },
                { word: "KANGOUROU", hint: "Saute et a une poche" },
                { word: "CROCODILE", hint: "Reptile au puissant museau" },
                { word: "PERROQUET", hint: "Oiseau qui peut imiter la parole" },
                { word: "HIBOU", hint: "Oiseau de nuit au vol silencieux" },
                { word: "TORTUE", hint: "Se déplace lentement avec une carapace" },
                { word: "GIRAFE", hint: "Animal au long cou" },
                { word: "SINGE", hint: "Animal arboricole très intelligent" },
                { word: "ZEBRE", hint: "Cheval à rayures noires et blanches" },
                { word: "PANDA", hint: "Mammifère noir et blanc qui mange du bambou" }
            ],
            pays: [
                { word: "FRANCE", hint: "Pays de la tour Eiffel et du fromage" },
                { word: "JAPON", hint: "Pays du soleil levant et des sushis" },
                { word: "CANADA", hint: "Pays connu pour son sirop d'érable" },
                { word: "BRESIL", hint: "Pays du carnaval de Rio et du football" },
                { word: "EGYPTE", hint: "Pays des pyramides et des pharaons" },
                { word: "AUSTRALIE", hint: "Pays-continent et des kangourous" },
                { word: "ITALIE", hint: "Pays en forme de botte et de la pizza" },
                { word: "CHINE", hint: "Pays le plus peuplé du monde" },
                { word: "MEXIQUE", hint: "Pays des tacos et des sombreros" },
                { word: "INDE", hint: "Pays du Taj Mahal et des épices" }
            ],
            nourriture: [
                { word: "PIZZA", hint: "Plat italien avec pâte, sauce tomate et fromage" },
                { word: "SUSHI", hint: "Spécialité japonaise à base de riz et poisson cru" },
                { word: "CHOCOLAT", hint: "Délicieuse sucrerie à base de cacao" },
                { word: "PASTA", hint: "Aliment de base de la cuisine italienne" },
                { word: "CROISSANT", hint: "Viennoiserie française en forme de croissant" },
                { word: "HAMBURGER", hint: "Sandwich composé de viande entre deux pains" },
                { word: "GLACE", hint: "Dessert glacé sucré" },
                { word: "FROMAGE", hint: "Produit laitier aux nombreuses variétés" },
                { word: "SOUPE", hint: "Préparation liquide et chaude" },
                { word: "SALADE", hint: "Plat froid à base de légumes frais" }
            ],
            informatique: [
                { word: "ALGORITHME", hint: "Suite d'instructions pour résoudre un problème" },
                { word: "INTERNET", hint: "Réseau mondial d'ordinateurs interconnectés" },
                { word: "PROGRAMMATION", hint: "Art d'écrire du code informatique" },
                { word: "CLAVIER", hint: "Périphérique d'entrée pour saisir du texte" },
                { word: "ECRAN", hint: "Dispositif d'affichage visuel" },
                { word: "SOURIS", hint: "Périphérique de pointage" },
                { word: "LOGICIEL", hint: "Ensemble de programmes et de données" },
                { word: "BASE DE DONNEES", hint: "Collection organisée de données" },
                { word: "SECURITE", hint: "Protection contre les accès non autorisés" },
                { word: "RESEAU", hint: "Interconnexion d'ordinateurs" }
            ],
            fruits: [
                { word: "POMME", hint: "Fruit rond souvent rouge ou vert" },
                { word: "BANANE", hint: "Fruit allongé et jaune" },
                { word: "ORANGE", hint: "Fruit juteux de couleur orange" },
                { word: "FRAISE", hint: "Petit fruit rouge avec des graines à l'extérieur" },
                { word: "RAISIN", hint: "Petits fruits regroupés en grappes" },
                { word: "ANANAS", hint: "Fruit tropical à peau épaisse et rugueuse" },
                { word: "MANGUE", hint: "Fruit tropical à la chair jaune et sucrée" },
                { word: "CITRON", hint: "Fruit jaune et acide" },
                { word: "PECHE", hint: "Fruit à noyau à la peau veloutée" },
                { word: "KIWI", hint: "Petit fruit brun à l'intérieur vert" }
            ],
            sciences: [
                { word: "ATOME", hint: "Plus petite particule d'un élément" },
                { word: "CELLULE", hint: "Unité de base de tous les organismes vivants" },
                { word: "GRAVITE", hint: "Force qui attire les objets vers le centre de la Terre" },
                { word: "ENERGIE", hint: "Capacité à effectuer un travail" },
                { word: "OXYGENE", hint: "Gaz essentiel à la respiration" },
                { word: "TELESCOPE", hint: "Instrument pour observer les objets éloignés" },
                { word: "MICROSCOPE", hint: "Instrument pour observer les très petits objets" },
                { word: "MOLECULE", hint: "Groupe d'atomes liés ensemble" },
                { word: "VOLCAN", hint: "Montagne qui érupte de la lave" },
                { word: "FOSSILE", hint: "Restes préservés d'organismes anciens" }
            ],
            sports: [
                { word: "FOOTBALL", hint: "Sport où on utilise les pieds pour marquer des buts" },
                { word: "BASKETBALL", hint: "Sport où on marque en faisant entrer un ballon dans un panier" },
                { word: "TENNIS", hint: "Sport de raquette avec un filet" },
                { word: "NATATION", hint: "Sport pratiqué dans l'eau" },
                { word: "CYCLISME", hint: "Sport qui utilise une bicyclette" },
                { word: "RUGBY", hint: "Sport de contact avec un ballon ovale" },
                { word: "JOGGING", hint: "Course à pied à un rythme lent ou modéré" },
                { word: "HALTEROPHILIE", hint: "Sport de levage de poids" },
                { word: "VOLLEYBALL", hint: "Sport où on frappe un ballon au-dessus d'un filet" },
                { word: "ATHLETISME", hint: "Sport regroupant course, saut et lancer" }
            ],
            metiers: [
                { word: "MEDECIN", hint: "Personne qui soigne les malades" },
                { word: "ENSEIGNANT", hint: "Personne qui transmet des connaissances" },
                { word: "INGENIEUR", hint: "Personne qui conçoit des solutions techniques" },
                { word: "CUISINIER", hint: "Personne qui prépare des repas" },
                { word: "MECANICIEN", hint: "Personne qui répare des véhicules" },
                { word: "ARCHITECTE", hint: "Personne qui conçoit des bâtiments" },
                { word: "JOURNALISTE", hint: "Personne qui rapporte l'actualité" },
                { word: "POLICIER", hint: "Personne qui maintient l'ordre public" },
                { word: "BOULANGER", hint: "Personne qui fait du pain" },
                { word: "AVOCAT", hint: "Personne qui défend en justice" }
            ]
        };

        // Éléments DOM
        const welcomeScreen = document.getElementById('welcome-screen');
        const themeScreen = document.getElementById('theme-screen');
        const gameScreen = document.getElementById('game-screen');
        const resultScreen = document.getElementById('result-screen');
        
        const startBtn = document.getElementById('start-btn');
        const backBtn = document.getElementById('back-btn');
        const quitGameBtn = document.getElementById('quit-game-btn');
        const playAgainBtn = document.getElementById('play-again-btn');
        const themeSelectBtn = document.getElementById('theme-select-btn');
        const hintBtn = document.getElementById('hint-btn');
        const letterHintBtn = document.getElementById('letter-hint-btn');
        
        const themeTitle = document.getElementById('theme-title');
        const wordDisplay = document.getElementById('word-display');
        const hintElement = document.getElementById('hint');
        const keyboardElement = document.getElementById('keyboard');
        const livesElement = document.getElementById('lives');
        const scoreElement = document.getElementById('score');
        const messageElement = document.getElementById('message');
        const wordRevealElement = document.getElementById('word-reveal');
        const hintCounterElement = document.getElementById('hint-counter');
        
        const themeCards = document.querySelectorAll('.theme-card');
        const difficultyButtons = document.querySelectorAll('.difficulty-btn');
        const canvas = document.getElementById('hangman-canvas');
        const ctx = canvas.getContext('2d');

        // Variables du jeu
        let currentTheme = '';
        let selectedWord = '';
        let selectedHint = '';
        let guessedLetters = [];
        let wrongLetters = [];
        let lives = 7;
        let maxLives = 7;
        let gameOver = false;
        let difficulty = 'easy';
        let letterHintsRemaining = 3;
        let hintTimeout;

        // Configuration des difficultés
        const difficultySettings = {
            easy: { lives: 9, maxWrongParts: 7, hints: 4 },
            medium: { lives: 7, maxWrongParts: 7, hints: 3 },
            hard: { lives: 5, maxWrongParts: 5, hints: 2 }
        };

        // Dessin du pendu
        function drawHangman() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#1a2a6c';
            ctx.lineWidth = 4;
            
            // Dessine la potence
            ctx.beginPath();
            ctx.moveTo(20, 260);
            ctx.lineTo(100, 260);
            ctx.moveTo(60, 260);
            ctx.lineTo(60, 20);
            ctx.lineTo(180, 20);
            ctx.lineTo(180, 60);
            ctx.stroke();
            
            // Dessine le bonhomme en fonction des erreurs
            const maxParts = difficultySettings[difficulty].maxWrongParts;
            const wrongCount = wrongLetters.length;
            
            if (wrongCount > 0) {
                // Tête
                ctx.beginPath();
                ctx.arc(180, 80, 20, 0, Math.PI * 2);
                ctx.stroke();
            }
            
            if (wrongCount > 1 && maxParts >= 2) {
                // Corps
                ctx.beginPath();
                ctx.moveTo(180, 100);
                ctx.lineTo(180, 180);
                ctx.stroke();
            }
            
            if (wrongCount > 2 && maxParts >= 3) {
                // Bras gauche
                ctx.beginPath();
                ctx.moveTo(180, 120);
                ctx.lineTo(150, 150);
                ctx.stroke();
            }
            
            if (wrongCount > 3 && maxParts >= 4) {
                // Bras droit
                ctx.beginPath();
                ctx.moveTo(180, 120);
                ctx.lineTo(210, 150);
                ctx.stroke();
            }
            
            if (wrongCount > 4 && maxParts >= 5) {
                // Jambe gauche
                ctx.beginPath();
                ctx.moveTo(180, 180);
                ctx.lineTo(150, 220);
                ctx.stroke();
            }
            
            if (wrongCount > 5 && maxParts >= 6) {
                // Jambe droite
                ctx.beginPath();
                ctx.moveTo(180, 180);
                ctx.lineTo(210, 220);
                ctx.stroke();
            }
            
            if (wrongCount > 6 && maxParts >= 7) {
                // Visage triste (partie perdue)
                ctx.beginPath();
                ctx.arc(175, 75, 2, 0, Math.PI * 2); // Œil gauche
                ctx.arc(185, 75, 2, 0, Math.PI * 2); // Œil droit
                ctx.stroke();
                
                ctx.beginPath();
                ctx.arc(180, 85, 5, 0, Math.PI); // Bouche triste
                ctx.stroke();
            }
        }

        // Initialise le jeu
        function initGame() {
            // Choisir un mot aléatoire dans le thème sélectionné
            const randomIndex = Math.floor(Math.random() * wordsData[currentTheme].length);
            selectedWord = wordsData[currentTheme][randomIndex].word;
            selectedHint = wordsData[currentTheme][randomIndex].hint;
            
            // Configurer la difficulté
            const settings = difficultySettings[difficulty];
            lives = settings.lives;
            maxLives = settings.lives;
            letterHintsRemaining = settings.hints;
            
            // Réinitialiser les variables
            guessedLetters = [];
            wrongLetters = [];
            gameOver = false;
            
            // Mettre à jour l'interface
            updateWordDisplay();
            hintElement.textContent = `Indice: ${selectedHint}`;
            livesElement.textContent = `Vies restantes: ${lives}`;
            updateHintButton();
            
            // Créer le clavier
            createKeyboard();
            
            // Redessiner le pendu
            drawHangman();
            
            // Réinitialiser le timeout d'indice automatique
            clearTimeout(hintTimeout);
            hintTimeout = setTimeout(provideAutomaticHint, 15000); // Indice automatique après 15 secondes
        }

        // Met à jour l'affichage du mot
        function updateWordDisplay() {
            wordDisplay.innerHTML = selectedWord
                .split('')
                .map(letter => (guessedLetters.includes(letter) ? letter : '_'))
                .join(' ');
            
            // Vérifie si le joueur a gagné
            checkWin();
        }

        // Crée le clavier
        function createKeyboard() {
            keyboardElement.innerHTML = '';
            const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
            
            letters.forEach(letter => {
                const button = document.createElement('button');
                button.classList.add('letter');
                button.textContent = letter;
                button.dataset.letter = letter;
                
                // Désactiver la lettre si elle a déjà été devinée
                if (guessedLetters.includes(letter)) {
                    button.disabled = true;
                    button.classList.add('used');
                }
                
                button.addEventListener('click', () => {
                    if (!gameOver) {
                        checkLetter(letter);
                        button.disabled = true;
                    }
                });
                
                keyboardElement.appendChild(button);
            });
        }

        // Vérifie si la lettre est dans le mot
        function checkLetter(letter) {
            if (selectedWord.includes(letter)) {
                // Bonne lettre
                guessedLetters.push(letter);
                updateWordDisplay();
            } else {
                // Mauvaise lettre
                wrongLetters.push(letter);
                lives--;
                livesElement.textContent = `Vies restantes: ${lives}`;
                drawHangman();
                
                // Vérifie si le joueur a perdu
                checkLose();
            }
        }

        // Vérifie si le joueur a gagné
        function checkWin() {
            const wordArray = selectedWord.split('');
            const isWin = wordArray.every(letter => guessedLetters.includes(letter));
            
            if (isWin) {
                gameOver = true;
                showResult(true);
            }
        }

        // Vérifie si le joueur a perdu
        function checkLose() {
            if (lives <= 0) {
                gameOver = true;
                showResult(false);
            }
        }

        // Affiche le résultat
        function showResult(isWin) {
            if (isWin) {
                scoreElement.textContent = "Gagné!";
                messageElement.textContent = "Félicitations! Vous avez trouvé le mot.";
            } else {
                scoreElement.textContent = "Perdu!";
                messageElement.textContent = "Dommage! Vous n'avez pas trouvé le mot.";
            }
            
            wordRevealElement.textContent = `Le mot était: ${selectedWord}`;
            showScreen(resultScreen);
        }

        // Affiche un écran spécifique
        function showScreen(screen) {
            welcomeScreen.classList.remove('active');
            themeScreen.classList.remove('active');
            gameScreen.classList.remove('active');
            resultScreen.classList.remove('active');
            
            screen.classList.add('active');
        }

        // Fournit un indice automatique après un certain temps
        function provideAutomaticHint() {
            if (gameOver) return;
            
            // Trouver les lettres non devinées
            const unrevealedLetters = selectedWord.split('').filter(letter => 
                !guessedLetters.includes(letter)
            );
            
            if (unrevealedLetters.length > 0) {
                // Choisir une lettre aléatoire non devinée
                const randomLetter = unrevealedLetters[Math.floor(Math.random() * unrevealedLetters.length)];
                
                // Ajouter la lettre aux lettres devinées
                guessedLetters.push(randomLetter);
                
                // Mettre à jour l'affichage
                updateWordDisplay();
                
                // Désactiver la lettre sur le clavier
                const keyboardButton = document.querySelector(`.letter[data-letter="${randomLetter}"]`);
                if (keyboardButton) {
                    keyboardButton.disabled = true;
                    keyboardButton.classList.add('used');
                }
                
                // Afficher un message d'indice
                hintCounterElement.textContent = `Indice automatique: la lettre "${randomLetter}" a été révélée!`;
                
                // Programmer le prochain indice automatique
                hintTimeout = setTimeout(provideAutomaticHint, 20000); // Indice suivant après 20 secondes
            }
        }

        // Met à jour le bouton d'indice de lettre
        function updateHintButton() {
            letterHintBtn.textContent = `Révéler une lettre (${letterHintsRemaining} restants)`;
            letterHintBtn.disabled = letterHintsRemaining <= 0;
        }

        // Révèle une lettre via le bouton d'indice
        function provideLetterHint() {
            if (letterHintsRemaining <= 0 || gameOver) return;
            
            // Trouver les lettres non devinées
            const unrevealedLetters = selectedWord.split('').filter(letter => 
                !guessedLetters.includes(letter)
            );
            
            if (unrevealedLetters.length > 0) {
                // Choisir une lettre aléatoire non devinée
                const randomLetter = unrevealedLetters[Math.floor(Math.random() * unrevealedLetters.length)];
                
                // Ajouter la lettre aux lettres devinées
                guessedLetters.push(randomLetter);
                
                // Mettre à jour l'affichage
                updateWordDisplay();
                
                // Désactiver la lettre sur le clavier
                const keyboardButton = document.querySelector(`.letter[data-letter="${randomLetter}"]`);
                if (keyboardButton) {
                    keyboardButton.disabled = true;
                    keyboardButton.classList.add('used');
                }
                
                // Décrémenter le compteur d'indices
                letterHintsRemaining--;
                updateHintButton();
                
                // Afficher un message
                hintCounterElement.textContent = `La lettre "${randomLetter}" a été révélée!`;
            }
        }

        // Événements
        startBtn.addEventListener('click', () => showScreen(themeScreen));
        backBtn.addEventListener('click', () => showScreen(welcomeScreen));
        quitGameBtn.addEventListener('click', () => {
            clearTimeout(hintTimeout);
            showScreen(themeScreen);
        });
        
        playAgainBtn.addEventListener('click', () => {
            initGame();
            showScreen(gameScreen);
        });
        
        themeSelectBtn.addEventListener('click', () => {
            clearTimeout(hintTimeout);
            showScreen(themeScreen);
        });
        
        hintBtn.addEventListener('click', () => {
            alert(`Indice: ${selectedHint}`);
        });
        
        letterHintBtn.addEventListener('click', provideLetterHint);
        
        themeCards.forEach(card => {
            card.addEventListener('click', () => {
                currentTheme = card.dataset.theme;
                themeTitle.textContent = `Jeu du Pendu - ${card.querySelector('h3').textContent}`;
                initGame();
                showScreen(gameScreen);
            });
        });
        
        // Gestion de la difficulté
        difficultyButtons.forEach(button => {
            button.addEventListener('click', () => {
                difficultyButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                difficulty = button.dataset.difficulty;
            });
        });

        // Initialisation
        drawHangman();
   