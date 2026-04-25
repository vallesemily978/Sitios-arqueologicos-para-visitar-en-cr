var wms_layers = [];

var format_Cantones_de_Costa_Rica_0 = new ol.format.GeoJSON();
var features_Cantones_de_Costa_Rica_0 = format_Cantones_de_Costa_Rica_0.readFeatures(json_Cantones_de_Costa_Rica_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cantones_de_Costa_Rica_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cantones_de_Costa_Rica_0.addFeatures(features_Cantones_de_Costa_Rica_0);
var lyr_Cantones_de_Costa_Rica_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cantones_de_Costa_Rica_0, 
                style: style_Cantones_de_Costa_Rica_0,
                popuplayertitle: 'Cantones_de_Costa_Rica',
                interactive: false,
    title: 'Cantones_de_Costa_Rica<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_0.png" /> ALAJUELA<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_1.png" /> CARTAGO<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_2.png" /> GUANACASTE<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_3.png" /> HEREDIA<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_4.png" /> LIMON<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_5.png" /> PUNTARENAS<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_6.png" /> SAN JOSE<br />\
    <img src="styles/legend/Cantones_de_Costa_Rica_0_7.png" /> <br />' });
var format_SitiosarqueologicosparavisitarenCostaRica_1 = new ol.format.GeoJSON();
var features_SitiosarqueologicosparavisitarenCostaRica_1 = format_SitiosarqueologicosparavisitarenCostaRica_1.readFeatures(json_SitiosarqueologicosparavisitarenCostaRica_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitiosarqueologicosparavisitarenCostaRica_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitiosarqueologicosparavisitarenCostaRica_1.addFeatures(features_SitiosarqueologicosparavisitarenCostaRica_1);
var lyr_SitiosarqueologicosparavisitarenCostaRica_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitiosarqueologicosparavisitarenCostaRica_1, 
                style: style_SitiosarqueologicosparavisitarenCostaRica_1,
                popuplayertitle: 'Sitios arqueologicos para visitar en Costa Rica',
                interactive: true,
    title: 'Sitios arqueologicos para visitar en Costa Rica<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_0.png" /> Sitio Museo Finca 6<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_1.png" /> Rivas <br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_2.png" /> Nuevo Corinto<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_3.png" /> Monumento Nacional Guayabo<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_4.png" /> Las Mercedes<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_5.png" /> Grijalba-2<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_6.png" /> El Silencio<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_7.png" /> El Pedregal<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_8.png" /> El Farallón <br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_9.png" /> Batambal<br />\
    <img src="styles/legend/SitiosarqueologicosparavisitarenCostaRica_1_10.png" /> <br />' });

lyr_Cantones_de_Costa_Rica_0.setVisible(true);lyr_SitiosarqueologicosparavisitarenCostaRica_1.setVisible(true);
var layersList = [lyr_Cantones_de_Costa_Rica_0,lyr_SitiosarqueologicosparavisitarenCostaRica_1];
lyr_Cantones_de_Costa_Rica_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOM_PROV': 'NOM_PROV', 'NOM_CANT_1': 'NOM_CANT_1', });
lyr_SitiosarqueologicosparavisitarenCostaRica_1.set('fieldAliases', {'Nombre del sitio arqueologico': 'Nombre del sitio arqueologico', 'Donde esta localizado': 'Donde esta localizado', 'Latitud': 'Latitud', 'Longitud': 'Longitud', 'Descripcion': 'Descripcion', 'Tipo de dato en el sitio': 'Tipo de dato en el sitio', 'Imagen': 'Imagen', });
lyr_Cantones_de_Costa_Rica_0.set('fieldImages', {'OBJECTID': 'Range', 'NOM_PROV': 'TextEdit', 'NOM_CANT_1': 'TextEdit', });
lyr_SitiosarqueologicosparavisitarenCostaRica_1.set('fieldImages', {'Nombre del sitio arqueologico': 'TextEdit', 'Donde esta localizado': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', 'Descripcion': 'TextEdit', 'Tipo de dato en el sitio': 'TextEdit', 'Imagen': 'TextEdit', });
lyr_Cantones_de_Costa_Rica_0.set('fieldLabels', {'OBJECTID': 'no label', 'NOM_PROV': 'no label', 'NOM_CANT_1': 'no label', });
lyr_SitiosarqueologicosparavisitarenCostaRica_1.set('fieldLabels', {'Nombre del sitio arqueologico': 'no label', 'Donde esta localizado': 'hidden field', 'Latitud': 'hidden field', 'Longitud': 'hidden field', 'Descripcion': 'no label', 'Tipo de dato en el sitio': 'hidden field', 'Imagen': 'no label', });
lyr_SitiosarqueologicosparavisitarenCostaRica_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});