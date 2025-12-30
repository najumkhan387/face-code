 const products = [
            {
                id: 1,
                name: "Wireless Bluetooth Headphones",
                price: 89.99,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Electronics",
                description: "High-quality wireless headphones with noise cancellation."
            },
            {
                id: 2,
                name: "Smart Watch Series 5",
                price: 249.99,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Electronics",
                description: "Advanced smartwatch with health monitoring features.",
                sale: true
            },
            {
                id: 3,
                name: "Casual T-Shirt",
                price: 24.99,
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Fashion",
                description: "Comfortable cotton t-shirt available in multiple colors."
            },
            {
                id: 4,
                name: "Running Shoes",
                price: 79.99,
                image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Sports & Fitness",
                description: "Lightweight running shoes with excellent cushioning."
            },
            {
                id: 5,
                name: "Coffee Maker",
                price: 129.99,
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Home & Living",
                description: "Programmable coffee maker with thermal carafe."
            },
            {
                id: 6,
                name: "Laptop Backpack",
                price: 49.99,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Electronics",
                description: "Durable backpack with laptop compartment and USB port."
            },
            {
                id: 7,
                name: "Yoga Mat",
                price: 34.99,
                image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Sports & Fitness",
                description: "Non-slip yoga mat with carrying strap.",
                sale: true
            },
            {
                id: 8,
                name: "Desk Lamp",
                price: 42.99,
                image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                category: "Home & Living",
                description: "Adjustable LED desk lamp with touch controls."
            }
        ];

        // Cart data
        let cart = [];
        let currentUser = null;

        // DOM Elements
        const productList = document.getElementById('productList');
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.getElementById('cartCount');
        const cartSubtotal = document.getElementById('cartSubtotal');
        const cartTotal = document.getElementById('cartTotal');
        const emptyCartMessage = document.getElementById('emptyCartMessage');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const loginMessage = document.getElementById('loginMessage');
        const registerMessage = document.getElementById('registerMessage');
        const logoutBtn = document.getElementById('logoutBtn');
        const userDropdown = document.getElementById('userDropdown');
        const cartToggle = document.getElementById('cartToggle');
        const checkoutBtn = document.getElementById('checkoutBtn');

        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCartDisplay();
            }
            
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                updateUserDisplay();
            }
            
            setupEventListeners();
        });
        function renderProducts() {
            productList.innerHTML = '';
            
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'col-md-6 col-lg-3';
                
                productCard.innerHTML = `
                    <div class="card product-card h-100">
                        ${product.sale ? '<span class="badge badge-sale">SALE</span>' : ''}
                        <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text text-muted small">${product.description}</p>
                            <div class="mt-auto">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <span class="product-price">$${product.price.toFixed(2)}</span>
                                    <span class="badge bg-light text-dark">${product.category}</span>
                                </div>
                                <button class="btn btn-primary w-100 add-to-cart" data-id="${product.id}">
                                    <i class="fas fa-cart-plus me-2"></i>Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                
                productList.appendChild(productCard);
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Add to cart buttons
            productList.addEventListener('click', function(e) {
                if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
                    const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
                    const productId = parseInt(button.getAttribute('data-id'));
                    addToCart(productId);
                }
            });
            
            // Login form submission
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                // Simple validation
                if (!email || !password) {
                    showMessage(loginMessage, 'Please fill in all fields', 'danger');
                    return;
                }
                
                // In a real app, you would send this to a server
                // For demo, we'll just simulate a successful login
                currentUser = {
                    email: email,
                    name: email.split('@')[0],
                    joined: new Date().toLocaleDateString()
                };
                
                // Save to localStorage
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                // Update UI
                updateUserDisplay();
                showMessage(loginMessage, 'Login successful!', 'success');
                
                // Close modal after 1.5 seconds
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
                    modal.hide();
                    loginForm.reset();
                }, 1500);
            });
            
            // Register form submission
            registerForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const firstName = document.getElementById('firstName').value;
                const lastName = document.getElementById('lastName').value;
                const email = document.getElementById('registerEmail').value;
                const password = document.getElementById('registerPassword').value;
                const confirmPassword = document.getElementById('confirmPassword').value;
                
                // Validation
                if (!firstName || !lastName || !email || !password || !confirmPassword) {
                    showMessage(registerMessage, 'Please fill in all fields', 'danger');
                    return;
                }
                
                if (password !== confirmPassword) {
                    showMessage(registerMessage, 'Passwords do not match', 'danger');
                    return;
                }
                
                // In a real app, you would send this to a server
                // For demo, we'll just simulate a successful registration
                currentUser = {
                    email: email,
                    name: `${firstName} ${lastName}`,
                    joined: new Date().toLocaleDateString()
                };
                
                // Save to localStorage
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                // Update UI
                updateUserDisplay();
                showMessage(registerMessage, 'Registration successful! You are now logged in.', 'success');
                
                // Close modal after 1.5 seconds
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
                    modal.hide();
                    registerForm.reset();
                }, 1500);
            });
            
            // Logout button
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                currentUser = null;
                localStorage.removeItem('currentUser');
                updateUserDisplay();
                
                // Update dropdown text
                userDropdown.innerHTML = '<i class="fas fa-user me-1"></i> Account';
            });
            
            // Cart toggle
            cartToggle.addEventListener('click', function() {
                const offcanvas = new bootstrap.Offcanvas(document.getElementById('cartOffcanvas'));
                offcanvas.show();
            });
            
            // Checkout button
            checkoutBtn.addEventListener('click', function() {
                if (cart.length === 0) {
                    alert('Your cart is empty. Add some items before checkout.');
                    return;
                }
                
                if (!currentUser) {
                    alert('Please login to proceed to checkout.');
                    const authModal = new bootstrap.Modal(document.getElementById('authModal'));
                    authModal.show();
                    return;
                }
                
                alert(`Thank you for your order, ${currentUser.name}! Your total is $${calculateTotal().toFixed(2)}. This is a demo, so no actual purchase was made.`);
                
                // Clear cart after checkout
                cart = [];
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                
                // Close cart offcanvas
                const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
                offcanvas.hide();
            });
        }

        // Add product to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            // Check if product already in cart
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }
            
            // Save to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update cart display
            updateCartDisplay();
            
            // Show notification
            showCartNotification(product.name);
        }

        // Update cart display
        function updateCartDisplay() {
            // Update cart count
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Update cart items in offcanvas
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="text-center text-muted py-5" id="emptyCartMessage">
                        <i class="fas fa-shopping-cart fa-3x mb-3"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                emptyCartMessage.style.display = 'block';
            } else {
                emptyCartMessage.style.display = 'none';
                
                let cartHTML = '';
                cart.forEach(item => {
                    cartHTML += `
                        <div class="cart-item">
                            <div class="d-flex">
                                <div class="flex-shrink-0">
                                    <img src="${item.image}" class="cart-item-img" alt="${item.name}">
                                </div>
                                <div class="flex-grow-1 ms-3">
                                    <h6 class="mb-1">${item.name}</h6>
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <span class="text-muted">$${item.price.toFixed(2)} x ${item.quantity}</span>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <button class="btn btn-sm btn-outline-secondary me-2 update-quantity" data-id="${item.id}" data-change="-1">
                                                <i class="fas fa-minus"></i>
                                            </button>
                                            <span class="mx-1">${item.quantity}</span>
                                            <button class="btn btn-sm btn-outline-secondary ms-2 update-quantity" data-id="${item.id}" data-change="1">
                                                <i class="fas fa-plus"></i>
                                            </button>
                                            <button class="btn btn-sm btn-outline-danger ms-3 remove-item" data-id="${item.id}">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="text-end mt-1">
                                        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                });
                
                cartItems.innerHTML = cartHTML;
                
                // Add event listeners for cart controls
                document.querySelectorAll('.update-quantity').forEach(button => {
                    button.addEventListener('click', function() {
                        const productId = parseInt(this.getAttribute('data-id'));
                        const change = parseInt(this.getAttribute('data-change'));
                        updateCartQuantity(productId, change);
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const productId = parseInt(this.getAttribute('data-id'));
                        removeFromCart(productId);
                    });
                });
            }
            
            // Update cart totals
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shipping = subtotal > 0 ? 5.99 : 0;
            const total = subtotal + shipping;
            
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            cartTotal.textContent = `$${total.toFixed(2)}`;
            
            // Update shipping display
            document.getElementById('cartShipping').textContent = subtotal > 0 ? '$5.99' : '$0.00';
        }

        // Update cart quantity
        function updateCartQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (!item) return;
            
            item.quantity += change;
            
            // Remove item if quantity is 0 or less
            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== productId);
            }
            
            // Save to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update display
            updateCartDisplay();
        }

        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            
            // Save to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update display
            updateCartDisplay();
        }

        // Calculate cart total
        function calculateTotal() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shipping = subtotal > 0 ? 5.99 : 0;
            return subtotal + shipping;
        }

        // Show cart notification
        function showCartNotification(productName) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'alert alert-success position-fixed';
            notification.style.cssText = 'top: 20px; right: 20px; z-index: 1050; min-width: 300px;';
            notification.innerHTML = `
                <div class="d-flex">
                    <div class="me-3">
                        <i class="fas fa-check-circle fa-2x"></i>
                    </div>
                    <div>
                        <h6 class="mb-1">Added to cart!</h6>
                        <p class="mb-0">${productName} has been added to your shopping cart.</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(notification);
        
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        function updateUserDisplay() {
            if (currentUser) {
                userDropdown.innerHTML = `<i class="fas fa-user me-1"></i> ${currentUser.name}`;
                
                logoutBtn.style.display = 'block';
            } else {
                userDropdown.innerHTML = '<i class="fas fa-user me-1"></i> Account';
                
                logoutBtn.style.display = 'none';
            }
        }

        function showMessage(element, message, type) {
            element.innerHTML = `
                <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                    ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `;
            
            setTimeout(() => {
                element.innerHTML = '';
            }, 5000);
        }
function toggleSection(button) {
            // Get the parent section
            const section = button.parentElement;
            
            // Check if this section is already active
            const isActive = section.classList.contains('active');
            
            // Close all sections first
            document.querySelectorAll('.mega-section-2').forEach(sec => {
                sec.classList.remove('active');
            });
            
            // If the clicked section wasn't active, activate it
            if (!isActive) {
                section.classList.add('active');
            }
        }
        
        // Function to scroll products horizontally
        function scrollProducts(button, direction) {
            // Find the closest product cards scroll container
            const scrollContainer = button.closest('.mega-section-2').querySelector('.product-cards-scroll');
            
            // Calculate scroll amount (220px per product card + 15px gap)
            const scrollAmount = 235;
            
            // Scroll in the specified direction
            scrollContainer.scrollBy({
                left: direction * scrollAmount,
                behavior: 'smooth'
            });
        }
        
        // Close mega menu when clicking outside
        document.addEventListener('click', function(event) {
            const megaMenu = document.querySelector('.mega-menu-3');
            const navItem = document.querySelector('.nav-item');
            
            // Check if click is outside the mega menu and nav item
            if (!megaMenu.contains(event.target) && !navItem.contains(event.target)) {
                // Close all sections
                document.querySelectorAll('.mega-section-2').forEach(sec => {
                    sec.classList.remove('active');
                });
            }
        });
        
        // Make first section active by default for demo purposes
        document.addEventListener('DOMContentLoaded', function() {
            document.querySelector('.mega-section-2').classList.add('active');
        });