ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32630").setExtent([52015.609283, 1087524.754516, 1126557.637554, 1747238.671676]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_ADM_Rgion_1 = new ol.format.GeoJSON();
var features_ADM_Rgion_1 = format_ADM_Rgion_1.readFeatures(json_ADM_Rgion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32630'});
var jsonSource_ADM_Rgion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_Rgion_1.addFeatures(features_ADM_Rgion_1);
var lyr_ADM_Rgion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_Rgion_1, 
                style: style_ADM_Rgion_1,
                popuplayertitle: 'ADM_Région',
                interactive: true,
                title: '<img src="styles/legend/ADM_Rgion_1.png" /> ADM_Région'
            });
var format_secteurs_activits_rgion_2 = new ol.format.GeoJSON();
var features_secteurs_activits_rgion_2 = format_secteurs_activits_rgion_2.readFeatures(json_secteurs_activits_rgion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32630'});
var jsonSource_secteurs_activits_rgion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_secteurs_activits_rgion_2.addFeatures(features_secteurs_activits_rgion_2);
var lyr_secteurs_activits_rgion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_secteurs_activits_rgion_2, 
                style: style_secteurs_activits_rgion_2,
                popuplayertitle: 'secteurs_activités_région',
                interactive: true,
    title: 'secteurs_activités_région<br />\
    <img src="styles/legend/secteurs_activits_rgion_2_0.png" /> Agriculture<br />\
    <img src="styles/legend/secteurs_activits_rgion_2_1.png" /> Artisanat<br />\
    <img src="styles/legend/secteurs_activits_rgion_2_2.png" /> Commerce<br />\
    <img src="styles/legend/secteurs_activits_rgion_2_3.png" /> Elévage<br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_ADM_Rgion_1.setVisible(true);lyr_secteurs_activits_rgion_2.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_ADM_Rgion_1,lyr_secteurs_activits_rgion_2];
lyr_ADM_Rgion_1.set('fieldAliases', {'Nom': 'Nom', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_secteurs_activits_rgion_2.set('fieldAliases', {'fid': 'fid', 'Nom': 'Nom', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'secteur_activité': 'secteur_activité', });
lyr_ADM_Rgion_1.set('fieldImages', {'Nom': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_secteurs_activits_rgion_2.set('fieldImages', {'fid': 'TextEdit', 'Nom': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'secteur_activité': 'ValueMap', });
lyr_ADM_Rgion_1.set('fieldLabels', {'Nom': 'no label', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', });
lyr_secteurs_activits_rgion_2.set('fieldLabels', {'fid': 'hidden field', 'Nom': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'secteur_activité': 'hidden field', });
lyr_secteurs_activits_rgion_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});