import 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js';
import { workerEvents } from '../events/constants.js';
import { normalize, makeContext } from '../ml/utils.js';

let _globalCtx = {};
let _model = null;

const WEIGHTS = {
    theme: 0.4,
    difficulty: 0.2,
    reward: 0.2,
    monster: 0.1,
    duration: 0.1,
    level: 0.1
};

const oneHotWeighted = (index, length, weight) =>
    tf.oneHot(index, length).cast('float32').mul(weight)

function encodeMission(mission, context) {
    const difficulty = tf.tensor1d([
        normalize(mission.difficulty, context.minDiff, context.maxDiff) * WEIGHTS.difficulty
    ])
    const duration = tf.tensor1d([
        normalize(mission.duration, context.minDur, context.maxDur) * WEIGHTS.duration
    ])
    const level = tf.tensor1d([
        (context.missionAvgLevelNorm[mission.name] ?? 0.5) * WEIGHTS.level
    ])

    const theme = oneHotWeighted(context.themesIndex[mission.theme], context.numThemes, WEIGHTS.theme)
    const reward = oneHotWeighted(context.rewardsIndex[mission.reward], context.numRewards, WEIGHTS.reward)
    const monster = oneHotWeighted(context.monstersIndex[mission.monster], context.numMonsters, WEIGHTS.monster)

    return tf.concat1d([difficulty, duration, level, theme, reward, monster])
}

function encodePlayer(player, context) {
    if (player.playedMissions.length) {
        return tf.stack(
            player.playedMissions.map(
                mission => encodeMission(mission, context)
            )
        )
            .mean(0)
            .reshape([1, context.dimentions])
    }

    return tf.concat1d([
        tf.zeros([2]), // difficulty, duration ignoradas
        tf.tensor1d([normalize(player.level, context.minLevel, context.maxLevel) * WEIGHTS.level]),
        tf.zeros([context.numThemes]),
        tf.zeros([context.numRewards]),
        tf.zeros([context.numMonsters])
    ]).reshape([1, context.dimentions])
}

function createTrainingData(context) {
    const inputs = []
    const labels = []
    context.players
        .filter(u => (u.playedMissions || []).length)
        .forEach(player => {
            const playerVector = encodePlayer(player, context).dataSync()
            context.missions.forEach(mission => {
                const missionVector = encodeMission(mission, context).dataSync()
                const label = (player.playedMissions || []).some(
                    playedMission => playedMission.name === mission.name ? 1 : 0
                )
                inputs.push([...playerVector, ...missionVector])
                labels.push(label)
            })
        })

    return {
        xs: tf.tensor2d(inputs),
        ys: tf.tensor2d(labels, [labels.length, 1]),
        inputDimention: context.dimentions * 2
    }
}

async function configureNeuralNetAndTrain(trainData) {
    const model = tf.sequential()
    model.add(tf.layers.dense({
        inputShape: [trainData.inputDimention],
        units: 128,
        activation: 'relu'
    }))
    model.add(tf.layers.dense({ units: 64, activation: 'relu' }))
    model.add(tf.layers.dense({ units: 32, activation: 'relu' }))
    model.add(tf.layers.dense({ units: 1, activation: 'sigmoid' }))

    model.compile({
        optimizer: tf.train.adam(0.01),
        loss: 'binaryCrossentropy',
        metrics: ['accuracy']
    })

    await model.fit(trainData.xs, trainData.ys, {
        epochs: 100,
        batchSize: 32,
        shuffle: true,
        callbacks: {
            onEpochEnd: (epoch, logs) => {
                postMessage({
                    type: workerEvents.trainingLog,
                    epoch: epoch,
                    loss: logs.loss,
                    accuracy: logs.acc
                });
            }
        }
    })

    return model
}

async function trainModel({ players }) {
    console.log('Training model with players:', players);
    postMessage({ type: workerEvents.progressUpdate, progress: { progress: 1 } });
    const missions = await (await fetch('/data/missions.json')).json()

    const context = makeContext(missions, players)
    context.missionVectors = missions.map(mission => {
        return {
            name: mission.name,
            meta: { ...mission },
            vector: encodeMission(mission, context).dataSync()
        }
    })

    _globalCtx = context

    const trainData = createTrainingData(context)
    _model = await configureNeuralNetAndTrain(trainData)

    postMessage({ type: workerEvents.progressUpdate, progress: { progress: 100 } });
    postMessage({ type: workerEvents.trainingComplete });
}

function recommend({ player }) {
    if (!_model) return;
    const context = _globalCtx
    const playerVector = encodePlayer(player, context).dataSync()

    const inputs = context.missionVectors.map(({ vector }) => {
        return [...playerVector, ...vector]
    })

    const inputTensor = tf.tensor2d(inputs)
    const predictions = _model.predict(inputTensor)

    const scores = predictions.dataSync()
    const recommendations = context.missionVectors.map((item, index) => {
        return {
            ...item.meta,
            name: item.name,
            score: scores[index]
        }
    })

    const sortedItems = recommendations.sort((a, b) => b.score - a.score)

    postMessage({
        type: workerEvents.recommend,
        player,
        recommendations: sortedItems
    });
}

const handlers = {
    [workerEvents.trainModel]: trainModel,
    [workerEvents.recommend]: recommend,
};

self.onmessage = e => {
    const { action, ...data } = e.data;
    if (handlers[action]) handlers[action](data);
};
