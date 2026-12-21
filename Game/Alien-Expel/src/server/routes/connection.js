import express from 'express';
export function createConecctionRouter(conecctionController){
    const router = express.Router();
    router.post('/', conecctionController.heartbeat);
    return router;
}