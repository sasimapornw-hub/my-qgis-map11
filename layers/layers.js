var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Gis_1 = new ol.format.GeoJSON();
var features_Gis_1 = format_Gis_1.readFeatures(json_Gis_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gis_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gis_1.addFeatures(features_Gis_1);
var lyr_Gis_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gis_1, 
                style: style_Gis_1,
                popuplayertitle: 'สถานีวิทยุในจังหวัดกรุงเทพมหานคร Gis',
                interactive: true,
                title: '<img src="styles/legend/Gis_1.png" /> สถานีวิทยุในจังหวัดกรุงเทพมหานคร Gis'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Gis_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Gis_1];
lyr_Gis_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Gis_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Gis_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Gis_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});