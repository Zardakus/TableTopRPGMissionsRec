import { PlayerController } from './controller/PlayerController.js';
import { MissionController } from './controller/MissionController.js';
import { ModelController } from './controller/ModelTrainingController.js';
import { TFVisorController } from './controller/TFVisorController.js';
import { TFVisorView } from './view/TFVisorView.js';
import { PlayerService } from './service/PlayerService.js';
import { MissionService } from './service/MissionService.js';
import { PlayerView } from './view/PlayerView.js';
import { MissionView } from './view/MissionView.js';
import { ModelView } from './view/ModelTrainingView.js';
import Events from './events/events.js';
import { WorkerController } from './controller/WorkerController.js';

// Create shared services
const playerService = new PlayerService();
const missionService = new MissionService();

// Create views
const playerView = new PlayerView();
const missionView = new MissionView();
const modelView = new ModelView();
const tfVisorView = new TFVisorView();
const mlWorker = new Worker('/src/workers/modelTrainingWorker.js', { type: 'module' });

// Set up worker message handler
const w = WorkerController.init({
    worker: mlWorker,
    events: Events
});

const players = await playerService.getDefaultPlayers();
w.triggerTrain(players);


ModelController.init({
    modelView,
    playerService,
    events: Events,
});

TFVisorController.init({
    tfVisorView,
    events: Events,
});

MissionController.init({
    missionView,
    playerService,
    missionService,
    events: Events,
});


const playerController = PlayerController.init({
    playerView,
    playerService,
    missionService,
    events: Events,
});


playerController.renderPlayers({
    "id": 99,
    "name": "Erick",
    "level": 1,
    "playedMissions": []
});