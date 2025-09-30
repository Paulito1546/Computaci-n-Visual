var cameraPerspective = scene.getObjectByName("PerspectiveCamera");
var cameraOrthographic = scene.getObjectByName("OrthographicCamera");
var currentCamera = cameraPerspective;

function init() {
    if (window.cameraSwitcherInitialized) return;
    window.cameraSwitcherInitialized = true;

    console.log("Script de caméra initialisé");

    if (cameraPerspective && cameraOrthographic) {
        console.log("Caméras trouvées");
        scene.userData.activeCamera = currentCamera;
    } else {
        console.log("Erreur : caméras non trouvées");
    }

    window.addEventListener('keydown', keydown);
}

function switchCamera() {
    if (currentCamera === cameraPerspective) {
        currentCamera = cameraOrthographic;
        console.log("Caméra orthographique activée");
    } else {
        currentCamera = cameraPerspective;
        console.log("Caméra perspective activée");
    }
    scene.userData.activeCamera = currentCamera;
}

function keydown(event) {
    if(event.repeat) return;
    if(event.altKey || event.ctrlKey || event.shiftKey) return;

    console.log("Touche pressée: " + event.key);

    if (event.key.toLowerCase() === 'c') {
        switchCamera();
    }
}

init();
