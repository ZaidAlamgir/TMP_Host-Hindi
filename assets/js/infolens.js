/**
 * TMP InfoLens - Pinterest-Style Interactive SVG Infographics Engine (Hindi Edition)
 * द हिंदी पोस्ट - विज़ुअल जर्नलिज्म एवं इन्फोग्राफिक्स इंजन
 */
(function() {
    // --- SAMPLE HIGH-PRECISION SVG INFOGRAPHICS DATASET (HINDI) ---
    let INFOLENS_DATA = [
        {
            id: "brics-vs-g7-gdp-2026",
            title: "ब्रिक्स+ विस्तार बनाम जी7: वैश्विक जीडीपी (PPP) में हिस्सेदारी 2026",
            category: "geopolitics",
            categoryLabel: "भू-राजनीति",
            date: "5 नवंबर, 2026",
            aspectRatio: "tall",
            description: "नए सदस्य देशों के ऐतिहासिक प्रवेश के बाद, विस्तारित ब्रिक्स+ समूह अब क्रय शक्ति समानता (PPP) द्वारा मापी गई वैश्विक जीडीपी के 37.8% हिस्से पर नियंत्रण रखता है, जो जी7 के 29.4% हिस्से से काफी अधिक है।",
            takeaways: [
                "ब्रिक्स+ वैश्विक आर्थिक उत्पादन (PPP) के 37.8% का प्रतिनिधित्व करता है।",
                "जी7 का आर्थिक भार 2000 में 44% से घटकर 2026 में 29.4% रह गया है।",
                "ऊर्जा निर्यात प्रभुत्व: ब्रिक्स+ वैश्विक कच्चे तेल उत्पादन के 43% को नियंत्रित करता है।"
            ],
            tags: ["brics", "g7", "geopolitics", "economy", "trade"],
            likes: 248,
            views: 4820,
            svgUrl: "/assets/infolens/svg/brics-vs-g7-gdp-2026.svg"
        },
        {
            id: "maritime-chokepoints-oil-transit",
            title: "वैश्विक समुद्री चोकपॉइंट्स: दैनिक तेल पारगमन मात्रा",
            category: "economy",
            categoryLabel: "अर्थव्यवस्था एवं व्यापार",
            date: "4 नवंबर, 2026",
            aspectRatio: "medium",
            description: "विश्व के कुल समुद्री कच्चे तेल और पेट्रोलियम पारगमन का 61% से अधिक हिस्सा 5 प्रमुख जलमार्गों से होकर गुजरता है। होर्मुज या बाब अल-मंडेब जलडमरूमध्य में व्यवधान अंतरराष्ट्रीय ऊर्जा कीमतों में तत्काल उछाल पैदा करता है।",
            takeaways: [
                "होर्मुज जलडमरूमध्य: 21.0 मिलियन बैरल/दिन (वैश्विक पेट्रोलियम खपत का 21%)।",
                "मलक्का जलडमरूमध्य: 16.8 मिलियन बैरल/दिन जो एशिया को खाड़ी देशों से जोड़ता है।",
                "बाब अल-मंडेब एवं स्वेज नहर: क्रमशः 7.2M और 6.6M बैरल/दिन।"
            ],
            tags: ["oil", "transit", "hormuz", "suez", "shipping", "energy"],
            likes: 194,
            views: 3410,
            svgUrl: "/assets/infolens/svg/maritime-chokepoints-oil-transit.svg"
        },
        {
            id: "jf17-block3-avionics-matrix",
            title: "JF-17 थंडर ब्लॉक III: उन्नत एवियोनिक्स और मिसाइल प्रणाली",
            category: "defense",
            categoryLabel: "रक्षा एवं सुरक्षा",
            date: "4 नवंबर, 2026",
            aspectRatio: "tall",
            description: "4.5+ पीढ़ी के जेएफ-17 ब्लॉक III लड़ाकू विमान का तकनीकी संरचनात्मक विश्लेषण, जिसमें KLJ-7A एक्टिव इलेक्ट्रॉनिकली स्कैन्ड एरे (AESA) रडार और लंबी दूरी की बियॉन्ड-विज़ुअल-रेंज मिसाइल एकीकरण शामिल है।",
            takeaways: [
                "KLJ-7A AESA रडार: 15 लक्ष्यों को एक साथ ट्रैक करने के साथ 170 किमी की पहचान सीमा।",
                "PL-15 / फा'अज़ मिसाइल एकीकरण 145+ किमी की प्रभावी मारक क्षमता के साथ।",
                "वाइड-एंगल होलोग्राफिक HUD एवं हेलमेट माउंटेड डिस्प्ले (HMD) लक्ष्यीकरण प्रणाली।"
            ],
            tags: ["jf17", "defense", "missile", "pakistan", "airforce", "radar"],
            likes: 312,
            views: 5240,
            svgUrl: "/assets/infolens/svg/jf17-block3-avionics-matrix.svg"
        },
        {
            id: "renewable-energy-capacity-expansion",
            title: "वैश्विक हरित ऊर्जा संक्रमण: सौर एवं पवन ऊर्जा विस्तार (2020-2026)",
            category: "climate",
            categoryLabel: "जलवायु एवं ऊर्जा",
            date: "3 नवंबर, 2026",
            aspectRatio: "medium",
            description: "सौर फोटोवोल्टिक और पवन ऊर्जा क्षमता की वार्षिक वृद्धि 2020 में 260 GW से बढ़कर 2026 में 585 GW के अभूतपूर्व स्तर पर पहुंच गई है, जिसका मुख्य कारण मॉड्यूल लागत में भारी गिरावट और राष्ट्रीय ऊर्जा सुरक्षा नीतियां हैं।",
            takeaways: [
                "2026 में वैश्विक स्तर पर 585 गीगावाट नई हरित ऊर्जा क्षमता जोड़ी गई।",
                "सौर पीवी की हिस्सेदारी 74% रही, जिसका मुख्य कारण $0.10/वाट से कम मॉड्यूल दर है।",
                "एशिया वैश्विक स्तर पर 62% नए संयंत्रों के साथ अग्रणी स्थान पर है।"
            ],
            tags: ["solar", "wind", "climate", "energy", "renewables", "green"],
            likes: 178,
            views: 2980,
            svgUrl: "/assets/infolens/svg/renewable-energy-capacity-expansion.svg"
        },
        {
            id: "semiconductor-ai-foundry-share",
            title: "एआई चिप आपूर्ति श्रृंखला: उन्नत नोड फाउंड्री वितरण (<5nm)",
            category: "technology",
            categoryLabel: "प्रौद्योगिकी एवं AI",
            date: "3 नवंबर, 2026",
            aspectRatio: "tall",
            description: "उच्च-प्रदर्शन कंप्यूटिंग (HPC) और आर्टिफिशियल इंटेलिजेंस त्वरक चिप्स का विनिर्माण अत्यधिक भौगोलिक रूप से केंद्रित है, जो ताइवान जलडमरूमध्य में महत्वपूर्ण भू-राजनीतिक निर्भरता पैदा करता है।",
            takeaways: [
                "ताइवान (TSMC) सभी 5nm से छोटे AI प्रोसेसरों के 64% का निर्माण करता है।",
                "दक्षिण कोरिया (सैमसंग) 18% वैश्विक उन्नत वेफर उत्पादन को नियंत्रित करता है।",
                "चिप्स एक्ट के तहत नए फैब्स चालू होने के बाद अमेरिकी घरेलू विनिर्माण 12% तक बढ़ रहा है।"
            ],
            tags: ["semiconductors", "ai", "chips", "tsmc", "foundry", "technology"],
            likes: 220,
            views: 4120,
            svgUrl: "/assets/infolens/svg/semiconductor-ai-foundry-share.svg"
        },
        {
            id: "electoral-voter-deletion-form7",
            title: "प्रमुख निर्वाचन क्षेत्रों में फॉर्म 7 मतदाता सूची विलोपन ऑडिट",
            category: "human-rights",
            categoryLabel: "मानवाधिकार",
            date: "2 नवंबर, 2026",
            aspectRatio: "medium",
            description: "विशिष्ट शहरी और ग्रामीण निर्वाचन क्षेत्रों में फॉर्म 7 के तहत प्रस्तुत आपत्ति आवेदनों का खोजी विश्लेषण, जिसमें स्वीकृत बनाम खारिज की गई अपीलों की गहन जांच की गई।",
            takeaways: [
                "लक्षित जिलों में 84,000 से अधिक फॉर्म 7 आपत्तियां दर्ज की गईं।",
                "सत्यापित अपीलों में से 91.4% पंजीकृत मतदाता अपने वैध पते पर ही निवास करते पाए गए।",
                "नागरिक समाज की सक्रिय निगरानी ने 72% मामलों में अनुचित नाम विलोपन को रोका।"
            ],
            tags: ["elections", "voting", "voter-rights", "delhi", "human-rights"],
            likes: 284,
            views: 4560,
            svgUrl: "/assets/infolens/svg/electoral-voter-deletion-form7.svg"
        }
    ];

    // In-memory cache for fetched SVG text to enable 60fps pinch-to-zoom
    const svgTextCache = new Map();

    function loadSvgIntoModal(item, modalMediaPane) {
        if (!modalMediaPane || !item) return;

        if (item.svgContent) {
            modalMediaPane.innerHTML = item.svgContent;
            return;
        }

        if (svgTextCache.has(item.id)) {
            modalMediaPane.innerHTML = svgTextCache.get(item.id);
            return;
        }

        const svgUrl = item.svgUrl || `/assets/infolens/svg/${item.id}.svg`;
        modalMediaPane.innerHTML = `
            <div class="infolens-svg-loading">
                <i class="fas fa-circle-notch fa-spin"></i>
            </div>
        `;

        fetch(svgUrl)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.text();
            })
            .then(svgText => {
                svgTextCache.set(item.id, svgText);
                if (currentActivePin && currentActivePin.id === item.id) {
                    modalMediaPane.innerHTML = svgText;
                }
            })
            .catch(err => {
                console.warn('Failed to load full SVG markup, falling back to image preview:', err);
                if (currentActivePin && currentActivePin.id === item.id) {
                    modalMediaPane.innerHTML = `<img src="${svgUrl}" alt="${item.title}" style="width:100%;height:auto;display:block;border-radius:12px;">`;
                }
            });
    }

    // State
    let currentCategory = 'all';
    let searchQuery = '';
    let currentActivePin = null;

    // Body scroll locking with scrollbar width compensation (prevents desktop shift)
    function lockBodyScroll() {
        const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollBarWidth > 0) {
            document.body.style.paddingRight = `${scrollBarWidth}px`;
        }
        document.body.style.overflow = 'hidden';
    }

    function unlockBodyScroll() {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    }

    // --- ADVANCED PINCH-TO-ZOOM & PAN/DRAG ENGINE ---
    let zoomScale = 1.0;
    let panX = 0;
    let panY = 0;

    function resetPinchZoom() {
        zoomScale = 1.0;
        panX = 0;
        panY = 0;
        const stage = document.getElementById('infolens-modal-svg');
        const mediaPane = document.getElementById('infolens-modal-media-pane');
        if (stage) {
            stage.style.transition = 'none';
            stage.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        }
        if (mediaPane) {
            mediaPane.style.cursor = 'default';
        }
    }

    function setupPinchZoom() {
        const mediaPane = document.getElementById('infolens-modal-media-pane');
        const stage = document.getElementById('infolens-modal-svg');
        if (!mediaPane || !stage || mediaPane._pinchZoomAttached) return;
        mediaPane._pinchZoomAttached = true;

        // Gesture state
        let isPinching = false;
        let isDragging = false;
        let startDist = 0;
        let startScale = 1.0;
        let startMidX = 0;
        let startMidY = 0;
        let startPanX = 0;
        let startPanY = 0;
        let lastTouchX = 0;
        let lastTouchY = 0;
        let lastTapTimestamp = 0;

        // Desktop mouse drag state
        let isMouseDown = false;
        let mouseStartX = 0;
        let mouseStartY = 0;
        let mouseStartPanX = 0;
        let mouseStartPanY = 0;

        function clamp(val, min, max) {
            return Math.max(min, Math.min(max, val));
        }

        function getDistance(t1, t2) {
            return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        }

        function getMidpoint(t1, t2) {
            return {
                x: (t1.clientX + t2.clientX) / 2,
                y: (t1.clientY + t2.clientY) / 2
            };
        }

        function getPanBounds() {
            const paneRect = mediaPane.getBoundingClientRect();
            const svg = stage.querySelector('svg');
            const baseW = svg ? (svg.clientWidth || paneRect.width) : paneRect.width;
            const baseH = svg ? (svg.clientHeight || paneRect.height) : paneRect.height;
            
            const scaledW = baseW * zoomScale;
            const scaledH = baseH * zoomScale;

            // Allow panning so user can examine any corner or edge with comfortable margin
            const maxX = Math.max(0, (scaledW - paneRect.width) / 2 + 80);
            const maxY = Math.max(0, (scaledH - paneRect.height) / 2 + 80);
            return { maxX, maxY };
        }

        function applyTransform(withAnimation = false) {
            const { maxX, maxY } = getPanBounds();
            if (zoomScale <= 1.05) {
                panX = 0;
                panY = 0;
                mediaPane.style.cursor = 'default';
            } else {
                panX = clamp(panX, -maxX, maxX);
                panY = clamp(panY, -maxY, maxY);
                mediaPane.style.cursor = isDragging || isMouseDown ? 'grabbing' : 'grab';
            }

            if (withAnimation) {
                stage.style.transition = 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)';
            } else {
                stage.style.transition = 'none';
            }

            stage.style.transform = `translate3d(${panX}px, ${panY}px, 0px) scale(${zoomScale})`;
        }

        // --- Touch Gestures ---
        mediaPane.addEventListener('touchstart', (e) => {
            stage.style.transition = 'none';
            if (e.touches.length === 2) {
                isPinching = true;
                isDragging = false;
                startDist = getDistance(e.touches[0], e.touches[1]);
                startScale = zoomScale;
                const mid = getMidpoint(e.touches[0], e.touches[1]);
                startMidX = mid.x;
                startMidY = mid.y;
                startPanX = panX;
                startPanY = panY;
            } else if (e.touches.length === 1) {
                isPinching = false;
                const touch = e.touches[0];
                lastTouchX = touch.clientX;
                lastTouchY = touch.clientY;

                if (zoomScale > 1.05) {
                    isDragging = true;
                    startPanX = panX;
                    startPanY = panY;
                } else {
                    isDragging = false;
                }

                // Double-tap zoom toggle (1.0x <-> 2.2x)
                const now = Date.now();
                if (now - lastTapTimestamp < 320) {
                    e.preventDefault();
                    if (zoomScale > 1.2) {
                        zoomScale = 1.0;
                        panX = 0;
                        panY = 0;
                    } else {
                        zoomScale = 2.2;
                        const paneRect = mediaPane.getBoundingClientRect();
                        const offsetX = touch.clientX - (paneRect.left + paneRect.width / 2);
                        const offsetY = touch.clientY - (paneRect.top + paneRect.height / 2);
                        panX = -offsetX * 0.8;
                        panY = -offsetY * 0.8;
                    }
                    applyTransform(true);
                }
                lastTapTimestamp = now;
            }
        }, { passive: false });

        mediaPane.addEventListener('touchmove', (e) => {
            if (isPinching && e.touches.length === 2) {
                // Two-finger pinch AND pan simultaneously
                e.preventDefault();
                const dist = getDistance(e.touches[0], e.touches[1]);
                const mid = getMidpoint(e.touches[0], e.touches[1]);

                if (startDist > 0) {
                    const factor = dist / startDist;
                    zoomScale = clamp(startScale * factor, 1.0, 4.0);
                    // Translate image with the midpoint movement of the two fingers
                    panX = startPanX + (mid.x - startMidX);
                    panY = startPanY + (mid.y - startMidY);
                    applyTransform(false);
                }
            } else if (isDragging && e.touches.length === 1 && zoomScale > 1.05) {
                // One-finger slide/pan when zoomed in
                e.preventDefault();
                const touch = e.touches[0];
                const deltaX = touch.clientX - lastTouchX;
                const deltaY = touch.clientY - lastTouchY;
                lastTouchX = touch.clientX;
                lastTouchY = touch.clientY;

                panX += deltaX;
                panY += deltaY;
                applyTransform(false);
            }
        }, { passive: false });

        mediaPane.addEventListener('touchend', (e) => {
            if (e.touches.length === 0) {
                isPinching = false;
                isDragging = false;
                if (zoomScale < 1.08) {
                    zoomScale = 1.0;
                    panX = 0;
                    panY = 0;
                }
                applyTransform(true);
            } else if (e.touches.length === 1) {
                isPinching = false;
                lastTouchX = e.touches[0].clientX;
                lastTouchY = e.touches[0].clientY;
                if (zoomScale > 1.05) {
                    isDragging = true;
                }
            }
        });

        // --- Desktop Mouse Drag / Pan ---
        mediaPane.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            if (zoomScale > 1.05) {
                isMouseDown = true;
                mouseStartX = e.clientX;
                mouseStartY = e.clientY;
                mouseStartPanX = panX;
                mouseStartPanY = panY;
                mediaPane.style.cursor = 'grabbing';
                e.preventDefault();
            }
        });

        window.addEventListener('mousemove', (e) => {
            if (isMouseDown && zoomScale > 1.05) {
                const deltaX = e.clientX - mouseStartX;
                const deltaY = e.clientY - mouseStartY;
                panX = mouseStartPanX + deltaX;
                panY = mouseStartPanY + deltaY;
                applyTransform(false);
            }
        });

        window.addEventListener('mouseup', () => {
            if (isMouseDown) {
                isMouseDown = false;
                if (zoomScale > 1.05) {
                    mediaPane.style.cursor = 'grab';
                }
                applyTransform(true);
            }
        });

        // Double click to toggle zoom on desktop
        mediaPane.addEventListener('dblclick', (e) => {
            e.preventDefault();
            if (zoomScale > 1.2) {
                zoomScale = 1.0;
                panX = 0;
                panY = 0;
            } else {
                zoomScale = 2.2;
                const paneRect = mediaPane.getBoundingClientRect();
                const offsetX = e.clientX - (paneRect.left + paneRect.width / 2);
                const offsetY = e.clientY - (paneRect.top + paneRect.height / 2);
                panX = -offsetX * 0.8;
                panY = -offsetY * 0.8;
            }
            applyTransform(true);
        });

        // Desktop mouse wheel zoom
        mediaPane.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.2 : -0.2;
            const newScale = clamp(zoomScale + delta, 1.0, 4.0);
            if (newScale !== zoomScale) {
                zoomScale = newScale;
                if (zoomScale <= 1.05) {
                    panX = 0;
                    panY = 0;
                }
                applyTransform(true);
            }
        }, { passive: false });
    }

    // --- DATE PARSER & DEDUPLICATION ENGINE ---
    function parseInfolensDate(dateStr) {
        if (!dateStr) return 0;
        const str = String(dateStr).trim();
        const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (isoMatch) {
            return new Date(parseInt(isoMatch[1], 10), parseInt(isoMatch[2], 10) - 1, parseInt(isoMatch[3], 10)).getTime();
        }
        const t = new Date(str).getTime();
        if (!isNaN(t)) return t;
        const yMatch = str.match(/\b(20\d{2})\b/);
        if (yMatch) return new Date(parseInt(yMatch[1], 10), 0, 1).getTime();
        return 0;
    }

    // Guarantees zero duplicate cards & orders by most recent publication date first
    function deduplicateInfolensItems(items) {
        if (!Array.isArray(items)) return [];
        const seenKeys = new Set();
        const deduplicated = [];

        // Sort descending by date (most recent first), with standalone priority over article SVGs for same-date items
        const sorted = [...items].sort((a, b) => {
            const timeA = parseInfolensDate(a.date);
            const timeB = parseInfolensDate(b.date);
            if (timeA !== timeB) return timeB - timeA;

            const aIsArt = String(a.id || '').startsWith('art-svg-');
            const bIsArt = String(b.id || '').startsWith('art-svg-');
            if (aIsArt && !bIsArt) return 1;
            if (!aIsArt && bIsArt) return -1;
            return 0;
        });

        for (const item of sorted) {
            if (!item || !item.id) continue;
            const coreId = String(item.id || '').replace(/^art-svg-/, '').toLowerCase().trim();
            const normTitle = String(item.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');

            const idKey = 'id:' + coreId;
            const titleKey = normTitle ? 'title:' + normTitle : null;

            if (seenKeys.has(idKey) || (titleKey && seenKeys.has(titleKey))) {
                continue;
            }

            seenKeys.add(idKey);
            if (titleKey) seenKeys.add(titleKey);
            deduplicated.push(item);
        }

        return deduplicated;
    }

    // --- RENDER MAIN PINTEREST MASONRY GRID ---
    function renderGrid() {
        const grid = document.getElementById('infolens-grid');
        if (!grid) return;

        // Filter and strictly sort items descending by date (latest first)
        const deduplicated = deduplicateInfolensItems(INFOLENS_DATA);
        deduplicated.sort((a, b) => parseInfolensDate(b.date) - parseInfolensDate(a.date));

        const filtered = deduplicated.filter(item => {
            const matchesCategory = (currentCategory === 'all') || (item.category === currentCategory);
            const textToSearch = (item.title + ' ' + (item.description || '') + ' ' + (item.tags || []).join(' ')).toLowerCase();
            const matchesSearch = !searchQuery || textToSearch.includes(searchQuery.toLowerCase().trim());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="infolens-empty-state">
                    <div class="infolens-empty-icon"><i class="fas fa-layer-group"></i></div>
                    <h3 style="font-weight: 700; margin-bottom: 6px;">कोई इन्फोग्राफिक नहीं मिला</h3>
                    <p style="font-size: 0.9rem;">कृपया कोई अन्य श्रेणी चुनें या खोज फ़िल्टर साफ़ करें।</p>
                </div>
            `;
            return;
        }

        // Clean Pinterest editorial card layout: No likes, No saved, No download buttons
        grid.innerHTML = filtered.map(item => {
            const svgUrl = item.svgUrl || `/assets/infolens/svg/${item.id}.svg`;
            const aspectClass = item.aspectRatio ? `aspect-${item.aspectRatio}` : 'aspect-medium';
            return `
            <div class="infolens-card" data-id="${item.id}">
                <div class="infolens-card-media ${aspectClass}">
                    <span class="infolens-card-pill-svg">SVG</span>
                    <div class="infolens-hover-overlay">
                        <span class="infolens-inspect-pill"><i class="fas fa-expand"></i> ग्राफ़िक देखें</span>
                    </div>
                    <img src="${svgUrl}" 
                         loading="lazy" 
                         decoding="async" 
                         alt="${item.title}" 
                         class="infolens-card-svg-preview">
                </div>
                <div class="infolens-card-body">
                    <div class="infolens-card-top-row">
                        <span class="infolens-card-category">${item.categoryLabel || item.category}</span>
                        <span class="infolens-card-date">${item.date || ''}</span>
                    </div>
                    <h3 class="infolens-card-title">${item.title}</h3>
                    <p class="infolens-card-desc">${item.description || ''}</p>
                    <div class="infolens-card-footer">
                        <div class="infolens-card-source">
                            <span>द हिंदी पोस्ट इन्फोलेंस</span>
                            <i class="fas fa-check-circle infolens-verified-check"></i>
                        </div>
                        <span class="infolens-card-arrow"><i class="fas fa-arrow-up-right-from-square"></i></span>
                    </div>
                </div>
            </div>
        `;
        }).join('');
    }

    // --- RENDER SUGGESTED INFOGRAPHICS GRID INSIDE MODAL (Pinterest Infinite Cycle) ---
    function renderSuggestedGrid(activeId) {
        const suggestedGrid = document.getElementById('infolens-modal-suggested-grid');
        if (!suggestedGrid) return;

        // Exclude current active graphic
        const otherItems = INFOLENS_DATA.filter(item => item.id !== activeId);
        if (otherItems.length === 0) {
            suggestedGrid.innerHTML = '<p class="text-xs text-slate-400 py-4 text-center">वर्तमान में कोई अन्य इन्फोग्राफिक उपलब्ध नहीं है।</p>';
            return;
        }

        // Sort items: same category first, then others (limit to top 6 for instant modal performance)
        const activeItem = INFOLENS_DATA.find(x => x.id === activeId);
        const sortedItems = [...otherItems].sort((a, b) => {
            if (activeItem && a.category === activeItem.category && b.category !== activeItem.category) return -1;
            if (activeItem && b.category === activeItem.category && a.category !== activeItem.category) return 1;
            return 0;
        });

        const topSuggestions = sortedItems.slice(0, 6);

        suggestedGrid.innerHTML = topSuggestions.map(item => {
            const svgUrl = item.svgUrl || `/assets/infolens/svg/${item.id}.svg`;
            const aspectClass = item.aspectRatio ? `aspect-${item.aspectRatio}` : 'aspect-medium';
            return `
            <div class="infolens-card infolens-suggested-card" data-id="${item.id}">
                <div class="infolens-card-media ${aspectClass}">
                    <span class="infolens-card-pill-svg">SVG</span>
                    <div class="infolens-hover-overlay">
                        <span class="infolens-inspect-pill"><i class="fas fa-expand"></i> ग्राफ़िक देखें</span>
                    </div>
                    <img src="${svgUrl}" 
                         loading="lazy" 
                         decoding="async" 
                         alt="${item.title}" 
                         class="infolens-card-svg-preview">
                </div>
                <div class="infolens-card-body">
                    <div class="infolens-card-top-row">
                        <span class="infolens-card-category">${item.categoryLabel || item.category}</span>
                        <span class="infolens-card-date">${item.date || ''}</span>
                    </div>
                    <h3 class="infolens-card-title">${item.title}</h3>
                    <p class="infolens-card-desc">${item.description || ''}</p>
                    <div class="infolens-card-footer">
                        <div class="infolens-card-source">
                            <span>द हिंदी पोस्ट इन्फोलेंस</span>
                            <i class="fas fa-check-circle infolens-verified-check"></i>
                        </div>
                        <span class="infolens-card-arrow"><i class="fas fa-arrow-up-right-from-square"></i></span>
                    </div>
                </div>
            </div>
        `;
        }).join('');
    }

    // --- PINTEREST-STYLE LIGHTBOX MODAL ---
    function openModal(id, fromHistory = false) {
        const item = INFOLENS_DATA.find(x => x.id === id);
        if (!item) return;

        currentActivePin = item;

        const modalBackdrop = document.getElementById('infolens-modal');
        const modalBox = document.getElementById('infolens-modal-box');
        const modalMediaPane = document.getElementById('infolens-modal-svg');
        const modalCategory = document.getElementById('infolens-modal-category');
        const modalDate = document.getElementById('infolens-modal-date');
        const modalTitle = document.getElementById('infolens-modal-title');
        const modalDesc = document.getElementById('infolens-modal-desc');
        const modalTakeaways = document.getElementById('infolens-modal-takeaways');
        const modalArticleLink = document.getElementById('infolens-modal-article-link');
        const modalExpandable = document.getElementById('infolens-modal-expandable');
        const readmoreBtnText = document.getElementById('infolens-readmore-text');
        const readmoreBtnIcon = document.getElementById('infolens-readmore-icon');

        if (!modalBackdrop) return;

        // 1. Populate visual & header
        if (modalMediaPane) {
            loadSvgIntoModal(item, modalMediaPane);
        }
        if (modalCategory) modalCategory.textContent = item.categoryLabel || item.category;
        if (modalDate) modalDate.textContent = item.date || '';
        if (modalTitle) modalTitle.textContent = item.title;
        if (modalDesc) modalDesc.textContent = item.description || 'द हिंदी पोस्ट द्वारा सत्यापित विज़ुअल जर्नलिज्म एवं इन्फोग्राफिक रिपोर्ट।';

        // 2. Populate takeaways
        if (modalTakeaways) {
            if (Array.isArray(item.takeaways) && item.takeaways.length > 0) {
                modalTakeaways.innerHTML = item.takeaways.map(t => `<li>${t}</li>`).join('');
                document.getElementById('infolens-modal-takeaways-box')?.classList.remove('hidden');
            } else {
                document.getElementById('infolens-modal-takeaways-box')?.classList.add('hidden');
            }
        }

        // 3. Connect Article CTA link (Optional - only shown when valid specific article URL is provided)
        if (modalArticleLink) {
            const articleUrl = (item.relatedArticleUrl || item.related_article_url || "").trim();
            const isBareDirectory = !articleUrl || articleUrl === "#" || articleUrl === "/news" || articleUrl === "/news/" || /^\/news\/[^\/]+\/?$/.test(articleUrl);
            if (articleUrl && !isBareDirectory) {
                modalArticleLink.href = articleUrl;
                modalArticleLink.style.display = "inline-flex";
            } else {
                modalArticleLink.style.display = "none";
            }
        }

        // 4. Reset "Read more" toggle to collapsed state on new open
        if (modalExpandable) modalExpandable.classList.remove('is-expanded');
        if (readmoreBtnText) readmoreBtnText.textContent = 'इस ग्राफ़िक के बारे में और पढ़ें';
        if (readmoreBtnIcon) readmoreBtnIcon.className = 'fas fa-chevron-down';
        const modalReadmoreBtn = document.getElementById('infolens-modal-readmore-btn');
        if (modalReadmoreBtn) modalReadmoreBtn.setAttribute('aria-expanded', 'false');

        // 5. Reset pinch zoom transform
        resetPinchZoom();

        // 6. Instant scroll reset to top
        if (modalBox) {
            modalBox.scrollTop = 0;
        }

        // 7. Show modal
        modalBackdrop.classList.add('is-open');
        lockBodyScroll();

        // 8. Populate Suggested Infographics below - deferred with requestAnimationFrame for 60fps modal entry
        requestAnimationFrame(() => {
            renderSuggestedGrid(item.id);
        });

        // 9. Attach pinch gestures if not already attached
        setupPinchZoom();

        // 10. Update URL hash and history state for back button navigation
        if (!fromHistory) {
            try {
                history.pushState({ infolensModalOpen: true, id: item.id }, '', `#${item.id}`);
            } catch(e) {}
        }
    }

    function closeModal(fromPopState = false) {
        const modalBackdrop = document.getElementById('infolens-modal');
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('is-open');
        unlockBodyScroll();
        currentActivePin = null;
        resetPinchZoom();

        if (!fromPopState) {
            if (window.location.hash) {
                try {
                    history.replaceState(null, null, window.location.pathname);
                } catch(e) {}
            }
        }
    }

    function shareCurrentPin(id) {
        const item = INFOLENS_DATA.find(x => x.id === id) || currentActivePin;
        if (!item) return;

        const shareUrl = `${window.location.origin}/infolens/#${item.id}`;
        if (navigator.share) {
            navigator.share({
                title: item.title,
                text: item.description,
                url: shareUrl
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(shareUrl).then(() => {
                alert('इन्फोग्राफिक लिंक कॉपी हो गया!');
            }).catch(() => {});
        }
    }

    // --- MAIN INITIALIZER ---
    function initInfolensPage() {
        const appContainer = document.getElementById('infolens-app');
        if (!appContainer || appContainer._infolensInitialized) return;
        appContainer._infolensInitialized = true;

        // Deduplicate dataset before initial render
        INFOLENS_DATA = deduplicateInfolensItems(INFOLENS_DATA);

        // 1. Initial Grid Render
        renderGrid();

        // 1b. Dynamic Sync with Consolidator JSON & D1 Edge Fallback
        let feedPage = 1;
        let isFetchingFeed = false;
        let feedReachedEnd = false;

        function fetchEdgeFeed(page) {
            if (isFetchingFeed || feedReachedEnd) return;
            isFetchingFeed = true;
            fetch(`/api/infolens/feed?lang=hi&page=${page}&limit=20`)
                .then(res => res.json())
                .then(data => {
                    isFetchingFeed = false;
                    if (data && Array.isArray(data.items) && data.items.length > 0) {
                        const beforeLen = INFOLENS_DATA.length;
                        INFOLENS_DATA = deduplicateInfolensItems(data.items.concat(INFOLENS_DATA));
                        if (INFOLENS_DATA.length !== beforeLen) {
                            renderGrid();
                            if (currentActivePin) {
                                renderSuggestedGrid(currentActivePin.id);
                            }
                        }
                        if (data.items.length < (data.limit || 20)) {
                            feedReachedEnd = true;
                        }
                    } else {
                        feedReachedEnd = true;
                    }
                })
                .catch(() => {
                    isFetchingFeed = false;
                });
        }

        fetch('/infolens.json')
            .then(res => {
                if (!res.ok) throw new Error('Status ' + res.status);
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    const cleanData = deduplicateInfolensItems(data);
                    const currentIds = INFOLENS_DATA.map(x => x.id).join(',');
                    const newIds = cleanData.map(x => x.id).join(',');
                    INFOLENS_DATA = cleanData;
                    if (currentIds !== newIds) {
                        renderGrid();
                    }
                    if (currentActivePin) {
                        const updatedPin = INFOLENS_DATA.find(x => x.id === currentActivePin.id);
                        if (updatedPin) {
                            currentActivePin = updatedPin;
                            const modalMediaPane = document.getElementById('infolens-modal-svg');
                            if (modalMediaPane) {
                                loadSvgIntoModal(updatedPin, modalMediaPane);
                            }
                        }
                        renderSuggestedGrid(currentActivePin.id);
                    }
                } else {
                    fetchEdgeFeed(1);
                }
            })
            .catch(() => {
                fetchEdgeFeed(1);
            });

        // Infinite Scroll Listener for D1 Archive Infographics
        window.addEventListener('scroll', () => {
            if (feedReachedEnd || isFetchingFeed) return;
            if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 900)) {
                feedPage++;
                fetchEdgeFeed(feedPage);
            }
        }, { passive: true });

        // 2. Setup Category Pills Interaction
        const catContainer = document.getElementById('infolens-categories');
        if (catContainer) {
            catContainer.addEventListener('click', (e) => {
                const btn = e.target.closest('.infolens-cat-btn');
                if (!btn) return;

                catContainer.querySelectorAll('.infolens-cat-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                currentCategory = btn.getAttribute('data-category') || 'all';
                renderGrid();
            });

            // Touch drag support for horizontal scroll
            let isDown = false;
            let startX, scrollLeft;
            catContainer.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - catContainer.offsetLeft;
                scrollLeft = catContainer.scrollLeft;
            });
            catContainer.addEventListener('mouseleave', () => { isDown = false; });
            catContainer.addEventListener('mouseup', () => { isDown = false; });
            catContainer.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - catContainer.offsetLeft;
                const walk = (x - startX) * 1.5;
                catContainer.scrollLeft = scrollLeft - walk;
            });
        }

        // 3. Setup Live Search Input with Debounce (avoids micro-stutters during typing)
        const searchInput = document.getElementById('infolens-search');
        const clearBtn = document.getElementById('infolens-search-clear');
        let searchTimer = null;
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value.trim();
                if (clearBtn) {
                    clearBtn.style.display = searchQuery.length > 0 ? 'flex' : 'none';
                }
                clearTimeout(searchTimer);
                searchTimer = setTimeout(() => {
                    renderGrid();
                }, 120);
            });
        }
        if (clearBtn && searchInput) {
            clearBtn.addEventListener('click', () => {
                searchInput.value = '';
                searchQuery = '';
                clearBtn.style.display = 'none';
                renderGrid();
                searchInput.focus();
            });
        }

        // 4. Delegate Main Grid Card Clicks (No Like, No Save, No Download)
        const grid = document.getElementById('infolens-grid');
        if (grid) {
            grid.addEventListener('click', (e) => {
                const card = e.target.closest('.infolens-card');
                if (card) {
                    const id = card.getAttribute('data-id');
                    if (id) openModal(id);
                }
            });
        }

        // 5. Setup Modal Event Handlers (Guarded Against Double Taps)
        let lastReadmoreToggleTime = 0;
        function toggleInfolensReadMore(e) {
            if (e) {
                if (typeof e.preventDefault === 'function') e.preventDefault();
                if (typeof e.stopPropagation === 'function') e.stopPropagation();
            }
            const now = Date.now();
            if (now - lastReadmoreToggleTime < 220) return;
            lastReadmoreToggleTime = now;

            const expandable = document.getElementById('infolens-modal-expandable');
            const btn = document.getElementById('infolens-modal-readmore-btn');
            const btnText = document.getElementById('infolens-readmore-text');
            const btnIcon = document.getElementById('infolens-readmore-icon');
            if (!expandable) return;

            const isExpanded = expandable.classList.toggle('is-expanded');
            if (btn) {
                btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
            }
            if (btnText) {
                btnText.textContent = isExpanded ? 'कम विवरण दिखाएं' : 'इस ग्राफ़िक के बारे में और पढ़ें';
            }
            if (btnIcon) {
                btnIcon.className = isExpanded ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
            }
        }
        window.toggleInfolensReadMore = toggleInfolensReadMore;

        const modal = document.getElementById('infolens-modal');
        const modalBox = document.getElementById('infolens-modal-box');
        if (modal && !modal._eventsBound) {
            modal._eventsBound = true;

            // Close on backdrop click or close button click
            modal.addEventListener('click', (e) => {
                if (e.target.id === 'infolens-modal' || e.target.closest('#infolens-modal-close')) {
                    closeModal();
                }
            });

            // "Read More" button toggle (Guarded against duplicate attachment)
            const readmoreBtn = document.getElementById('infolens-modal-readmore-btn');
            if (readmoreBtn && !readmoreBtn._readmoreBound) {
                readmoreBtn._readmoreBound = true;
                readmoreBtn.addEventListener('click', toggleInfolensReadMore);
            }

            // Share button inside modal
            const shareBtn = document.getElementById('infolens-modal-share-btn');
            if (shareBtn && !shareBtn._shareBound) {
                shareBtn._shareBound = true;
                shareBtn.addEventListener('click', () => {
                    if (currentActivePin) shareCurrentPin(currentActivePin.id);
                });
            }

            // Suggested Grid Card Clicks (Pinterest Infinite Cycle)
            if (modalBox && !modalBox._boxEventsBound) {
                modalBox._boxEventsBound = true;
                modalBox.addEventListener('click', (e) => {
                    if (e.target.closest('#infolens-modal-readmore-btn')) {
                        return;
                    }
                    const suggestedCard = e.target.closest('.infolens-suggested-card');
                    if (suggestedCard) {
                        e.stopPropagation();
                        const id = suggestedCard.getAttribute('data-id');
                        if (id) {
                            openModal(id);
                        }
                    }
                });
            }

            // Setup multi-touch pinch to zoom
            setupPinchZoom();
        }

        // 6. Keyboard navigation (ESC to close modal) & Browser/Android Back Button
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('infolens-modal')?.classList.contains('is-open')) {
                closeModal();
            }
        });

        window.addEventListener('popstate', (e) => {
            const modal = document.getElementById('infolens-modal');
            if (modal && modal.classList.contains('is-open')) {
                closeModal(true);
            } else if (window.location.hash) {
                const hashId = window.location.hash.replace('#', '');
                if (hashId) openModal(hashId, true);
            }
        });

        // 7. Check for direct hash navigation (e.g. /infolens/#brics-vs-g7-gdp-2026)
        if (window.location.hash) {
            const hashId = window.location.hash.replace('#', '');
            if (hashId) {
                setTimeout(() => openModal(hashId), 200);
            }
        }
    }

    // Export to window for Turbo & global execution
    window.initInfolensPage = initInfolensPage;
    window.INFOLENS_DATA = INFOLENS_DATA;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initInfolensPage);
    } else {
        initInfolensPage();
    }
    document.addEventListener('turbo:load', () => {
        const app = document.getElementById('infolens-app');
        if (app) {
            app._infolensInitialized = false;
            initInfolensPage();
        }
    });
})();
