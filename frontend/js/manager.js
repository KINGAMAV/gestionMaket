// ============================================
// MANAGER DASHBOARD MANAGEMENT
// ============================================

let managerProducts = [];
let managerMovements = [];

/**
 * Load manager dashboard
 */
function loadManagerDashboard() {
    loadManagerProducts();
    loadManagerMovements();
    setupManagerEventListeners();
}

/**
 * Setup manager-specific event listeners
 */
function setupManagerEventListeners() {
    // Stock management
    const addStockBtn = document.getElementById('addStockBtn');
    const cancelStockBtn = document.getElementById('cancelStockBtn');
    const stockForm = document.getElementById('stockForm');
    const addStockForm = document.getElementById('addStockForm');

    if (addStockBtn) {
        addStockBtn.addEventListener('click', () => {
            addStockForm.classList.remove('hidden');
            loadProductsForStock();
        });
    }

    if (cancelStockBtn) {
        cancelStockBtn.addEventListener('click', () => {
            addStockForm.classList.add('hidden');
            stockForm.reset();
        });
    }

    if (stockForm) {
        stockForm.addEventListener('submit', handleAddStock);
    }
}

/**
 * Load products for manager inventory
 */
async function loadManagerProducts() {
    const result = await apiCall('/products');

    if (result.ok && result.data) {
        managerProducts = Array.isArray(result.data) ? result.data : result.data.products || [];
        displayManagerInventory();
    }
}

/**
 * Display products in inventory table
 */
function displayManagerInventory() {
    const inventoryList = document.getElementById('inventoryList');
    
    if (managerProducts.length === 0) {
        inventoryList.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">Aucun produit disponible</td>
            </tr>
        `;
        return;
    }

    inventoryList.innerHTML = managerProducts.map(product => `
        <tr>
            <td>${product.name}</td>
            <td>
                <strong>${product.quantity}</strong>
            </td>
            <td>${product.price.toFixed(2)} €</td>
            <td>${product.description || '-'}</td>
        </tr>
    `).join('');
}

/**
 * Load products for stock form select
 */
async function loadProductsForStock() {
    const stockProductSelect = document.getElementById('stockProduct');
    
    if (managerProducts.length === 0) {
        const result = await apiCall('/products');
        if (result.ok && result.data) {
            managerProducts = Array.isArray(result.data) ? result.data : result.data.products || [];
        }
    }

    stockProductSelect.innerHTML = '<option value="">Sélectionnez un produit</option>';
    managerProducts.forEach(product => {
        const option = document.createElement('option');
        option.value = product._id;
        option.textContent = `${product.name} (Stock: ${product.quantity})`;
        stockProductSelect.appendChild(option);
    });
}

/**
 * Handle add stock
 */
async function handleAddStock(e) {
    e.preventDefault();

    const productId = document.getElementById('stockProduct').value;
    const quantity = parseInt(document.getElementById('stockQuantity').value);
    const type = document.getElementById('stockType').value;

    if (!productId || !quantity || quantity <= 0) {
        showNotification('Tous les champs sont requis et valides', 'error');
        return;
    }

    const result = await apiCall('/stock', 'POST', {
        productId: productId,
        quantity: quantity,
        type: type
    });

    if (result.ok) {
        showNotification('✅ Mouvement de stock enregistré');
        document.getElementById('addStockForm').classList.add('hidden');
        document.getElementById('stockForm').reset();
        loadManagerProducts();
        loadManagerMovements();
    } else {
        showNotification(result.data.message || 'Erreur lors de l\'enregistrement', 'error');
    }
}

/**
 * Load manager movements
 */
async function loadManagerMovements() {
    const result = await apiCall('/stock');

    if (result.ok && result.data) {
        managerMovements = Array.isArray(result.data) ? result.data : result.data.movements || [];
        displayManagerMovements();
    }
}

/**
 * Display movements in table
 */
function displayManagerMovements() {
    const movementsList = document.getElementById('movementsList');
    
    if (managerMovements.length === 0) {
        movementsList.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">Aucun mouvement enregistré</td>
            </tr>
        `;
        return;
    }

    movementsList.innerHTML = managerMovements.map(movement => `
        <tr>
            <td>${movement.product?.name || 'N/A'}</td>
            <td>
                <span style="padding: 4px 8px; border-radius: 4px; background: ${movement.type === 'IN' ? '#d4edda' : '#f8d7da'}; color: ${movement.type === 'IN' ? '#155724' : '#721c24'};">
                    ${movement.type === 'IN' ? 'Entrée ➕' : 'Sortie ➖'}
                </span>
            </td>
            <td>${movement.quantity}</td>
            <td>${new Date(movement.createdAt).toLocaleDateString('fr-FR')} ${new Date(movement.createdAt).toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'})}</td>
        </tr>
    `).join('');
}
