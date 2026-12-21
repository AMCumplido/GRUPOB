import Phaser from 'phaser';
import { BotonesUI } from '../utils/BotonesUI.js';
import { Sonidos } from '../utils/Sonidos.js';
import {connectionManager} from "../managers/ConnectionManager.js";

export class HUDScene extends Phaser.Scene {
    constructor() {
        super('HUDScene');
    }

    create() {
        Sonidos.vincularEscena(this);
        this.add.rectangle(960, 55, 1920, 110, 0x111122, 0.95)
            .setStrokeStyle(3, 0x884adf);

        this.add.text(60, 22, 'VITALIDAD HÉROE', {
            fontSize: '20px',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            color: '#8fcf35'
        });

        this.anchoStamina = 400;
        this.add.rectangle(60, 65, this.anchoStamina, 28, 0x222233)
            .setOrigin(0, 0.5)
            .setStrokeStyle(2, 0xffffff);

        this.barraStamina = this.add.rectangle(62, 65, this.anchoStamina - 4, 24, 0x8fcf35)
            .setOrigin(0, 0.5);

        const gameScene = this.scene.get('GameScene');
        gameScene.events.on('actualizarStamina', (porcentaje) => {
            this.barraStamina.width = (this.anchoStamina - 4) * Phaser.Math.Clamp(porcentaje, 0, 1);
        });

        this.tiempoRestante = 180;

        this.textoTiempo = this.add.text(960, 55, '03:00', {
            fontSize: '52px',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.time.addEvent({
            delay: 1000,
            callback: this.actualizarReloj,
            callbackScope: this,
            loop: true
        });

        BotonesUI.crearBotonCircular(this, 1840, 55, 'II', () => {
            this.scene.pause('GameScene');
            this.scene.pause();
            this.scene.launch('PauseScene');
            this.scene.bringToTop('PauseScene');
        }, 100 , 0x8fcf35, 'button');
    }

    actualizarReloj() {
        this.tiempoRestante--;

        if (this.tiempoRestante <= 0) {
            this.tiempoRestante = 0;
            this.textoTiempo.setText('00:00');

            // Congelamos la partida y el HUD detrás, y superponemos GameOverScene
            this.scene.pause('GameScene');
            this.scene.pause('HUDScene');
            this.scene.launch('GameOverScene', { ganador: 'JUGADOR 2', motivo: 'tiempo' });
            this.scene.bringToTop('GameOverScene');
            return;
        }

        // Últimos 15 s: musica-juego baja al 30% en 5 s y musica-timeout sube de 0 al 100% en 5 s
        if (this.tiempoRestante === 15) {
            Sonidos.fundirMusica(this, 'musica-juego', 0.3, 5000);
        }
        // A falta de 11 s: entra musica-timeout subiendo de 0 al 100% en 5 s
        if (this.tiempoRestante === 11) {
            Sonidos.reproducirMusica(this, 'musica-timeout', { volumen: 1, fadeIn: 5000, desdeInicio: true });
        }

        // Últimos 5 s: efecto de reloj (se corta justo al llegar a 0)
        if (this.tiempoRestante === 5) {
            Sonidos.reproducir(this, 'reloj', { duracion: 5000, vincular: true });
        }

        const minutos = Math.floor(this.tiempoRestante / 60);
        const segundos = this.tiempoRestante % 60;
        this.textoTiempo.setText(`${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`);

        if (this.tiempoRestante <= 30) {
            this.textoTiempo.setColor('#ff4444');
        }
    }
}
