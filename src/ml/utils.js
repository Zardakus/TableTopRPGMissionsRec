export const normalize = (value, min, max) => (value - min) / ((max - min) || 1);

export function makeContext(missions, players) {
    const levels = players.map(p => p.level)
    const difficulties = missions.map(m => m.difficulty)
    const durations = missions.map(m => m.duration)

    const minLevel = Math.min(...levels)
    const maxLevel = Math.max(...levels)

    const minDiff = Math.min(...difficulties)
    const maxDiff = Math.max(...difficulties)

    const minDur = Math.min(...durations)
    const maxDur = Math.max(...durations)

    const themes = [...new Set(missions.map(m => m.theme))]
    const rewards = [...new Set(missions.map(m => m.reward))]
    const monsters = [...new Set(missions.map(m => m.monster))]

    const themesIndex = Object.fromEntries(themes.map((t, index) => [t, index]))
    const rewardsIndex = Object.fromEntries(rewards.map((r, index) => [r, index]))
    const monstersIndex = Object.fromEntries(monsters.map((m, index) => [m, index]))

    const midLevel = (minLevel + maxLevel) / 2
    const levelSums = {}
    const levelCounts = {}

    players.forEach(player => {
        (player.playedMissions || []).forEach(m => {
            levelSums[m.name] = (levelSums[m.name] || 0) + player.level
            levelCounts[m.name] = (levelCounts[m.name] || 0) + 1
        })
    })

    const missionAvgLevelNorm = Object.fromEntries(
        missions.map(mission => {
            const avg = levelCounts[mission.name] ?
                levelSums[mission.name] / levelCounts[mission.name] :
                midLevel

            return [mission.name, normalize(avg, minLevel, maxLevel)]
        })
    )

    return {
        missions,
        players,
        themesIndex,
        rewardsIndex,
        monstersIndex,
        missionAvgLevelNorm,
        minLevel,
        maxLevel,
        minDiff,
        maxDiff,
        minDur,
        maxDur,
        numThemes: themes.length,
        numRewards: rewards.length,
        numMonsters: monsters.length,
        // difficulty + duration + level + themes + rewards + monsters
        dimentions: 3 + themes.length + rewards.length + monsters.length
    }
}
