document.addEventListener('DOMContentLoaded', () => {
    console.log("Santhosh Trader Website Loaded");

    // Mega Menu Interaction
    const megaItems = document.querySelectorAll('.mega-item');
    const megaGroups = document.querySelectorAll('.mega-content-group');

    megaItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            // Remove active class from all items
            megaItems.forEach(i => i.classList.remove('active'));
            // Add active class to current item
            item.classList.add('active');

            // Hide all content groups
            megaGroups.forEach(group => group.classList.remove('active'));

            // Show target content group
            const targetId = item.getAttribute('data-target');
            const targetGroup = document.getElementById(targetId);
            if (targetGroup) {
                targetGroup.classList.add('active');
            }
        });
    });

    // ---------------------------------------------------------
    // GET QUOTE MODAL LOGIC
    // ---------------------------------------------------------
    const modal = document.getElementById('quote-modal');
    if (modal) {
        const modalClose = modal.querySelector('.modal-close-btn');
        const triggerBtns = document.querySelectorAll('.btn-quote-overlay, .btn-latest-price');

        triggerBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                // Find the parent product card
                const card = btn.closest('.detailed-product-card');
                if (!card) return;

                // Extract data from the card
                const productTitle = card.querySelector('.product-title');
                const minQtyElem = card.querySelector('.min-qty');
                const descElem = card.querySelector('.description-row');
                const imgElem = card.querySelector('.detailed-img-container img');

                const productName = productTitle ? productTitle.textContent.replace('Product Name :', '').trim() : 'N/A';
                const minQty = minQtyElem ? minQtyElem.textContent.replace('Min Quantity :', '').trim() : 'N/A';
                const description = descElem ? descElem.textContent.replace('Description   :', '').trim() : 'N/A';
                const imgSrc = imgElem ? imgElem.src : '';

                // Get specifications (list items)
                const specs = [];
                card.querySelectorAll('.specs-list li').forEach(li => {
                    specs.push(li.textContent);
                });

                // Populate Modal Elements
                document.getElementById('modal-product-name').textContent = productName;
                document.getElementById('modal-min-qty').textContent = minQty;
                document.getElementById('modal-description').textContent = description;
                document.getElementById('modal-product-image').src = imgSrc;

                const specsList = document.getElementById('modal-specs-list');
                specsList.innerHTML = '';
                specs.forEach(spec => {
                    const li = document.createElement('li');
                    li.textContent = spec;
                    specsList.appendChild(li);
                });

                // Show Modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        // Close logic for 'X' button
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // ---------------------------------------------------------
        // QUOTE FORM SUBMISSION (To Google Sheet)
        // ---------------------------------------------------------
        const quoteForm = modal.querySelector('.modal-inquiry-form');
        if (quoteForm) {
            quoteForm.addEventListener('submit', function (e) {
                e.preventDefault();

                const submitBtn = quoteForm.querySelector('.modal-submit-btn');
                const originalBtnText = submitBtn.textContent;

                // Get form data
                const productName = document.getElementById('modal-product-name').textContent;
                const mobile = document.getElementById('modal-mobile').value;
                const email = document.getElementById('modal-email').value;

                // Change button state
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';

                // Data to send
                const data = {
                    productName: productName,
                    mobile: mobile,
                    email: email
                };

                // IMPORTANT: Replace this URL with your actual Google Apps Script Web App URL
                const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwdu55U9qXmLfgFaDUNqY6NF2ZppbHYKcd24GDErQBEE4rJ4AfRFuvc_iJ9NhE1KFPY/exec';

                if (SCRIPT_URL === 'YOUR_APPS_SCRIPT_URL_HERE') {
                    console.warn('Google Apps Script URL not set. Data:', data);
                    alert('Form submitted! (Note: Integration will be live once you provide the Apps Script URL)');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                    quoteForm.reset();
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                    return;
                }

                fetch(SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    cache: 'no-cache',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                })
                    .then(() => {
                        alert('Thank you! Your requirement has been sent to Santhosh Trader.');
                        quoteForm.reset();
                        modal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    })
                    .catch(error => {
                        console.error('Error!', error.message);
                        alert('There was an error sending your requirement. Please try again.');
                    })
                    .finally(() => {
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                    });
            });
        }
    }

    // ---------------------------------------------------------
    // CONTACT MODAL LOGIC (Home Page)
    // ---------------------------------------------------------
    const contactModal = document.getElementById('contact-modal');
    if (contactModal) {
        console.log('Contact modal found');
        const contactModalClose = contactModal.querySelector('.modal-close-btn');

        // Target all btn-primary buttons on the page
        const allButtons = document.querySelectorAll('.btn-primary');
        console.log('Found buttons:', allButtons.length);

        allButtons.forEach((btn, index) => {
            const buttonText = btn.textContent.trim();
            console.log(`Button ${index}: "${buttonText}"`);

            btn.addEventListener('click', (e) => {
                // Check if we're NOT on the products page
                const isProductsPage = document.getElementById('quote-modal');

                // Only trigger for "Get Quote" or "Get Instant Quote" buttons
                const btnText = btn.textContent.trim().toLowerCase();
                const isQuoteButton = btnText.includes('quote');

                console.log('Button clicked:', btnText, 'isQuoteButton:', isQuoteButton, 'isProductsPage:', !!isProductsPage);

                if (!isProductsPage && isQuoteButton) {
                    e.preventDefault();
                    console.log('Opening contact modal');
                    contactModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        // Close logic for 'X' button
        if (contactModalClose) {
            contactModalClose.addEventListener('click', () => {
                contactModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        // Close on overlay click
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                contactModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // ---------------------------------------------------------
        // CONTACT FORM SUBMISSION (To Google Sheet)
        // ---------------------------------------------------------
        const mainContactForm = contactModal.querySelector('.contact-modal-form');
        if (mainContactForm) {
            mainContactForm.addEventListener('submit', function (e) {
                e.preventDefault();

                const submitBtn = mainContactForm.querySelector('.contact-modal-submit-btn');
                const originalBtnText = submitBtn.textContent;

                // Get form data
                const mobile = document.getElementById('contact-mobile').value;
                const email = document.getElementById('contact-email').value;

                // Change button state
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';

                // Data to send
                const data = {
                    productName: "Home Page Lead",
                    mobile: mobile,
                    email: email
                };

                const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwdu55U9qXmLfgFaDUNqY6NF2ZppbHYKcd24GDErQBEE4rJ4AfRFuvc_iJ9NhE1KFPY/exec';

                fetch(SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    cache: 'no-cache',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                })
                    .then(() => {
                        alert('Thank you! Your inquiry has been sent to Santhosh Trader.');
                        mainContactForm.reset();
                        contactModal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    })
                    .catch(error => {
                        console.error('Error!', error.message);
                        alert('There was an error sending your inquiry. Please try again.');
                    })
                    .finally(() => {
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                    });
            });
        }
    }

    // ---------------------------------------------------------
    // CONTACT PAGE FORM SUBMISSION (To Google Sheet)
    // ---------------------------------------------------------
    const contactPageForm = document.querySelector('.inquiry-form');
    if (contactPageForm) {
        contactPageForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactPageForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.textContent;

            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('mind').value;

            // Change button state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            // Data to send
            const data = {
                productName: `Contact Page Lead | From: ${name} | Message: ${message}`,
                mobile: phone,
                email: email
            };

            const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwdu55U9qXmLfgFaDUNqY6NF2ZppbHYKcd24GDErQBEE4rJ4AfRFuvc_iJ9NhE1KFPY/exec';

            fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                cache: 'no-cache',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
                .then(() => {
                    alert('Thank you! Your message has been sent to Santhosh Trader.');
                    contactPageForm.reset();
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    alert('There was an error sending your message. Please try again.');
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                });
        });
    }

    // ---------------------------------------------------------
    // NUMBER INCREMENT ANIMATION
    // ---------------------------------------------------------
    const animateNumbers = () => {
        const stats = document.querySelectorAll('.animate-num');
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const updateNumber = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease out cubic for a smoother finish
                const easeOutCubic = 1 - Math.pow(1 - progress, 3);
                const currentNumber = Math.floor(easeOutCubic * target);

                stat.innerText = currentNumber;

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.innerText = target;
                }
            };

            requestAnimationFrame(updateNumber);
        });
    };

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observerOptions = {
            threshold: 0.5 // Start animation when 50% of the section is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                    observer.unobserve(entry.target); // Run only once
                }
            });
        }, observerOptions);

        observer.observe(statsSection);
    }

    // ---------------------------------------------------------
    // FAQ ACCORDION LOGIC
    // ---------------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ---------------------------------------------------------
    // MOBILE MENU TOGGLE
    // ---------------------------------------------------------
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close menu when clicking on a nav link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // ---------------------------------------------------------
    // BACK TO TOP BUTTON
    // ---------------------------------------------------------
    const backToTopBtn = document.querySelector('.back-to-top');

    if (backToTopBtn) {
        const toggleBackToTop = () => {
            if (window.scrollY > 200) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        };

        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        toggleBackToTop();

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------------------------------------------------------
    // HASH ANCHOR SCROLL (fixed header offset)
    // ---------------------------------------------------------
    const scrollToHashTarget = (behavior = 'auto') => {
        const rawHash = window.location.hash;
        if (!rawHash || rawHash.length < 2) return;

        let targetId;
        try {
            targetId = decodeURIComponent(rawHash.slice(1));
        } catch {
            targetId = rawHash.slice(1);
        }

        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        const headerEl = document.querySelector('header');
        const headerOffset = headerEl ? headerEl.offsetHeight : 0;
        const extraOffset = 16;

        const top = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset - extraOffset;
        window.scrollTo({ top, behavior });
    };

    // On initial load, browsers may scroll to the hash before our fixed header is measured.
    if (window.location.hash) {
        requestAnimationFrame(() => {
            setTimeout(() => scrollToHashTarget('auto'), 0);
        });
    }

    window.addEventListener('hashchange', () => scrollToHashTarget('smooth'));
});
