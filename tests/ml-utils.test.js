import { expect, test, describe } from 'vitest';
import { normalize, makeContext } from '../src/ml/utils.js';

describe('ML Utils', () => {
    describe('normalize', () => {
        test('normalizes a value correctly within a range', () => {
            expect(normalize(5, 0, 10)).toBe(0.5);
            expect(normalize(10, 0, 10)).toBe(1);
            expect(normalize(0, 0, 10)).toBe(0);
        });

        test('handles min == max without dividing by zero', () => {
            expect(normalize(5, 5, 5)).toBe(0); 
        });
    });

    describe('makeContext', () => {
        const mockMissions = [
            { id: 1, name: 'Mission A', theme: 'Combat', difficulty: 2, reward: 'Gold', monster: 'Goblins', duration: 2 },
            { id: 2, name: 'Mission B', theme: 'Investigation', difficulty: 8, reward: 'Experience', monster: 'Undead', duration: 4 }
        ];

        const mockPlayers = [
            {
                id: 1, name: 'Player A', level: 1, playedMissions: [
                    { name: 'Mission A' }
                ]
            },
            {
                id: 2, name: 'Player B', level: 9, playedMissions: [
                    { name: 'Mission A' },
                    { name: 'Mission B' }
                ]
            }
        ];

        test('correctly maps min and max continuous values', () => {
            const ctx = makeContext(mockMissions, mockPlayers);
            
            // Player Levels: 1, 9
            expect(ctx.minLevel).toBe(1);
            expect(ctx.maxLevel).toBe(9);

            // Mission Difficulties: 2, 8
            expect(ctx.minDiff).toBe(2);
            expect(ctx.maxDiff).toBe(8);

            // Mission Durations: 2, 4
            expect(ctx.minDur).toBe(2);
            expect(ctx.maxDur).toBe(4);
        });

        test('correctly maps categorical indices', () => {
            const ctx = makeContext(mockMissions, mockPlayers);
            
            expect(ctx.themesIndex).toHaveProperty('Combat');
            expect(ctx.themesIndex).toHaveProperty('Investigation');
            expect(ctx.numThemes).toBe(2);
        });

        test('correctly calculates average player levels per mission', () => {
            const ctx = makeContext(mockMissions, mockPlayers);
            
            // Mission A played by Player A (lvl 1) and Player B (lvl 9) -> Avg = 5
            // Normalized against min 1, max 9: (5 - 1) / (9 - 1) = 4 / 8 = 0.5
            expect(ctx.missionAvgLevelNorm['Mission A']).toBe(0.5);

            // Mission B played by Player B (lvl 9) -> Avg = 9
            // Normalized: (9 - 1) / (9 - 1) = 8 / 8 = 1.0
            expect(ctx.missionAvgLevelNorm['Mission B']).toBe(1.0);
        });
    });
});
