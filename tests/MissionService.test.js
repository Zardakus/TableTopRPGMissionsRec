// @vitest-environment jsdom
import { describe, test, expect, vi, beforeEach } from 'vitest';
import { MissionService } from '../src/service/MissionService.js';

describe('MissionService', () => {
    let service;

    beforeEach(() => {
        service = new MissionService();
        // Mock global fetch
        global.fetch = vi.fn();
    });

    const mockMissions = [
        { id: 1, name: 'Mission 1' },
        { id: 2, name: 'Mission 2' },
        { id: 3, name: 'Mission 3' }
    ];

    test('getMissions fetches and returns json', async () => {
        global.fetch.mockResolvedValueOnce({
            json: async () => mockMissions
        });

        const missions = await service.getMissions();
        
        expect(global.fetch).toHaveBeenCalledWith('./data/missions.json');
        expect(missions).toEqual(mockMissions);
        expect(missions).toHaveLength(3);
    });

    test('getMissionById returns a single mission', async () => {
        global.fetch.mockResolvedValueOnce({
            json: async () => mockMissions
        });

        const mission = await service.getMissionById(2);
        
        expect(mission).toEqual({ id: 2, name: 'Mission 2' });
    });

    test('getMissionsByIds returns matched missions', async () => {
        global.fetch.mockResolvedValueOnce({
            json: async () => mockMissions
        });

        const missions = await service.getMissionsByIds([1, 3]);
        
        expect(missions).toEqual([
            { id: 1, name: 'Mission 1' },
            { id: 3, name: 'Mission 3' }
        ]);
    });
});
