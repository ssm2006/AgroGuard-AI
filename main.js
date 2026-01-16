document.addEventListener('DOMContentLoaded', () => {
    console.log("AgroGuard AI Loaded");

    // --- Image Upload & AI Detection Logic ---
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const fileName = document.getElementById('fileName');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const results = document.getElementById('results');
    const loading = document.getElementById('loading');
    const advisoryBox = document.getElementById('advisoryBox');

    if (imageUpload) {
        imageUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                fileName.textContent = `Selected: ${file.name}`;
                const reader = new FileReader();
                reader.onload = (event) => {
                    previewImg.src = event.target.result;
                    imagePreview.style.display = 'block';
                    analyzeBtn.style.display = 'inline-block';
                    // Scroll to preview
                    imagePreview.scrollIntoView({ behavior: 'smooth', block: 'center' });
                };
                reader.readAsDataURL(file);
            }
        });

        analyzeBtn.addEventListener('click', async () => {
            const file = imageUpload.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('file', file);

            // UI State Change
            analyzeBtn.style.display = 'none';
            loading.style.display = 'block';
            results.style.display = 'none';
            advisoryBox.style.display = 'none';

            try {
                // Simulate network latency for AI processing
                await new Promise(resolve => setTimeout(resolve, 1500));

                const response = await fetch('/analyze', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                
                if (data.error) throw new Error(data.error);

                // Update UI with Detection Data
                document.getElementById('diseaseName').textContent = data.name;
                document.getElementById('confidence').textContent = data.confidence;
                
                const sev = document.getElementById('severity');
                sev.textContent = data.severity;
                // Assign CSS class based on severity
                sev.className = 'tag';
                if (data.severity === 'High' || data.severity === 'Critical') {
                    sev.classList.add('tag-high');
                } else if (data.severity === 'Moderate') {
                    sev.classList.add('tag-med');
                } else {
                    sev.classList.add('tag-low');
                }
                
                document.getElementById('symptoms').textContent = data.symptoms;
                document.getElementById('prevention').textContent = data.prevention;
                document.getElementById('treatment').textContent = data.treatment;

                loading.style.display = 'none';
                results.style.display = 'block';

                // Scroll to results
                results.scrollIntoView({ behavior: 'smooth', block: 'start' });

                // Fetch AI Advisory based on detected crop/disease
                const cropName = data.name.split(' ')[0];
                const advResponse = await fetch('/advisory', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({crop: cropName})
                });
                const advData = await advResponse.json();
                
                document.getElementById('irrigationAdvice').textContent = advData.irrigation;
                document.getElementById('fertilizerAdvice').textContent = advData.fertilizer;
                document.getElementById('pestRisk').textContent = advData.pest_risk;
                advisoryBox.style.display = 'block';

            } catch (err) {
                console.error("Analysis Error:", err);
                alert('Analysis failed. Please try again with a valid image.');
                loading.style.display = 'none';
                analyzeBtn.style.display = 'block';
            }
        });
    }

    // --- Multilingual AI Chatbot Logic ---
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatBox = document.getElementById('chatBox');

    if (sendBtn && chatInput) {
        const sendMessage = async () => {
            const msg = chatInput.value.trim();
            if (!msg) return;

            // Add User Message to UI
            appendMessage('user', msg);
            chatInput.value = '';

            // Add Temporary Bot Loading Message
            const botMsgId = 'bot-' + Date.now();
            appendMessage('bot', '...', botMsgId);

            try {
                const response = await fetch('/chat', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({message: msg})
                });
                const data = await response.json();
                
                // Update Bot Message with actual response
                const botMsgElement = document.getElementById(botMsgId);
                if (botMsgElement) {
                    botMsgElement.innerHTML = data.response;
                }
                chatBox.scrollTop = chatBox.scrollHeight;
            } catch (err) {
                const botMsgElement = document.getElementById(botMsgId);
                if (botMsgElement) botMsgElement.textContent = 'Oops! My AI brain is offline. Try again later.';
            }
        };

        const appendMessage = (sender, text, id = null) => {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${sender}-msg`;
            if (id) msgDiv.id = id;
            msgDiv.innerHTML = text;
            chatBox.appendChild(msgDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        };

        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // --- Marketplace Form Submission ---
    const sellForm = document.getElementById('sellForm');
    if (sellForm) {
        sellForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = sellForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Listing...';

            try {
                const formData = new FormData(sellForm);
                const response = await fetch('/sell', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                
                document.getElementById('msgText').textContent = data.message;
                document.getElementById('sellMessage').style.display = 'block';
                document.getElementById('sellMessage').scrollIntoView({ behavior: 'smooth' });
                
                sellForm.reset();
            } catch (err) {
                alert('Failed to list crop. Please check your connection.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Submit Listing';
            }
        });
    }
});
