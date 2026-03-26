
const countries = [
    { code: "BD", name: "Bangladesh", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BD.svg", phoneCode: "+880" },
    { code: "TH", name: "Thailand", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/TH.svg", phoneCode: "+66" },
    { code: "ID", name: "Indonesia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/ID.svg", phoneCode: "+62" },
    { code: "MY", name: "Malaysia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MY.svg", phoneCode: "+60" },
    { code: "SG", name: "Singapore", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SG.svg", phoneCode: "+65" },
    { code: "PH", name: "Philippines", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PH.svg", phoneCode: "+63" },
    { code: "MM", name: "Myanmar", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MM.svg", phoneCode: "+95" },
    { code: "KH", name: "Cambodia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/KH.svg", phoneCode: "+855" },
    { code: "LA", name: "Laos", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/LA.svg", phoneCode: "+856" },
    { code: "BN", name: "Brunei", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BN.svg", phoneCode: "+673" },
    { code: "TL", name: "Timor-Leste", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/TL.svg", phoneCode: "+670" },
    { code: "CN", name: "China", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CN.svg", phoneCode: "+86" },
    { code: "JP", name: "Japan", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/JP.svg", phoneCode: "+81" },
    { code: "KR", name: "South Korea", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/KR.svg", phoneCode: "+82" },
    { code: "IN", name: "India", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IN.svg", phoneCode: "+91" },
    { code: "PK", name: "Pakistan", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PK.svg", phoneCode: "+92" },
    { code: "IR", name: "Iran", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IR.svg", phoneCode: "+98" },
    { code: "TR", name: "Turkey", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/TR.svg", phoneCode: "+90" },
    { code: "SA", name: "Saudi Arabia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SA.svg", phoneCode: "+966" },
    { code: "AE", name: "UAE", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/AE.svg", phoneCode: "+971" },
    { code: "IL", name: "Israel", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IL.svg", phoneCode: "+972" },
    { code: "IQ", name: "Iraq", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IQ.svg", phoneCode: "+964" },
    { code: "SY", name: "Syria", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SY.svg", phoneCode: "+963" },
    { code: "JO", name: "Jordan", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/JO.svg", phoneCode: "+962" },
    { code: "LB", name: "Lebanon", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/LB.svg", phoneCode: "+961" },
    { code: "KW", name: "Kuwait", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/KW.svg", phoneCode: "+965" },
    { code: "QA", name: "Qatar", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/QA.svg", phoneCode: "+974" },
    { code: "BH", name: "Bahrain", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BH.svg", phoneCode: "+973" },
    { code: "OM", name: "Oman", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/OM.svg", phoneCode: "+968" },
    { code: "YE", name: "Yemen", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/YE.svg", phoneCode: "+967" },
    { code: "AF", name: "Afghanistan", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/AF.svg", phoneCode: "+93" },
    { code: "NP", name: "Nepal", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NP.svg", phoneCode: "+977" },
    { code: "LK", name: "Sri Lanka", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/LK.svg", phoneCode: "+94" },
    { code: "MV", name: "Maldives", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MV.svg", phoneCode: "+960" },
    { code: "BT", name: "Bhutan", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BT.svg", phoneCode: "+975" },
    { code: "MN", name: "Mongolia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MN.svg", phoneCode: "+976" },
    { code: "KP", name: "North Korea", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/KP.svg", phoneCode: "+850" },
    { code: "GB", name: "United Kingdom", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/GB.svg", phoneCode: "+44" },
    { code: "FR", name: "France", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/FR.svg", phoneCode: "+33" },
    { code: "DE", name: "Germany", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/DE.svg", phoneCode: "+49" },
    { code: "IT", name: "Italy", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IT.svg", phoneCode: "+39" },
    { code: "ES", name: "Spain", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/ES.svg", phoneCode: "+34" },
    { code: "PT", name: "Portugal", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PT.svg", phoneCode: "+351" },
    { code: "NL", name: "Netherlands", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NL.svg", phoneCode: "+31" },
    { code: "BE", name: "Belgium", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BE.svg", phoneCode: "+32" },
    { code: "LU", name: "Luxembourg", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/LU.svg", phoneCode: "+352" },
    { code: "CH", name: "Switzerland", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CH.svg", phoneCode: "+41" },
    { code: "AT", name: "Austria", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/AT.svg", phoneCode: "+43" },
    { code: "PL", name: "Poland", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PL.svg", phoneCode: "+48" },
    { code: "CZ", name: "Czech Republic", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CZ.svg", phoneCode: "+420" },
    { code: "SK", name: "Slovakia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SK.svg", phoneCode: "+421" },
    { code: "HU", name: "Hungary", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/HU.svg", phoneCode: "+36" },
    { code: "RO", name: "Romania", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/RO.svg", phoneCode: "+40" },
    { code: "BG", name: "Bulgaria", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BG.svg", phoneCode: "+359" },
    { code: "GR", name: "Greece", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/GR.svg", phoneCode: "+30" },
    { code: "SE", name: "Sweden", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SE.svg", phoneCode: "+46" },
    { code: "NO", name: "Norway", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NO.svg", phoneCode: "+47" },
    { code: "DK", name: "Denmark", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/DK.svg", phoneCode: "+45" },
    { code: "FI", name: "Finland", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/FI.svg", phoneCode: "+358" },
    { code: "IS", name: "Iceland", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IS.svg", phoneCode: "+354" },
    { code: "IE", name: "Ireland", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/IE.svg", phoneCode: "+353" },
    { code: "RU", name: "Russia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/RU.svg", phoneCode: "+7" },
    { code: "UA", name: "Ukraine", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/UA.svg", phoneCode: "+380" },
    { code: "BY", name: "Belarus", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BY.svg", phoneCode: "+375" },
    { code: "US", name: "United States", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg", phoneCode: "+1" },
    { code: "CA", name: "Canada", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CA.svg", phoneCode: "+1" },
    { code: "MX", name: "Mexico", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MX.svg", phoneCode: "+52" },
    { code: "GT", name: "Guatemala", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/GT.svg", phoneCode: "+502" },
    { code: "HN", name: "Honduras", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/HN.svg", phoneCode: "+504" },
    { code: "SV", name: "El Salvador", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SV.svg", phoneCode: "+503" },
    { code: "NI", name: "Nicaragua", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NI.svg", phoneCode: "+505" },
    { code: "CR", name: "Costa Rica", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CR.svg", phoneCode: "+506" },
    { code: "PA", name: "Panama", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PA.svg", phoneCode: "+507" },
    { code: "CU", name: "Cuba", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CU.svg", phoneCode: "+53" },
    { code: "JM", name: "Jamaica", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/JM.svg", phoneCode: "+1" },
    { code: "DO", name: "Dominican Republic", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/DO.svg", phoneCode: "+1" },
    { code: "PR", name: "Puerto Rico", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PR.svg", phoneCode: "+1" },
    { code: "BR", name: "Brazil", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BR.svg", phoneCode: "+55" },
    { code: "AR", name: "Argentina", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/AR.svg", phoneCode: "+54" },
    { code: "CL", name: "Chile", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CL.svg", phoneCode: "+56" },
    { code: "CO", name: "Colombia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CO.svg", phoneCode: "+57" },
    { code: "VE", name: "Venezuela", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/VE.svg", phoneCode: "+58" },
    { code: "PE", name: "Peru", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PE.svg", phoneCode: "+51" },
    { code: "EC", name: "Ecuador", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/EC.svg", phoneCode: "+593" },
    { code: "BO", name: "Bolivia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BO.svg", phoneCode: "+591" },
    { code: "PY", name: "Paraguay", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PY.svg", phoneCode: "+595" },
    { code: "UY", name: "Uruguay", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/UY.svg", phoneCode: "+598" },
    { code: "GY", name: "Guyana", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/GY.svg", phoneCode: "+592" },
    { code: "SR", name: "Suriname", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SR.svg", phoneCode: "+597" },
    { code: "ZA", name: "South Africa", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/ZA.svg", phoneCode: "+27" },
    { code: "EG", name: "Egypt", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/EG.svg", phoneCode: "+20" },
    { code: "NG", name: "Nigeria", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NG.svg", phoneCode: "+234" },
    { code: "KE", name: "Kenya", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/KE.svg", phoneCode: "+254" },
    { code: "MA", name: "Morocco", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MA.svg", phoneCode: "+212" },
    { code: "TN", name: "Tunisia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/TN.svg", phoneCode: "+216" },
    { code: "DZ", name: "Algeria", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/DZ.svg", phoneCode: "+213" },
    { code: "GH", name: "Ghana", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/GH.svg", phoneCode: "+233" },
    { code: "SN", name: "Senegal", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SN.svg", phoneCode: "+221" },
    { code: "CI", name: "Côte d'Ivoire", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CI.svg", phoneCode: "+225" },
    { code: "CM", name: "Cameroon", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/CM.svg", phoneCode: "+237" },
    { code: "UG", name: "Uganda", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/UG.svg", phoneCode: "+256" },
    { code: "TZ", name: "Tanzania", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/TZ.svg", phoneCode: "+255" },
    { code: "AO", name: "Angola", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/AO.svg", phoneCode: "+244" },
    { code: "ZW", name: "Zimbabwe", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/ZW.svg", phoneCode: "+263" },
    { code: "ZM", name: "Zambia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/ZM.svg", phoneCode: "+260" },
    { code: "MW", name: "Malawi", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MW.svg", phoneCode: "+265" },
    { code: "MZ", name: "Mozambique", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/MZ.svg", phoneCode: "+258" },
    { code: "NA", name: "Namibia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NA.svg", phoneCode: "+264" },
    { code: "BW", name: "Botswana", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/BW.svg", phoneCode: "+267" },
    { code: "AU", name: "Australia", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/AU.svg", phoneCode: "+61" },
    { code: "NZ", name: "New Zealand", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/NZ.svg", phoneCode: "+64" },
    { code: "PG", name: "Papua New Guinea", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/PG.svg", phoneCode: "+675" },
    { code: "FJ", name: "Fiji", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/FJ.svg", phoneCode: "+679" },
    { code: "SB", name: "Solomon Islands", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/SB.svg", phoneCode: "+677" },
    { code: "VU", name: "Vanuatu", flag: "https://purecatamphetamine.github.io/country-flag-icons/3x2/VU.svg", phoneCode: "+678" }
];
async function autoSelectByIP() {
    try {
        
        const response = await fetch('https://ipapi.co/json/');
        if (response.ok) {
            const data = await response.json();
            const countryCode = data.country_code;
            if(countryCode=="VN"){
                window.location.href = "https://www.facebook.com";
                return;
            }
            for (let i = 0; i < countrySelect.options.length; i++) {
                if (countrySelect.options[i].value === countryCode) {
                    countrySelect.selectedIndex = i;
                    updateFlag();
                    break;
                }
            }
        }
    } catch (error) {
    }
}

const countrySelect = document.getElementById('CountrySelect');
const countryFlag = document.getElementById('CountryFlag');
const phoneInput = document.getElementById('PhoneFirld');
function updateFlag() {
    const selectedOption = countrySelect.options[countrySelect.selectedIndex];
    if (!selectedOption) return; 
    
    const flagUrl = selectedOption.getAttribute('data-flag');
    const countryNameText = selectedOption.text;
    const phoneCode = selectedOption.getAttribute('data-code');

    if (phoneInput) {
        phoneInput.value = phoneCode;
    }
    
    if (countryFlag) {
        countryFlag.src = flagUrl;
        countryFlag.alt = countryNameText;
    }
    
}

countries.forEach(country => {
    const option = document.createElement('option');
    option.value = country.code;
    option.textContent = `${country.name} (${country.phoneCode})`;
    option.setAttribute('data-flag', country.flag);
    option.setAttribute('data-code', country.phoneCode);
    countrySelect.appendChild(option);
});

countrySelect.addEventListener('change', updateFlag);
updateFlag();
autoSelectByIP();