export class PlayerService {
    #storageKey = 'ttrpg-academy-players';

    async getDefaultPlayers() {
        const response = await fetch('./data/players.json');
        const players = await response.json();
        this.#setStorage(players);

        return players;
    }

    async getPlayers() {
        const players = this.#getStorage();
        return players;
    }

    async getPlayerById(playerId) {
        const players = this.#getStorage();
        return players.find(player => player.id === playerId);
    }

    async updatePlayer(player) {
        const players = this.#getStorage();
        const playerIndex = players.findIndex(p => p.id === player.id);

        players[playerIndex] = { ...players[playerIndex], ...player };
        this.#setStorage(players);

        return players[playerIndex];
    }

    async addPlayer(player) {
        const players = this.#getStorage();
        this.#setStorage([player, ...players]);
    }

    #getStorage() {
        const data = sessionStorage.getItem(this.#storageKey);
        return data ? JSON.parse(data) : [];
    }

    #setStorage(data) {
        sessionStorage.setItem(this.#storageKey, JSON.stringify(data));
    }


}
