 // Zone data with countries (expanded to 70 countries each)
        const zoneData = {
            zone1: {
                name: "Zone 1 - Americas",
                fixedPrices: [
                     44553, 57444, 69615, 81007, 92339, 104706, 116123, 128045, 
                     139702, 151000, 161401, 171316, 181654, 191872, 202210, 
                     212788, 222886, 233584, 244187, 257700, 267420, 277228, 287137, 297046, 
                     310490, 320904, 333938, 347382, 360586, 374270
                ],
                countries: [
                    "Angola", "Botswana", "Ghana", "Kenya”, “Lesotho”, “Madagascar", 
                    "Malawi", "Mauritius", "Mozambique", "Namibia", "South Africa", 
                    "Swaziland", "Uganda", "Tanzania", "Zambia", "Zimbabwe", "United Kingdom"
                   
                ]
            },
            zone2: {
                name: "Zone 2 - Africa",
                fixedPrices: [
                    62889, 79677, 96674, 114296, 131814, 150743, 168870, 
                    187398, 205629, 223340, 238746, 253651, 268754, 283910, 
                    299076, 314221, 329355, 344521, 360140, 378846, 392574, 
                    407555, 422771, 437685, 456291, 
                    471866, 489462, 508172, 526663, 545279
                ],
                countries: [
                    "United States", "Canada"
                ]
            },
            zone3: {
                name: "Zone 3 - Europe",
                fixedPrices: [
                    48499, 55903, 70710, 84787, 99385, 113462, 128532, 142072, 
                    156116, 169655, 183716, 197349, 210273, 223812, 237351, 250890, 
                    264430, 277447, 291508, 305031, 322626, 334181, 347587, 
                    361614, 374600, 392162, 406174, 422205, 439247, 456288, 473330
                ],
                countries: [
                    "United Kingdom", "Germany", "France", "Italy", "Spain",
                    "Netherlands", "Switzerland", "Sweden", "Poland", "Belgium",
                    "Norway", "Austria", "Ireland", "Denmark", "Finland",
                    "Portugal", "Czech Republic", "Greece", "Romania", "Hungary",
                    "Ukraine", "Slovakia", "Bulgaria", "Croatia", "Lithuania",
                    "Slovenia", "Latvia", "Estonia", "Cyprus", "Luxembourg",
                    "Malta", "Iceland", "Monaco", "Liechtenstein", "Andorra",
                    // Additional 35 countries to reach 70
                    "Serbia", "Bosnia and Herzegovina", "Albania", "North Macedonia", "Montenegro",
                    "Kosovo", "Moldova", "Belarus", "Russia", "Georgia",
                    "Armenia", "Azerbaijan", "Turkey", "Kazakhstan", "Uzbekistan",
                    "Turkmenistan", "Kyrgyzstan", "Tajikistan", "San Marino", "Vatican City",
                    "Faroe Islands", "Gibraltar", "Guernsey", "Isle of Man", "Jersey",
                    "Svalbard", "Jan Mayen", "Åland Islands", "Transnistria", "Abkhazia",
                    "South Ossetia", "Artsakh", "Northern Cyprus", "Kosovo", "Sealand",
                    "Principality of Hutt River", "Republic of Rose Island", "Principality of Seborga", "Sovereign Military Order of Malta", "Republic of Užupis"
                ]
            },
            zone4: {
                name: "Zone 4 - Asia & Oceania",
                fixedPrices: [
                    60562, 60804, 76950, 91669, 107151, 122429, 139256, 154672, 
                    170193, 186322, 202436, 217858, 234207, 250743, 264462, 280608, 
                    296233, 312170, 328212, 344655, 364232, 379749, 395761, 412187, 
                    428300, 447844, 464567, 483310, 503167, 522815, 542672
                ],
                countries: [
                    "China", "India", "Japan", "South Korea", "Australia",
                    "Indonesia", "Philippines", "Vietnam", "Thailand", "Malaysia",
                    "Singapore", "New Zealand", "Bangladesh", "Pakistan", "Sri Lanka",
                    "Nepal", "Cambodia", "Myanmar", "Taiwan", "Hong Kong",
                    "Brunei", "Mongolia", "Fiji", "Papua New Guinea", "Solomon Islands",
                    "Vanuatu", "Samoa", "Kiribati", "Tonga", "Micronesia",
                    "Palau", "Marshall Islands", "Tuvalu", "Nauru", "Bhutan",
                    // Additional 35 countries to reach 70
                    "Afghanistan", "Armenia", "Azerbaijan", "Bahrain", "Georgia",
                    "Iran", "Iraq", "Israel", "Jordan", "Kazakhstan",
                    "Kuwait", "Kyrgyzstan", "Laos", "Lebanon", "Maldives",
                    "Oman", "Qatar", "Saudi Arabia", "Syria", "Tajikistan",
                    "Timor-Leste", "Turkmenistan", "United Arab Emirates", "Uzbekistan", "Yemen",
                    "Cook Islands", "Niue", "Tokelau", "Wallis and Futuna", "French Polynesia",
                    "New Caledonia", "Norfolk Island", "Pitcairn Islands", "American Samoa", "Guam",
                    "Northern Mariana Islands", "Wake Island", "Midway Atoll", "Johnston Atoll", "Kingman Reef"
                ]
            }
        };
        
        // DOM Elements
        const zoneButtons = document.querySelectorAll('.zone-btn');
        const countrySelect = document.getElementById('destinationCountry');
        const weightSelect = document.getElementById('weight');
        const customWeightInput = document.getElementById('customWeight');
        const customPriceInput = document.getElementById('customPrice');
        const packagesInput = document.getElementById('packages');
        const bubbleWrapFeeInput = document.getElementById('bubbleWrapFee');
        const vacuumBagsFeeInput = document.getElementById('vacuumBagsFee');
        const fuelSurchargeInput = document.getElementById('fuelSurcharge');
        const packagingFeeInput = document.getElementById('packagingFeePerKg');
        const vatValueInput = document.getElementById('vatValue');
        const servedByInput = document.getElementById('servedBy');
        const exportBtn = document.getElementById('exportBtn');
        const logoBtn = document.getElementById('logoBtn');
        
        // Calculation display elements
        const shippingRateElement = document.getElementById('shippingRate');
        const shippingWeightElement = document.getElementById('shippingWeight');
        const shippingCostElement = document.getElementById('shippingCost');
        const insuranceValueElement = document.getElementById('insuranceValue');
        const insuranceCostElement = document.getElementById('insuranceCost');
        const fuelSurchargeBaseElement = document.getElementById('fuelSurchargeBase');
        const fuelSurchargeCostElement = document.getElementById('fuelSurchargeCost');
        const bubbleWrapCostElement = document.getElementById('bubbleWrapCost');
        const vacuumBagsCostElement = document.getElementById('vacuumBagsCost');
        const packagingRateElement = document.getElementById('packagingRate');
        const packagingWeightElement = document.getElementById('packagingWeight');
        const packagingCostElement = document.getElementById('packagingCost');
        const subtotalElement = document.getElementById('subtotal');
        const vatCostElement = document.getElementById('vatCost');
        const totalCostElement = document.getElementById('totalCost');
        
        // Current selected zone
        let currentZone = 'zone1';
        let currentZoneData = zoneData[currentZone];
        
        // Initialize the application
        function init() {
            // Set up zone buttons
            zoneButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    zoneButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    button.classList.add('active');
                    // Update current zone
                    currentZone = button.dataset.zone;
                    currentZoneData = zoneData[currentZone];
                    // Update countries dropdown
                    updateCountries();
                    // Update weight dropdown with zone-specific prices
                    updateWeightDropdown();
                    // Show notification
                    showNotification(`Switched to ${zoneData[currentZone].name}`);
                    // Reset custom weight inputs
                    resetCustomWeightInputs();
                });
            });
            
            // Initialize weight dropdown with Zone 1 prices
            updateWeightDropdown();
            
            // Add event listeners for calculation triggers
            weightSelect.addEventListener('change', function() {
                if (this.value) {
                    customWeightInput.value = "";
                    customPriceInput.value = "";
                }
                calculateCosts();
            });
            
            customWeightInput.addEventListener('input', function() {
                if (this.value && parseInt(this.value) >= 31) {
                    weightSelect.value = "";
                }
                calculateCosts();
            });
            
            customPriceInput.addEventListener('input', calculateCosts);
            packagesInput.addEventListener('input', calculateCosts);
            bubbleWrapFeeInput.addEventListener('input', calculateCosts);
            vacuumBagsFeeInput.addEventListener('input', calculateCosts);
            packagingFeeInput.addEventListener('input', calculateCosts);
            
            // Add event listeners to all form inputs for auto-calculation
            const allInputs = document.querySelectorAll('input, select');
            allInputs.forEach(input => {
                if (input.id !== 'customWeight' && input.id !== 'customPrice' && 
                    input.id !== 'packages' && input.id !== 'packagingFeePerKg' &&
                    input.id !== 'vatValue' && input.id !== 'bubbleWrapFee' &&
                    input.id !== 'vacuumBagsFee' && input.id !== 'fuelSurcharge') {
                    input.addEventListener('change', calculateCosts);
                }
            });
            
            // Export button functionality
            exportBtn.addEventListener('click', exportShippingDetails);
            
            // Logo button functionality
            logoBtn.addEventListener('click', function() {
                showNotification("Welcome to Korrect Logistics Shipping Calculator!");
                // Reset form to default
                resetForm();
            });
            
            // Initialize with default values
            updateCountries();
            calculateCosts();
            
            // Set default dates
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            document.getElementById('deliveryDateTime').value = formatDateTime(now);
            document.getElementById('pickupDateTime').value = formatDateTime(tomorrow);
            
            // Add sample data for testing
            addSampleData();
        }
        
        // Update weight dropdown based on current zone
        function updateWeightDropdown() {
            // Clear existing options
            weightSelect.innerHTML = '<option value="">Select weight</option>';
            
            // Get fixed prices for current zone
            const fixedPrices = currentZoneData.fixedPrices;
            
            // Add weight options (1-30kg) with zone-specific prices
            for (let i = 1; i <= 30; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = `${i} kg - ${fixedPrices[i-1].toLocaleString()}`;
                weightSelect.appendChild(option);
            }
            
            // Trigger calculation update
            calculateCosts();
        }
        
        // Update countries dropdown based on selected zone
        function updateCountries() {
            // Clear existing options
            countrySelect.innerHTML = '<option value="">Select a country</option>';
            
            // Get countries for current zone
            const countries = currentZoneData.countries;
            
            // Add country options
            countries.forEach(country => {
                const option = document.createElement('option');
                option.value = country;
                option.textContent = country;
                countrySelect.appendChild(option);
            });
            
            // Select first country by default
            if (countries.length > 0) {
                countrySelect.value = countries[0];
            }
            
            // Trigger calculation update
            calculateCosts();
        }
        
        // Reset custom weight inputs
        function resetCustomWeightInputs() {
            customWeightInput.value = "";
            customPriceInput.value = "";
        }
        
        // Format date for datetime-local input
        function formatDateTime(date) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            
            return `${year}-${month}-${day}T${hours}:${minutes}`;
        }
        
        // Calculate all costs
        function calculateCosts() {
            // Get weight information
            let weight = 0;
            let shippingCost = 0;
            let shippingRateText = "-";
            let weightText = "-";
            const fixedPrices = currentZoneData.fixedPrices;
            
            if (weightSelect.value) {
                // Fixed weight selected (1-30kg)
                weight = parseInt(weightSelect.value);
                shippingCost = fixedPrices[weight - 1];
                shippingRateText = `${currentZoneData.name} Fixed Price`;
                weightText = `${weight} kg`;
            } else if (customWeightInput.value && customWeightInput.value >= 31 && customWeightInput.value <= 100) {
                // Custom weight (31-100kg)
                weight = parseFloat(customWeightInput.value);
                
                if (customPriceInput.value && customPriceInput.value > 0) {
                    // Use custom price if provided
                    shippingCost = parseFloat(customPriceInput.value);
                    shippingRateText = `${currentZoneData.name} Custom Price`;
                } else {
                    // Calculate based on 30kg price + linear extrapolation
                    const basePrice = fixedPrices[29]; // 30kg price
                    const baseWeight = 30;
                    const pricePerKg = basePrice / baseWeight;
                    shippingCost = Math.round(weight * pricePerKg);
                    shippingRateText = `${currentZoneData.name} Extrapolated`;
                }
                
                weightText = `${weight} kg`;
            }
            
            // Calculate insurance (1% of shipping cost)
            const insuranceCost = shippingCost * 0.01;
            
            // Calculate subtotal (shipping + insurance)
            const subtotal = shippingCost + insuranceCost;
            
            // Calculate fuel surcharge (10% of subtotal)
            const fuelSurcharge = subtotal * 0.10;
            
            // Get additional fees
            const bubbleWrapFee = parseFloat(bubbleWrapFeeInput.value) || 0;
            const vacuumBagsFee = parseFloat(vacuumBagsFeeInput.value) || 0;
            
            // Calculate VAT (7.5% of subtotal)
            const vatCost = subtotal * 0.075;
            
            // Get packaging fee per kg
            const packagingFeePerKg = parseFloat(packagingFeeInput.value) || 5000;
            
            // Get number of packages
            const packages = parseInt(packagesInput.value) || 1;

            // Calculate packaging cost (fee per kg * number of packages)
            const packagingCost = packagingFeePerKg * packages;
            
            // Calculate total (subtotal + fuel surcharge + additional fees + VAT + packaging)
            const total = subtotal + fuelSurcharge + bubbleWrapFee + vacuumBagsFee + vatCost + packagingCost;
            
            // Update display elements
            shippingRateElement.textContent = shippingRateText;
            shippingWeightElement.textContent = weightText;
            shippingCostElement.textContent = formatCurrency(shippingCost);
            
            insuranceValueElement.textContent = formatCurrency(shippingCost);
            insuranceCostElement.textContent = formatCurrency(insuranceCost);
            
            fuelSurchargeBaseElement.textContent = formatCurrency(subtotal);
            fuelSurchargeCostElement.textContent = formatCurrency(fuelSurcharge);
            
            bubbleWrapCostElement.textContent = formatCurrency(bubbleWrapFee);
            vacuumBagsCostElement.textContent = formatCurrency(vacuumBagsFee);
            
            packagingRateElement.textContent = `${formatCurrency(packagingFeePerKg)} per kg`;
            packagingWeightElement.textContent = `${weight} kg × ${packages} package(s)`;
            packagingCostElement.textContent = formatCurrency(packagingCost);
            
            subtotalElement.textContent = formatCurrency(subtotal);
            vatValueInput.value = vatCost.toFixed(2);
            vatCostElement.textContent = formatCurrency(vatCost);
            totalCostElement.textContent = formatCurrency(total);
            
            // Update fuel surcharge input field (readonly)
            fuelSurchargeInput.value = fuelSurcharge.toFixed(2);
            
            // Add highlight animation to updated elements
            highlightUpdatedElements();
        }
        
        // Format currency with commas
        function formatCurrency(amount) {
            return amount.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        }
        
        // Add highlight animation to calculation elements
        function highlightUpdatedElements() {
            const elements = [
                shippingCostElement,
                insuranceCostElement,
                fuelSurchargeCostElement,
                bubbleWrapCostElement,
                vacuumBagsCostElement,
                packagingCostElement,
                subtotalElement,
                vatCostElement,
                totalCostElement
            ];
            
            elements.forEach(element => {
                element.classList.remove('highlight');
                // Force reflow to restart animation
                void element.offsetWidth;
                element.classList.add('highlight');
            });
        }
        
        // Export shipping details as text
        function exportShippingDetails() {
            // Collect all form data
            const senderName = document.getElementById('senderName').value || "Not provided";
            const senderEmail = document.getElementById('senderEmail').value || "Not provided";
            const senderPhone = document.getElementById('senderPhone').value || "Not provided";
            const senderLocation = document.getElementById('senderLocation').value || "Not provided";
            const senderAddress = document.getElementById('senderAddress').value || "Not provided";
            const senderZipCode = document.getElementById('senderZipCode').value || "Not provided";
            const deliveryDateTime = document.getElementById('deliveryDateTime').value || "Not provided";
            
            const receiverName = document.getElementById('receiverName').value || "Not provided";
            const receiverEmail = document.getElementById('receiverEmail').value || "Not provided";
            const receiverPhone = document.getElementById('receiverPhone').value || "Not provided";
            const receiverLocation = document.getElementById('receiverLocation').value || "Not provided";
            const receiverAddress = document.getElementById('receiverAddress').value || "Not provided";
            const receiverZipCode = document.getElementById('receiverZipCode').value || "Not provided";
            const pickupDateTime = document.getElementById('pickupDateTime').value || "Not provided";
            
            const servedBy = document.getElementById('servedBy').value || "Not provided";
            const declaredValue = document.getElementById('declaredValue').value || "Not provided";
            const destinationCountry = document.getElementById('destinationCountry').value || "Not selected";
            const weight = weightSelect.value ? `${weightSelect.value} kg` : 
                          (customWeightInput.value ? `${customWeightInput.value} kg` : "Not specified");
            const packages = document.getElementById('packages').value || "1";
            const bubbleWrapFee = document.getElementById('bubbleWrapFee').value || "0";
            const vacuumBagsFee = document.getElementById('vacuumBagsFee').value || "0";
            const paymentMethod = document.getElementById('paymentMethod').value || "Not selected";
            const vatValue = document.getElementById('vatValue').value || "0";
            
            // Get calculation results
            const shippingCost = shippingCostElement.textContent;
            const insuranceCost = insuranceCostElement.textContent;
            const fuelSurcharge = fuelSurchargeCostElement.textContent;
            const bubbleWrapCost = bubbleWrapCostElement.textContent;
            const vacuumBagsCost = vacuumBagsCostElement.textContent;
            const packagingCost = packagingCostElement.textContent;
            const totalCost = totalCostElement.textContent;
            
            // Create text content
            const textContent = `
KORRECT LOGISTICS - SHIPPING DETAILS
=====================================

SENDER INFORMATION
------------------
Name: ${senderName}
Email: ${senderEmail}
Phone: ${senderPhone}
Location: ${senderLocation}
Address: ${senderAddress}
Zip Code: ${senderZipCode}
Delivery Date/Time: ${deliveryDateTime}

RECEIVER INFORMATION
--------------------
Name: ${receiverName}
Email: ${receiverEmail}
Phone: ${receiverPhone}
Location: ${receiverLocation}
Address: ${receiverAddress}
Zip Code: ${receiverZipCode}
Pickup Date/Time: ${pickupDateTime}

SERVED BY
---------
Staff Name: ${servedBy}
Declared Value: ${declaredValue}

SHIPPING DETAILS
----------------
Destination Country: ${destinationCountry}
Zone: ${currentZoneData.name}
Weight: ${weight}
Number of Packages: ${packages}
Bubble Wrap Fee: ${bubbleWrapFee}
Vacuum Bags Fee: ${vacuumBagsFee}
Payment Method: ${paymentMethod}
VAT Amount: ${vatValue}

COST BREAKDOWN
--------------
Shipping Cost: ${shippingCost}
Insurance (1% of shipping cost): ${insuranceCost}
Subtotal (Shipping + Insurance): ${subtotalElement.textContent}
Fuel Surcharge (10% of subtotal): ${fuelSurcharge}
Bubble Wrap Fee: ${bubbleWrapCost}
Vacuum Bags Fee: ${vacuumBagsCost}
Value Added Tax (VAT): ${vatCostElement.textContent}
Packaging Fee: ${packagingCost}
TOTAL COST: ${totalCost}

Generated on: ${new Date().toLocaleString()}
=====================================
Thank you for choosing Korrect Logistics!
            `;
            
            // Create a Blob with the text content
            const blob = new Blob([textContent], { type: 'text/plain' });
            
            // Create a temporary link to download the file
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `Korrect_Logistics_Shipping_${new Date().toISOString().slice(0,10)}.txt`;
            
            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show notification
            showNotification('Shipping details exported successfully!');
        }
        
        // Show notification
        function showNotification(message) {
            // Remove existing notification
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) {
                existingNotification.remove();
            }
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background-color: #4361ee;
                color: white;
                padding: 15px 25px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                font-weight: 600;
                animation: slideIn 0.3s ease;
            `;
            
            // Add CSS for animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    notification.remove();
                    style.remove();
                }, 300);
            }, 3000);
        }
        
        // Reset form to default values
        function resetForm() {
            document.getElementById('senderName').value = '';
            document.getElementById('senderEmail').value = '';
            document.getElementById('senderPhone').value = '';
            document.getElementById('senderLocation').value = '';
            document.getElementById('senderAddress').value = '';
            document.getElementById('senderZipCode').value = '';
            
            document.getElementById('receiverName').value = '';
            document.getElementById('receiverEmail').value = '';
            document.getElementById('receiverPhone').value = '';
            document.getElementById('receiverLocation').value = '';
            document.getElementById('receiverAddress').value = '';
            document.getElementById('receiverZipCode').value = '';
            
            document.getElementById('servedBy').value = '';
             document.getElementById('declaredValue').value = '';
            
            weightSelect.value = '5';
            customWeightInput.value = '';
            customPriceInput.value = '';
            packagesInput.value = '1';
            bubbleWrapFeeInput.value = '0';
            vacuumBagsFeeInput.value = '0';
            packagingFeeInput.value = '5000';
            
            calculateCosts();
        }
        
        // Add sample data for testing
        function addSampleData() {
            document.getElementById('senderName').value = '';
            document.getElementById('senderEmail').value = '';
            document.getElementById('senderPhone').value = '';
            document.getElementById('senderLocation').value = '';
            document.getElementById('senderAddress').value = '';
            document.getElementById('senderZipCode').value = '';
            document.getElementById('receiverName').value = '';
            document.getElementById('receiverEmail').value = '';
            document.getElementById('receiverPhone').value = '';
            document.getElementById('receiverLocation').value = '';
            document.getElementById('receiverAddress').value = '';
            document.getElementById('receiverZipCode').value = '';
            
            document.getElementById('servedBy').value = '';
            document.getElementById('declaredValue').value = '';
            
            weightSelect.value = '15';
            bubbleWrapFeeInput.value = '2000';
            vacuumBagsFeeInput.value = '1500';
            
            // Trigger calculation
            calculateCosts();
        }
        
        // Initialize the application when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);
