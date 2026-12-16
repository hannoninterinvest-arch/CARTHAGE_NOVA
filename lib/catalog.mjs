export const demoFilms = [
 {slug:'sintel',title:'Sintel',year:2010,duration:15,genre:'Fantastique',type:'Court-métrage',description:'Une jeune voyageuse entreprend une quête à travers des paysages sauvages à la recherche de son ami dragon.',image_url:'/films/sintel.webp',video_url:'https://www.youtube-nocookie.com/embed/eRsGyueVLvQ',credit:'© Blender Foundation — Sintel, CC BY 3.0',source_url:'https://durian.blender.org/',featured:true},
 {slug:'tears-of-steel',title:'Tears of Steel',year:2012,duration:12,genre:'Science-fiction',type:'Court-métrage',description:'Dans un futur dominé par la robotique, un groupe tente de changer le cours des événements à Amsterdam.',image_url:'/films/tears-of-steel.webp',video_url:'https://media.xiph.org/mango/tears_of_steel_1080p.webm',credit:'© Blender Foundation — Tears of Steel, CC BY 3.0',source_url:'https://mango.blender.org/',featured:false},
 {slug:'big-buck-bunny',title:'Big Buck Bunny',year:2008,duration:10,genre:'Animation',type:'Court-métrage',description:'Un lapin bienveillant découvre un trio de petites créatures particulièrement turbulentes dans une forêt luxuriante.',image_url:'/films/big-buck-bunny.webp',video_url:'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ',credit:'© Blender Foundation — Big Buck Bunny, CC BY 3.0',source_url:'https://peach.blender.org/about/',featured:false},
 {slug:'elephants-dream',title:'Elephants Dream',year:2006,duration:11,genre:'Animation',type:'Court-métrage',description:'Deux personnages parcourent une machine étrange et monumentale, entre imagination et réalité.',image_url:'/films/elephants-dream.webp',video_url:'https://www.youtube-nocookie.com/embed/TLkA0RELQ1g',credit:'© Blender Foundation — Elephants Dream, CC BY 2.5',source_url:'https://orange.blender.org/',featured:false}
];
export function filterFilms(films,genre,query,savedOnly,saved) {
 const normalized=query.trim().toLocaleLowerCase('fr');
 return films.filter(f=>(genre==='Tous' || f.genre===genre) && (!savedOnly || saved.includes(f.slug)) && (!normalized || [f.title,f.genre,f.description].join(' ').toLocaleLowerCase('fr').includes(normalized)));
}
export function playbackSource(film) {
 return film.mux_playback_id ? 'https://stream.mux.com/'+encodeURIComponent(film.mux_playback_id)+'.m3u8':film.video_url;
}