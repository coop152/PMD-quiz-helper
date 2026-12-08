# Pokemon Mystery Dungeon Quiz Helper
## Summary
At the start of the Pokemon Mystery Dungeon games, the player has to take a randomized personality quiz which decides the Pokemon that they play as. In the first two games specifically, this is the only way to choose a Pokemon, meaning you have to look up a guide for what answers to choose if you want a specific Pokemon. 
This website will simplify this task - the user picks their game (only the first 2 games required for this tool), picks the Pokemon they want from a list, and then selects each question the game gives them. The tool tells them the best answer to choose at each step.
## Specifics
A full description of the mechanics of the quiz in PMD1 can be found here: https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Mystery_Dungeon:_Red_Rescue_Team_and_Blue_Rescue_Team/Chapter_0
For PMD2, here is the guide: https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Mystery_Dungeon:_Explorers_of_Sky/Chapter_0
In short, the quiz works by assigning the player points for a number of personality traits, with each answer giving a certain number of points to some traits. For example, one question is this: "You are suddenly locked inside a pitch-black room! What do you do?" The answers are "Kick the door.", "Cry.", and "Clean it." Choosing "Kick the door." Gives +2 Timid points, "Cry." gives +2 Lonely points, and "Clean it." gives +2 Impish and +1 Quirky points.
When every question has been answered, and you've chosen your gender, the game chooses whichever trait has the most points and chooses the corresponding Pokemon for you.
## Website Design
The website will visually resemble the game's menu system. The containers use the dialogue/menu box frame, the font is a recreation of the one used in the game, and the background will recreate the wavy animation seen in the games. When picking a Pokemon, their portrait art will be shown. All UI elements including text will integer-scale, leaving the pixels sharp.
### Assets
Some assets are included along with this plan, which can be moved around to wherever required:
- `pmdtextbox.png`: A 9-slice image for the menu box frame, for use with border-image in css. 
- `PKMN-Mystery-Dungeon.ttf`: a recreation of the mystery dungeon font.
- `dream_layer_over.png/dream_layer_under.png`: The two wave layers used to create the background effect.
- `placeholder_portrait.png`: A character portrait to use during page design.
