ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3067").setExtent([248320.260675, 6579707.593315, 483850.520526, 6775557.385743]);
var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_Flyingsquirrelsightingpermunincipality_1 = new ol.format.GeoJSON();
var features_Flyingsquirrelsightingpermunincipality_1 = format_Flyingsquirrelsightingpermunincipality_1.readFeatures(json_Flyingsquirrelsightingpermunincipality_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3067'});
var jsonSource_Flyingsquirrelsightingpermunincipality_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flyingsquirrelsightingpermunincipality_1.addFeatures(features_Flyingsquirrelsightingpermunincipality_1);
var lyr_Flyingsquirrelsightingpermunincipality_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flyingsquirrelsightingpermunincipality_1, 
                style: style_Flyingsquirrelsightingpermunincipality_1,
                popuplayertitle: 'Flying squirrel sighting per munincipality',
                interactive: true,
    title: 'Flying squirrel sighting per munincipality<br />\
    <img src="styles/legend/Flyingsquirrelsightingpermunincipality_1_0.png" /> 6317 - 485123<br />\
    <img src="styles/legend/Flyingsquirrelsightingpermunincipality_1_1.png" /> 485123 - 1644503<br />\
    <img src="styles/legend/Flyingsquirrelsightingpermunincipality_1_2.png" /> 1644503 - 2846733<br />\
    <img src="styles/legend/Flyingsquirrelsightingpermunincipality_1_3.png" /> 2846733 - 6664054<br />\
    <img src="styles/legend/Flyingsquirrelsightingpermunincipality_1_4.png" /> 6664054 - 16195578<br />' });
var group_group1 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'group1'});

lyr_Positron_0.setVisible(true);lyr_Flyingsquirrelsightingpermunincipality_1.setVisible(true);
var layersList = [lyr_Positron_0,lyr_Flyingsquirrelsightingpermunincipality_1];
lyr_Flyingsquirrelsightingpermunincipality_1.set('fieldAliases', {'fid': 'fid', 'GML_ID': 'GML_ID', 'NATCODE': 'NATCODE', 'NAMEFIN': 'NAMEFIN', 'NAMESWE': 'NAMESWE', 'LANDAREA': 'LANDAREA', 'FRESHWAREA': 'FRESHWAREA', 'SEAWAREA': 'SEAWAREA', 'TOTALAREA': 'TOTALAREA', 'NUMPOINTS': 'Fying squirrel sightings', });
lyr_Flyingsquirrelsightingpermunincipality_1.set('fieldImages', {'fid': 'TextEdit', 'GML_ID': 'TextEdit', 'NATCODE': 'TextEdit', 'NAMEFIN': 'TextEdit', 'NAMESWE': 'TextEdit', 'LANDAREA': 'TextEdit', 'FRESHWAREA': 'TextEdit', 'SEAWAREA': 'TextEdit', 'TOTALAREA': 'TextEdit', 'NUMPOINTS': 'TextEdit', });
lyr_Flyingsquirrelsightingpermunincipality_1.set('fieldLabels', {'fid': 'hidden field', 'GML_ID': 'hidden field', 'NATCODE': 'hidden field', 'NAMEFIN': 'hidden field', 'NAMESWE': 'hidden field', 'LANDAREA': 'hidden field', 'FRESHWAREA': 'hidden field', 'SEAWAREA': 'hidden field', 'TOTALAREA': 'hidden field', 'NUMPOINTS': 'inline label - visible with data', });
lyr_Flyingsquirrelsightingpermunincipality_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});