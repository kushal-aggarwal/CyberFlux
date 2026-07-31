# CyberFlux

A custom desktop mini offline music player built with HTML, CSS, JavaScript.

The project was built as a personal learning project to explore Electron desktop app development while creating a music player that feels unique and enjoyable to use with polished user experience, custom UI design, and smooth animations.

## Features

* Dynamic song loading from a local music folder
* Search songs instantly
* Shuffle mode
* Repeat mode
* Custom volume slider
* Custom progress bar
* Custom scrollbar
* Album art support
* Album art transition animations
* Menu transition animations
* Current song highlighting
* Automatic scroll to currently playing song
* Volume persistence
* Playback position persistence
* Current song persistence
* Keyboard shortcuts

### Keyboard Shortcuts

| Key         | Action                  |
| ----------- | ----------------------- |
| Space       | Play / Pause            |
| M           | Mute / Unmute           |
| Left Arrow  | Previous Song           |
| Right Arrow | Next Song               |
| J           | Seek Backward 5 Seconds |
| L           | Seek Forward 5 Seconds  |

## What's in this repo

| File / Folder       | Purpose                                           |
| ------------------- | ------------------------------------------        |
| `index.html`        | Main HTML layout for the music player             |
| `style.css`         | Styling, theme, and animations                    |
| `renderer.js`       | Frontend logic and player functionality           |
| `main.js`           | Electron main process and window creation         |
| `songs/`            | Folder for Music files and Album artwork          |
| `fonts/`            | Custom fonts                                      |
| `ui/`               | Custom Icons, backgrounds, buttons, and UI assets |
| `package.json`      | Project metadata and dependencies                 |
| `package-lock.json` | Auto-generated dependency lock file               |

## How to use

### 1. Clone This Repo

```bash
git clone https://github.com/PowerCool777/CyberFlux.git
cd CyberFlux
```

### 2. Install Dependencies

Make sure you have Node.js installed, then run:

```bash
npm install
```

This installs Electron and all required dependencies.

### 3. Run The App

```bash
npm start
```

This will launch CyberFlux as a desktop application powered by Electron.

## Built With

* ElectronJS
* HTML5
* CSS3
* JavaScript (Vanilla JS)

## Screenshots

### Player View

![Player View](images/1.png)

### Song Library View

![Song Library View](images/2.png)

## Future Plans (V2)

* Auto-scrolling lyrics
* Queue / Up Next system
* Drag-and-drop music importing
* Theme switching

## Feedback & Contributions

If you find a bug, have a suggestion, or want to improve the project, feel free to open an issue or submit a pull request.

Stay in Flux. <br>
-Kushal Aggarwal