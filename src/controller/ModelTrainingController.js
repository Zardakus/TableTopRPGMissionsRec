export class ModelController {
    #modelView;
    #playerService;
    #events;
    #currentPlayer = null;
    #alreadyTrained = false;
    constructor({
        modelView,
        playerService,
        events,
    }) {
        this.#modelView = modelView;
        this.#playerService = playerService;
        this.#events = events;

        this.init();
    }

    static init(deps) {
        return new ModelController(deps);
    }

    async init() {
        this.setupCallbacks();
    }

    setupCallbacks() {
        this.#modelView.registerTrainModelCallback(this.handleTrainModel.bind(this));
        this.#modelView.registerRunRecommendationCallback(this.handleRunRecommendation.bind(this));

        this.#events.onPlayerSelected((player) => {
            this.#currentPlayer = player;
            if (!this.#alreadyTrained) return
            this.#modelView.enableRecommendButton();
        });

        this.#events.onTrainingComplete(() => {
            this.#alreadyTrained = true;
            if (!this.#currentPlayer) return
            this.#modelView.enableRecommendButton();
        })

        this.#events.onPlayersUpdated(
            async (...data) => {
                return this.refreshPlayersPlayedMissionData(...data);
            }
        );
        this.#events.onProgressUpdate(
            (progress) => {
                this.handleTrainingProgressUpdate(progress);
            }
        );

    }


    async handleTrainModel() {
        const players = await this.#playerService.getPlayers();

        this.#events.dispatchTrainModel(players);
    }

    handleTrainingProgressUpdate(progress) {
        this.#modelView.updateTrainingProgress(progress);
    }
    async handleRunRecommendation() {
        const currentPlayer = this.#currentPlayer;
        const updatedPlayer = await this.#playerService.getPlayerById(currentPlayer.id);
        this.#events.dispatchRecommend(updatedPlayer);
    }

    async refreshPlayersPlayedMissionData({ players }) {
        this.#modelView.renderAllPlayersPlayedMissions(players);
    }
}
