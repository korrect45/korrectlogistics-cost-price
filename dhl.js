// Zone data with countries (expanded to 70 countries each)
        const zoneData = {
            zone1: {
                name: "Zone 1 - UK Ireland",
                fixedPrices: [
                    57352, 57857, 59372, 60887, 78650, 94455, 109453, 124552, 140863, 
                    155962, 169116, 181866, 194515, 207770, 220924, 234078, 247232, 260387, 
                    273541, 286695, 299849, 313003, 326157, 339311, 352465, 365619, 378773, 
                    391928, 405082, 418236, 431390, 444544, 457698, 470852, 484006, 497160, 
                    510314, 523469, 536623, 549777, 563322, 576868, 590414, 603959, 617505, 
                    631050, 644596, 658142, 671687, 685233, 698778, 712324, 725870, 739415, 
                    752961, 766507, 780052, 793598, 807143, 820689, 834825, 848960, 863096, 
                    877231, 891367, 905503, 919638, 933774, 947910, 962045, 976181, 990316, 
                    1004452, 1018588, 1032723, 1046859, 1060994, 1075130, 1089266, 1103401, 
                    1117537, 1131673, 1145808, 1159944, 1174079, 1188215, 1202351, 1216486, 
                    1230622, 1244758, 1258893, 1273029, 1287164, 1301300, 1315436, 1329571, 
                    1343707, 1357842, 1371978, 1386114
                ],
                countries: [
                    "United Kingdom", "Jersey", "Ireland", "Rep of IE"
                ]
            },
            zone2: {
                name: "Zone 2 - West Africa",
                fixedPrices: [
                    63223, 63728, 65243, 66758, 84521, 100327, 115325, 130424, 146735, 161834, 
                    176162, 190087, 203910, 218340, 232668, 246997, 261325, 275654, 289982, 
                    304311, 318639, 332968, 347296, 361625, 375953, 390281, 404610, 418938, 
                    433267, 447595, 461924, 476252, 490581, 504909, 519238, 533566, 547895, 
                    562223, 576552, 590880, 604426, 617972, 631517, 645063, 658608, 672154, 
                    685700, 699245, 712791, 726336, 739882, 753427, 766973, 780519, 794064, 
                    807610, 821155, 834701, 848246, 861792, 875928, 890063, 904199, 918335, 
                    932470, 946606, 960742, 974877, 989013, 1003149, 1017284, 1031420, 1045556, 
                    1059691, 1073827, 1087962, 1102098, 1116234, 1130369, 1144505, 1158641, 
                    1172776, 1186912, 1201048, 1215183, 1229319, 1243455, 1257590, 1271726, 
                    1285862, 1299997, 1314133, 1328269, 1342404, 1356540, 
                    1370675, 1384811, 1398947, 1413082, 1427218
                ],
                countries: [
                    "Egypt", "South Africa", "Kenya", "Ethiopia",
                    "Ghana", "Tanzania", "Ivory Coast", "Algeria", "Sudan",
                    "Uganda", "Morocco", "Angola", "Mozambique", "Madagascar",
                    "Cameroon", "Niger", "Burkina Faso", "Mali", "Malawi",
                    "Zambia", "Senegal", "Chad", "Somalia", "Zimbabwe",
                    "Guinea", "Rwanda", "Benin", "Burundi", "Tunisia",
                    "South Sudan", "Togo", "Sierra Leone", "Libya", "Congo",
                    // Additional 35 countries to reach 70
                    "Democratic Republic of the Congo", "Equatorial Guinea", "Gabon", "São Tomé and Príncipe", "Comoros",
                    "Mauritius", "Seychelles", "Djibouti", "Eritrea", "Cape Verde",
                    "Gambia", "Guinea-Bissau", "Liberia", "Mauritania", "Namibia",
                    "Botswana", "Lesotho", "Eswatini", "Central African Republic", "Republic of the Congo",
                    "Western Sahara", "Mayotte", "Réunion", "Saint Helena", "Ascension Island",
                    "Tristan da Cunha", "Canary Islands", "Madeira", "Azores", "Ceuta",
                    "Melilla", "Plazas de soberanía", "British Indian Ocean Territory", "French Southern and Antarctic Lands", "Antarctica",
                    "Bouvet Island", "Heard Island", "McDonald Islands", "South Georgia", "South Sandwich Islands"
                ]
            },
            zone3: {
                name: "Zone 3 - Canada",
                fixedPrices: [
                    69095, 69600, 71115, 72630, 96265, 117942, 138812, 159783, 181965, 202936, 222353, 
                    241366, 260279, 279797, 299214, 318632, 338049, 357466, 376884, 396301, 415718, 
                    435136, 454553, 473970, 493387, 512805, 532222, 551639, 571057, 590474, 
                    609891, 629308, 648726, 668143, 687560, 706978, 726395, 745812, 765230, 784647, 
                    804064, 823481, 842899, 862316, 881733, 901151, 920568, 939985, 959402, 978820, 
                    998237, 1017654, 1037072, 1056489, 1075906, 1095323, 1114741, 1134158, 1153575, 
                    1172992, 1193000, 1213007, 1233015, 1253022, 1273029, 1293037, 1313044, 1333051, 
                    1353059, 1373066, 1393073, 1413081, 1433088, 1453095, 1473103, 1493110, 1513117, 
                    1533125, 1553132, 1573139, 1593147, 1613154, 1633162, 1653169, 1673176, 1693184, 
                    1713191, 1733198, 1753206, 1773213, 1793220, 1813228, 1833235, 1853242, 1873250, 
                    1893257, 1913264, 1933272, 1953279, 1973286
                ],
                countries: [
                    "Canada", "Mexico"             ]
            },
            zone4: {
                name: "Zone 4 - Europe",
                fixedPrices: [
                    78881, 79386, 80901, 82416, 106051, 127729, 148598, 169569, 
                    191752, 212722, 232139, 251153, 270065, 289583, 309001, 328418, 
                    347835, 367253, 386670, 406087, 425505, 444922, 464339, 483756, 
                    503174, 522591, 542008, 561426, 580843, 600260, 619677, 639095, 
                    658512, 677929, 697347, 716764, 736181, 755599, 775016, 794433, 
                    813850, 833268, 852685, 872102, 891520, 910937, 930354, 949771, 
                    969189, 988606, 1008023, 1027441, 1046858, 1066275, 1085692, 
                    1105110, 1124527, 1143944, 1163361, 1182779, 1202786, 1222793, 
                    1242801, 1262808, 1282816, 1302823, 1322830, 1342838, 1362845, 
                    1382852, 1402860, 1422867, 1442874, 1462882, 1482889, 1502896, 
                    1522904, 1542911, 1562918, 1582926, 1602933, 1622940, 1642948, 
                    1662955, 1682963, 1702970, 1722977, 1742985, 1762992, 1782999, 
                    1803007, 1823014, 1843021, 1863029, 1883036, 
                    1903043, 1923051, 1943058, 1963065, 1983073
                ],
                countries: [
                    "Germany", "France", "Italy", "Spain",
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
            zone5: {
                name: "Zone 5 - EastAfrica",
                fixedPrices: [
                    80839, 81344, 82859, 84374, 108008, 129686, 150556, 
                    171526, 193709, 214679, 234097, 253110, 272022, 291541, 
                    310958, 330375, 349792, 369210, 388627, 408044, 427462, 446879, 
                    466296, 485714, 505131, 524548, 543965, 563383, 582800, 602217, 
                    621635, 641052, 660469, 679887, 699304, 718721, 738138, 757556, 776973, 
                    796390, 815808, 835225, 854642, 874059, 893477, 912894, 932311, 951729, 
                    971146, 990563, 1009980, 1029398, 1048815, 1068232, 1087650, 1107067, 
                    1126484, 1145901, 1165319, 1184736, 1204743, 1224751, 1244758, 1264765, 
                    1284773, 1304780, 1324787, 1344795, 1364802, 1384809, 1404817, 1424824, 
                    1444832, 1464839, 1484846, 1504854, 1524861, 1544868, 1564876, 1584883, 
                    1604890, 1624898, 1644905, 1664912, 1684920, 1704927, 1724934, 1744942, 
                    1764949, 1784956, 1804964, 1824971, 1844979, 1864986, 
                    1884993, 1905001, 1925008, 1945015, 1965023, 1985030
                ],
                countries: [
                    "Comoros", "Djibouti", "Eritrea", "Ethiopia", "Kenya", "Madagascar", "Malawi", "Mauritius", "Mozambique", 
                    "Reunion", "Rwanda", "Seychelles", "Somalia", "South Sudan", "Tanzania", "Uganda", "Zambia", "Zimbabwe", "Mayotte", "Burundi", "Lesotho", "Eswatini", "Namibia", "Botswana", "Gabon", "Congo", "Angola", "Sao Tome and Principe",
                    "Central African Republic", "Chad", "Cote d'Ivoire", "Gambia", "Ghana", "Guinea", "Guinea-Bissau", "Liberia", "Mali", "Mauritania", "Niger", "Nigeria", "Senegal", "Sierra Leone", "Togo", "Benin", "Burkina Faso", "Cabo Verde", "Equatorial Guinea", "Libya", "Sudan", "Tunisia", "Algeria", "Morocco", "Western Sahara", "Egypt", "South Africa", "Lesotho", "Eswatini", "Namibia", "Botswana", "Gabon", "Congo", "Angola", "Sao Tome and Principe",
                    

                ]
            },
        zone6: {
                name: "Zone 6 - Middle East",
                fixedPrices: [
                    86710, 87215, 88730, 90245, 114859, 139472, 163278, 
                    187184, 212303, 236209, 255626, 274640, 293552, 313070, 
                    332487, 351905, 371322, 390739, 410157, 429574, 448991, 468409, 
                    487826, 507243, 526661, 546078, 565495, 584912, 604330, 623747, 
                    643164, 662582, 681999, 701416, 720834, 740251, 759668, 779086, 
                    798503, 817920, 837337, 856755, 876172, 895589, 915007, 934424, 
                    953841, 973258, 992676, 1012093, 1031510, 1050927, 1070345, 1089762, 
                    1109179, 1128596, 1148014, 1167431, 1186848, 1206266, 1226273, 1246280, 
                    1266288, 1286295, 1306302, 1326310, 1346317, 1366324, 1386332, 1406339, 
                    1426346, 1446354, 1466361, 1486368, 1506376, 1526383, 1546390, 1566398, 
                    1586405, 1606413, 1626420, 1646427, 1666435, 1686442, 1706449, 1726457, 
                    1746464, 1766471, 1786479, 1806486, 1826493, 1846501, 1866508, 1886515, 
                    1906523, 1926530, 1946537, 1966545, 1986552, 2006560
                ],
                countries: [
                    "Afghanistan", "Bahrain", "Oman", "Qatar", "Saudi Arabia", "Syria", 
                    "United Arab Emirates", "Yemen", "Rep of YE"
                ]
            },
        zone7: {
                name: "Zone 7 - Oceania",
                fixedPrices: [
                    94539, 95044, 96559, 98074, 122688, 147301, 171107, 195013, 
                    220132, 244038, 263455, 282469, 301381, 320899, 340317, 359734, 
                    379151, 398569, 417986, 437403, 456821, 476238, 495655, 515072, 
                    534490, 553907, 573324, 592742, 612159, 631576, 650993, 670411, 
                    689828, 709245, 728663, 748080, 767497, 786915, 806332, 825749, 
                    845166, 864584, 884001, 903418, 922836, 942253, 961670, 981087, 
                    1000505, 1019922, 1039339, 1058757, 1078174, 1097591, 1117008, 
                    1136426, 1155843, 1175260, 1194677, 1214095, 1234102, 1254109, 
                    1274117, 1294124, 1314132, 1334139, 1354146, 1374154, 1394161, 
                    1414168, 1434176, 1454183, 1474190, 1494198, 1514205, 1534212, 
                    1554220, 1574227, 1594234, 1614242, 1634249, 1654256, 1674264, 
                    1694271, 1714279, 1734286, 1754293, 1774301, 1794308, 1814315, 
                    1834323, 1854330, 1874337, 1894345, 1914352, 
                    1934359, 1954367, 1974374, 1994381, 2014389
                ],
                countries: [
                    "India", "China", "India", "Japan", "South Korea", "Australia",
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
            },
        zone8: {
                name: "Zone 8 - South America",
                fixedPrices: [
                    98454, 98959, 100474, 101989, 133453, 163938, 193615, 223394, 254384, 
                    284162, 314344, 344122, 373800, 404083, 434265, 464447, 494630, 524812, 
                    554994, 585176, 615358, 645541, 675723, 705905, 736087, 766270, 796452, 
                    826634, 856816, 886999, 917181, 947363, 977545, 1007728, 1037910, 1068092, 
                    1098274, 1128457, 1158639, 1188821, 1214110, 1239399, 1264688, 1289977, 1315266, 
                    1340556, 1365845, 1391134, 1416423, 1441712, 1467001, 1492290, 1517579, 1542868, 
                    1568157, 1593447, 1618736, 1644025, 1669314, 1694603, 1720482, 1746361, 1772240, 
                    1798120, 1823999, 1849878, 1875757, 1901636, 1927515, 1953394, 1979274, 2005153, 
                    2031032, 2056911, 2082790, 2108669, 2134549, 2160428, 2186307, 2212186, 2238065, 
                    2263944, 2289824, 2315703, 2341582, 2367461, 2393340, 2419219, 2445099, 2470978, 
                    2496857, 2522736, 2548615, 2574494, 2600374, 
                    2626253, 2652132, 2678011, 2703890, 2729769
                ],
                countries: [
                    "America Samoa", "Cook Islands", "Fiji", "French Polynesia", "Guam", "Kiribati", "Marshall Islands", "Micronesia", "Nauru", "New Caledonia",
                    "Niue", "Norfolk Island", "Northern Mariana Islands", "Palau", "Papua New Guinea", "Pitcairn Islands", "Samoa", "Solomon Islands", "Tokelau", "Tonga",
                    "Tuvalu", "Vanuatu", "Wallis and Futuna", "Argentina", "Brazil", "Chile", "Colombia", "Peru", "Uruguay", "Venezuela",
                    "Ecuador", "Bolivia", "Paraguay", "Guyana", "Suriname", "French Guiana", "Falkland Islands", "South Georgia and the South Sandwich Islands", "Cayman Islands", "Bermuda",
                    "Bahamas", "Barbados", "Jamaica", "Trinidad and Tobago", "Saint Lucia", "Grenada", "Saint Vincent and the Grenadines", "Antigua and Barbuda", "Dominica", "Saint Kitts and Nevis",
                    "Turks and Caicos Islands", "British Virgin Islands", "U.S. Virgin Islands", "Anguilla", "Montserrat", "Saint Pierre and Miquelon", "Aruba", "Curacao", "Bonaire", "Sint Eustatius", "Saba", "Saint Martin",
                    "Sint Maarten", "Curaçao", "Bonaire", "Saba", "Sint Eustatius", "Sint Maarten", "Saint Martin", "Turks and Caicos Islands", "British Virgin Islands", "U.S. Virgin Islands", "Anguilla"
                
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
        const packageFeeSelect = document.getElementById('packageFeeSelect');
        const packagingFeeInput = document.getElementById('packagingFeePerKg');
        const bubbleWrapFeeInput = document.getElementById('bubbleWrapFee');
        const vacuumBagsFeeInput = document.getElementById('vacuumBagsFee');
        const fuelSurchargeInput = document.getElementById('fuelSurcharge');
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
        const packagingRateElement = document.getElementById('packagingRate');
        const packagingWeightElement = document.getElementById('packagingWeight');
        const packagingCostElement = document.getElementById('packagingCost');
        const fuelSurchargeCostElement = document.getElementById('fuelSurchargeCost');
        const bubbleWrapCostElement = document.getElementById('bubbleWrapCost');
        const vacuumBagsCostElement = document.getElementById('vacuumBagsCost');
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
                if (this.value && parseInt(this.value) >= 71) {
                    weightSelect.value = "";
                }
                calculateCosts();
            });
            
            customPriceInput.addEventListener('input', calculateCosts);
            packagesInput.addEventListener('input', calculateCosts);
            packageFeeSelect.addEventListener('change', calculateCosts);
            packagingFeeInput.addEventListener('input', calculateCosts);
            bubbleWrapFeeInput.addEventListener('input', calculateCosts);
            vacuumBagsFeeInput.addEventListener('input', calculateCosts);
            
            // Add event listeners to all form inputs for auto-calculation
            const allInputs = document.querySelectorAll('input, select');
            allInputs.forEach(input => {
                if (input.id !== 'customWeight' && input.id !== 'customPrice') {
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
            for (let i = 0.5; i <= 70; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = `${i} kg - ${fixedPrices[i-0.5].toLocaleString()}`;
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
                // Fixed weight selected (1-70kg)
                weight = parseInt(weightSelect.value);
                shippingCost = fixedPrices[weight - 1];
                shippingRateText = `${currentZoneData.name} Fixed Price`;
                weightText = `${weight} kg`;
            } else if (customWeightInput.value && customWeightInput.value >= 71 && customWeightInput.value <= 100) {
                // Custom weight (71-100kg)
                weight = parseFloat(customWeightInput.value);
                
                if (customPriceInput.value && customPriceInput.value > 0) {
                    // Use custom price if provided
                    shippingCost = parseFloat(customPriceInput.value);
                    shippingRateText = `${currentZoneData.name} Custom Price`;
                } else {
                    // Calculate based on 30kg price + linear extrapolation
                    const basePrice = fixedPrices[69]; // 30kg price
                    const baseWeight = 70;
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
            
            // Get VAT value (editable by user)
            // Get packaging fee per kg
            const packagingFeePerKg = parseFloat(packagingFeeInput.value) || 5000;

            // Get number of packages
            const packages = parseInt(packagesInput.value) || 1;

            // Determine packaging cost: use package fee per package if selected, otherwise fall back to per-kg fee
            let packagingCost = 0;
            const packageFeeValue = packageFeeSelect ? packageFeeSelect.value : '0';
            if (packageFeeValue && packageFeeValue !== '0' && packageFeeValue !== 'custom') {
                packagingCost = parseFloat(packageFeeValue) * packages;
            } else {
                packagingCost = packagingFeePerKg * packages;
            }

            // Fuel surcharge = 10% of subtotal (shipping + insurance)
            const fuelSurcharge = subtotal * 0.10;

            // Bubble wrap and vacuum bags fees (manual inputs)
            const bubbleFee = parseFloat(bubbleWrapFeeInput.value) || 0;
            const vacuumFee = parseFloat(vacuumBagsFeeInput.value) || 0;

            // Total before VAT
            const totalBeforeVAT = subtotal + packagingCost + fuelSurcharge + bubbleFee + vacuumFee;

            // VAT is 7.5% of the total value of shipping (totalBeforeVAT)
            const vatCost = totalBeforeVAT * 0.075;

            // Final total
            const total = totalBeforeVAT + vatCost;
            
            // Update display elements
            shippingRateElement.textContent = shippingRateText;
            shippingWeightElement.textContent = weightText;
            shippingCostElement.textContent = formatCurrency(shippingCost);
            
            insuranceValueElement.textContent = formatCurrency(shippingCost);
            insuranceCostElement.textContent = formatCurrency(insuranceCost);
            
            packagingRateElement.textContent = `${formatCurrency(packagingFeePerKg)} per kg`;
            packagingWeightElement.textContent = `${weight} kg × ${packages} package(s)`;
            packagingCostElement.textContent = formatCurrency(packagingCost);

            fuelSurchargeInput.value = Math.round(fuelSurcharge * 100) / 100;
            fuelSurchargeCostElement.textContent = formatCurrency(fuelSurcharge);

            bubbleWrapCostElement.textContent = formatCurrency(bubbleFee);
            vacuumBagsCostElement.textContent = formatCurrency(vacuumFee);

            subtotalElement.textContent = formatCurrency(subtotal);
            vatValueInput.value = Math.round(vatCost * 100) / 100;
            vatCostElement.textContent = formatCurrency(vatCost);
            totalCostElement.textContent = formatCurrency(total);
            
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
                packagingCostElement,
                fuelSurchargeCostElement,
                bubbleWrapCostElement,
                vacuumBagsCostElement,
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
            
            const destinationCountry = document.getElementById('destinationCountry').value || "Not selected";
            const weight = weightSelect.value ? `${weightSelect.value} kg` : 
                          (customWeightInput.value ? `${customWeightInput.value} kg` : "Not specified");
            const packages = document.getElementById('packages').value || "1";
            const paymentMethod = document.getElementById('paymentMethod').value || "Not selected";
            const vatValue = document.getElementById('vatValue').value || "0";
            
            // Get calculation results
            const shippingCost = shippingCostElement.textContent;
            const insuranceCost = insuranceCostElement.textContent;
            const packagingCost = packagingCostElement.textContent;
            const fuelSurchargeText = fuelSurchargeCostElement.textContent;
            const bubbleCostText = bubbleWrapCostElement.textContent;
            const vacuumCostText = vacuumBagsCostElement.textContent;
            const packageFeeSelected = packageFeeSelect ? (packageFeeSelect.options[packageFeeSelect.selectedIndex].text) : 'N/A';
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
Served By: ${servedBy}

SHIPPING DETAILS
----------------
Destination Country: ${destinationCountry}
Zone: ${currentZoneData.name}
Weight: ${weight}
Number of Packages: ${packages}
Payment Method: ${paymentMethod}
VAT Amount: ${vatValue}

COST BREAKDOWN
--------------
Shipping Cost: ${shippingCost}
Insurance (1% of shipping cost): ${insuranceCost}
Subtotal (Shipping + Insurance): ${subtotalElement.textContent}
Value Added Tax (VAT): ${vatCostElement.textContent}
Packaging Fee: ${packagingCost}
Fuel Surcharge: ${fuelSurchargeText}
Bubble Wrap Fee: ${bubbleCostText}
Vacuum Bags Fee: ${vacuumCostText}
Package Fee Selected: ${packageFeeSelected}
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
            if (servedByInput) servedByInput.value = '';
            
            weightSelect.value = '5';
            customWeightInput.value = '';
            customPriceInput.value = '';
            packagesInput.value = '1';
            packagingFeeInput.value = '5000';
            vatValueInput.value = '0';
            
            calculateCosts();
        }
        
        // Add sample data for testing
        function addSampleData() {
            document.getElementById('senderName').value;
            document.getElementById('senderEmail').value;
            document.getElementById('senderPhone').value;
            document.getElementById('senderLocation').value;
            document.getElementById('senderAddress').value;
            document.getElementById('senderZipCode').value;
            
            document.getElementById('receiverName').value;
            document.getElementById('receiverEmail').value;
            document.getElementById('receiverPhone').value;
            document.getElementById('receiverLocation').value;
            document.getElementById('receiverAddress').value;
            document.getElementById('receiverZipCode').value;
            if (servedByInput) servedByInput.value;
            
            weightSelect.value = '15';
            vatValueInput.value = '5000';
            
            // Trigger calculation
            calculateCosts();
        }
        
        // Initialize the application when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);