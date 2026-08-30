export class MissionService {
    async getMissions() {
        const response = await fetch('./data/missions.json');
        return await response.json();
    }

    async getMissionById(id) {
        const missions = await this.getMissions();
        return missions.find(mission => mission.id === id);
    }

    async getMissionsByIds(ids) {
        const missions = await this.getMissions();
        return missions.filter(mission => ids.includes(mission.id));
    }
}
