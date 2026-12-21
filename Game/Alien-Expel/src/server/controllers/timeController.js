export function createTimeController(timeService) {

    function getTime(req, res){
        const time = new Date().toISOString() //quality
        res.json({time});
    }
    return {getTime};
}