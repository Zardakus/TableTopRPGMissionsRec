import { View } from './View.js';

export class MissionView extends View {
    // DOM elements
    #missionList = document.querySelector('#missionList');

    #buttons;
    // Templates and callbacks
    #missionTemplate;
    #onPlayMission;

    constructor() {
        super();
        this.init();
    }

    async init() {
        this.#missionTemplate = await this.loadTemplate('./src/view/templates/mission-card.html');
    }

    onPlayerSelected(player) {
        // Enable buttons if a player is selected, otherwise disable them
        this.setButtonsState(player.id ? false : true);
    }

    registerPlayMissionCallback(callback) {
        this.#onPlayMission = callback;
    }

    render(missions, disableButtons = true) {
        if (!this.#missionTemplate) return;
        const html = missions.map(mission => {
            return this.replaceTemplate(this.#missionTemplate, {
                ...mission,
                mission: JSON.stringify(mission)
            });
        }).join('');

        this.#missionList.innerHTML = html;
        this.attachPlayButtonListeners();

        // Disable all buttons by default
        this.setButtonsState(disableButtons);
    }

    setButtonsState(disabled) {
        if (!this.#buttons) {
            this.#buttons = document.querySelectorAll('.play-now-btn');
        }
        this.#buttons.forEach(button => {
            button.disabled = disabled;
        });
    }

    attachPlayButtonListeners() {
        this.#buttons = document.querySelectorAll('.play-now-btn');
        this.#buttons.forEach(button => {

            button.addEventListener('click', (event) => {
                const mission = JSON.parse(button.dataset.mission);
                const originalText = button.innerHTML;

                button.innerHTML = '<i class="bi bi-check-circle-fill"></i> Added';
                button.classList.remove('btn-primary');
                button.classList.add('btn-success');
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.classList.remove('btn-success');
                    button.classList.add('btn-primary');
                }, 500);
                this.#onPlayMission(mission, button);

            });
        });
    }
}
