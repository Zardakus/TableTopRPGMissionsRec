export class MissionController {
    #missionView;
    #currentPlayer = null;
    #events;
    #missionService;
    constructor({
        missionView,
        events,
        missionService
    }) {
        this.#missionView = missionView;
        this.#missionService = missionService;
        this.#events = events;
        this.init();
    }

    static init(deps) {
        return new MissionController(deps);
    }

    async init() {
        this.setupCallbacks();
        this.setupEventListeners();
        const missions = await this.#missionService.getMissions();
        this.#missionView.render(missions, true);
    }

    setupEventListeners() {

        this.#events.onPlayerSelected((player) => {
            this.#currentPlayer = player;
            this.#missionView.onPlayerSelected(player);
            this.#events.dispatchRecommend(player)
        })

        this.#events.onRecommendationsReady(({ recommendations }) => {
            this.#missionView.render(recommendations, false);
        });
    }

    setupCallbacks() {
        this.#missionView.registerPlayMissionCallback(this.handlePlayMission.bind(this));
    }

    async handlePlayMission(mission) {
        const player = this.#currentPlayer;
        this.#events.dispatchPlayedMissionAdded({ player, mission });
    }

}
