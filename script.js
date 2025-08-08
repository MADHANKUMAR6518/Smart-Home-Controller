document.addEventListener('DOMContentLoaded', function() {
    // Get all switches
    const mainPowerBtn = document.getElementById('main-power');
    const mainStatus = document.getElementById('main-status');
    const lightsSwitch = document.getElementById('lights-switch');
    const fanSwitch = document.getElementById('fan-switch');
    const acSwitch = document.getElementById('ac-switch');
    const tvSwitch = document.getElementById('tv-switch');
    const fridgeSwitch = document.getElementById('fridge-switch');
    const soundbarSwitch = document.getElementById('soundbar-switch');

    // Get visual elements
    const ceilingLight = document.getElementById('ceiling-light-visual');
    const tableLamp = document.getElementById('table-lamp-visual');
    const fanVisual = document.getElementById('fan-visual');
    const acVisual = document.getElementById('ac-visual');
    const tvVisual = document.getElementById('tv-visual');
    const fridgeVisual = document.getElementById('fridge-visual');
    const soundbarVisual = document.getElementById('soundbar-visual');

    let mainPowerOn = false;

    // Initialize all appliances to off
    function initializeAppliances() {
        lightsSwitch.checked = false;
        fanSwitch.checked = false;
        acSwitch.checked = false;
        tvSwitch.checked = false;
        fridgeSwitch.checked = false;
        soundbarSwitch.checked = false;

        updateApplianceVisuals();
    }

    // Update appliance visuals based on switch states
    function updateApplianceVisuals() {
        // Lights
        if (lightsSwitch.checked && mainPowerOn) {
            ceilingLight.classList.add('on');
            tableLamp.classList.add('on');
        } else {
            ceilingLight.classList.remove('on');
            tableLamp.classList.remove('on');
        }

        // Fan
        if (fanSwitch.checked && mainPowerOn) {
            fanVisual.classList.add('on');
        } else {
            fanVisual.classList.remove('on');
        }

        // AC
        if (acSwitch.checked && mainPowerOn) {
            acVisual.classList.add('on');
        } else {
            acVisual.classList.remove('on');
        }

        // TV
        if (tvSwitch.checked && mainPowerOn) {
            tvVisual.classList.add('on');
        } else {
            tvVisual.classList.remove('on');
        }

        // Fridge
        if (fridgeSwitch.checked && mainPowerOn) {
            fridgeVisual.classList.add('on');
        } else {
            fridgeVisual.classList.remove('on');
        }

        // Soundbar
        if (soundbarSwitch.checked && mainPowerOn) {
            soundbarVisual.classList.add('on');
        } else {
            soundbarVisual.classList.remove('on');
        }
    }

    // Main power button click handler
    mainPowerBtn.addEventListener('click', function() {
        mainPowerOn = !mainPowerOn;

        if (mainPowerOn) {
            mainStatus.classList.add('active');
            mainPowerBtn.style.backgroundColor = '#2ecc71';
            mainPowerBtn.innerHTML = '<i class="fas fa-power-off"></i> MAIN POWER ON';
        } else {
            mainStatus.classList.remove('active');
            mainPowerBtn.style.backgroundColor = '#e74c3c';
            mainPowerBtn.innerHTML = '<i class="fas fa-power-off"></i> MAIN POWER OFF';
            // Turn off all appliances when main power is off
            initializeAppliances();
        }

        updateApplianceVisuals();
    });

    // Individual appliance switch handlers
    lightsSwitch.addEventListener('change', updateApplianceVisuals);
    fanSwitch.addEventListener('change', updateApplianceVisuals);
    acSwitch.addEventListener('change', updateApplianceVisuals);
    tvSwitch.addEventListener('change', updateApplianceVisuals);
    fridgeSwitch.addEventListener('change', updateApplianceVisuals);
    soundbarSwitch.addEventListener('change', updateApplianceVisuals);

    // Initialize
    initializeAppliances();

    // Add some random TV flicker when TV is on
    setInterval(() => {
        if (tvSwitch.checked && mainPowerOn) {
            const tvScreen = document.querySelector('.tv-screen');
            const colors = ['#00bcd4', '#4caf50', '#ff5722', '#9c27b0', '#ffeb3b'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            tvScreen.style.backgroundColor = randomColor;
        }
    }, 3000);
});