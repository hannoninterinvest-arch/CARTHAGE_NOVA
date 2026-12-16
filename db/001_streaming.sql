CREATE TABLE IF NOT EXISTS public.stream_titles (
 slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9-]+$'),
 title text NOT NULL, year integer NOT NULL CHECK (year BETWEEN 1880 AND 2200), duration integer NOT NULL CHECK (duration>0),
 genre text NOT NULL, type text NOT NULL DEFAULT 'Film', description text NOT NULL DEFAULT '',
 image_url text NOT NULL, video_url text, mux_playback_id text, credit text NOT NULL, source_url text NOT NULL,
 featured boolean NOT NULL DEFAULT false, published boolean NOT NULL DEFAULT false, sort_order integer NOT NULL DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now(), CHECK(video_url IS NOT NULL OR mux_playback_id IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS stream_titles_published_order ON public.stream_titles (featured DESC,sort_order,title) WHERE published=true;

INSERT INTO public.stream_titles (slug,title,year,duration,genre,type,description,image_url,video_url,credit,source_url,featured,published,sort_order) VALUES
('sintel','Sintel',2010,15,'Fantastique','Court-métrage','Une jeune voyageuse entreprend une quête à travers des paysages sauvages à la recherche de son ami dragon.','https://storage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg','https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4','© Blender Foundation — Sintel, CC BY 3.0','https://durian.blender.org/',true,true,1),
('tears-of-steel','Tears of Steel',2012,12,'Science-fiction','Court-métrage','Dans un futur dominé par la robotique, un groupe tente de changer le cours des événements à Amsterdam.','https://storage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg','https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4','© Blender Foundation — Tears of Steel, CC BY 3.0','https://mango.blender.org/',false,true,2),
('big-buck-bunny','Big Buck Bunny',2008,10,'Animation','Court-métrage','Un lapin bienveillant découvre un trio de petites créatures particulièrement turbulentes dans une forêt luxuriante.','https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg','https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4','© Blender Foundation — Big Buck Bunny, CC BY 3.0','https://peach.blender.org/about/',false,true,3),
('elephants-dream','Elephants Dream',2006,11,'Animation','Court-métrage','Deux personnages parcourent une machine étrange et monumentale, entre imagination et réalité.','https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg','https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4','© Blender Foundation — Elephants Dream, CC BY 2.5','https://orange.blender.org/',false,true,4)
ON CONFLICT (slug) DO NOTHING;
