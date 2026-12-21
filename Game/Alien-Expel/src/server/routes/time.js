import express from 'express';
export function createTimeRouter(timeController){
    const router = express.Router();
    router.get('/', timeController.getTime); //no poner los parentesis a timeController.getTime, ya que solo invocamos
    return router;
}