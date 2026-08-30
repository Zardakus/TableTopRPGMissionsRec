import { View } from './View.js';

export class PlayerView extends View {
    #playerSelect = document.querySelector('#playerSelect');
    #playerLevel = document.querySelector('#playerLevel');
    #pastPlayedMissionsList = document.querySelector('#pastPlayedMissionsList');

    #playedMissionTemplate;
    #onPlayerSelect;
    #onPlayedMissionRemove;
    #pastPlayedMissionElements = [];

    constructor() {
        super();
        this.init();
    }

    async init() {
        this.#playedMissionTemplate = await this.loadTemplate('./src/view/templates/past-mission.html');
        this.attachPlayerSelectListener();
    }

    registerPlayerSelectCallback(callback) {
        this.#onPlayerSelect = callback;
    }

    registerPlayedMissionRemoveCallback(callback) {
        this.#onPlayedMissionRemove = callback;
    }

    renderPlayerOptions(players) {
        const options = players.map(player => {
            return `<option value="${player.id}">${player.name}</option>`;
        }).join('');

        this.#playerSelect.innerHTML += options;
    }

    renderPlayerDetails(player) {
        this.#playerLevel.value = player.level;
    }

    renderPastPlayedMissions(pastPlayedMissions) {
        if (!this.#playedMissionTemplate) return;

        if (!pastPlayedMissions || pastPlayedMissions.length === 0) {
            this.#pastPlayedMissionsList.innerHTML = '<p class="text-muted">No adventures recorded.</p>';
            return;
        }

        const html = pastPlayedMissions.map(mission => {
            return this.replaceTemplate(this.#playedMissionTemplate, {
                ...mission,
                mission: JSON.stringify(mission)
            });
        }).join('');

        this.#pastPlayedMissionsList.innerHTML = html;
        this.attachPlayedMissionClickHandlers();
    }

    addPastPlayedMission(mission) {

        if (this.#pastPlayedMissionsList.innerHTML.includes('No adventures recorded')) {
            this.#pastPlayedMissionsList.innerHTML = '';
        }

        const playedMissionHtml = this.replaceTemplate(this.#playedMissionTemplate, {
            ...mission,
            mission: JSON.stringify(mission)
        });

        this.#pastPlayedMissionsList.insertAdjacentHTML('afterbegin', playedMissionHtml);

        const newPlayedMission = this.#pastPlayedMissionsList.firstElementChild.querySelector('.past-playedMission');
        newPlayedMission.classList.add('past-playedMission-highlight');

        setTimeout(() => {
            newPlayedMission.classList.remove('past-playedMission-highlight');
        }, 1000);

        this.attachPlayedMissionClickHandlers();
    }

    attachPlayerSelectListener() {
        this.#playerSelect.addEventListener('change', (event) => {
            const playerId = event.target.value ? Number(event.target.value) : null;

            if (playerId) {
                if (this.#onPlayerSelect) {
                    this.#onPlayerSelect(playerId);
                }
            } else {
                this.#playerLevel.value = '';
                this.#pastPlayedMissionsList.innerHTML = '';
            }
        });
    }

    attachPlayedMissionClickHandlers() {
        this.#pastPlayedMissionElements = [];

        const playedMissionElements = document.querySelectorAll('.past-playedMission');

        playedMissionElements.forEach(playedMissionElement => {
            this.#pastPlayedMissionElements.push(playedMissionElement);

            playedMissionElement.onclick = (event) => {

                const mission = JSON.parse(playedMissionElement.dataset.mission);
                const playerId = this.getSelectedPlayerId();
                const element = playedMissionElement.closest('.col-md-6');

                this.#onPlayedMissionRemove({ element, playerId, mission });

                element.style.transition = 'opacity 0.5s ease';
                element.style.opacity = '0';

                setTimeout(() => {
                    element.remove();

                    if (document.querySelectorAll('.past-playedMission').length === 0) {
                        this.renderPastPlayedMissions([]);
                    }

                }, 500);

            }
        });
    }

    getSelectedPlayerId() {
        return this.#playerSelect.value ? Number(this.#playerSelect.value) : null;
    }
}
