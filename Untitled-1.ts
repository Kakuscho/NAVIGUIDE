// Initialize Cesium viewer
const viewer = new Cesium.Viewer('cesiumContainer', {
    imageryProvider: new Cesium.IonImageryProvider({ assetId: 3845 }), // Free satellite imagery from Cesium Ion
    terrainProvider: Cesium.createWorldTerrain(), // 3D terrain
    baseLayerPicker: false, // Hide default layer picker for simplicity
    geocoder: false, // We'll add custom search
});

// Add controls
const searchBox = document.getElementById('searchBox');
const searchBtn = document.getElementById('searchBtn');
const toggleTerrain = document.getElementById('toggleTerrain');

// Search functionality using Cesium's geocoder
searchBtn.addEventListener('click', () => {
    const query = searchBox.value;
    if (query) {
        viewer.geocoder.viewModel.searchText = query;
        viewer.geocoder.viewModel.search();
    }
});

// Toggle terrain
let terrainEnabled = true;
toggleTerrain.addEventListener('click', () => {
    terrainEnabled = !terrainEnabled;
    viewer.terrainProvider = terrainEnabled ? Cesium.createWorldTerrain() : new Cesium.EllipsoidTerrainProvider();
});

// Optional: Add a marker on click
viewer.screenSpaceEventHandler.setInputAction((click) => {
    const pickedObject = viewer.scene.pick(click.position);
    if (Cesium.defined(pickedObject)) {
        const cartesian = viewer.scene.pickPosition(click.position);
        const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
        const longitude = Cesium.Math.toDegrees(cartographic.longitude);
        const latitude = Cesium.Math.toDegrees(cartographic.latitude);
        alert(Clicked at: ${latitude.toFixed(4)}, ${longitude.toFixed(4)});
    }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);