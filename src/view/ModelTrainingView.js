import { View } from './View.js';

export class ModelView extends View {
    #trainModelBtn = document.querySelector('#trainModelBtn');
    #playedMissionsArrow = document.querySelector('#playedMissionsArrow');
    #playedMissionsDiv = document.querySelector('#playedMissionsDiv');
    #allPlayersPlayedMissionsList = document.querySelector('#allPlayersPlayedMissionsList');
    #runRecommendationBtn = document.querySelector('#runRecommendationBtn');
    #onTrainModel;
    #onRunRecommendation;

    constructor() {
        super();
        this.attachEventListeners();
    }

    registerTrainModelCallback(callback) {
        this.#onTrainModel = callback;
    }
    registerRunRecommendationCallback(callback) {
        this.#onRunRecommendation = callback;
    }

    attachEventListeners() {
        this.#trainModelBtn.addEventListener('click', () => {
            this.#onTrainModel();
        });
        this.#runRecommendationBtn.addEventListener('click', () => {
            this.#onRunRecommendation();
        });

        this.#playedMissionsDiv.addEventListener('click', () => {
            const playedMissionsList = this.#allPlayersPlayedMissionsList;

            const isHidden = window.getComputedStyle(playedMissionsList).display === 'none';

            if (isHidden) {
                playedMissionsList.style.display = 'block';
                this.#playedMissionsArrow.classList.remove('bi-chevron-down');
                this.#playedMissionsArrow.classList.add('bi-chevron-up');
            } else {
                playedMissionsList.style.display = 'none';
                this.#playedMissionsArrow.classList.remove('bi-chevron-up');
                this.#playedMissionsArrow.classList.add('bi-chevron-down');
            }
        });

    }
    enableRecommendButton() {
        this.#runRecommendationBtn.disabled = false;
    }
    updateTrainingProgress(progress) {
        this.#trainModelBtn.disabled = true;
        this.#trainModelBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Divining...';

        if (progress.progress === 100) {
            this.#trainModelBtn.disabled = false;
            this.#trainModelBtn.innerHTML = '<i class="bi bi-stars"></i> Consult the Oracle';
        }
    }

    renderAllPlayersPlayedMissions(players) {
        const html = players.map(player => {
            debugger;
            const playedMissionsHtml = (player.playedMissions || []).map(playedMission => {
                return `<span class="badge bg-dark text-warning border border-warning me-1 mb-1">${playedMission.name}</span>`;
            }).join('');

            return `
                <div class="player-playedMission-summary">
                    <h6 class="rpg-subtitle border-0 mb-1">${player.name} (Lvl: ${player.level})</h6>
                    <div class="playedMissions-badges">
                        ${playedMissionsHtml || '<span class="text-muted">No adventures recorded</span>'}
                    </div>
                </div>
            `;
        }).join('');

        this.#allPlayersPlayedMissionsList.innerHTML = html;
    }
}
