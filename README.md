# Discord Bot

Bot de Discord con funcionalidades de **moderación**, **bienvenidas**, **música** y **utilidades**.

## Funcionalidades

### Moderación
| Comando | Descripción |
|---------|-------------|
| `/kick` | Expulsa a un usuario del servidor |
| `/ban` | Banea a un usuario del servidor |
| `/mute` | Silencia temporalmente a un usuario |
| `/unmute` | Quita el silencio a un usuario |
| `/clear` | Elimina mensajes del canal (1-100) |

### Bienvenidas
- Mensaje automático con embed enriquecido cuando un usuario entra al servidor (incluye fecha de creación de cuenta y servidor)
- Mensaje automático cuando un usuario sale del servidor (incluye roles que tenía y fecha de ingreso)

### Música
| Comando | Descripción |
|---------|-------------|
| `/play` | Reproduce una canción de YouTube (URL o búsqueda) |
| `/skip` | Salta la canción actual |
| `/stop` | Detiene la música y desconecta del canal de voz |
| `/pause` | Pausa la canción actual |
| `/resume` | Reanuda la canción pausada |
| `/nowplaying` | Muestra la canción que se está reproduciendo |
| `/queue` | Muestra la cola de reproducción |

### Utilidades
| Comando | Descripción |
|---------|-------------|
| `/ping` | Muestra la latencia del bot y de la API |
| `/userinfo` | Muestra información detallada de un usuario |
| `/serverinfo` | Muestra información del servidor |
| `/avatar` | Muestra el avatar de un usuario en alta resolución |
| `/help` | Lista todos los comandos disponibles organizados por categoría |

## Requisitos

- [Node.js](https://nodejs.org/) v16.9.0 o superior
- Una [aplicación de Discord](https://discord.com/developers/applications) con un bot creado

## Instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/TheDominicYT/Veyron-Code.git
   cd Veyron-Code
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Edita el archivo `.env` con tus valores:
   - `DISCORD_TOKEN` — Token del bot de Discord
   - `CLIENT_ID` — ID de la aplicación
   - `GUILD_ID` — ID del servidor (opcional, para registrar comandos en un servidor específico)
   - `WELCOME_CHANNEL_ID` — ID del canal de bienvenidas

4. **Registra los comandos slash:**
   ```bash
   node src/deploy-commands.js
   ```

5. **Inicia el bot:**
   ```bash
   npm start
   ```

## Desarrollo

Para desarrollo con recarga automática:
```bash
npm run dev
```

## Permisos del Bot

Asegúrate de que el bot tenga los siguientes permisos en tu servidor:
- Kick Members
- Ban Members
- Moderate Members
- Manage Messages
- Send Messages
- Connect (voz)
- Speak (voz)

## Estructura del Proyecto

```
src/
├── index.js                  # Punto de entrada
├── deploy-commands.js        # Script para registrar comandos slash
├── commands/
│   ├── moderation/
│   │   ├── kick.js
│   │   ├── ban.js
│   │   ├── mute.js
│   │   ├── unmute.js
│   │   └── clear.js
│   ├── music/
│   │   ├── play.js
│   │   ├── skip.js
│   │   ├── stop.js
│   │   ├── pause.js
│   │   ├── resume.js
│   │   ├── nowplaying.js
│   │   └── queue.js
│   └── utility/
│       ├── ping.js
│       ├── userinfo.js
│       ├── serverinfo.js
│       ├── avatar.js
│       └── help.js
├── events/
│   ├── ready.js
│   ├── interactionCreate.js
│   ├── guildMemberAdd.js
│   └── guildMemberRemove.js
└── utils/
    ├── musicQueue.js
    └── musicPlayer.js
```

## Licencia

MIT
