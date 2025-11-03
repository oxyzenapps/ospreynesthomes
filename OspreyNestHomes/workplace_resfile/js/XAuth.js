// X (Twitter) Authentication Implementation
class XAuth {
    constructor() {
        this.clientId = "YTZzQW9BNy1Fbk8zd2k0cXFLNWI6MTpjaQ";
        this.clientSecret = "ZmwfQTo-59hJUTQ1PNEutRtS96QvtcBQ8d3igy6R3g7YLbt2Rk";
        this.redirectUri = "https://www.grapevine.work/Grapevine/Index.html?LoginFrom=X";
        this.scopes = "tweet.read tweet.write users.read offline.access";
    }

    generateCodeVerifier() {
        const array = new Uint8Array(32);
        window.crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    }

    generateCodeChallenge(verifier) {
        return verifier; // Using plain method for PKCE
    }

    generateRandomState(length = 32) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let state = '';
        for (let i = 0; i < length; i++) {
            state += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return state;
    }

    initiateAuth() {
        const codeVerifier = this.generateCodeVerifier();
        const codeChallenge = this.generateCodeChallenge(codeVerifier);
        const state = this.generateRandomState();
        
        // Store code_verifier in sessionStorage for later use
        sessionStorage.setItem('code_verifier', codeVerifier);
        
        // Construct the authorization URL
        const authUrl = `https://twitter.com/i/oauth2/authorize?` +
            `response_type=code` +
            `&client_id=${encodeURIComponent(this.clientId)}` +
            `&redirect_uri=${encodeURIComponent(this.redirectUri)}` +
            `&scope=${encodeURIComponent(this.scopes)}` +
            `&state=${state}` +
            `&code_challenge=${codeChallenge}` +
            `&code_challenge_method=plain`;
        
        window.location.href = authUrl;
    }

    async getAccessToken(code) {
        const codeVerifier = sessionStorage.getItem('code_verifier');
        if (!codeVerifier) {
            throw new Error('No code verifier found');
        }

        try {
            console.log('Sending token request with code:', code);
            console.log('Code verifier:', codeVerifier);

            // Use our backend endpoint instead of calling Twitter directly
            const response = await fetch('/web/GenerateXAuthToken', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Accept': 'application/json'
                },
                body: new URLSearchParams({
                    code: code,
                    code_verifier: codeVerifier
                })
            });

            console.log('Response status:', response.status);
            console.log('Response headers:', Object.fromEntries(response.headers.entries()));

            const responseText = await response.text();
            console.log('Response text:', responseText);
            
            // Check if the response is HTML (indicating a redirect to Twitter's web interface)
            if (responseText.trim().toLowerCase().startsWith('<!doctype html>')) {
                console.error('Received HTML response:', responseText.substring(0, 500) + '...');
                throw new Error('Received HTML response instead of JSON. Please check the backend implementation.');
            }

            let data;
            try {
                data = JSON.parse(responseText);
                console.log('Parsed response data:', data);
            } catch (e) {
                console.error('Failed to parse response as JSON:', e);
                console.error('Response text:', responseText);
                throw new Error('Invalid JSON response from server: ' + e.message);
            }

            if (!data.access_token) {
                console.error('No access token in response:', data);
                throw new Error('No access token received in response');
            }

            // Store tokens securely
            localStorage.setItem('x_access_token', data.access_token);
            if (data.refresh_token) {
                localStorage.setItem('x_refresh_token', data.refresh_token);
            }

            console.log('Successfully obtained access token');

            // Get user info to verify the token
            console.log('Fetching user info...');
            const userResponse = await fetch('https://api.twitter.com/2/users/me', {
                headers: {
                    'Authorization': `Bearer ${data.access_token}`,
                    'Accept': 'application/json'
                }
            });

            console.log('User info response status:', userResponse.status);
            if (!userResponse.ok) {
                const errorText = await userResponse.text();
                console.error('Failed to get user info:', errorText);
                throw new Error('Failed to get user info: ' + errorText);
            }

            const userData = await userResponse.json();
            console.log('User data:', userData);
            if (!userData.data) {
                throw new Error('Invalid user data response');
            }

            localStorage.setItem('x_user_id', userData.data.id);
            localStorage.setItem('x_username', userData.data.username);

            return {
                access_token: data.access_token,
                refresh_token: data.refresh_token,
                user: userData.data
            };
        } catch (error) {
            console.error('Authentication failed:', error);
            throw error;
        }
    }

    async postTweet(text) {
        const accessToken = localStorage.getItem('x_access_token');
        if (!accessToken) {
            throw new Error('No access token found. Please authenticate first.');
        }

        try {
            const response = await fetch('https://api.twitter.com/2/tweets', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ text: text })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(JSON.stringify(error));
            }

            return await response.json();
        } catch (error) {
            console.error('Failed to post tweet:', error);
            throw error;
        }
    }
}

// Usage example:
const xAuth = new XAuth();

// To initiate login:
$(document).on("click", "#twitter-login", function () {
    xAuth.initiateAuth();
});

// To handle the callback:
if (window.location.search.includes('code=')) {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    console.log('Authorization code received:', code);
    xAuth.getAccessToken(code)
        .then(() => {
            xAuth.postTweet('Hello, X!')
                .then(response => {
                    console.log('Tweet posted successfully:', response);
                })
                .catch(error => {
                    console.error('Failed to post tweet:', error);
                }); 
            //window.location.href = '/Grapevine/Index.html';
        })
        .catch(error => {
            console.error('Authentication failed:', error);
            alert('Authentication failed: ' + error.message);
        });
}
 
// To post a tweet:
 