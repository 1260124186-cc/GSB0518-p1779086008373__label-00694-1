import { CONFIG } from './config.js';

// Helper to encode Base64URL
function base64UrlEncode(str) {
    return btoa(String.fromCharCode(...new Uint8Array(str)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}

function utf8ToUint8Array(str) {
    return new TextEncoder().encode(str);
}

// Minimal JWT Generator for Zhipu AI (Browser-compatible)
async function generateToken(apiKey) {
    try {
        const [id, secret] = apiKey.split('.');
        if (!id || !secret) throw new Error('Invalid API Key format');

        const header = {
            alg: 'HS256',
            sign_type: 'SIGN'
        };

        const payload = {
            api_key: id,
            exp: Date.now() + 3600 * 1000, // 1 hour
            timestamp: Date.now()
        };

        const encodedHeader = base64UrlEncode(utf8ToUint8Array(JSON.stringify(header)));
        const encodedPayload = base64UrlEncode(utf8ToUint8Array(JSON.stringify(payload)));

        const data = new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`);
        const key = await window.crypto.subtle.importKey(
            'raw',
            new TextEncoder().encode(secret),
            { name: 'HMAC', hash: 'SHA-256' },
            false,
            ['sign']
        );

        const signature = await window.crypto.subtle.sign('HMAC', key, data);
        const encodedSignature = base64UrlEncode(signature);

        return `${encodedHeader}.${encodedPayload}.${encodedSignature}`;
    } catch (e) {
        console.error('Token generation failed:', e);
        return null;
    }
}

export const API = {
    async generateWords(levelId) {
        const level = CONFIG.LEVELS[levelId];
        if (!level) throw new Error('Invalid Level');

        const token = await generateToken(CONFIG.API_KEY);
        if (!token) throw new Error('Failed to generate auth token');

        try {
            const response = await fetch(CONFIG.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    model: 'glm-4-flash', // Using a faster/cheaper model for simple tasks
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a phonics teacher. You only output valid JSON arrays of strings.'
                        },
                        {
                            role: 'user',
                            content: level.prompt
                        }
                    ],
                    temperature: 0.7
                })
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error?.message || 'API Request Failed');
            }

            const data = await response.json();
            const content = data.choices[0].message.content;

            // Extract JSON from potential markdown code blocks
            const jsonMatch = content.match(/\[.*\]/s);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            } else {
                return JSON.parse(content);
            }

        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
};
