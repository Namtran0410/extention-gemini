const apiKey = "AIzaSyAB3Hii-";

// Hàm gọi Gemini API
async function getGeminiResponse(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const data = {
        contents: [{
            parts: [{ text: prompt }]
        }]
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.candidates && result.candidates.length > 0) {
            return result.candidates[0].content.parts[0].text;
        } else {
            return 'Không nhận được câu trả lời từ Gemini.';
        }
    } catch (error) {
        console.error('Lỗi khi gọi Gemini API:', error);
        return 'Đã xảy ra lỗi khi kết nối đến Gemini.';
    }
}

// Khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', function () {
    const promptInput = document.getElementById('promptInput');
    const askButton = document.getElementById('askGeminiBtn');
    const resArea = document.getElementById('responseArea');

    askButton.addEventListener('click', async function () {
        const prompt = promptInput.value.trim();

        if (!prompt) {
            resArea.textContent = "Vui lòng nhập câu hỏi.";
            return;
        }

        askButton.disabled = true;
        resArea.textContent = "Đang gửi câu hỏi đến Gemini...";

        const reply = await getGeminiResponse(prompt);

        resArea.textContent = reply;
        askButton.disabled = false;
    });
});
