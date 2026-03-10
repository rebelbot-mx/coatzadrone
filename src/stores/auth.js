import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user')) || null,
        token: localStorage.getItem('token') || null,
        loading: false,
        error: null,
    }),

    getters: {
        isAuthenticated: (state) => !!state.token,
    },

    actions: {
        async login(email, password) {
            this.loading = true;
            this.error = null;
            try {
                // Adjust the URL if you run PHP on a different port/host (e.g. standard local PHP server on 8000)
                const response = await fetch('http://localhost:8000/api/login.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, password }),
                });

                const data = await response.json();

                if (response.ok && data.jwt) {
                    this.token = data.jwt;
                    this.user = data.user;
                    localStorage.setItem('token', data.jwt);
                    localStorage.setItem('user', JSON.stringify(data.user));
                    return true;
                } else {
                    this.error = data.message || 'Login failed';
                    return false;
                }
            } catch (err) {
                this.error = 'Network error or unable to reach backend.';
                console.error("Login error:", err);
                return false;
            } finally {
                this.loading = false;
            }
        },

        logout() {
            this.user = null;
            this.token = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    }
})
