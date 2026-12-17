window.LONGFORM_STATIC_DATA = {
  "generated_at": "2026-12-17",
  "site": {
    "title": "女声主持播报模型",
    "eyebrow": "QWEN3",
    "description": "英文新闻长文 · 统一音色 · 自然气口",
    "status": "静态展示版",
    "status_detail": "即点即听"
  },
  "overview": {
    "sample_count": 4,
    "voice_count": 5,
    "total_duration_seconds": 652.359,
    "pipeline_version": "headline-broadcast-locked-2026-12-02-v70",
    "model": "Qwen3-TTS-12Hz-1.7B-Base-4bit",
    "mp3_bitrate": "320 kbps",
    "sample_rate_hz": 48000,
    "channels": 1
  },
  "voices": [
    {
      "id": "voice-e",
      "name": "融合女声E",
      "role": "新闻播报主音色",
      "description": "清晰、稳重，适合连续新闻长文与多段落播报。",
      "duration_seconds": 17.02,
      "seed": 20261113,
      "language": "English",
      "audio": "audio/voice-e.mp3",
      "size_bytes": 273453
    },
    {
      "id": "voice-f",
      "name": "融合女声F｜Tina+ESPN 体育现场版",
      "role": "体育现场音色",
      "description": "明亮紧凑，适合赛况、人物稿与带引语的体育报道。",
      "duration_seconds": 20.35,
      "seed": 20261202,
      "language": "English",
      "audio": "audio/voice-f.mp3",
      "size_bytes": 326829
    },
    {
      "id": "voice-d",
      "name": "温柔亲切女声D",
      "role": "特写与解释性稿件",
      "description": "语气亲和、衔接自然，适合新闻特写与解释性稿件。",
      "duration_seconds": 30.48,
      "seed": 20261113,
      "language": "English",
      "audio": "audio/voice-d.mp3",
      "size_bytes": 488877
    },
    {
      "id": "voice-c",
      "name": "明亮干练女声 C",
      "role": "快讯与高密度信息",
      "description": "表达利落、节奏紧凑，适合快讯与信息密度较高的稿件。",
      "duration_seconds": 22.96,
      "seed": 20261113,
      "language": "English",
      "audio": "audio/voice-c.mp3",
      "size_bytes": 368685
    },
    {
      "id": "voice-b",
      "name": "低沉微沙女声 B",
      "role": "深度报道与人物故事",
      "description": "声线偏低，带轻微沙感，适合深度报道和人物故事。",
      "duration_seconds": 24.24,
      "seed": 20261113,
      "language": "English",
      "audio": "audio/voice-b.mp3",
      "size_bytes": 388653
    }
  ],
  "samples": [
    {
      "id": "beijing-fcc",
      "title": "北京回应美国 FCC 限制中国电信企业",
      "subtitle": "国际新闻 · 完整长文",
      "category": "国际新闻",
      "summary": "多条国际新闻连续播报，包含标题识别、段落停顿与长句节奏控制。",
      "created_at": "2026-11-24",
      "duration_seconds": 267.46,
      "character_count": 4151,
      "voice": {
        "id": "voice-d",
        "name": "温柔亲切女声D",
        "role": "特写与解释性稿件"
      },
      "options": {
        "target_wpm": 162.0,
        "paragraph_gap": 1.5,
        "continuation_gap": 0.55,
        "pitch_gamma": 1.08
      },
      "default_version": "done",
      "versions": [
        {
          "id": "raw",
          "label": "原始输出",
          "short_label": "RAW",
          "audio": "audio/beijing-fcc-raw.mp3",
          "filename": "beijing-fcc-raw.mp3",
          "note": "统一语速、自然吸气与完整拼接",
          "size_bytes": 10701164
        },
        {
          "id": "done",
          "label": "降噪与音质优化",
          "short_label": "DONE",
          "audio": "audio/beijing-fcc-done.mp3",
          "filename": "beijing-fcc-done.mp3",
          "note": "降噪 12 dB · EQ · 压缩 · 响度统一",
          "size_bytes": 10701164
        }
      ],
      "loudness": {
        "integrated_lufs": -16.42,
        "true_peak_dbtp": -1.68
      },
      "transcript": [
        {
          "type": "heading",
          "text": "Beijing accuses US FCC of targeting Chinese telecom enterprises"
        },
        {
          "type": "paragraph",
          "text": "China's Commerce Ministry says it firmly opposes the US Federal Communications Commission's move to restrict Chinese telecom operators."
        },
        {
          "type": "paragraph",
          "text": "The statement comes after the FCC voted to bar companies including China Telecom, China Unicom and China Mobile from directly obtaining US telephone numbers."
        },
        {
          "type": "paragraph",
          "text": "The ministry accused the FCC of abusing its regulatory authority and citing unfounded national security concerns."
        },
        {
          "type": "paragraph",
          "text": "It says the move undermines fair competition and bilateral economic and trade stability, while running counter to the consensus reached by the two heads of state."
        },
        {
          "type": "heading",
          "text": "Military escalation, diplomatic push continue in Iran-US standoff"
        },
        {
          "type": "paragraph",
          "text": "Iranian air defense forces say they have intercepted and damaged a US F-16 fighter jet over the Persian Gulf."
        },
        {
          "type": "paragraph",
          "text": "The US military says the claims are false and all its aircraft in the Middle East remain safe."
        },
        {
          "type": "paragraph",
          "text": "Iran has also attacked two US military bases in Bahrain with missiles and drones, hitting two US air defense system radars."
        },
        {
          "type": "paragraph",
          "text": "Despite the escalation, peace negotiations continue. A Qatari delegation held two-hour talks with Iranian officials in Tehran on Friday."
        },
        {
          "type": "paragraph",
          "text": "Meantime, US President Donald Trump says he is looking to reach a permanent deal with Iran, but that deal needs to be acceptable to him."
        },
        {
          "type": "paragraph",
          "text": "Nick Harper has more from Washington."
        },
        {
          "type": "paragraph",
          "text": "(ftp)"
        },
        {
          "type": "heading",
          "text": "Russian officials confirm train service on Crimean Bridge fully restored"
        },
        {
          "type": "paragraph",
          "text": "Russian Deputy Prime Minister Andrei Nikitin says train services on the Crimean Bridge have been fully restored after the recent drone attacks."
        },
        {
          "type": "paragraph",
          "text": "The bridge's railway traffic was suspended on Thursday following a night-time drone strike."
        },
        {
          "type": "paragraph",
          "text": "One of the two tracks resumed services later the same day."
        },
        {
          "type": "paragraph",
          "text": "The bridge connects the Crimean Peninsula to Russia's Krasnodar region across the Kerch Strait."
        },
        {
          "type": "paragraph",
          "text": "It has faced several attacks over the past week that were attributed to the Ukrainian armed forces."
        },
        {
          "type": "paragraph",
          "text": "The roadway and a supporting arch have been damaged."
        },
        {
          "type": "paragraph",
          "text": "Ukrainian President Volodymyr Zelenskyy says strikes on the bridge are in response to more than 100 Russian attacks on Ukrainian bridges."
        },
        {
          "type": "heading",
          "text": "Heavy snow isolates 1,400 people in northeastern Japan village"
        },
        {
          "type": "paragraph",
          "text": "About 1,400 people have been stranded in a village in Japan’s Fukushima Prefecture after heavy snowfall brought down trees and blocked roads."
        },
        {
          "type": "paragraph",
          "text": "Those affected include around 900 residents and 500 tourists in the Urabandai area, a popular destination in the region."
        },
        {
          "type": "paragraph",
          "text": "Fallen trees have also damaged power lines, leaving about 700 households without electricity."
        },
        {
          "type": "paragraph",
          "text": "No injuries have been reported so far."
        },
        {
          "type": "heading",
          "text": "Most flights at Brussels Airport to be canceled Monday amid national strike"
        },
        {
          "type": "paragraph",
          "text": "Most flights to and from Brussels Airport are expected to be canceled on Monday as air traffic controllers join a nationwide strike against the Belgian government's austerity measures."
        },
        {
          "type": "paragraph",
          "text": "Belgian air navigation service provider skeyes says it will be unable to maintain normal operations between 7 a.m. and 9 p.m. local time, with only essential and safety-critical flights allowed."
        },
        {
          "type": "paragraph",
          "text": "Brussels Airport says affected passengers will be contacted by their airlines."
        },
        {
          "type": "paragraph",
          "text": "Belgium's three major trade unions have called for a national demonstration in Brussels on Monday."
        },
        {
          "type": "heading",
          "text": "Launch site ready for Shenzhou-24 liftoff with first foreign astronaut"
        },
        {
          "type": "paragraph",
          "text": "China’s Shenzhou-24 manned space mission has completed its last full-system rehearsal before the scheduled launch from northwest China."
        },
        {
          "type": "paragraph",
          "text": "A Pakistani astronaut will join the mission as a payload specialist and become the first foreign visitor to the Tiangong Space Station."
        },
        {
          "type": "paragraph",
          "text": "One crew member on the Shenzhou-23 mission, which launched in May, will remain in orbit for another six months after the rotation with the newly arrived crew."
        },
        {
          "type": "heading",
          "text": "Oldest known rocks in Asia discovered"
        },
        {
          "type": "paragraph",
          "text": "Geologists have discovered rocks dating back 3.95 billion years, the oldest known in Asia."
        },
        {
          "type": "paragraph",
          "text": "The China Geological Survey says the discovery in Hebei province provides important evidence about Earth's early evolution."
        },
        {
          "type": "paragraph",
          "text": "Earth formed about 4.5 billion years ago, but geological records from its first few hundred million years are extremely difficult to preserve."
        },
        {
          "type": "paragraph",
          "text": "The research has been published in the journal Nature."
        }
      ],
      "timeline": [
        {
          "start": 0.0,
          "end": 9.04,
          "text": "China's Commerce Ministry says it firmly opposes the US Federal Communications Commission's move to restrict Chinese telecom operators."
        },
        {
          "start": 9.59,
          "end": 19.99,
          "text": "The statement comes after the FCC voted to bar companies including China Telecom, China Unicom and China Mobile from directly obtaining US telephone numbers."
        },
        {
          "start": 20.54,
          "end": 29.18,
          "text": "The ministry accused the FCC of abusing its regulatory authority and citing unfounded national security concerns."
        },
        {
          "start": 29.73,
          "end": 40.29,
          "text": "It says the move undermines fair competition and bilateral economic and trade stability, while running counter to the consensus reached by the two heads of state."
        },
        {
          "start": 41.79,
          "end": 49.79,
          "text": "Iranian air defense forces say they have intercepted and damaged a US F-16 fighter jet over the Persian Gulf."
        },
        {
          "start": 50.34,
          "end": 56.34,
          "text": "The US military says the claims are false and all its aircraft in the Middle East remain safe."
        },
        {
          "start": 56.89,
          "end": 66.33,
          "text": "Iran has also attacked two US military bases in Bahrain with missiles and drones, hitting two US air defense system radars."
        },
        {
          "start": 66.88,
          "end": 71.04,
          "text": "Despite the escalation, peace negotiations continue."
        },
        {
          "start": 71.59,
          "end": 77.35,
          "text": "A Qatari delegation held two-hour talks with Iranian officials in Tehran on Friday."
        },
        {
          "start": 77.9,
          "end": 86.7,
          "text": "Meantime, US President Donald Trump says he is looking to reach a permanent deal with Iran, but that deal needs to be acceptable to him."
        },
        {
          "start": 87.25,
          "end": 89.81,
          "text": "Nick Harper has more from Washington."
        },
        {
          "start": 91.31,
          "end": 100.59,
          "text": "Russian Deputy Prime Minister Andrei Nikitin says train services on the Crimean Bridge have been fully restored after the recent drone attacks."
        },
        {
          "start": 101.14,
          "end": 106.66,
          "text": "The bridge's railway traffic was suspended on Thursday following a night-time drone strike."
        },
        {
          "start": 107.21,
          "end": 110.97,
          "text": "One of the two tracks resumed services later the same day."
        },
        {
          "start": 111.52,
          "end": 117.84,
          "text": "The bridge connects the Crimean Peninsula to Russia's Krasnodar region across the Kerch Strait."
        },
        {
          "start": 118.39,
          "end": 124.39,
          "text": "It has faced several attacks over the past week that were attributed to the Ukrainian armed forces."
        },
        {
          "start": 124.94,
          "end": 128.3,
          "text": "The roadway and a supporting arch have been damaged."
        },
        {
          "start": 128.85,
          "end": 138.85,
          "text": "Ukrainian President Volodymyr Zelenskyy says strikes on the bridge are in response to more than 100 Russian attacks on Ukrainian bridges."
        },
        {
          "start": 140.35,
          "end": 149.79,
          "text": "About 1,400 people have been stranded in a village in Japan’s Fukushima Prefecture after heavy snowfall brought down trees and blocked roads."
        },
        {
          "start": 150.34,
          "end": 159.22,
          "text": "Those affected include around 900 residents and 500 tourists in the Urabandai area, a popular destination in the region."
        },
        {
          "start": 159.77,
          "end": 166.73,
          "text": "Fallen trees have also damaged power lines, leaving about 700 households without electricity."
        },
        {
          "start": 167.28,
          "end": 170.32,
          "text": "No injuries have been reported so far."
        },
        {
          "start": 171.82,
          "end": 181.58,
          "text": "Most flights to and from Brussels Airport are expected to be canceled on Monday as air traffic controllers join a nationwide strike against the Belgian government's austerity measures."
        },
        {
          "start": 182.13,
          "end": 194.93,
          "text": "Belgian air navigation service provider skeyes says it will be unable to maintain normal operations between 7 a.m. and 9 p.m. local time, with only essential and safety-critical flights allowed."
        },
        {
          "start": 195.48,
          "end": 200.76,
          "text": "Brussels Airport says affected passengers will be contacted by their airlines."
        },
        {
          "start": 201.31,
          "end": 207.15,
          "text": "Belgium's three major trade unions have called for a national demonstration in Brussels on Monday."
        },
        {
          "start": 208.65,
          "end": 217.45,
          "text": "China’s Shenzhou-24 manned space mission has completed its last full-system rehearsal before the scheduled launch from northwest China."
        },
        {
          "start": 218.0,
          "end": 226.48,
          "text": "A Pakistani astronaut will join the mission as a payload specialist and become the first foreign visitor to the Tiangong Space Station."
        },
        {
          "start": 227.03,
          "end": 237.03,
          "text": "One crew member on the Shenzhou-23 mission, which launched in May, will remain in orbit for another six months after the rotation with the newly arrived crew."
        },
        {
          "start": 238.53,
          "end": 245.41,
          "text": "Geologists have discovered rocks dating back 3.95 billion years, the oldest known in Asia."
        },
        {
          "start": 245.96,
          "end": 253.32,
          "text": "The China Geological Survey says the discovery in Hebei province provides important evidence about Earth's early evolution."
        },
        {
          "start": 253.87,
          "end": 263.63,
          "text": "Earth formed about 4.5 billion years ago, but geological records from its first few hundred million years are extremely difficult to preserve."
        },
        {
          "start": 264.18,
          "end": 267.46,
          "text": "The research has been published in the journal Nature."
        }
      ]
    },
    {
      "id": "youth-games",
      "title": "达喀尔青奥会第 9 日综述",
      "subtitle": "体育综合 · 含引语与现场声标记",
      "category": "体育综述",
      "summary": "综合赛况与人物引语，保留段落层次，并统一整篇报道的音色与语速。",
      "created_at": "2026-11-27",
      "duration_seconds": 303.165,
      "character_count": 5382,
      "voice": {
        "id": "voice-e",
        "name": "融合女声E",
        "role": "新闻播报主音色"
      },
      "options": {
        "target_wpm": 162.0,
        "paragraph_gap": 1.5,
        "continuation_gap": 0.55,
        "pitch_gamma": 1.08
      },
      "default_version": "done",
      "versions": [
        {
          "id": "raw",
          "label": "原始输出",
          "short_label": "RAW",
          "audio": "audio/youth-games-raw.mp3",
          "filename": "youth-games-raw.mp3",
          "note": "统一语速、自然吸气与完整拼接",
          "size_bytes": 12128684
        },
        {
          "id": "done",
          "label": "降噪与音质优化",
          "short_label": "DONE",
          "audio": "audio/youth-games-done.mp3",
          "filename": "youth-games-done.mp3",
          "note": "降噪 6 dB · EQ · 压缩 · 响度统一",
          "size_bytes": 12128684
        }
      ],
      "loudness": {
        "integrated_lufs": -16.01,
        "true_peak_dbtp": -1.72
      },
      "transcript": [
        {
          "type": "paragraph",
          "text": "(bjh sports w soundbites)Day 9 Roundup: China sweeps gymnastics team golds, adds 3 athletics medals at YOG"
        },
        {
          "type": "paragraph",
          "text": "China claimed two titles in gymnastics at the Dakar 2026 Youth Olympic Games on Monday."
        },
        {
          "type": "paragraph",
          "text": "The men's gymnastics team comprising Yang Lanbin, Li Lezheng and Zhao Ruiyang delivered strong performances in floor exercise, horizontal bar, and parallel bars, finishing ahead of Japan and Britain."
        },
        {
          "type": "paragraph",
          "text": "Yang Lanbin said the competition went smoothly and everyone was able to perform with confidence."
        },
        {
          "type": "paragraph",
          "text": "(bjh/soundbites/1110 Yang Lanbin)"
        },
        {
          "type": "paragraph",
          "text": "\"I was nervous going into the final — I was afraid of failing. But once we were out there competing, we pushed past that fear and nailed all our moves.\""
        },
        {
          "type": "paragraph",
          "text": "In the women's final, Chen Ziyan, Zhong Qi, and Xie Guying combined solid performances on the uneven bars and balance beam to secure gold, edging Japan by 0.2 points."
        },
        {
          "type": "paragraph",
          "text": "Head coach Zhao Xia said she has big hopes for the young athletes."
        },
        {
          "type": "paragraph",
          "text": "(bjh/soundbites/1110 Zhao Xia)"
        },
        {
          "type": "paragraph",
          "text": "\"We hope the young gymnasts see where they can still improve and keep working hard in training. They should look up to their big sisters in the senior squad — world-title winners. We look forward to seeing them at the World Championships next year.\""
        },
        {
          "type": "paragraph",
          "text": "On Monday, China also collected two silver medals and a bronze in athletics."
        },
        {
          "type": "paragraph",
          "text": "Ethiopia was the most successful nation on the athletics track, winning three gold medals."
        },
        {
          "type": "paragraph",
          "text": "In 3x3 basketball, China's women's team edged host Senegal 21-19 in the semifinals to reach the final, where it narrowly lost 12-11 to Poland to take silver."
        },
        {
          "type": "paragraph",
          "text": "(bjh sports)Wang Chuqin, Sun Yingsha named in China's roster for ITTF Mixed Team World Cup"
        },
        {
          "type": "paragraph",
          "text": "(In table tennis,) China has announced an eight-player roster for the 2026 ITTF Mixed Team World Cup in Chengdu."
        },
        {
          "type": "paragraph",
          "text": "Wang Chuqin, Lin Shidong, Wang Manyu, and Sun Yingsha earned their places as the two highest-ranked players each in the men's and women's teams."
        },
        {
          "type": "paragraph",
          "text": "Huang Youzheng and Kuai Man were selected based on their world rankings in doubles and mixed doubles events."
        },
        {
          "type": "paragraph",
          "text": "Zhou Qihao and Chen Yi completed the roster considering their results from the 2026 World Table Tennis China Smash, Asian Championships, and other tournaments."
        },
        {
          "type": "paragraph",
          "text": "The Mixed Team World Cup will run from November 29 to December 6. China has won the previous three editions."
        },
        {
          "type": "paragraph",
          "text": "(bjh sports)Sabalenka Andreeva make winning starts at WTA Finals"
        },
        {
          "type": "heading",
          "text": "In tennis:"
        },
        {
          "type": "paragraph",
          "text": "World number two Aryna Sabalenka got her WTA Finals campaign off to a winning start with a hard-fought victory over Karolina Muchova as Group 2 action got underway on Monday."
        },
        {
          "type": "paragraph",
          "text": "Sabalenka had to work hard to overcome a determined Muchova 7-6, 7-5, with the Czech making her debut at the event after a breakthrough season."
        },
        {
          "type": "paragraph",
          "text": "Sabalenka was making her sixth appearance at the season-ending tournament."
        },
        {
          "type": "paragraph",
          "text": "The Belarusian is still seeking her first WTA Finals crown."
        },
        {
          "type": "paragraph",
          "text": "In a meeting between youth and experience, French Open champion Mirra Andreeva made an impressive debut by dispatching the 2018 WTA Finals champion Elina Svitolina 6-4, 6-0."
        },
        {
          "type": "paragraph",
          "text": "The Russian needed just one break of serve to take the opening set before raising her level considerably in the second, where she swept through all six games to complete a commanding victory."
        },
        {
          "type": "paragraph",
          "text": "In the doubles event, Guo Hanyu and Kristina Mladenovic staged a remarkable comeback to beat Hsieh Su-wei and Jelena Ostapenko in the deciding tiebreak."
        },
        {
          "type": "paragraph",
          "text": "Zhang Shuai and Elise Mertens fell to Gabriela Dabrowski and Luisa Stefani in straight sets."
        },
        {
          "type": "paragraph",
          "text": "(bjh sports w soundbites)Top of the class - England’s Josh King credits A-grade academic background for Three Lions call-up"
        },
        {
          "type": "heading",
          "text": "In football:"
        },
        {
          "type": "paragraph",
          "text": "Fulham midfielder Josh King thinks his academic background and exposure to playing rugby have helped his rise through the age-groups to be called up to England’s senior squad for the first time."
        },
        {
          "type": "paragraph",
          "text": "(bjh/soundbites/1110 Josh King)"
        },
        {
          "type": "paragraph",
          "text": "\"In terms of like fly-half, your movement and your ability to manoeuvre the ball with hand-eye coordination and foot-eye coordination is really impressive. And also like, obviously as a fly half I used to do a lot of kicking and stuff, so that probably has a little bit of impact. So I think there's a lot of sports, but yeah, I think just the love of all sports is a massive thing and I think that's definitely contributed to what I've done for football.\""
        },
        {
          "type": "paragraph",
          "text": "The versatile nineteen-year-old beat off competition from the likes of Cole Palmer and Phil Foden to be named to Thomas Tuchel’s team for UEFA Nations League games against Croatia on Thursday and Spain on Sunday."
        },
        {
          "type": "paragraph",
          "text": "The Fulham academy product - who was scouted as a five-year-old playing football in a park with eight-year-olds - has been part of the England age-group setup since 2022 when he started out with the U15s."
        },
        {
          "type": "paragraph",
          "text": "(bjh sports)Barcelona teenager Cubarsi wins Golden Boy award"
        },
        {
          "type": "paragraph",
          "text": "Barcelona teenager Pau Cubarsi capped a highly successful year for club and country ​by winning the Golden Boy award two months ‌shy of his 20th birthday."
        },
        {
          "type": "paragraph",
          "text": "Cubarsi was instrumental in Spain's World Cup triumph, picking up the FIFA Young Player of the ‌Tournament award."
        },
        {
          "type": "paragraph",
          "text": "He anchored the ‌Barcelona defence as they won a ‌second straight LaLiga title."
        },
        {
          "type": "paragraph",
          "text": "The Golden Boy award is decided ‌by votes from journalists and is given to the best young player over a calendar year."
        },
        {
          "type": "paragraph",
          "text": "Players must be under 21 and play in ‌a top European division to qualify for it."
        },
        {
          "type": "paragraph",
          "text": "The 19-year-old was the first defender to win the award since Dutchman Matthijs de Ligt in 2018 and only the second since its inception in 2003."
        }
      ],
      "timeline": [
        {
          "start": 0.245,
          "end": 5.57,
          "text": "China claimed two titles in gymnastics at the Dakar 2026 Youth Olympic Games on Monday."
        },
        {
          "start": 6.12,
          "end": 18.255,
          "text": "The men's gymnastics team comprising Yang Lanbin, Li Lezheng and Zhao Ruiyang delivered strong performances in floor exercise, horizontal bar, and parallel bars, finishing ahead of Japan and Britain."
        },
        {
          "start": 18.805,
          "end": 23.56,
          "text": "Yang Lanbin said the competition went smoothly and everyone was able to perform with confidence."
        },
        {
          "start": 25.06,
          "end": 27.905,
          "text": "\"I was nervous going into the final — I was afraid of failing."
        },
        {
          "start": 28.455,
          "end": 33.25,
          "text": "But once we were out there competing, we pushed past that fear and nailed all our moves.\""
        },
        {
          "start": 33.8,
          "end": 45.685,
          "text": "In the women's final, Chen Ziyan, Zhong Qi, and Xie Guying combined solid performances on the uneven bars and balance beam to secure gold, edging Japan by 0.2 points."
        },
        {
          "start": 46.235,
          "end": 49.975,
          "text": "Head coach Zhao Xia said she has big hopes for the young athletes."
        },
        {
          "start": 51.475,
          "end": 55.17,
          "text": "\"We hope the young gymnasts see where they can still improve and keep working hard in training."
        },
        {
          "start": 55.72,
          "end": 59.565,
          "text": "They should look up to their big sisters in the senior squad — world-title winners."
        },
        {
          "start": 60.115,
          "end": 63.235,
          "text": "We look forward to seeing them at the World Championships next year.\""
        },
        {
          "start": 63.785,
          "end": 67.865,
          "text": "On Monday, China also collected two silver medals and a bronze in athletics."
        },
        {
          "start": 68.415,
          "end": 73.72,
          "text": "Ethiopia was the most successful nation on the athletics track, winning three gold medals."
        },
        {
          "start": 74.27,
          "end": 85.435,
          "text": "In 3x3 basketball, China's women's team edged host Senegal 21-19 in the semifinals to reach the final, where it narrowly lost 12-11 to Poland to take silver."
        },
        {
          "start": 86.935,
          "end": 96.295,
          "text": "Wang Chuqin, Lin Shidong, Wang Manyu, and Sun Yingsha earned their places as the two highest-ranked players each in the men's and women's teams."
        },
        {
          "start": 96.845,
          "end": 102.47,
          "text": "Huang Youzheng and Kuai Man were selected based on their world rankings in doubles and mixed doubles events."
        },
        {
          "start": 103.02,
          "end": 113.295,
          "text": "Zhou Qihao and Chen Yi completed the roster considering their results from the 2026 World Table Tennis China Smash, Asian Championships, and other tournaments."
        },
        {
          "start": 113.845,
          "end": 118.005,
          "text": "The Mixed Team World Cup will run from November 29 to December 6."
        },
        {
          "start": 118.555,
          "end": 120.875,
          "text": "China has won the previous three editions."
        },
        {
          "start": 122.375,
          "end": 135.38,
          "text": "In tennis: World number two Aryna Sabalenka got her WTA Finals campaign off to a winning start with a hard-fought victory over Karolina Muchova as Group 2 action got underway on Monday."
        },
        {
          "start": 135.93,
          "end": 144.115,
          "text": "Sabalenka had to work hard to overcome a determined Muchova 7-6, 7-5, with the Czech making her debut at the event after a breakthrough season."
        },
        {
          "start": 144.665,
          "end": 148.45,
          "text": "Sabalenka was making her sixth appearance at the season-ending tournament."
        },
        {
          "start": 149.0,
          "end": 152.605,
          "text": "The Belarusian is still seeking her first WTA Finals crown."
        },
        {
          "start": 153.155,
          "end": 165.76,
          "text": "In a meeting between youth and experience, French Open champion Mirra Andreeva made an impressive debut by dispatching the 2018 WTA Finals champion Elina Svitolina 6-4, 6-0."
        },
        {
          "start": 166.31,
          "end": 177.525,
          "text": "The Russian needed just one break of serve to take the opening set before raising her level considerably in the second, where she swept through all six games to complete a commanding victory."
        },
        {
          "start": 178.075,
          "end": 188.81,
          "text": "In the doubles event, Guo Hanyu and Kristina Mladenovic staged a remarkable comeback to beat Hsieh Su-wei and Jelena Ostapenko in the deciding tiebreak."
        },
        {
          "start": 189.36,
          "end": 195.105,
          "text": "Zhang Shuai and Elise Mertens fell to Gabriela Dabrowski and Luisa Stefani in straight sets."
        },
        {
          "start": 196.605,
          "end": 207.93,
          "text": "In football: Fulham midfielder Josh King thinks his academic background and exposure to playing rugby have helped his rise through the age-groups to be called up to England’s senior squad for the first time."
        },
        {
          "start": 209.43,
          "end": 217.27,
          "text": "\"In terms of like fly-half, your movement and your ability to manoeuvre the ball with hand-eye coordination and foot-eye coordination is really impressive."
        },
        {
          "start": 217.82,
          "end": 223.535,
          "text": "And also like, obviously as a fly half I used to do a lot of kicking and stuff, so that probably has a little bit of impact."
        },
        {
          "start": 224.085,
          "end": 232.565,
          "text": "So I think there's a lot of sports, but yeah, I think just the love of all sports is a massive thing and I think that's definitely contributed to what I've done for football.\""
        },
        {
          "start": 233.115,
          "end": 245.27,
          "text": "The versatile nineteen-year-old beat off competition from the likes of Cole Palmer and Phil Foden to be named to Thomas Tuchel’s team for UEFA Nations League games against Croatia on Thursday and Spain on Sunday."
        },
        {
          "start": 245.82,
          "end": 257.785,
          "text": "The Fulham academy product - who was scouted as a five-year-old playing football in a park with eight-year-olds - has been part of the England age-group setup since 2022 when he started out with the U15s."
        },
        {
          "start": 259.285,
          "end": 268.93,
          "text": "Barcelona teenager Pau Cubarsi capped a highly successful year for club and country ​by winning the Golden Boy award two months ‌shy of his 20th birthday."
        },
        {
          "start": 269.48,
          "end": 275.64,
          "text": "Cubarsi was instrumental in Spain's World Cup triumph, picking up the FIFA Young Player of the ‌Tournament award."
        },
        {
          "start": 276.19,
          "end": 280.395,
          "text": "He anchored the ‌Barcelona defence as they won a ‌second straight LaLiga title."
        },
        {
          "start": 280.945,
          "end": 286.86,
          "text": "The Golden Boy award is decided ‌by votes from journalists and is given to the best young player over a calendar year."
        },
        {
          "start": 287.41,
          "end": 293.01,
          "text": "Players must be under 21 and play in ‌a top European division to qualify for it."
        },
        {
          "start": 293.56,
          "end": 303.165,
          "text": "The 19-year-old was the first defender to win the award since Dutchman Matthijs de Ligt in 2018 and only the second since its inception in 2003."
        }
      ]
    },
    {
      "id": "fulham-josh-king",
      "title": "富勒姆中场 Josh King 谈跨项目成长",
      "subtitle": "体育人物 · 现场表达",
      "category": "体育人物",
      "summary": "偏体育现场的紧凑表达，展示长引语、专名和快节奏段落的连续处理。",
      "created_at": "2026-12-02",
      "duration_seconds": 67.789,
      "character_count": 1114,
      "voice": {
        "id": "voice-f",
        "name": "融合女声F｜Tina+ESPN 体育现场版",
        "role": "体育现场音色"
      },
      "options": {
        "target_wpm": 178.0,
        "paragraph_gap": 1.5,
        "continuation_gap": 0.55,
        "pitch_gamma": 1.04
      },
      "default_version": "raw",
      "versions": [
        {
          "id": "raw",
          "label": "原始输出",
          "short_label": "RAW",
          "audio": "audio/fulham-josh-king-raw.mp3",
          "filename": "fulham-josh-king-raw.mp3",
          "note": "统一语速、自然吸气与完整拼接",
          "size_bytes": 2713964
        }
      ],
      "loudness": {},
      "transcript": [
        {
          "type": "heading",
          "text": "In football:"
        },
        {
          "type": "paragraph",
          "text": "Fulham midfielder Josh King thinks his academic background and exposure to playing rugby have helped his rise through the age-groups to be called up to England’s senior squad for the first time."
        },
        {
          "type": "paragraph",
          "text": "(bjh/soundbites/1110 Josh King)"
        },
        {
          "type": "paragraph",
          "text": "\"In terms of like fly-half, your movement and your ability to manoeuvre the ball with hand-eye coordination and foot-eye coordination is really impressive. And also like, obviously as a fly half I used to do a lot of kicking and stuff, so that probably has a little bit of impact. So I think there's a lot of sports, but yeah, I think just the love of all sports is a massive thing and I think that's definitely contributed to what I've done for football.\""
        },
        {
          "type": "paragraph",
          "text": "The versatile nineteen-year-old beat off competition from the likes of Cole Palmer and Phil Foden to be named to Thomas Tuchel’s team for UEFA Nations League games against Croatia on Thursday and Spain on Sunday."
        },
        {
          "type": "paragraph",
          "text": "The Fulham academy product - who was scouted as a five-year-old playing football in a park with eight-year-olds - has been part of the England age-group setup since 2022 when he started out with the U15s."
        }
      ],
      "timeline": [
        {
          "start": 0.245,
          "end": 11.905,
          "text": "In football: Fulham midfielder Josh King thinks his academic background and exposure to playing rugby have helped his rise through the age-groups to be called up to England’s senior squad for the first time."
        },
        {
          "start": 13.405,
          "end": 22.88,
          "text": "\"In terms of like fly-half, your movement and your ability to manoeuvre the ball with hand-eye coordination and foot-eye coordination is really impressive."
        },
        {
          "start": 23.43,
          "end": 30.595,
          "text": "And also like, obviously as a fly half I used to do a lot of kicking and stuff, so that probably has a little bit of impact."
        },
        {
          "start": 31.145,
          "end": 40.56,
          "text": "So I think there's a lot of sports, but yeah, I think just the love of all sports is a massive thing and I think that's definitely contributed to what I've done for football.\""
        },
        {
          "start": 41.11,
          "end": 54.81,
          "text": "The versatile nineteen-year-old beat off competition from the likes of Cole Palmer and Phil Foden to be named to Thomas Tuchel’s team for UEFA Nations League games against Croatia on Thursday and Spain on Sunday."
        },
        {
          "start": 55.36,
          "end": 67.845,
          "text": "The Fulham academy product - who was scouted as a five-year-old playing football in a park with eight-year-olds - has been part of the England age-group setup since 2022 when he started out with the U15s."
        }
      ]
    },
    {
      "id": "nations-league",
      "title": "英格兰国家队名单短播",
      "subtitle": "短篇快讯 · RAW / DONE 对照",
      "category": "短播快讯",
      "summary": "短篇样片，提供原始输出与降噪优化版本，便于直接比较。",
      "created_at": "2026-12-02",
      "duration_seconds": 13.945,
      "character_count": 212,
      "voice": {
        "id": "voice-f",
        "name": "融合女声F｜Tina+ESPN 体育现场版",
        "role": "体育现场音色"
      },
      "options": {
        "target_wpm": 178.0,
        "paragraph_gap": 1.5,
        "continuation_gap": 0.55,
        "pitch_gamma": 1.04
      },
      "default_version": "done",
      "versions": [
        {
          "id": "raw",
          "label": "原始输出",
          "short_label": "RAW",
          "audio": "audio/nations-league-raw.mp3",
          "filename": "nations-league-raw.mp3",
          "note": "统一语速、自然吸气与完整拼接",
          "size_bytes": 560684
        },
        {
          "id": "done",
          "label": "降噪与音质优化",
          "short_label": "DONE",
          "audio": "audio/nations-league-done.mp3",
          "filename": "nations-league-done.mp3",
          "note": "降噪 4 dB · EQ · 压缩 · 响度统一",
          "size_bytes": 560684
        }
      ],
      "loudness": {
        "integrated_lufs": -16.12,
        "true_peak_dbtp": -1.49
      },
      "transcript": [
        {
          "type": "paragraph",
          "text": "The versatile nineteen-year-old beat off competition from the likes of Cole Palmer and Phil Foden to be named to Thomas Tuchel’s team for UEFA Nations League games against Croatia on Thursday and Spain on Sunday."
        }
      ],
      "timeline": [
        {
          "start": 0.245,
          "end": 13.945,
          "text": "The versatile nineteen-year-old beat off competition from the likes of Cole Palmer and Phil Foden to be named to Thomas Tuchel’s team for UEFA Nations League games against Croatia on Thursday and Spain on Sunday."
        }
      ]
    }
  ],
  "specs": [
    {
      "label": "参考词速",
      "value": "178",
      "unit": "wpm",
      "note": "锁定主预设，并在局部语句内修正节奏"
    },
    {
      "label": "段落间隔",
      "value": "1.5",
      "unit": "秒",
      "note": "按文稿结构保留段落留白"
    },
    {
      "label": "句间间隔",
      "value": "0.55",
      "unit": "秒",
      "note": "完整句后按语义加入单次自然吸气"
    },
    {
      "label": "单段上限",
      "value": "6000",
      "unit": "字符",
      "note": "超长文稿自动分段后统一拼接"
    },
    {
      "label": "目标响度",
      "value": "-16",
      "unit": "LUFS",
      "note": "处理版统一响度与真峰值"
    },
    {
      "label": "真峰值上限",
      "value": "-1.5",
      "unit": "dBTP",
      "note": "避免削波，保留播报动态"
    }
  ],
  "pipeline": [
    {
      "step": "01",
      "title": "标题与正文识别",
      "text": "自动识别新闻标题、正文段落和括号内音频标记，决定朗读范围与停顿层级。"
    },
    {
      "step": "02",
      "title": "统一语速与自然气口",
      "text": "按锁定词速生成，对长句做局部节奏修正，并在句间按语义加入单次吸气。"
    },
    {
      "step": "03",
      "title": "尾音保护与长文拼接",
      "text": "保护句尾完整度，逐段检查专名与关键短语，再按时间线拼接整篇音频。"
    },
    {
      "step": "04",
      "title": "降噪、均衡与母带",
      "text": "按音色加载专用处理曲线，完成降噪、EQ、压缩、响度归一与 MP3 编码。"
    }
  ]
};
