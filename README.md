# Flop Party

**Season 1: Christmas**

A floppy party game for 1 to 8 players and bots, with five maps and twenty-three minigames. Arena maps share one screen. Run maps and big maps — a giant living room, a full-size ice rink, and a snowy backyard football field — put the camera behind you, with split screen for two or more players. Big maps can be played solo or in teams. Works offline once it's added to the home screen.

**The FlopHouse** (between games): a playable barn the puppets built, with the Jumble Engine, a stage and the launch door. Grab picks up a prop (and drops it), Shove shoves, and Shove becomes Throw while you hold something; the buttons are on screen for every player. Throw props into the Engine and it spits out a prop for the next game. Chase it to the launch door: whoever carries it through gets a small perk in the next game. Sometimes the Engine jams (shove it) or spits out two props (the first one through the door is the game). Hold jump to skip. First to five trophies wins (three or seven in setup). Setup row "Party": Everything (all maps, all games, Arena Mode and FlopMode in turns) or My pick. The draw (`drawGame`, `freshOf`) gives every game the same chance and leaves out the last 60 percent played, also across parties. Locker items unlock with trophies won. Art: `MAPART.yard.fprop`, `ffloor`, `fsky`, cut out by `MAPART.frect`. The code is the THE FLOPHOUSE block in index.html.

**Maps keep their own games:** eight arena games play on North Pole, Splash Deck, Hot Soup and Moon Motel in that map's look. North Pole adds Snowball Fight, Snowball Run and Tree Climb. Home for the Holidays has only the big maps: the living room, rink and backyard games. Splash Deck adds Beach Ball Run and Lighthouse Climb. Hot Soup adds Meatball Run and Pepper Mill Climb. Moon Motel adds Disco Ball Run and Rocket Climb. The list is `HOME` in index.html.

**FlopMode** (test, North Pole, Splash Deck, Hot Soup and Moon Motel): in the lobby set Map to one of those and View to FlopMode. That map's arena games then play from behind your puppet on a map about twice as wide, with split screen for two or more players. Arena Mode is the usual shared screen.

**Battle moves** (the BATTLE KIT block in index.html, which lists how a game switches each one on): in most games you can hold Shove to grab somebody, hang on for up to 3 seconds and let go to throw them; mashing jump breaks free, and a quick tap is still a shove. The flamethrower is real fire drawn in one call, it scorches a puppet for 10 seconds (burnt puppets fly a fifth further when hit) and melts snow piles. Explosions are cotton stuffing. `HURL` lists the things puppets can throw. On the climbs a thrown puppet goes overboard and lands one level down.

**Shove Off**: three lives a round. Tap Special to grab and drag somebody for 3 seconds, Shove to throw them. Shoves and grabs turn to whoever is close. Drops add a 5 second super grip, a big floppy punch, and a 10 second ball party that puts everybody on a ball (snowball or beach ball, to match the map). The code is the SHOVE OFF CHAOS block; a game opts in with `aid:true`.

**Stuff Storm** (was Coin Rain): each map rains its own things. Ornaments and presents on North Pole, fish and beach balls on Splash Deck, meatballs and mugs in Hot Soup, stars and moon rocks at Moon Motel. Big things are worth 3. The list is `STORM` in index.html. Three knockout rounds: a hit spills part of a pile (half of it for whoever wears the crown), a grab shakes it loose one at a time, weapons fall from the sky, and the jackpot opens for whoever stands next to it alone.

**Blown to Fluff** (was Bomb Voyage): three knockout rounds of bomb tag on a floor that shrinks, faster after every blast. Without the bomb you can grab, throw and use weapons. Hold somebody for the bomb and you get a shield. The final has no fence.

**Snowball Run** (downhill race): beat everyone to the cabin before the giant snowball gets you. Cross the rope bridge or jump the chasm, skid round the ice bend, hop the logs and stumps, dodge the pines and barrels, and keep clear of the yeti.

**Beach Ball Run** (downhill race): a closed-for-winter boardwalk with a giant patched beach ball behind you. Run through the sandcastle before the ball flattens it, launch off the surfboards, hop or slide under the barricades, cross the rope pier, keep your feet where the tide has washed over the boards, and get past the hermit crab before it grabs you.

**Tree Climb** (race to the star): run the plank ramp up a giant Christmas tree, climb the ladders, jump the ornaments and the gaps. Hold Special to swing a string of lights, throw it over the ledge above and climb it up a whole level. The angry snowman at the top throws giant snowballs, so get out of the ring before one lands. It is day or night on the tree to match your clock.

**Lighthouse Climb** (race to the lamp room): run the plank ramp round a snowy lighthouse at night, climb the red and white ladders, jump the rolling life rings and the gaps. Hold Special to swing a life ring on a rope, throw it over the ledge above and climb it up a whole level. The walrus keeper at the top throws lit lanterns: a shaft of light shows where one will land, and it leaves a small fire for a few seconds. The rules are Tree Climb's (`CL`); `LIGHT` and `lightClimb` hold what is different. Art: `MAPART.lrect`, `lbrick`, `ldeck`, `lsky`, `lprop`, `lwal`.

**Meatball Run** (downhill race): run a floury dough track down a cutting board with a giant meatball behind you. Hop rolling pins, slide under wooden spoons, fly off cheese ramps. Sauce is slippery, and an angry oven mitt grabs whoever is ahead. The rules are Snowball Run's (`RUN`); `MEAT` and `meatRun` hold what is different.

**Pepper Mill Climb** (race to the golden macaroni): run the breadstick ramp round a pepper mill, climb fork and noodle ladders, jump the peppercorns, meatballs, tomatoes and gaps. Hold Special to throw a noodle over the ledge above and climb it. The angry chef throws tomatoes that leave a slippery splat for a few seconds. The rules are Tree Climb's (`CL`); `MILL` and `millClimb` hold what is different. Art for both: `MAPART.krect`, `kprop`, `kita`, `kitb`, `mwood` and the other `m…` pictures.

**Disco Ball Run** (downhill race): run a track of painted metal plates across the moon with a giant cracked disco ball behind you, throwing its lights over the floor. Gravity is low, so jumps go far. Hop and slide under the hazard barriers, dodge drums and rolling moon rocks, keep off the spilled fuel, cross the grate bridge, and get past the burnt gingerbread man. The rules are Snowball Run's (`RUN`); `DISCO` and `discoRun` hold what is different.

**Rocket Climb** (race to the gold disco ball): run the metal grate ramp round an old rocket, climb its ladders, jump the rolling fuel drums, moon rocks and gaps. Hold Special to throw a hook over the ledge above and climb the rope. The tiny alien throws moon rocks that land, blink, then pop. The rules are Tree Climb's (`CL`); `ROCKET` and `rocketClimb` hold what is different. Everything for Moon Motel is in the block called THE MOON, with art in the `o…` pictures of `MAPART`.

**Backyard Blitz** (backyard football): two linemen a side hold the line while you play quarterback, receiver or defense. Jump snaps the ball, and the defense has to count two Mississippi before it can rush. Point your vision cone at a receiver: a green ring means he catches it. Playing alone, you take over the receiver. With two players on a team, one throws and the other runs, and they trade after every touchdown. Run it in, hurdle tacklers, and watch out for gnomes, lawnmowers and grills downfield. Every score is followed by a kickoff return. First to 35, or five minutes of play. **Bonehead Hockey**: a five-minute match on skates with penguin goalies that make saves (and mistakes).

**Menus:** the setup board and the pause screen are cut from RayRay's settings and pause paintings (`--u-` pictures in the style block before `</head>`, styles right before the engine script). Rows come from `rowHTML`: a switch for on and off, a slider for player count, bots and trophies, arrows for the rest. The board has two columns on a short wide screen (`duoAt`, `boardW`). The pause screen is `pauseCard`; stick, arrow keys, mouse and touch all move the highlight.

**Phones:** smaller buttons when held sideways, the rules card starts with a tap, and the FlopHouse camera comes in close when held upright.

**Speed:** furry costumes are the heaviest thing on screen, so the DRAWING LESS block in index.html skips puppets no camera sees, leaves fur out of the shadow pass, and gives puppets that are small on screen fewer fur layers. The lobby always gets full fur. Shaders and face sheets are kept between games. Add `?debug` to the address to see shader errors.

Music: "Sludge Bells", a trap version of Carol of the Bells made for this game. It speeds up and slows down with the action.

Play: https://jcraymer722.github.io/FlopParty/
