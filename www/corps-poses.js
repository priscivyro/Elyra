/* ELYRA — Poses du personnage articulé pour chaque mouvement de Corps & fascias.
   v : vue (front, side, assis, sol, quatre) ; base : pose de départ ; k : images clés {p: pose, t: transition, h: maintien}.
   Angles en degrés, sens des aiguilles d'une montre. De face, « _g » est le côté gauche de l'écran. */
window.ELYRA_POSES=(function(){
const GP={o_cuisse:-34,o_jambe:96,o_pied:-92,o_cuisse_loin:-34,o_jambe_loin:96,o_pied_loin:-92};/* allongée, genoux pliés */
const P={
 nuque_incl:{v:'face_assise',k:[{p:{}},{p:{fa_tete:17},t:2.6,h:1.6},{p:{},t:2.4},{p:{fa_tete:-17},t:2.6,h:1.6}]},
 nuque_rot:{v:'face_assise',k:[{p:{}},{p:{'fa_tete.sx':.86,'fa_tete.d':[-8,0],fa_tete:-2},t:2.6,h:1.6},{p:{},t:2.4},{p:{'fa_tete.sx':.86,'fa_tete.d':[8,0],fa_tete:2},t:2.6,h:1.6}]},
 nuque_oui:{v:'assis',k:[{p:{a_tete:-4}},{p:{a_tete:24},t:2.8,h:1},{p:{a_tete:-6},t:2.8,h:1}]},
 epaules_cercles:{v:'side',k:[{p:{},t:1.3,h:0},{p:{'s_bras.d':[0,-9]},t:1.3,h:0},{p:{'s_bras.d':[7,-6]},t:1.3,h:0},{p:{'s_bras.d':[7,0]},t:1.3,h:0},{p:{'s_bras.d':[-4,0]},t:1.3,h:0}]},
 epaules_hausser:{v:'face_assise',k:[{p:{}},{p:{'fa_bras_g.d':[0,-13],'fa_bras_d.d':[0,-13]},t:2,h:2},{p:{},t:0.8,h:2.5}]},
 omoplates:{v:'assis',k:[{p:{a_bras:-4,a_avbras:-14}},{p:{a_bras:28,a_avbras:-48,a_buste:-4,a_tete:-3},t:2.6,h:1.2}]},
 bras_croise:{v:'face_assise',k:[{p:{}},{p:{fa_bras_g:-62,'fa_bras_g.sy':.8,fa_avbras_g:2,fa_bras_d:10,'fa_bras_d.sy':.7,fa_avbras_d:104},t:2.6,h:5},{p:{},t:2.2},{p:{fa_bras_d:62,'fa_bras_d.sy':.8,fa_avbras_d:-2,fa_bras_g:-10,'fa_bras_g.sy':.7,fa_avbras_g:-104},t:2.6,h:5}]},
 chat_vache:{v:'quatre',k:[{p:{}},{p:{q_bas:9,q_haut:-12,q_tete:-26,root:[0,-3]},t:3,h:1},{p:{},t:2.4,h:0},{p:{q_bas:-6,q_haut:7,q_tete:16},t:3,h:1}]},
 chat_assis:{v:'assis',k:[{p:{a_buste:2}},{p:{a_buste:15,a_tete:28,a_avbras:-14},t:3,h:1},{p:{a_buste:-6,a_tete:-8,a_avbras:6},t:3,h:1}]},
 rotation_assise:{v:'face_assise',k:[{p:{}},{p:{'fa_buste.sx':.9,'fa_tete.sx':.88,'fa_tete.d':[-8,0],fa_bras_d:14,fa_avbras_d:22,'fa_bras_g.d':[4,0]},t:3,h:1.5},{p:{},t:2.5},{p:{'fa_buste.sx':.9,'fa_tete.sx':.88,'fa_tete.d':[8,0],fa_bras_g:-14,fa_avbras_g:-22,'fa_bras_d.d':[-4,0]},t:3,h:1.5}]},
 incl_laterale:{v:'front',k:[{p:{}},{p:{f_buste:12,f_bras_g:162,f_avbras_g:10,f_tete:4},t:3,h:2},{p:{},t:2.5},{p:{f_buste:-12,f_bras_d:-162,f_avbras_d:-10,f_tete:-4},t:3,h:2}]},
 enroule_assis:{v:'assis',k:[{p:{}},{p:{a_buste:36,a_tete:28,a_bras:-32,a_avbras:64},t:4,h:2}]},
 bascule:{v:'sol',base:GP,k:[{p:{}},{p:{o_buste:2.5,o_cuisse:-36.5,o_cuisse_loin:-36.5},t:2.5,h:0.8},{p:{o_buste:-2,o_cuisse:-32,o_cuisse_loin:-32},t:2.5,h:0.8}]},
 genoux_poitrine:{v:'sol',base:GP,k:[{p:{}},{p:{o_cuisse:-84,o_jambe:122,o_pied:-40,o_bras:-60},t:3,h:4},{p:{},t:2.5}]},
 pont:{v:'sol',base:GP,k:[{p:{}},{p:{o_buste:-13,o_cuisse:-14,o_jambe:92,o_cuisse_loin:-14,o_jambe_loin:92,o_bras:6},t:3,h:1.2}]},
 cercles_bassin:{v:'front',base:{f_bras_g:26,f_avbras_g:-63,f_bras_d:-26,f_avbras_d:63},k:[{p:{root:[0,-2]},t:1.4,h:0},{p:{root:[7,0],f_buste:-3},t:1.4,h:0},{p:{root:[0,2]},t:1.4,h:0},{p:{root:[-7,0],f_buste:3},t:1.4,h:0}]},
 fente_douce:{v:'side',base:{root:[0,168],s_cuisse:82,s_jambe:-82,s_pied:0,s_cuisse_loin:-24,s_jambe_loin:-66,s_pied_loin:60,s_bras:6,s_avbras:30},k:[{p:{}},{p:{root:[-10,172],s_cuisse:86,s_jambe:-90,s_cuisse_loin:-34,s_jambe_loin:-56,s_buste:-4},t:3,h:2.5}]},
 genou_lever:{v:'side',base:{s_bras:40,s_avbras:22},k:[{p:{}},{p:{s_cuisse:72,s_jambe:-80},t:2,h:1}]},
 chevilles_cercles:{v:'assis',base:{a_jambe:-58},k:[{p:{a_pied:-18},t:1.2,h:0},{p:{a_pied:0},t:1.2,h:0},{p:{a_pied:18},t:1.2,h:0},{p:{a_pied:0},t:1.2,h:0}]},
 pompe_chevilles:{v:'sol',k:[{p:{o_pied:-6,o_pied_loin:-6}},{p:{o_pied:28,o_pied_loin:28},t:1.6,h:0.3}]},
 mollets:{v:'side',base:{s_bras:48,s_avbras:22},k:[{p:{}},{p:{root:[0,-9],s_pied:-11,s_pied_loin:-11},t:1.8,h:0.6}]},
 marche_place:{v:'side',k:[{p:{s_cuisse:38,s_jambe:-50,s_bras:-16,s_avbras:12},t:0.9,h:0},{p:{s_cuisse_loin:38,s_jambe_loin:-50,s_bras:16,s_avbras:22},t:0.9,h:0}]},
 marche_consciente:{v:'side',k:[{p:{s_cuisse:18,s_jambe:-4,s_cuisse_loin:-14,s_jambe_loin:-12,s_pied_loin:10,s_bras:-10,root:[-4,3]},t:1.4,h:0},{p:{s_cuisse:-14,s_jambe:-12,s_pied:10,s_cuisse_loin:18,s_jambe_loin:-4,s_bras:10,root:[4,3]},t:1.4,h:0}]},
 jambes_surelevees:{v:'sol',props:[[748,452,120,80]],k:[{p:{o_cuisse:-38,o_jambe:38,o_pied:-6,o_cuisse_loin:-38,o_jambe_loin:38,o_pied_loin:-6}},{p:{o_cuisse:-38,o_jambe:38,o_pied:18,o_cuisse_loin:-38,o_jambe_loin:38,o_pied_loin:18},t:2,h:2}]},
 ischio_assis:{v:'assis',base:{a_jambe:-66,a_pied:-20},k:[{p:{}},{p:{a_buste:16,a_tete:6,a_avbras:-16},t:3,h:2.5}]},
 bras_ciel:{v:'front',k:[{p:{}},{p:{f_bras_g:168,f_bras_d:-168,f_avbras_g:4,f_avbras_d:-4,root:[0,-4]},t:3,h:2},{p:{},t:2.5,h:1}]},
 poitrine:{v:'side',k:[{p:{s_bras:-14,s_avbras:-4}},{p:{s_bras:-30,s_avbras:-12,s_buste:-3,s_tete:-4},t:2.5,h:2.5}]},
 massage_nuque:{v:'face_assise',base:{fa_bras_g:125,'fa_bras_g.sy':.55,fa_avbras_g:150,fa_bras_d:-125,'fa_bras_d.sy':.55,fa_avbras_d:-150},k:[{p:{fa_tete:4}},{p:{fa_tete:4,fa_avbras_g:144,fa_avbras_d:-144},t:0.9,h:0}]},
 massage_pieds:{v:'assis',base:{a_jambe:-6},k:[{p:{a_pied:-8}},{p:{a_pied:8},t:1.4,h:0}]},
 ventre_respire:{v:'assis',base:{a_bras:20,a_avbras:-23},k:[{p:{}},{p:{'a_buste.sx':1.03,a_tete:-2},t:3.5,h:0.5},{p:{},t:4,h:0.5}]},
 secouer:{v:'front',k:[{p:{f_bras_g:5,f_bras_d:-2,f_avbras_g:4},t:0.25,h:0},{p:{f_bras_g:-2,f_bras_d:5,f_avbras_d:-4,'f_bras_g.d':[0,-1.5]},t:0.25,h:0}]},
 balancement:{v:'front',k:[{p:{root:[-7,0],f_buste:2},t:2.6,h:0},{p:{root:[7,0],f_buste:-2},t:2.6,h:0}]},
 pandiculation:{v:'front',k:[{p:{}},{p:{f_bras_g:150,f_avbras_g:20,f_bras_d:-140,f_avbras_d:-30,f_tete:7,root:[0,-4]},t:4,h:1.5},{p:{},t:4.5,h:1}]},
 machoire:{v:'face_assise',base:{fa_bras_g:-14,'fa_bras_g.sy':.3,fa_avbras_g:-143,fa_bras_d:14,'fa_bras_d.sy':.3,fa_avbras_d:143},k:[{p:{}},{p:{fa_avbras_g:-139,fa_avbras_d:139},t:0.9,h:0}]}};
return P;})();
