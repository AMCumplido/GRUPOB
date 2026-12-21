export class ConnectionManager {
    constructor(){
        this.connected = 1;
        this.live =true;
        this.sessionId = `session-${Date.now()}`;
        setInterval(() => this.checkConnection, 2000);
    }
    async checkConnection(){
        try{
        const response = await fetch('/api/connected', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({sessionId: this.sessionId})
        });
        const data = await response.json();
        this.connected = data.connected;
        this.live = true;
        } catch(error){
            this.connected = 0;
            this.live = false;
        }
    }
}

export const connectionManager = new ConnectionManager();