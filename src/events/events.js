import { events } from "./constants.js";

export default class Events {


    static onTrainingComplete(callback) {
        document.addEventListener(events.trainingComplete, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchTrainingComplete(data) {
        const event = new CustomEvent(events.trainingComplete, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onRecommend(callback) {
        document.addEventListener(events.recommend, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchRecommend(data) {
        const event = new CustomEvent(events.recommend, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onRecommendationsReady(callback) {
        document.addEventListener(events.recommendationsReady, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchRecommendationsReady(data) {
        const event = new CustomEvent(events.recommendationsReady, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onTrainModel(callback) {
        document.addEventListener(events.modelTrain, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchTrainModel(data) {
        const event = new CustomEvent(events.modelTrain, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onTFVisLogs(callback) {
        document.addEventListener(events.tfvisLogs, (event) => {
            return callback(event.detail);
        });
    }

    static dispatchTFVisLogs(data) {
        const event = new CustomEvent(events.tfvisLogs, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onTFVisorData(callback) {
        document.addEventListener(events.tfvisData, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchTFVisorData(data) {
        const event = new CustomEvent(events.tfvisData, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onProgressUpdate(callback) {
        document.addEventListener(events.modelProgressUpdate, (event) => {
            return callback(event.detail);
        });
    }

    static dispatchProgressUpdate(progressData) {
        const event = new CustomEvent(events.modelProgressUpdate, {
            detail: progressData
        });
        document.dispatchEvent(event);
    }


    static onPlayerSelected(callback) {
        document.addEventListener(events.playerSelected, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchPlayerSelected(data) {
        const event = new CustomEvent(events.playerSelected, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onPlayersUpdated(callback) {
        document.addEventListener(events.playersUpdated, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchPlayersUpdated(data) {
        const event = new CustomEvent(events.playersUpdated, {
            detail: data
        });
        document.dispatchEvent(event);
    }


    static onPlayedMissionAdded(callback) {
        document.addEventListener(events.playedMissionAdded, (event) => {
            return callback(event.detail);
        });
    }
    static dispatchPlayedMissionAdded(data) {
        const event = new CustomEvent(events.playedMissionAdded, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onPlayedMissionRemoved(callback) {
        document.addEventListener(events.playedMissionRemoved, (event) => {
            return callback(event.detail);
        });
    }

    static dispatchEventPlayedMissionRemoved(data) {
        const event = new CustomEvent(events.playedMissionRemoved, {
            detail: data
        });
        document.dispatchEvent(event);
    }

    static onProgressUpdate(callback) {
        document.addEventListener(events.modelProgressUpdate, (event) => {
            return callback(event.detail);
        });
    }
}