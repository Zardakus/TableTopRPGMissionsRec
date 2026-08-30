export class PlayerController {
    #playerService;
    #playerView;
    #events;
    constructor({
        playerView,
        playerService,
        events,
    }) {
        this.#playerView = playerView;
        this.#playerService = playerService;
        this.#events = events;
    }

    static init(deps) {
        return new PlayerController(deps);
    }

    async renderPlayers(nonTrainedPlayer) {
        const players = await this.#playerService.getDefaultPlayers();

        this.#playerService.addPlayer(nonTrainedPlayer);
        const defaultAndNonTrained = [nonTrainedPlayer, ...players];

        this.#playerView.renderPlayerOptions(defaultAndNonTrained);
        this.setupCallbacks();
        this.setupPlayedMissionObserver();

        this.#events.dispatchPlayersUpdated({ players: defaultAndNonTrained });

    }

    setupCallbacks() {
        this.#playerView.registerPlayerSelectCallback(this.handlePlayerSelect.bind(this));
        this.#playerView.registerPlayedMissionRemoveCallback(this.handlePlayedMissionRemove.bind(this));
    }

    setupPlayedMissionObserver() {

        this.#events.onPlayedMissionAdded(
            async (...data) => {
                return this.handlePlayedMissionAdded(...data);
            }
        );

    }

    async handlePlayerSelect(playerId) {
        const player = await this.#playerService.getPlayerById(playerId);
        this.#events.dispatchPlayerSelected(player);
        return this.displayPlayerDetails(player);
    }

    async handlePlayedMissionAdded({ player, mission }) {
        const updatedPlayer = await this.#playerService.getPlayerById(player.id);
        updatedPlayer.playedMissions = updatedPlayer.playedMissions || [];
        updatedPlayer.playedMissions.push({
            ...mission
        })

        await this.#playerService.updatePlayer(updatedPlayer);

        const lastPlayedMission = updatedPlayer.playedMissions[updatedPlayer.playedMissions.length - 1];
        this.#playerView.addPastPlayedMission(lastPlayedMission);
        this.#events.dispatchPlayersUpdated({ players: await this.#playerService.getPlayers() });
    }

    async handlePlayedMissionRemove({ playerId, mission }) {
        const player = await this.#playerService.getPlayerById(playerId);
        player.playedMissions = player.playedMissions || [];
        const index = player.playedMissions.findIndex(item => item.id === mission.id);

        if (index !== -1) {
            player.playedMissions.splice(index, 1); // directly remove one item at the found index
            await this.#playerService.updatePlayer(player);

            const updatedPlayers = await this.#playerService.getPlayers();
            this.#events.dispatchPlayersUpdated({ players: updatedPlayers });
        }
    }


    async displayPlayerDetails(player) {
        this.#playerView.renderPlayerDetails(player);
        this.#playerView.renderPastPlayedMissions(player.playedMissions || []);

    }

    getSelectedPlayerId() {
        return this.#playerView.getSelectedPlayerId();
    }
}
