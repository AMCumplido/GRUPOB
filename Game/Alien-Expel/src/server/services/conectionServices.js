export function createConectionServices(){
    const session = new Map();

    function updateConnection(sessionId){
        const now = Date.now();
        session.set(sessionId, now);

        return session.size;
    }
    return {updateConnection};
}