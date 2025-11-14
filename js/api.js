const API_URL = "http://localhost:8080";

const api = {
    async get(url) {
        return fetch(API_URL + url).then(r => r.json());
    },

    async post(url, data) {
        return fetch(API_URL + url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        }).then(r => r.json());
    },

    async delete(url) {
        return fetch(API_URL + url, {method: "DELETE"});
    }
};
