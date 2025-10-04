import p1_img from "./image-28.png";
import p2_img from "./image-25.png";
import p3_img from "./image-3.png";
import p4_img from "./image-4.png";
import p5_img from "./image-5.png";
import p6_img from "./image-6.png";
import p7_img from "./image-7.png";
import p8_img from "./image-8.png";
import p13_img from "./image-9.png";
import p14_img from "./image-10.png";
import p15_img from "./image-11.png";
import p16_img from "./image-12.png";
import p17_img from "./image-26.jpg";
import p18_img from "./image-14.png";
import p19_img from "./image-15.png";
import p20_img from "./image-27.png";
import p29_img from "./image-17.png";
import p30_img from "./image-18.png";
import p31_img from "./image-19.png";
import p32_img from "./image-20.png";
import p33_img from "./image-21.png";
import p34_img from "./image-22.png";
import p35_img from "./image-23.png";
import p36_img from "./image-24.png";

let all_product = [
  {
    id: 1,
    name: "Halo: The Master Chief Collection",
    category: "FPS",
    image: p1_img,
    new_price: 1339,
    old_price: 3349,
    tag: 'classic, multiplayer, aliens, space, story rich',
    description: "Halo: The Master Chief Collection is a compilation of first-person shooter games developed by 343 Industries, Certain Affinity and Saber Interactive and published by Xbox Game Studios. It includes the first six main games in the Halo franchise released between 2001 and 2012, originally developed by Bungie and 343 Industries. It was released for Xbox One on November 11, 2014.",
  },
  {
    id: 2,
    name: "Tom Clancy's Rainbow SIX Siege",
    category: "FPS",
    image: p2_img,
    new_price: 839,
    old_price: 1399,
    description: "Rainbow Six Siege is a 2015 tactical shooter game developed by Ubisoft Montreal and published by Ubisoft. The game puts heavy emphasis on environmental destruction and cooperation between players. Each player assumes control of an attacker or a defender in different gameplay modes such as rescuing a hostage, defusing a bomb, or taking control of an objective within a room. The title has no campaign but features offline training modes that can be played solo.", 
    tag:'fps, pvp, multiplayer, tactical, shooter', 
  },
  {
    id: 3,
    name: "Garry's mod",
    category: "FPS",
    image: p19_img,
    new_price: 239,
    old_price: 399,
    description: "Garry's Mod, commonly clipped as GMod, is a 2006 sandbox game developed by Facepunch Studios and published by Valve. The base game mode of Garry's Mod has no set objectives and provides the player with a world in which to freely manipulate objects. Other game modes, notably Trouble in Terrorist Town and Prop Hunt, are created by other developers as mods and are installed separately, by means such as the Steam Workshop. Garry's Mod was created by Garry Newman as a mod for Valve's Source game engine and released in December 2004, before being expanded into a standalone release that was published by Valve in November 2006.", 
    tag:'sandbox, moddable, multiplayer, physics, funny',
  },
  {
    id: 4,
    name: "Rust",
    category: "FPS",
    image: p4_img,
    new_price: 1019,
    old_price: 1699,
    description: "Rust is a multiplayer survival video game developed by Facepunch Studios. It was first released in early access in December 2013 and received its full release in February 2018. Rust is available on Windows and macOS. Console versions for PlayStation 4 and Xbox One developed in conjunction with Double Eleven were released in May 2021. Rust was initially created as a clone of DayZ, a popular mod for ARMA 2, with crafting elements akin to those in Minecraft.",
    tag:'survival, crafting, multiplayer, open world, pvp', 
  },
  {
    id: 5,
    name: "Half-Life 2",
    category: "FPS",
    image: p5_img,
    new_price: 288,
    old_price: 479,
    description: "Half-Life 2 is a 2004 first-person shooter game developed and published by Valve Corporation. It was published for Windows on Valve's digital distribution service, Steam. Like the original Half-Life (1998), Half-Life 2 is played from a first-person perspective, combining combat, puzzles, and storytelling. It adds features such as vehicles and physics-based gameplay. The player controls Gordon Freeman, who joins a resistance to liberate Earth from the alien Combine empire.",
    tag:'action, sci-fi, classic, singleplayer, zombies', 
  },
  {
    id: 6,
    name: "Borderlands 2",
    category: "FPS",
    image: p6_img,
    new_price: 599,
    old_price: 999,
    description: "Borderlands 2 is a 2012 action role-playing first-person shooter video game developed by Gearbox Software and published by 2K. Taking place five years following the events of Borderlands (2009), the game is again set on the planet of Pandora. The story follows a new group of Vault Hunters who must ally with the Crimson Raiders, a resistance group made up of civilian survivors and guerrilla fighters, to defeat the tyrannical Handsome Jack before he can unlock the power of a new Vault. The game features the ability to explore the in-game world and complete main missions and optional side quests, either in offline splitscreen, single-player or online cooperative gameplay. Like its predecessor, the game features a procedurally generated loot system which is capable of generating numerous combinations of weapons and other gear.",
    tag:'loot, shooter, action, multiplayer, co-op', 
  },
  {
    id: 7,
    name: "Call Of Duty: Modern Warfare ",
    category: "FPS",
    image: p7_img,
    new_price: 3239,
    old_price: 5399,
    description: "Call of Duty: Modern Warfare is a 2007 first-person shooter game developed by Infinity Ward and published by Activision. It is the fourth main installment in the Call of Duty series. The game breaks away from the World War II setting of previous entries and is instead set in modern times. Developed over two years, Modern Warfare was released in November 2007 for the PlayStation 3, Xbox 360, and Microsoft Windows. A Wii port, developed by Treyarch and subtitled Reflex Edition, was released in 2009. It was followed by two sequels that continue the storyline: Modern Warfare 2 (2009) and Modern Warfare 3 (2011).",
    tag:'action, singleplayer, multiplayer, shooter, tactical', 
  },
  {
    id: 8,
    name: "Deep Rock Galactic",
    category: "FPS",
    image: p8_img,
    new_price: 419,
    old_price: 699,
    description: "Deep Rock Galactic is a cooperative first-person shooter video game developed by Danish studio Ghost Ship Games and published by Coffee Stain Publishing. Deep Rock Galactic was fully released on May 13, 2020 for Microsoft Windows and Xbox One after its early access[1] release in February 28, 2018. The game was later released for PlayStation 4 and PlayStation 5 in January 2022,[2] and for Xbox Series X/S in September 2022.[3]", 
    tag:'dwarf, co-op, pve, class based, loot', 
  },
  {
    id: 13,
    name: "The Elder Scrolls V: Skyrim",
    category: "rpg",
    image: p13_img,
    new_price: 959,
    old_price: 1599,
    description: "The Elder Scrolls V: Skyrim is a 2011 action role-playing game developed by Bethesda Game Studios and published by Bethesda Softworks. It is the fifth main installment in The Elder Scrolls series, following The Elder Scrolls IV: Oblivion (2006), and was released worldwide for Windows, PlayStation 3, and Xbox 360 on November 11, 2011. Skyrim was developed using the Creation Engine, which was rebuilt specifically for the game. The team opted for a unique and more diverse open world than Oblivion's Imperial Province of Cyrodiil, which game director and executive producer Todd Howard considered less interesting by comparison.", 
    tag:'fantasy, open world, adventure, horror, singleplayer', 
  },
  {
    id: 14,
    name: "The Witcher III: Wild Hunt",
    category: "rpg",
    image: p14_img,
    new_price: 1019,
    old_price: 1699,
    description: "The Witcher 3: Wild Hunt[c] is a 2015 action role-playing game developed and published by CD Projekt. It is the sequel to the 2011 game The Witcher 2: Assassins of Kings and the third game in The Witcher video game series, played in an open world with a third-person perspective. The games follow the Witcher series of fantasy novels by Polish author Andrzej Sapkowski.", 
    tag:'open world, story rich, atmospheric, fantasy, magic', 
  },
  {
    id: 15,
    name: "World of Warcraft",
    category: "rpg",
    image: p15_img,
    new_price: 3594,
    old_price: 5990,
    description: "World of Warcraft (WoW) is a 2004 massively multiplayer online role-playing (MMORPG) video game developed and published by Blizzard Entertainment for Windows and Mac OS X. Set in the Warcraft fantasy universe, World of Warcraft takes place within the fictional planet Azeroth, approximately four years after the events of the previous game in the series, Warcraft III: The Frozen Throne.[3] The game was announced in 2001, and was released for the 10th anniversary of the Warcraft franchise on November 23, 2004.", 
    tag:'mmorpg, fantasy, factions, raiding, leveling', 
  },
  {
    id: 16,
    name: "Cyberpunk 2077",
    category: "rpg",
    image: p16_img,
    new_price: 1799,
    old_price: 2999,
    description: "Cyberpunk 2077 is a 2020 action role-playing game developed by CD Projekt Red and published by CD Projekt. Based on Mike Pondsmith's Cyberpunk tabletop game series, the plot is set in the fictional metropolis of Night City, California, within the dystopian Cyberpunk universe. The player assumes the role of V (voiced by Gavin Drea or Cherami Leigh depending on the player's choice of gender), a mercenary who gets reluctantly imbued with a cybernetic 'bio-chip' containing an engram of legendary rockstar and terrorist Johnny Silverhand (voiced by Keanu Reeves). As Johnny's consciousness begins overwriting V's own, the two must work together to separate from each other and save V's life.", 
    tag:'open world, story rich, singleplayer, sci-fi, action', 
  },
  {
    id: 17,
    name: "Diablo III",
    category: "rpg",
    image: p3_img,
    new_price: 2519,
    old_price: 4199,
    description: "Diablo III is a 2012 action role-playing game developed and published by Blizzard Entertainment as the third installment in the Diablo franchise. It was released for Microsoft Windows and OS X in May 2012, PlayStation 3 and Xbox 360 in September 2013, PlayStation 4 and Xbox One in August 2014, and Nintendo Switch in November 2018. Set 20 years after the events of Diablo II, players control one of seven character classes – Barbarian, Crusader, Demon Hunter, Monk, Necromancer, Witch Doctor, or Wizard – and are tasked with defeating Diablo.", 
    tag:'hack and slash, loot, isometric, co-op, fantasy',
  },
  {
    id: 18,
    name: "Baldur's gate III",
    category: "rpg",
    image: p18_img,
    new_price: 1799,
    old_price: 2999,
    description: "Baldur's Gate 3 (also known as BG3 and Baldur's Gate III) is a 2023 role-playing video game by Larian Studios. It is the third installment in the Baldur's Gate series. The game's full release for Windows was in August, with PlayStation 5, macOS, and Xbox Series X/S later in the same year. In the game's narrative, the party seeks to cure themselves of a parasitic tadpole infecting their brain. It can be played alone or in a group.", 
    tag:'character customisation, choices matter, fantasy, turn based, strategy', 
  },
  {
    id: 19,
    name: "Dying Light: The Beast",
    category: "rpg",
    image: p17_img,
    new_price: 2015,
    old_price: 3360,
    description: "Dying Light: The Beast is a 2025 survival horror video game developed and published by Techland. Originally envisioned as a downloadable content pack to Dying Light 2: Stay Human, The Beast was released as a standalone game for Windows, PlayStation 5, Xbox Series X/S on September 18, 2025, and PlayStation 4 and Xbox One in late 2025",
    tag:'zombies, parkour, open world, multiplayer, horror', 
  },
  {
    id: 20,
    name: "Clair Obscur: Expedition 33",
    category: "rpg",
    image: p20_img,
    new_price: 1799,
    old_price: 2999,
    description: "Clair Obscur: Expedition 33 is a 2025 role-playing video game developed by French studio Sandfall Interactive and published by Kepler Interactive. Taking place in a dark fantasy Belle Époque setting, the game follows the volunteers of Expedition 33 as they set out to destroy the Paintress, a being causing the yearly Gommage, which erases those at or above an ever-decreasing age. In the game, the player controls a party of characters from a third-person perspective, exploring areas and engaging in combat. Coupled with its turn-based mechanics are real-time aspects such as quick time events and timed actions in combat.",
    tag:'story rich, lore, fantasy, exploration, realistic', 
  },
  {
    id: 29,
    name: "Grand Theft Auto V",
    category: "aa",
    image: p29_img,
    new_price: 999,
    old_price: 2499,
    description: "Grand Theft Auto V is a 2013 action-adventure game developed by Rockstar North and published by Rockstar Games. It is the seventh main entry in the Grand Theft Auto series, following 2008's Grand Theft Auto IV, and the fifteenth instalment overall. Set within the fictional state of San Andreas, based on Southern California, the single-player story follows three protagonists—retired bank robber Michael De Santa (Ned Luke), street gangster Franklin Clinton (Shawn Fonteno), and drug dealer and gunrunner Trevor Philips (Steven Ogg)—and their attempts to commit heists while under pressure from a corrupt government agency and powerful criminals. Players freely roam San Andreas's open world countryside and fictional city of Los Santos, based on Los Angeles.", 
    tag:'open world, action, multiplayer, crime, atmospheric', 
  },
  {
    id: 30,
    name: "Terraria",
    category: "aa",
    image: p30_img,
    new_price: 289,
    old_price: 479,
    description: "Terraria is a 2011 action-adventure video game developed by Re-Logic and published by 505 Games.[a][b] A sandbox game, Terraria has no set goals. After creating the player character and choosing the game's difficulty, the player is placed in a two-dimensional, procedurally generated world where they explore, fight enemies, gather resources, and craft equipment. Players beat bosses, a tougher variety of enemies, to gain access to more items, resources, and equipment. By completing select goals, players receive access to non-player characters (NPCs) who sell items and offer services, such as healing and fishing quests. Terraria can be played alone or with others, and features support for modding.", 
    tag:'open world, sandbox, survival, 2d, crafting', 
  },
  {
    id: 31,
    name: "Red Dead Redemption II",
    category: "aa",
    image: p31_img,
    new_price: 1999,
    old_price: 4999,
    description: "Red Dead Redemption 2 is a 2018 action-adventure game developed and published by Rockstar Games. The game is the third entry in the Red Dead series and a prequel to the 2010 game Red Dead Redemption. The story is set in a fictionalized representation of the United States in 1899 and follows the exploits of Arthur Morgan, an outlaw and member of the Van der Linde gang, who must face the challenges of a declining Wild West, while attempting to survive against government forces, rival gangs, and other adversaries. The game is presented through first- and third-person perspectives, and the player may freely roam its interactive open world. Gameplay elements include shootouts, robberies, hunting, horseback riding, interacting with non-player characters, and maintaining the character's honor rating through moral choices and deeds. A bounty system governs the response of law enforcement and bounty hunters to crimes committed by the player.",
    tag:'open world, story rich, western, horses, atmospheric', 
  },
  {
    id: 32,
    name: "Minecraft",
    category: "aa",
    image: p32_img,
    new_price: 399,
    old_price: 999,
    description: "Minecraft is a sandbox game developed and published by Mojang Studios. Formally released on 18 November 2011 for personal computers following its initial public alpha release on 17 May 2009, it has been ported to numerous platforms, including mobile devices and various video game consoles.", 
    tag:'sandbox, survival, multiplayer, building, crafting', 
  },
  {
    id: 33,
    name: "Assassin's Creed Valhalla",
    category: "aa",
    image: p33_img,
    new_price: 1799,
    old_price: 2999,
    description: "Assassin's Creed Valhalla is a 2020 action role-playing game developed by Ubisoft Montreal and published by Ubisoft. It is the twelfth major installment in the Assassin's Creed series, and the successor to 2018's Assassin's Creed Odyssey. Principally set in the years 872–878 AD, the game recounts a Viking fantasy[5] story during their expansions into the British Isles. Players control Eivor Varinsdottir, a Viking raider who, while attempting to establish a new Viking clan in England, becomes embroiled in the centuries-old conflict between the Assassin Brotherhood, who fight for peace and liberty, and the Templar Order, who desire peace through control.[c] The game also includes a framing story, set in the 21st century, which follows Layla Hassan, an Assassin who relives Eivor's memories so as to find a way to save the Earth from destruction.", 
    tag:'open world, adventure, vikings, stealth, medieval', 
  },
  {
    id: 34,
    name: "The Last Of Us Part 1",
    category: "aa",
    image: p34_img,
    new_price: 2399,
    old_price: 3999,
    description: "The Last of Us Part I is a 2022 action-adventure game developed by Naughty Dog and published by Sony Interactive Entertainment. A remake of the 2013 game The Last of Us, it features revised gameplay, including enhanced combat and exploration, and expanded accessibility options. Players control Joel, who is tasked with escorting the young Ellie across a post-apocalyptic United States and defend her against cannibalistic creatures infected by a mutated strain of the Cordyceps fungus. The game includes a remake of the 2014 expansion pack The Last of Us: Left Behind, which follows Ellie and her best friend Riley.", 
    tag:'story rich, post apocalyptic, zombies, shooter, survival', 
  },
  {
    id: 35,
    name: "Resident Evil 4",
    category: "aa",
    image: p35_img,
    new_price: 1499,
    old_price: 2499,
    description: "Resident Evil 4[b] is a 2005 survival horror game developed and published by Capcom for the GameCube. Players control the special agent Leon S. Kennedy on a mission to rescue the president of the United States's daughter, Ashley Graham, who has been kidnapped by a religious cult in rural Spain. Leon fights hordes of enemies infected by a mind-controlling parasite and reunites with the spy and mercenary Ada Wong. In a departure from the fixed camera angles and slower gameplay of previous Resident Evil games, Resident Evil 4 features a dynamic camera system and action-oriented gameplay.", 
    tag:'horror, zombies, stories rich, realistic, dark', 
  },
  {
    id: 36,
    name: "Batman Arkham Knight",
    category: "aa",
    image: p36_img,
    new_price: 809,
    old_price: 1349,
    description: "Batman: Arkham Knight is a 2015 action-adventure game developed by Rocksteady Studios and published by Warner Bros. Interactive Entertainment. Based on the DC Comics superhero Batman, it is the successor to the 2013 video game Batman: Arkham Origins, a direct sequel to Batman: Arkham City (2011) and the fourth main installment in the Batman: Arkham series. Written by Sefton Hill, Ian Ball, and Martin Lancaster, Arkham Knight is inspired by the long-running comic book mythos. Set nine months after the events of Arkham City, the game's main storyline follows Batman as he confronts Scarecrow, who has launched an attack on Gotham City and caused a citywide evacuation. Scarecrow, with the help of the mysterious Arkham Knight, plots to unite all of Gotham's criminals in an attempt to finally destroy Batman.", 
    tag:'open world, superhero, stealth, dark, detective', },
];

export default all_product;
