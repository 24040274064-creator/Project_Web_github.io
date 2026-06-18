ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682747.560329, 9187656.528720, 699581.639365, 9198357.077872]);
var wms_layers = [];


        var lyr_satelit_0 = new ol.layer.Tile({
            'title': 'satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleEarthsatelit_1 = new ol.layer.Tile({
            'title': 'Google Earth satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com...​{x}&y={y}&z={z}'
            })
        });
var format_aksesibilitas_univunion_2 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_2 = format_aksesibilitas_univunion_2.readFeatures(json_aksesibilitas_univunion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_aksesibilitas_univunion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_2.addFeatures(features_aksesibilitas_univunion_2);
var lyr_aksesibilitas_univunion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_2, 
                style: style_aksesibilitas_univunion_2,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_2_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_2_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_2_2.png" /> <br />' });
var format_univ_surabaya_3 = new ol.format.GeoJSON();
var features_univ_surabaya_3 = format_univ_surabaya_3.readFeatures(json_univ_surabaya_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_univ_surabaya_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_univ_surabaya_3.addFeatures(features_univ_surabaya_3);
var lyr_univ_surabaya_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_univ_surabaya_3, 
                style: style_univ_surabaya_3,
                popuplayertitle: 'univ_surabaya',
                interactive: true,
                title: '<img src="styles/legend/univ_surabaya_3.png" /> univ_surabaya'
            });
var lyr_FotoUniv20260518T002400Z3001FotoUnivits_manyarjpg_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/its_manyar.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivits_manyarjpg_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -197.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivits_sukolilojpg_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/its_sukolilo.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivits_sukolilojpg_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -233.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivuinjpeg_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/uin.jpeg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivuinjpeg_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -233.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivunair_ajpg_7 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/unair_a.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivunair_ajpg_7.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -198.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivunair_bjpg_8 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/unair_b.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivunair_bjpg_8.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -270.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivunair_cjpg_9 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/unair_c.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivunair_cjpg_9.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -252.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivunesa_ketintangjpg_10 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/unesa_ketintang.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivunesa_ketintangjpg_10.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -233.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivunesa_lidahwetanjpg_11 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/unesa_lidahwetan.jpg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivunesa_lidahwetanjpg_11.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -263.000000, 350.000000, 0.000000]
        })
    });
var lyr_FotoUniv20260518T002400Z3001FotoUnivupnv_jatimjpeg_12 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Foto Univ-20260518T002400Z-3-001 — Foto Univ/upnv_jatim.jpeg<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FotoUniv20260518T002400Z3001FotoUnivupnv_jatimjpeg_12.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [0.000000, -350.000000, 350.000000, 0.000000]
        })
    });

lyr_satelit_0.setVisible(true);lyr_GoogleEarthsatelit_1.setVisible(true);lyr_aksesibilitas_univunion_2.setVisible(true);lyr_univ_surabaya_3.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivits_manyarjpg_4.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivits_sukolilojpg_5.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivuinjpeg_6.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivunair_ajpg_7.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivunair_bjpg_8.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivunair_cjpg_9.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivunesa_ketintangjpg_10.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivunesa_lidahwetanjpg_11.setVisible(true);lyr_FotoUniv20260518T002400Z3001FotoUnivupnv_jatimjpeg_12.setVisible(true);
var layersList = [lyr_satelit_0,lyr_GoogleEarthsatelit_1,lyr_aksesibilitas_univunion_2,lyr_univ_surabaya_3,lyr_FotoUniv20260518T002400Z3001FotoUnivits_manyarjpg_4,lyr_FotoUniv20260518T002400Z3001FotoUnivits_sukolilojpg_5,lyr_FotoUniv20260518T002400Z3001FotoUnivuinjpeg_6,lyr_FotoUniv20260518T002400Z3001FotoUnivunair_ajpg_7,lyr_FotoUniv20260518T002400Z3001FotoUnivunair_bjpg_8,lyr_FotoUniv20260518T002400Z3001FotoUnivunair_cjpg_9,lyr_FotoUniv20260518T002400Z3001FotoUnivunesa_ketintangjpg_10,lyr_FotoUniv20260518T002400Z3001FotoUnivunesa_lidahwetanjpg_11,lyr_FotoUniv20260518T002400Z3001FotoUnivupnv_jatimjpeg_12];
lyr_aksesibilitas_univunion_2.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_univ_surabaya_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', });
lyr_aksesibilitas_univunion_2.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_univ_surabaya_3.set('fieldImages', {'fid': '', 'Nama': '', 'Kampus': '', });
lyr_aksesibilitas_univunion_2.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_univ_surabaya_3.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', });
lyr_univ_surabaya_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});