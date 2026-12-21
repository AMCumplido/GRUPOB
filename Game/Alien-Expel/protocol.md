# Emparejamiento
- Conecto y soy el primero.
`{'type': 'warning'}` . Servidor -> Cliente
- Correcto y hay otra persona.
`{'type': 'start', side}` . Servidor -> Ambos jugadores de la sala. Izquierda primero, derecha segundo.

# Durante el juego
- Lanzamiento de pelota
`{'type': 'launch', x, y, vx, vy}` Servidor a ambos.
- Movimiento de jugador paddle
  `{'type': 'paddle', y}` . Cliente -> Servidor -> Al otro cliente.
- Golpe a pelota
`{'type': 'hit', x, y, vx, vy}` . Cliente -> Servidor -> Al otro cliente.
- Gol
  `{'type': 'goal'}` . Cliente -> Servidor -> Al otro cliente.

# Terminar partida
- Alguien ganó
  `{'type': 'gameOver', winner}` . Servidor a ambos.
- Alguien se desconectó
  `{'type': 'oppenentLeft'}` . Servidor -> Al otro.
