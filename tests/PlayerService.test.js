// @vitest-environment jsdom
import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { PlayerService } from '../src/service/PlayerService.js';

describe('PlayerService', () => {
    let service;

    beforeEach(() => {
        service = new PlayerService();
        global.fetch = vi.fn();
        sessionStorage.clear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    const mockPlayers = [
        { id: 1, name: 'Player 1', level: 10, playedMissions: [] },
        { id: 2, name: 'Player 2', level: 5, playedMissions: [] }
    ];

    test('getDefaultPlayers fetches json and stores in sessionStorage', async () => {
        global.fetch.mockResolvedValueOnce({
            json: async () => mockPlayers
        });

        const players = await service.getDefaultPlayers();
        
        expect(global.fetch).toHaveBeenCalledWith('./data/players.json');
        expect(players).toEqual(mockPlayers);

        // Verify it was saved to sessionStorage
        const stored = JSON.parse(sessionStorage.getItem('ttrpg-academy-players'));
        expect(stored).toEqual(mockPlayers);
    });

    test('getPlayers retrieves from sessionStorage', async () => {
        sessionStorage.setItem('ttrpg-academy-players', JSON.stringify(mockPlayers));
        
        const players = await service.getPlayers();
        expect(players).toEqual(mockPlayers);
    });

    test('getPlayerById returns correct player', async () => {
        sessionStorage.setItem('ttrpg-academy-players', JSON.stringify(mockPlayers));
        
        const player = await service.getPlayerById(2);
        expect(player).toEqual(mockPlayers[1]);
    });

    test('addPlayer pushes to the beginning of storage', async () => {
        sessionStorage.setItem('ttrpg-academy-players', JSON.stringify([mockPlayers[0]]));
        
        const newPlayer = { id: 3, name: 'Player 3' };
        await service.addPlayer(newPlayer);
        
        const stored = JSON.parse(sessionStorage.getItem('ttrpg-academy-players'));
        expect(stored[0]).toEqual(newPlayer);
        expect(stored).toHaveLength(2);
    });

    test('updatePlayer modifies existing player', async () => {
        sessionStorage.setItem('ttrpg-academy-players', JSON.stringify(mockPlayers));
        
        const updated = { id: 2, level: 6 };
        const result = await service.updatePlayer(updated);
        
        const stored = JSON.parse(sessionStorage.getItem('ttrpg-academy-players'));
        const storedPlayer = stored.find(p => p.id === 2);
        
        expect(storedPlayer.level).toBe(6);
        expect(storedPlayer.name).toBe('Player 2'); // name is preserved
        expect(result.level).toBe(6);
    });
});
