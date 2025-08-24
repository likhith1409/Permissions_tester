document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('login-btn');
    const locationBtn = document.getElementById('location-btn');
    const cameraBtn = document.getElementById('camera-btn');
    const uploadBtn = document.getElementById('upload-btn');
    const ipBtn = document.getElementById('ip-btn');
    const fileInput = document.getElementById('file-input');
    const outputDiv = document.getElementById('output');

    loginBtn.addEventListener('click', () => {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        if (username === 'user' && password === 'password') {
            outputDiv.innerHTML = `<span class="success">Login Success!</span>`;
        } else {
            outputDiv.innerHTML = `<span class="error">Invalid credentials.</span>`;
        }
    });

    locationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                try {
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                    const data = await response.json();
                    outputDiv.innerHTML = `
                        <strong>Location Details:</strong><br>
                        Address: ${data.display_name}
                    `;
                } catch (error) {
                    outputDiv.textContent = 'Could not fetch location details.';
                }
            }, () => {
                outputDiv.textContent = 'Unable to retrieve location.';
            });
        } else {
            outputDiv.textContent = 'Geolocation is not supported by this browser.';
        }
    });

    cameraBtn.addEventListener('click', async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            outputDiv.textContent = 'Camera access granted.';
            // To stop the camera track immediately
            stream.getTracks().forEach(track => track.stop());
        } catch (error) {
            outputDiv.textContent = 'Could not access camera. Error: ' + error.message;
        }
    });

    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    ipBtn.addEventListener('click', async () => {
        try {
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            outputDiv.textContent = `Your IP Address is: ${data.ip}`;
        } catch (error) {
            outputDiv.textContent = 'Could not fetch IP address.';
        }
    });

    fileInput.addEventListener('change', () => {
        const preview = document.getElementById('image-preview');
        preview.innerHTML = '';
        const files = fileInput.files;
        if (files.length > 0) {
            outputDiv.textContent = `${files.length} image(s) selected.`;
            Array.from(files).forEach(file => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.maxWidth = '100px';
                    img.style.margin = '10px';
                    preview.appendChild(img);
                };
                reader.readAsDataURL(file);
            });
        }
    });
});
