// --- Navigation Logic ---
        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        }

        // --- Tabs Logic ---
        function switchTab(tabId) {
            // Hide all content
            ['soins', 'stying', 'color'].forEach(id => {
                document.getElementById('content-' + id).classList.add('hidden');
                document.getElementById('tab-' + id).classList.remove('tab-active', 'text-black');
                document.getElementById('tab-' + id).classList.add('text-gray-400');
            });

            // Show selected
            document.getElementById('content-' + tabId).classList.remove('hidden');
            document.getElementById('content-' + tabId).classList.add('fade-in-up'); 
            
            // Active Style
            const activeTab = document.getElementById('tab-' + tabId);
            activeTab.classList.add('tab-active', 'text-black');
            activeTab.classList.remove('text-gray-400');
        }

        function toggleDetails(detailId) {
            const el = document.getElementById(detailId);
            el.classList.toggle('hidden');
        }

        // --- Quiz Logic ---
        let quizState = { texture: null, condition: null };

        function nextStep(currentStep, value) {
            if (currentStep === 1) {
                quizState.texture = value;
                document.getElementById('step-1').classList.add('hidden');
                document.getElementById('step-2').classList.remove('hidden');
                document.getElementById('step-2').classList.add('fade-in-up');
            } else if (currentStep === 2) {
                quizState.condition = value;
                calculateResult();
            }
        }

        function calculateResult() {
            document.getElementById('step-2').classList.add('hidden');
            const resDiv = document.getElementById('step-result');
            const resTitle = document.getElementById('result-text');
            const resDesc = document.getElementById('result-desc');
            const select = document.getElementById('modal-service-select');

            let recommendation = "";
            let description = "";

            if (quizState.condition === 'sec') {
                recommendation = "Le Grand Soin Hydratation";
                description = "Vos cheveux ont soif ! Notre bain de vapeur à l'ozone combiné à l'aloé vera va repulper vos boucles.";
                select.value = "Grand Soin Hydratation";
            } else if (quizState.condition === 'cassant') {
                recommendation = "Protocole Réparation (Protéiné)";
                description = "Urgence reconstruction. La kératine pure va stopper la casse et fortifier vos longueurs.";
                select.value = "Protocole Réparation";
            } else {
                if(quizState.texture === 'crepus' || quizState.texture === 'boucles') {
                    recommendation = "Silk Press Signature";
                    description = "Vos cheveux sont sains. C'est le moment idéal pour changer de look avec un lissage soyeux temporaire.";
                    select.value = "Silk Press Signature";
                } else {
                    recommendation = "Détox Cuir Chevelu & Soin";
                    description = "Pour maintenir cette belle santé, un nettoyage profond du cuir chevelu est essentiel.";
                    select.value = "Silk Press Signature";
                }
            }

            resTitle.innerText = recommendation;
            resDesc.innerText = description;
            
            resDiv.classList.remove('hidden');
            resDiv.classList.add('fade-in-up');
        }

        function resetQuiz() {
            quizState = { texture: null, condition: null };
            document.getElementById('step-result').classList.add('hidden');
            document.getElementById('step-2').classList.add('hidden');
            document.getElementById('step-1').classList.remove('hidden');
            document.getElementById('step-1').classList.add('fade-in-up');
        }

        // --- Booking Modal Logic ---
        function openBooking() {
            const modal = document.getElementById('booking-modal');
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.add('open');
            }, 10);
        }

        function closeBooking() {
            const modal = document.getElementById('booking-modal');
            modal.classList.remove('open');
            setTimeout(() => {
                modal.classList.add('hidden');
                document.getElementById('booking-success').classList.add('hidden');
            }, 300);
        }

        function submitBooking() {
            const btn = document.querySelector('form button');
            const originalText = btn.innerText;
            btn.innerText = "Traitement...";
            setTimeout(() => {
                document.getElementById('booking-success').classList.remove('hidden');
                btn.innerText = originalText;
            }, 1000);
        }

        // --- EXPORT STUDIO LOGIC ---
        let currentExportMode = 'single';
        let activeSplitTab = 'html';

        function showCodeStudio() {
            const modal = document.getElementById('code-modal');
            modal.classList.remove('hidden');
            setTimeout(() => modal.classList.add('open'), 10);
            
            // Generate Code Content
            generateCodeContent();
        }

        function closeCodeStudio() {
            const modal = document.getElementById('code-modal');
            modal.classList.remove('open');
            setTimeout(() => modal.classList.add('hidden'), 300);
        }

        function setExportMode(mode) {
            currentExportMode = mode;
            
            // Update UI Buttons
            const btnSingle = document.getElementById('mode-single');
            const btnSplit = document.getElementById('mode-split');
            
            if(mode === 'single') {
                btnSingle.className = "px-4 py-2 rounded text-sm font-medium transition-all bg-gray-700 text-white shadow";
                btnSplit.className = "px-4 py-2 rounded text-sm font-medium transition-all text-gray-400 hover:text-white";
                
                document.getElementById('view-single').classList.remove('hidden');
                document.getElementById('view-split').classList.add('hidden');
                document.getElementById('info-single').classList.remove('hidden');
                document.getElementById('info-split').classList.add('hidden');
            } else {
                btnSingle.className = "px-4 py-2 rounded text-sm font-medium transition-all text-gray-400 hover:text-white";
                btnSplit.className = "px-4 py-2 rounded text-sm font-medium transition-all bg-gray-700 text-white shadow";
                
                document.getElementById('view-single').classList.add('hidden');
                document.getElementById('view-split').classList.remove('hidden');
                document.getElementById('info-single').classList.add('hidden');
                document.getElementById('info-split').classList.remove('hidden');
            }
        }

        function showSplitTab(type) {
            activeSplitTab = type;
            
            // Reset Tabs
            ['html', 'css', 'js'].forEach(t => {
                const btn = document.getElementById('tab-file-' + t);
                const content = document.getElementById('content-' + t);
                
                if(t === type) {
                    btn.classList.remove('text-gray-400', 'hover:bg-[#2a2a2a]', 'border-transparent');
                    btn.classList.add('text-white', 'bg-[#1e1e1e]', 'border-red-500');
                    content.classList.remove('hidden');
                } else {
                    btn.classList.add('text-gray-400', 'hover:bg-[#2a2a2a]', 'border-transparent');
                    btn.classList.remove('text-white', 'bg-[#1e1e1e]', 'border-red-500');
                    content.classList.add('hidden');
                }
            });
        }

        function generateCodeContent() {
            // Get the current HTML
            const fullHtml = document.documentElement.outerHTML;
            
            // 1. Single File
            document.getElementById('code-full').textContent = fullHtml;

            // 2. Split Files extraction
            const cssContent = document.getElementById('custom-css').innerHTML;
            const jsContent = document.getElementById('main-script').innerHTML;
            
            // Clean HTML: Remove custom CSS and Main JS for the "clean" index.html
            let cleanHtml = fullHtml;
            // Replacement for visual display
            cleanHtml = cleanHtml.replace(cssContent, '\n        /* Voir style.css */\n    ');
            cleanHtml = cleanHtml.replace(jsContent, '\n        // Voir script.js\n    ');
            
            // Add link tags for the split version display
            const headEnd = cleanHtml.indexOf('</head>');
            const linkTag = '\n    <link rel="stylesheet" href="style.css">';
            cleanHtml = cleanHtml.slice(0, headEnd) + linkTag + cleanHtml.slice(headEnd);
            
            const bodyEnd = cleanHtml.indexOf('</body>');
            const scriptTag = '\n    <script src="script.js"><\/script>';
            cleanHtml = cleanHtml.slice(0, bodyEnd) + scriptTag + cleanHtml.slice(bodyEnd);

            document.querySelector('#content-html pre').textContent = cleanHtml;
            document.querySelector('#content-css pre').textContent = cssContent.trim();
            document.querySelector('#content-js pre').textContent = jsContent.trim();
        }

        function copyCurrentCode() {
            let textToCopy = "";
            
            if(currentExportMode === 'single') {
                textToCopy = document.getElementById('code-full').textContent;
            } else {
                if(activeSplitTab === 'html') textToCopy = document.querySelector('#content-html pre').textContent;
                if(activeSplitTab === 'css') textToCopy = document.querySelector('#content-css pre').textContent;
                if(activeSplitTab === 'js') textToCopy = document.querySelector('#content-js pre').textContent;
            }
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const fb = document.getElementById('copy-feedback');
                fb.classList.remove('opacity-0');
                setTimeout(() => fb.classList.add('opacity-0'), 2000);
            });
        }

        // --- Google Maps ---
        async function initMap() {
            const { Map } = await google.maps.importLibrary("maps");
            const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary("marker");

            const salonLocation = { lat: 48.8738, lng: 2.3089 }; 

            const map = new Map(document.getElementById("map"), {
                center: salonLocation,
                zoom: 15,
                mapId: 'SALON_MAP_ID',
                disableDefaultUI: true,
                gestureHandling: 'cooperative',
                styles: [
                    { "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }] },
                    { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
                    { "elementType": "labels.text.fill", "stylers": [{ "color": "#616161" }] },
                    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#f5f5f5" }] },
                    { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#ffffff" }] },
                    { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#e9e9e9" }] }
                ]
            });

            const glyph = document.createElement("span");
            glyph.className = "material-symbols-outlined";
            glyph.textContent = "content_cut";
            glyph.style.color = "white";
            glyph.style.fontSize = "16px";

            const pin = new PinElement({
                glyph: glyph,
                background: "#000000",
                borderColor: "#000000",
                scale: 1.2
            });

            new AdvancedMarkerElement({
                map,
                position: salonLocation,
                content: pin.element,
                title: "Elegance Afro Paris"
            });
        }

        initMap();