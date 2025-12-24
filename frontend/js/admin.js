// ============================================
// ADMIN DASHBOARD MANAGEMENT
// ============================================

let adminUsers = [];
let adminProducts = [];
let adminStockMovements = [];

/**
 * Load admin dashboard
 */
function loadAdminDashboard() {
    loadUsersList();
    loadProductsList();
    loadStockMovements();
    loadStatistics();
    setupAdminEventListeners();
}

/**
 * Setup admin-specific event listeners
 */
function setupAdminEventListeners() {
    // User management
    const createUserBtn = document.getElementById('createUserBtn');
    const cancelUserBtn = document.getElementById('cancelUserBtn');
    const userForm = document.getElementById('userForm');
    const createUserForm = document.getElementById('createUserForm');

    if (createUserBtn) {
        createUserBtn.addEventListener('click', () => {
            createUserForm.classList.remove('hidden');
        });
    }

    if (cancelUserBtn) {
        cancelUserBtn.addEventListener('click', () => {
            createUserForm.classList.add('hidden');
            userForm.reset();
        });
    }

    if (userForm) {
        userForm.addEventListener('submit', handleCreateUser);
    }

    // Product management
    const createProductBtn = document.getElementById('createProductBtn');
    const cancelProductBtn = document.getElementById('cancelProductBtn');
    const productForm = document.getElementById('productForm');
    const createProductForm = document.getElementById('createProductForm');

    if (createProductBtn) {
        createProductBtn.addEventListener('click', () => {
            createProductForm.classList.remove('hidden');
        });
    }

    if (cancelProductBtn) {
        cancelProductBtn.addEventListener('click', () => {
            createProductForm.classList.add('hidden');
            productForm.reset();
        });
    }

    if (productForm) {
        productForm.addEventListener('submit', handleCreateProduct);
    }
}

/**
 * Load users list
 */
async function loadUsersList() {
    const result = await apiCall('/auth/users');

    if (result.ok && result.data) {
        adminUsers = Array.isArray(result.data) ? result.data : result.data.users || [];
        displayUsersList();
    }
}

/**
 * Display users in table
 */
function displayUsersList() {
    const usersList = document.getElementById('usersList');
    
    if (adminUsers.length === 0) {
        usersList.innerHTML = `
            <tr>
                <td colspan="3" class="empty-state">Aucun gérant créé</td>
            </tr>
        `;
        return;
    }

    usersList.innerHTML = adminUsers.map(user => `
        <tr>
            <td>${user.username}</td>
            <td>${new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteUser('${user._id}')">Supprimer</button>
            </td>
        </tr>
    `).join('');
}

/**
 * Handle create user
 */
async function handleCreateUser(e) {
    e.preventDefault();

    const username = document.getElementById('newUsername').value;
    const password = document.getElementById('newPassword').value;

    if (!username || !password) {
        showNotification('Tous les champs sont requis', 'error');
        return;
    }

    const result = await apiCall('/auth/register', 'POST', {
        username: username,
        password: password,
        role: 'employee' // Default role for manager
    });

    if (result.ok) {
        showNotification('✅ Gérant créé avec succès');
        document.getElementById('createUserForm').classList.add('hidden');
        document.getElementById('userForm').reset();
        loadUsersList();
    } else {
        showNotification(result.data.message || 'Erreur lors de la création', 'error');
    }
}

/**
 * Delete user
 */
async function deleteUser(userId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce gérant ?')) {
        return;
    }

    const result = await apiCall(`/auth/users/${userId}`, 'DELETE');

    if (result.ok) {
        showNotification('✅ Gérant supprimé');
        loadUsersList();
    } else {
        showNotification(result.data.message || 'Erreur lors de la suppression', 'error');
    }
}

/**
 * Load products list
 */
async function loadProductsList() {
    const result = await apiCall('/products');

    if (result.ok && result.data) {
        adminProducts = Array.isArray(result.data) ? result.data : result.data.products || [];
        displayProductsList();
    }
}

/**
 * Display products in table
 */
function displayProductsList() {
    const productsList = document.getElementById('productsList');
    
    if (adminProducts.length === 0) {
        productsList.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">Aucun produit créé</td>
            </tr>
        `;
        return;
    }

    productsList.innerHTML = adminProducts.map(product => `
        <tr>
            <td>${product.name}</td>
            <td>${product.price.toFixed(2)} €</td>
            <td>${product.quantity}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteProduct('${product._id}')">Supprimer</button>
            </td>
        </tr>
    `).join('');
}

/**
 * Handle create product
 */
async function handleCreateProduct(e) {
    e.preventDefault();

    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const description = document.getElementById('productDescription').value;

    if (!name || !price || !quantity) {
        showNotification('Les champs obligatoires sont requis', 'error');
        return;
    }

    const result = await apiCall('/products', 'POST', {
        name: name,
        price: price,
        quantity: quantity,
        description: description
    });

    if (result.ok) {
        showNotification('✅ Produit créé avec succès');
        document.getElementById('createProductForm').classList.add('hidden');
        document.getElementById('productForm').reset();
        loadProductsList();
    } else {
        showNotification(result.data.message || 'Erreur lors de la création', 'error');
    }
}

/**
 * Delete product
 */
async function deleteProduct(productId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
        return;
    }

    const result = await apiCall(`/products/${productId}`, 'DELETE');

    if (result.ok) {
        showNotification('✅ Produit supprimé');
        loadProductsList();
    } else {
        showNotification(result.data.message || 'Erreur lors de la suppression', 'error');
    }
}

/**
 * Load stock movements
 */
async function loadStockMovements() {
    const result = await apiCall('/stock');

    if (result.ok && result.data) {
        adminStockMovements = Array.isArray(result.data) ? result.data : result.data.movements || [];
        displayStockMovements();
    }
}

/**
 * Display stock movements
 */
function displayStockMovements() {
    const stockList = document.getElementById('stockList');
    
    if (adminStockMovements.length === 0) {
        stockList.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">Aucun mouvement de stock</td>
            </tr>
        `;
        return;
    }

    stockList.innerHTML = adminStockMovements.map(movement => `
        <tr>
            <td>${movement.product?.name || 'N/A'}</td>
            <td>${movement.type === 'IN' ? 'Entrée' : 'Sortie'}</td>
            <td>${movement.quantity}</td>
            <td>${new Date(movement.createdAt).toLocaleDateString('fr-FR')}</td>
        </tr>
    `).join('');
}

/**
 * Load statistics
 */
function loadStatistics() {
    document.getElementById('managerCount').textContent = adminUsers.length;
    document.getElementById('productCount').textContent = adminProducts.length;
    document.getElementById('stockMovementCount').textContent = adminStockMovements.length;
}
