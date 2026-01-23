 // Country list (100 countries)
        const countries = [
            "United Kingdom", "United States", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
            "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
            "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada",
            "Cape Verde", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia",
            "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador",
            "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia",
            "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras",
            "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica",
            "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon",
            "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives"
        ];

        // Measurement units
        const units = ["kg", "lbs", "cm", "km", "inches"];

        // Initialize the calculator with one row
        document.addEventListener('DOMContentLoaded', function() {
            initializeCalculator();
            updateTotals();
            
            // Add event listeners for dynamic updates
            document.getElementById('insurancePercentage').addEventListener('input', updateTotals);
            document.getElementById('packageUnitPrice').addEventListener('input', updateTotals);
            document.getElementById('packageCount').addEventListener('input', updateTotals);
            document.getElementById('packageType').addEventListener('change', updatePackageType);
            // New inputs
            const packageFeeSelect = document.getElementById('packageFeeSelect');
            if (packageFeeSelect) packageFeeSelect.addEventListener('change', updateTotals);
            document.getElementById('bubbleWrapFee').addEventListener('input', updateTotals);
            document.getElementById('vacuumBagsFee').addEventListener('input', updateTotals);
            document.getElementById('vatAmount').addEventListener('input', updateTotals);
            document.getElementById('vatAmount').addEventListener('input', updateTotals);
            document.getElementById('vatDescription').addEventListener('input', updateTotals);
            
            // Add item button
            document.getElementById('addItemBtn').addEventListener('click', addNewItem);
            
            // Reset button
            document.getElementById('resetBtn').addEventListener('click', resetCalculator);
            
            // Export button
            document.getElementById('exportBtn').addEventListener('click', exportQuote);
        });

        // Initialize calculator with first item
        function initializeCalculator() {
            addNewItem();
        }

        // Add new item row to the table
        function addNewItem() {
            const tbody = document.getElementById('shipmentItems');
            const rowCount = tbody.children.length + 1;
            const itemId = Date.now(); // Unique ID for each row
            
            const row = document.createElement('tr');
            row.id = `item-${itemId}`;
            
            row.innerHTML = `
                <td>
                    <input type="text" class="form-control item-description" value="Item ${rowCount}" placeholder="Item description">
                </td>
                <td>
                    <select class="form-control item-country">
                        ${countries.map(country => `<option value="${country}">${country}</option>`).join('')}
                    </select>
                </td>
                <td>
                    <div class="unit-container">
                        <input type="number" class="form-control item-quantity" value="1" min="0.01" step="0.01">
                        <select class="form-control item-unit">
                            ${units.map(unit => `<option value="${unit}">${unit}</option>`).join('')}
                        </select>
                    </div>
                </td>
                <td>
                    <input type="number" class="form-control item-unit-price" value="1000" min="0" step="50">
                </td>
                <td>
                    <input type="number" class="form-control item-count" value="1" min="1" step="1">
                </td>
                <td>
                    <input type="text" class="form-control item-total" value="₦1,000.00" readonly>
                </td>
                <td>
                    <button class="btn-remove remove-item" ${rowCount === 1 ? 'disabled' : ''}>
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
            
            // Add event listeners to the new row
            const inputs = row.querySelectorAll('input, select');
            inputs.forEach(input => {
                input.addEventListener('input', function() {
                    calculateItemTotal(itemId);
                    updateTotals();
                });
            });
            
            // Add event listener to remove button
            row.querySelector('.remove-item').addEventListener('click', function() {
                if (tbody.children.length > 1) {
                    row.remove();
                    updateTotals();
                }
            });
            
            // Update totals
            calculateItemTotal(itemId);
            updateTotals();
        }

        // Calculate total value for a specific item
        function calculateItemTotal(itemId) {
            const row = document.getElementById(`item-${itemId}`);
            if (!row) return;
            
            const quantity = parseFloat(row.querySelector('.item-quantity').value) || 0;
            const unitPrice = parseFloat(row.querySelector('.item-unit-price').value) || 0;
            const count = parseInt(row.querySelector('.item-count').value) || 0;
            
            const totalValue = quantity * unitPrice * count;
            
            // Format the number as Nigerian Naira
            row.querySelector('.item-total').value = formatNaira(totalValue);
        }

        // Update all totals (subtotal, insurance, packaging, VAT, grand total)
        function updateTotals() {
            // Calculate subtotal from all items
            let subtotal = 0;
            const itemRows = document.querySelectorAll('#shipmentItems tr');
            
            itemRows.forEach(row => {
                const totalInput = row.querySelector('.item-total');
                if (totalInput) {
                    // Extract numeric value from formatted Naira string
                    const totalValue = parseFloat(totalInput.value.replace(/[₦,]/g, '')) || 0;
                    subtotal += totalValue;
                }
            });
            
            // Calculate insurance fee (percentage of subtotal)
            const insurancePercentage = parseFloat(document.getElementById('insurancePercentage').value) || 0;
            const insuranceFee = (subtotal * insurancePercentage) / 100;
            
            // Calculate packaging fee
            const packageUnitPrice = parseFloat(document.getElementById('packageUnitPrice').value) || 0;
            const packageCount = parseInt(document.getElementById('packageCount').value) || 0;
            const packageFeeSelectEl = document.getElementById('packageFeeSelect');
            let totalPackageFee = 0;
            if (packageFeeSelectEl && packageFeeSelectEl.value && packageFeeSelectEl.value !== '0' && packageFeeSelectEl.value !== 'custom') {
                totalPackageFee = parseFloat(packageFeeSelectEl.value) * packageCount;
            } else {
                totalPackageFee = packageUnitPrice * packageCount;
            }

            // Bubble wrap and vacuum fees
            const bubbleFee = parseFloat(document.getElementById('bubbleWrapFee').value) || 0;
            const vacuumFee = parseFloat(document.getElementById('vacuumBagsFee').value) || 0;

            // Fuel surcharge = 10% of subtotal + insurance
            const subtotalWithInsurance = subtotal + insuranceFee;
            const fuelSurcharge = subtotalWithInsurance * 0.10;

            // Total before VAT
            const totalBeforeVAT = subtotalWithInsurance + totalPackageFee + fuelSurcharge + bubbleFee + vacuumFee;

            // VAT is 7.5% of totalBeforeVAT
            const vatAmount = totalBeforeVAT * 0.075;

            // Calculate grand total
            const grandTotal = totalBeforeVAT + vatAmount;
            
            // Update UI with calculated values
            document.getElementById('subtotalValue').textContent = formatNaira(subtotal);
            document.getElementById('insuranceTotal').textContent = formatNaira(insuranceFee);
            document.getElementById('insuranceFee').value = formatNaira(insuranceFee);
            document.getElementById('packagingTotal').textContent = formatNaira(totalPackageFee);
            document.getElementById('totalPackageFee').value = formatNaira(totalPackageFee);
            document.getElementById('fuelSurchargeTotal').textContent = formatNaira(fuelSurcharge);
            document.getElementById('bubbleTotal').textContent = formatNaira(bubbleFee);
            document.getElementById('vacuumTotal').textContent = formatNaira(vacuumFee);
            document.getElementById('vatAmount').value = Math.round(vatAmount * 100) / 100;
            document.getElementById('vatTotal').textContent = formatNaira(vatAmount);
            document.getElementById('grandTotal').textContent = formatNaira(grandTotal);
        }

        // Update package type and adjust pricing
        function updatePackageType() {
            const packageType = document.getElementById('packageType').value;
            let unitPrice = 1500; // Default
            
            switch(packageType) {
                case 'standard':
                    unitPrice = 1500;
                    break;
                case 'fragile':
                    unitPrice = 3500;
                    break;
                case 'waterproof':
                    unitPrice = 2500;
                    break;
                case 'custom':
                    unitPrice = 5000;
                    break;
            }
            
            document.getElementById('packageUnitPrice').value = unitPrice;
            updateTotals();
        }

        // Reset calculator to initial state
        function resetCalculator() {
            if (confirm("Are you sure you want to reset the calculator? All data will be lost.")) {
                // Clear all items except the first one
                const tbody = document.getElementById('shipmentItems');
                while (tbody.firstChild) {
                    tbody.removeChild(tbody.firstChild);
                }
                
                // Reset additional fees
                document.getElementById('insurancePercentage').value = 2.5;
                document.getElementById('packageType').value = 'standard';
                document.getElementById('packageUnitPrice').value = 1500;
                document.getElementById('packageCount').value = 1;
                document.getElementById('vatAmount').value = 0;
                document.getElementById('vatDescription').value = 'Standard VAT';
                
                // Reinitialize with one item
                initializeCalculator();
                updateTotals();
            }
        }

        // Export quote as text (could be extended to PDF/Excel)
        function exportQuote() {
            let quoteText = "KORRECT LOGISTICS - SHIPMENT QUOTE\n";
            quoteText += "===================================\n\n";
            
            // Add items
            quoteText += "ITEMS:\n";
            const itemRows = document.querySelectorAll('#shipmentItems tr');
            itemRows.forEach((row, index) => {
                const description = row.querySelector('.item-description').value;
                const country = row.querySelector('.item-country').value;
                const quantity = row.querySelector('.item-quantity').value;
                const unit = row.querySelector('.item-unit').value;
                const unitPrice = row.querySelector('.item-unit-price').value;
                const count = row.querySelector('.item-count').value;
                const total = row.querySelector('.item-total').value;
                
                quoteText += `${index + 1}. ${description} - ${country}\n`;
                quoteText += `   Quantity: ${quantity} ${unit} | Unit Price: ₦${unitPrice} | Count: ${count} | Total: ${total}\n`;
            });
            
            // Add fees
            quoteText += "\nADDITIONAL FEES:\n";
            quoteText += `Insurance: ${document.getElementById('insuranceTotal').textContent} (${document.getElementById('insurancePercentage').value}%)\n`;
            quoteText += `Packaging: ${document.getElementById('packagingTotal').textContent}\n`;
            quoteText += `Fuel Surcharge: ${document.getElementById('fuelSurchargeTotal').textContent}\n`;
            quoteText += `Bubble Wrap Fee: ${document.getElementById('bubbleTotal').textContent}\n`;
            quoteText += `Vacuum Bags Fee: ${document.getElementById('vacuumTotal').textContent}\n`;
            quoteText += `VAT: ${document.getElementById('vatTotal').textContent} (${document.getElementById('vatDescription').value})\n`;
            
            // Add totals
            quoteText += "\nTOTALS:\n";
            quoteText += `Subtotal: ${document.getElementById('subtotalValue').textContent}\n`;
            quoteText += `Grand Total: ${document.getElementById('grandTotal').textContent}\n`;
            
            // Create and download text file
            const blob = new Blob([quoteText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Korrect-Logistics-Quote-${new Date().toISOString().slice(0,10)}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            alert("Quote exported successfully!");
        }

        // Format number as Nigerian Naira
        function formatNaira(amount) {
            return '₦' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
        }
