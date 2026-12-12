import type { Question } from '../types'

/**
 * Explorers of Time/Darkness' personality quiz.
 *
 * The quiz asks 8 questions, one from each of 8 categories, then asks your gender.
 * 
 * Data taken from Bulbapedia's "Personality quiz" page (https://bulbapedia.bulbagarden.net/wiki/Personality_quiz).
 */
export const explorersTimeDarknessQuestions: Question[] = [
  // Hardy
  {
    id: 'td-hardy-1',
    category: 'Hardy',
    text: 'You\'re in the final mile of a marathon, but the last stretch is exhausting! What will you do?',
    answers: [
      { text: 'Hang in there and finish!', points: { Hardy: 4, Brave: 2 } },
      { text: 'Stop running.', points: { Quirky: 4 } },
      { text: 'Find a shortcut.', points: { Bold: 4, Rash: 2 } },
    ],
  },
  {
    id: 'td-hardy-2',
    category: 'Hardy',
    text: 'Would you ever consider sticking to a plan to do ten sit-ups a day?',
    answers: [
      { text: 'Yes! That\'s easy!', points: { Impish: 4, Sassy: 2 } },
      { text: 'Yes. Hard work, though.', points: { Hardy: 4 } },
      { text: 'No! Who\'d want to do that?!', points: { Quirky: 4 } },
    ],
  },
  {
    id: 'td-hardy-3',
    category: 'Hardy',
    text: 'What do you do with your allowance?',
    answers: [
      { text: 'Save it!', points: { Hardy: 4 } },
      { text: 'Spend it!', points: { Quirky: 4, Hasty: 2 } },
      { text: 'Spend half, save half.', points: { Quiet: 2 } },
      { text: 'I don\'t get an allowance!', points: { Lonely: 4 } },
    ],
  },
  {
    id: 'td-hardy-4',
    category: 'Hardy',
    text: 'You have to move a heavy suitcase. What will you do?',
    answers: [
      { text: 'Carry it by myself.', points: { Hardy: 4, Brave: 2 } },
      { text: 'Ask someone to help.', points: { Docile: 2 } },
      { text: 'Make someone else do it!', points: { Bold: 4, Sassy: 2 } },
    ],
  },
  // Docile
  {
    id: 'td-docile-1',
    category: 'Docile',
    text: 'If you don\'t know something, do you come clean and admit it?',
    answers: [
      { text: 'Of course.', points: { Docile: 4, Bold: 2 } },
      { text: 'That\'s not easy to admit!', points: { Timid: 4, Lonely: 2 } },
    ],
  },
  {
    id: 'td-docile-2',
    category: 'Docile',
    text: 'You\'re on a walk when you smell something delicious. What do you do?',
    answers: [
      { text: 'Try to imagine what it is.', points: { Docile: 4 } },
      { text: 'Find out what it is!', points: { Naive: 4, Rash: 2 } },
      { text: 'Think about how hungry I am...', points: { Impish: 4 } },
    ],
  },
  {
    id: 'td-docile-3',
    category: 'Docile',
    text: 'A fortune-teller says that you have a bad future ahead of you. How do you react?',
    answers: [
      { text: 'Worry about it!', points: { Docile: 4, Timid: 2 } },
      { text: 'Forget about it.', points: { Jolly: 4, Relaxed: 2, Bold: 2 } },
    ],
  },
  {
    id: 'td-docile-4',
    category: 'Docile',
    text: 'You hear a rumor that might make you rich! What do you do?',
    answers: [
      { text: 'Keep it all to myself.', points: { Bold: 4, Timid: 2 } },
      { text: 'Share it with friends.', points: { Docile: 4, Rash: 4 } },
      { text: 'Spread a different rumor!', points: { Impish: 4 } },
    ],
  },
  // Brave
  {
    id: 'td-brave-1',
    category: 'Brave',
    text: 'How do you blow up a balloon?',
    answers: [
      { text: 'As close to breaking as possible!', points: { Brave: 4, Impish: 4 } },
      { text: 'Big...but not too big!', points: { Quiet: 2 } },
      { text: 'I don\'t... It could pop!', points: { Timid: 4, Docile: 2 } },
    ],
  },
  {
    id: 'td-brave-2',
    category: 'Brave',
    text: 'Do you state your opinion even when it\'s not what everyone else thinks?',
    answers: [
      { text: 'Yes.', points: { Brave: 4, Bold: 2 } },
      { text: 'No.', points: { Lonely: 4, Timid: 2 } },
      { text: 'It depends on the situation.', points: { Quiet: 2, Quirky: 2 } },
    ],
  },
  {
    id: 'td-brave-3',
    category: 'Brave',
    text: 'You want to reveal that you like someone a whole bunch! What do you do?',
    answers: [
      { text: 'Show it a little by playing together.', points: { Jolly: 4, Quiet: 2 } },
      { text: 'Make it obvious...by playing a prank!', points: { Lonely: 4, Naive: 2 } },
      { text: 'State it clearly for all to hear!', points: { Brave: 4, Impish: 4, Bold: 2 } },
      { text: 'Keep it to myself! It\'s too risky!', points: { Timid: 2 } },
    ],
  },
  {
    id: 'td-brave-4',
    category: 'Brave',
    text: 'You\'re on a stroll when a TV crew pounces on you for an interview. What do you do?',
    answers: [
      { text: 'Run away! How embarrassing!', points: { Timid: 4 } },
      { text: 'Answer questions properly.', points: { Brave: 4, Sassy: 4 } },
      { text: 'Yuck it up! Woo-hoo! I\'m on TV!', points: { Naive: 4, Bold: 2 } },
    ],
  },
  // Jolly
  {
    id: 'td-jolly-1',
    category: 'Jolly',
    text: 'You feel a burst of happiness! How about expressing it with a little dance?',
    answers: [
      { text: 'Yes.', points: { Jolly: 4, Lonely: 2 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'td-jolly-2',
    category: 'Jolly',
    text: 'You see a parade coming down the street. What do you do?',
    answers: [
      { text: 'Stay on the sidelines.', points: { Calm: 2 } },
      { text: 'Join the parade!', points: { Jolly: 4, Naive: 4 } },
      { text: 'Walk away.', points: { Sassy: 4, Lonely: 2 } },
    ],
  },
  {
    id: 'td-jolly-3',
    category: 'Jolly',
    text: 'Your friend tells a joke that\'s horribly corny! How do you react?',
    answers: [
      { text: 'Roll around the floor laughing!', points: { Jolly: 4, Naive: 2 } },
      { text: 'Just let it go by...', points: { Impish: 2, Docile: 2 } },
      { text: 'Slap my forehead and groan.', points: { Brave: 4 } },
    ],
  },
  {
    id: 'td-jolly-4',
    category: 'Jolly',
    text: 'Can you strike up conversations with new people easily?',
    answers: [
      { text: 'Yes.', points: { Jolly: 4, Bold: 4 } },
      { text: 'No.', points: { Timid: 2, Docile: 2 } },
    ],
  },
  // Impish
  {
    id: 'td-impish-1',
    category: 'Impish',
    text: 'Do you get injured a lot?',
    answers: [
      { text: 'Yes.', points: { Impish: 4, Rash: 4 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'td-impish-2',
    category: 'Impish',
    text: 'You see a ball on the ground. What do you do?',
    answers: [
      { text: 'Kick it!', points: { Hasty: 2, Sassy: 2 } },
      { text: 'Throw it!', points: { Impish: 4 } },
      { text: 'Spiff it up, shiny and new!', points: { Lonely: 4 } },
    ],
  },
  {
    id: 'td-impish-3',
    category: 'Impish',
    text: 'What do you think of jungle exploration?',
    answers: [
      { text: 'Sounds fun!', points: { Impish: 4, Naive: 2 } },
      { text: 'Not interested.', points: { Quirky: 4, Timid: 2 } },
    ],
  },
  {
    id: 'td-impish-4',
    category: 'Impish',
    text: 'You discover a secret passage in a basement. What do you do?',
    answers: [
      { text: 'Go through it!', points: { Impish: 4, Brave: 4, Rash: 2, Hasty: 4 } },
      { text: 'Stay away from it.', points: { Timid: 2 } },
    ],
  },
  // Naive
  {
    id: 'td-naive-1',
    category: 'Naive',
    text: 'Your friend takes a spectacular fall! What do you do?',
    answers: [
      { text: 'Help my friend up!', points: { Brave: 4, Lonely: 2 } },
      { text: 'Laugh! It\'s too funny!', points: { Naive: 4, Impish: 4, Rash: 2 } },
    ],
  },
  {
    id: 'td-naive-2',
    category: 'Naive',
    text: 'You\'re daydreaming...when your friend sprays you with water! What do you do?',
    answers: [
      { text: 'Get mad!', points: { Hasty: 4 } },
      { text: 'Get sad.', points: { Lonely: 4 } },
      { text: 'Woo-hoo! Water fight!', points: { Jolly: 4, Naive: 4, Impish: 4 } },
    ],
  },
  {
    id: 'td-naive-3',
    category: 'Naive',
    text: 'Have you ever wanted to communicate with aliens from another planet?',
    answers: [
      { text: 'Yes.', points: { Naive: 4 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'td-naive-4',
    category: 'Naive',
    text: 'Have you ever upset a friend when you were just kidding around?',
    answers: [
      { text: 'Yes.', points: { Naive: 4, Impish: 2 } },
      { text: 'No.', points: { Calm: 4 } },
    ],
  },
  // Timid
  {
    id: 'td-timid-1',
    category: 'Timid',
    text: 'Hey, what\'s that? There\'s someone behind you! So...did you look just now?',
    answers: [
      { text: 'Don\'t do that! It scared me!', points: { Timid: 4 } },
      { text: 'OK, I admit it. You tricked me.', points: { Docile: 4 } },
      { text: 'No way, I didn\'t fall for it.', points: { Sassy: 4, Lonely: 4 } },
      { text: 'Huh? What?', points: { Relaxed: 4 } },
    ],
  },
  {
    id: 'td-timid-2',
    category: 'Timid',
    text: 'Someone who works at a store suggests an item that isn\'t quite what you\'re looking for. But you like this person. What do you do?',
    answers: [
      { text: 'Say you don\'t want it.', points: { Brave: 2, Quiet: 2 } },
      { text: 'Say thanks...but say no.', points: { Calm: 4, Lonely: 2 } },
      { text: 'Cave in and buy it.', points: { Rash: 2, Timid: 2 } },
    ],
  },
  {
    id: 'td-timid-3',
    category: 'Timid',
    text: 'You run into a new person that you haven\'t talked to very much before. What do you do?',
    answers: [
      { text: 'Make small talk.', points: { Calm: 2 } },
      { text: 'Say nothing!', points: { Quirky: 2 } },
      { text: 'Make an excuse to get away!', points: { Timid: 4 } },
    ],
  },
  {
    id: 'td-timid-4',
    category: 'Timid',
    text: 'You think you hear someone call your name. But no one\'s around...so what was it?',
    answers: [
      { text: 'Just my imagination.', points: { Relaxed: 4 } },
      { text: 'Someone fooling around.', points: { Naive: 4, Bold: 2 } },
      { text: 'A ghost!', points: { Timid: 4 } },
    ],
  },
  // Hasty
  {
    id: 'td-hasty-1',
    category: 'Hasty',
    text: 'Do you find yourself jumping to the wrong conclusion a lot of the time?',
    answers: [
      { text: 'Yes.', points: { Hasty: 4, Rash: 4 } },
      { text: 'No.', points: { Docile: 2, Quiet: 2 } },
    ],
  },
  {
    id: 'td-hasty-2',
    category: 'Hasty',
    text: 'Do you change the channels often while watching TV?',
    answers: [
      { text: 'Yes.', points: { Hasty: 4 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'td-hasty-3',
    category: 'Hasty',
    text: 'You find something at a great bargain! What do you do?',
    answers: [
      { text: 'Buy it right away!', points: { Hasty: 4 } },
      { text: 'Think about whether you need it.', points: { Quiet: 2 } },
      { text: 'Demand an even bigger discount!', points: { Bold: 4 } },
    ],
  },
  {
    id: 'td-hasty-4',
    category: 'Hasty',
    text: 'You\'re packing your classroom\'s snacks for a picnic when you get hungry. What do you do?',
    answers: [
      { text: 'Eat just a tiny bit.', points: { Hasty: 4 } },
      { text: 'Hold myself back and pack it all up.', points: { Hardy: 4 } },
      { text: 'What snacks? They\'re in my belly!', points: { Rash: 4 } },
    ],
  },
  // Sassy
  {
    id: 'td-sassy-1',
    category: 'Sassy',
    text: 'Are you a rebel at heart?',
    answers: [
      { text: 'Totally!', points: { Sassy: 4 } },
      { text: 'Of course not.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'td-sassy-2',
    category: 'Sassy',
    text: 'When walking in a group, do you tend to be the one at the front?',
    answers: [
      { text: 'Of course!', points: { Sassy: 4, Lonely: 2 } },
      { text: 'No.', points: { Calm: 4, Quirky: 2 } },
    ],
  },
  {
    id: 'td-sassy-3',
    category: 'Sassy',
    text: 'Do you think that you might be a genius?',
    answers: [
      { text: 'Certainly!', points: { Sassy: 4, Naive: 2, Jolly: 2 } },
      { text: 'Well, not really...', points: { Hardy: 2 } },
    ],
  },
  {
    id: 'td-sassy-4',
    category: 'Sassy',
    text: 'Would you feel comfortable stating your opinion to a very important person?',
    answers: [
      { text: 'Of course!', points: { Sassy: 4, Brave: 4, Bold: 2 } },
      { text: 'Not really.', points: { Timid: 2 } },
    ],
  },
  // Calm
  {
    id: 'td-calm-1',
    category: 'Calm',
    text: 'Are you a city person or a country person?',
    answers: [
      { text: 'I like the city!', points: { Lonely: 4, Sassy: 2 } },
      { text: 'I like the country!', points: { Calm: 4 } },
      { text: 'I like them both!', points: { Quirky: 4 } },
    ],
  },
  {
    id: 'td-calm-2',
    category: 'Calm',
    text: 'You\'re about to take the last cookie when your friend wolfs it down! What do you do?',
    answers: [
      { text: 'Whatever. It\'s just a cookie.', points: { Calm: 4 } },
      { text: 'I unleash my cookie fury!', points: { Relaxed: 4, Jolly: 4 } },
      { text: 'I weep for my lost cookie.', points: { Lonely: 4 } },
    ],
  },
  {
    id: 'td-calm-3',
    category: 'Calm',
    text: 'You\'ve spent forever stacking dominoes...One more and you\'re done...OH, NO! You knocked them over! What do you do?',
    answers: [
      { text: 'I\'m too crushed to start again.', points: { Hardy: 4 } },
      { text: 'I unleash my full fury!', points: { Docile: 4 } },
      { text: 'I set up the dominoes again...', points: { Calm: 4, Bold: 4 } },
    ],
  },
  // Relaxed
  {
    id: 'td-relaxed-1',
    category: 'Relaxed',
    text: 'You don\'t get bothered by noise and ruckus nearby, do you?',
    answers: [
      { text: 'Yes!', points: { Bold: 4, Relaxed: 2 } },
      { text: 'Not at all.', points: { Lonely: 4, Hasty: 2 } },
    ],
  },
  {
    id: 'td-relaxed-2',
    category: 'Relaxed',
    text: 'You\'ve just stuffed yourself with a good meal when a great dessert arrives. What do you do?',
    answers: [
      { text: 'Eat it. Who cares if I\'m stuffed?', points: { Hasty: 4, Rash: 2 } },
      { text: 'Turn it down. It\'s too fattening!', points: { Hardy: 2 } },
      { text: 'Yummy! I love dessert the most!', points: { Bold: 4, Jolly: 4, Relaxed: 2 } },
    ],
  },
  {
    id: 'td-relaxed-3',
    category: 'Relaxed',
    text: 'You have a really important test tomorrow! What do you do?',
    answers: [
      { text: 'Study all night long.', points: { Hardy: 4 } },
      { text: 'Wing it! I\'m sure it will be fine!', points: { Relaxed: 4 } },
      { text: 'Test?! I think I have a fever...', points: { Naive: 4 } },
    ],
  },
  {
    id: 'td-relaxed-4',
    category: 'Relaxed',
    text: 'You\'re eating at a restaurant when you abruptly realize that everyone\'s gone! What do you do?',
    answers: [
      { text: 'Alone?! I look for an employee!', points: { Lonely: 4, Docile: 4 } },
      { text: 'Who\'s worried? I keep eating.', points: { Jolly: 4, Relaxed: 4 } },
      { text: 'I swipe food from other tables!', points: { Bold: 4 } },
    ],
  },
  {
    id: 'td-relaxed-5',
    category: 'Relaxed',
    text: 'Do you find yourself humming or singing often?',
    answers: [
      { text: 'All the time!', points: { Relaxed: 4, Jolly: 2 } },
      { text: 'Never.', points: { Quiet: 2 } },
    ],
  },
  // Lonely
  {
    id: 'td-lonely-1',
    category: 'Lonely',
    text: 'The phone\'s ringing! What do you do?',
    answers: [
      { text: 'Answer right away!', points: { Hasty: 4, Lonely: 4 } },
      { text: 'Wait a bit before answering.', points: { Quiet: 2 } },
      { text: 'Ignore it and let it ring.', points: { Timid: 2 } },
    ],
  },
  {
    id: 'td-lonely-2',
    category: 'Lonely',
    text: 'Your friends seem to be having a fun chat out of earshot. What do you do?',
    answers: [
      { text: 'Join them and chat along!', points: { Naive: 4 } },
      { text: 'Nothing...I\'m not interested.', points: { Lonely: 4 } },
      { text: 'Eavesdrop from a distance!', points: { Timid: 2 } },
    ],
  },
  {
    id: 'td-lonely-3',
    category: 'Lonely',
    text: 'Do you like being the center of attention?',
    answers: [
      { text: 'Yes.', points: { Lonely: 4, Sassy: 4 } },
      { text: 'No.', points: { Relaxed: 2 } },
    ],
  },
  {
    id: 'td-lonely-4',
    category: 'Lonely',
    text: 'You\'re told to wait in a big, empty room. What do you do?',
    answers: [
      { text: 'Wait quietly.', points: { Docile: 4 } },
      { text: 'Search for something to do.', points: { Naive: 4 } },
      { text: 'Wander outside.', points: { Rash: 4 } },
      { text: 'Cradle my knees and sit in the corner!', points: { Lonely: 4 } },
    ],
  },
  // Quirky
  {
    id: 'td-quirky-1',
    category: 'Quirky',
    text: 'Do you have lots of stuff you bought, thinking it was all cool, but don\'t use anymore?',
    answers: [
      { text: 'Yes.', points: { Quirky: 4, Rash: 2, Hasty: 2 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'td-quirky-2',
    category: 'Quirky',
    text: 'Have you had any hobbies for a long time?',
    answers: [
      { text: 'Yes.', points: { Hardy: 4 } },
      { text: 'No.', points: { Quirky: 4, Hasty: 2 } },
    ],
  },
  {
    id: 'td-quirky-3',
    category: 'Quirky',
    text: 'Do you often cancel plans to meet others at the last second?',
    answers: [
      { text: 'Yes.', points: { Quirky: 4, Rash: 4 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'td-quirky-4',
    category: 'Quirky',
    text: 'Do you like to do things according to plan?',
    answers: [
      { text: 'Of course!', points: { Hardy: 4 } },
      { text: 'I\'m not good at planning.', points: { Quirky: 4, Rash: 2 } },
      { text: 'Plans? Who needs plans?', points: { Relaxed: 4 } },
    ],
  },
  // Quiet
  {
    id: 'td-quiet-1',
    category: 'Quiet',
    text: 'Do you think that lies are sometimes necessary?',
    answers: [
      { text: 'Yes.', points: { Quiet: 4, Bold: 4 } },
      { text: 'No.', points: { Brave: 4 } },
      { text: 'I don\'t know.', points: { Docile: 4 } },
    ],
  },
  {
    id: 'td-quiet-2',
    category: 'Quiet',
    text: 'You spot a deserted ship on the high seas! What do you think the ship holds?',
    answers: [
      { text: 'Precious loot!', points: { Naive: 4, Jolly: 2 } },
      { text: 'Ghosts!', points: { Timid: 2 } },
      { text: 'Nothing! The ship is merely a mirage!', points: { Quiet: 4 } },
    ],
  },
  {
    id: 'td-quiet-3',
    category: 'Quiet',
    text: 'Do you think that anything goes when it comes to winning?',
    answers: [
      { text: 'Of course!', points: { Quiet: 4, Sassy: 4 } },
      { text: 'No way!', points: { Brave: 4 } },
    ],
  },
  {
    id: 'td-quiet-4',
    category: 'Quiet',
    text: 'Your friend is crying right in front of you! What made that happen?',
    answers: [
      { text: 'Someone bullied my friend!', points: { Hasty: 4 } },
      { text: 'My friend fell down, no doubt!', points: { Quiet: 4 } },
      { text: 'I wonder if it\'s my fault?', points: { Timid: 2 } },
    ],
  },
  // Rash
  {
    id: 'td-rash-1',
    category: 'Rash',
    text: 'Your friend says that your shirt is inside out. What do you do?',
    answers: [
      { text: 'Get embarrassed!', points: { Docile: 4 } },
      { text: 'Laugh out loud!', points: { Rash: 4 } },
      { text: 'Say that it\'s the latest fashion!', points: { Jolly: 4 } },
    ],
  },
  {
    id: 'td-rash-2',
    category: 'Rash',
    text: 'You muster your courage and go to a graveyard at night...and see a woman soaked to the skin just standing there! What do you do?',
    answers: [
      { text: 'Run away at full speed!', points: { Timid: 2 } },
      { text: 'So what? It\'s just a lady.', points: { Naive: 4, Sassy: 2 } },
      { text: 'Drop down and play dead!', points: { Rash: 4 } },
    ],
  },
  {
    id: 'td-rash-3',
    category: 'Rash',
    text: 'Do you often forget to lock the door when you go out?',
    answers: [
      { text: 'Yes.', points: { Rash: 4, Bold: 2 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'td-rash-4',
    category: 'Rash',
    text: 'Have you ever accidentally revealed a personal secret that someone shared with you?',
    answers: [
      { text: 'Yes.', points: { Rash: 4, Lonely: 4 } },
      { text: 'No.', points: { Hardy: 2 } },
    ],
  },
  // Bold
  {
    id: 'td-bold-1',
    category: 'Bold',
    text: 'You\'re in class when you realize that you really have to go to the restroom! What do you do?',
    answers: [
      { text: 'Ask for permission to leave.', points: { Brave: 4, Bold: 4 } },
      { text: 'Sneak out.', points: { Hasty: 2 } },
      { text: 'Hold on until class ends!', points: { Timid: 2 } },
    ],
  },
  {
    id: 'td-bold-2',
    category: 'Bold',
    text: 'You\'re in a play with friends. What kind of role do you prefer?',
    answers: [
      { text: 'Starring role!', points: { Bold: 4 } },
      { text: 'Supporting role.', points: { Jolly: 4 } },
      { text: 'Just a bit part.', points: { Quirky: 4 } },
    ],
  },
  {
    id: 'td-bold-3',
    category: 'Bold',
    text: 'You see a cake that is past its expiration date, but only by one day. What do you do?',
    answers: [
      { text: 'Not a problem! Chow time!', points: { Brave: 4, Relaxed: 2 } },
      { text: 'Think about it briefly, then decide.', points: { Timid: 2 } },
      { text: 'Get someone to try it first.', points: { Bold: 4 } },
    ],
  },
  {
    id: 'td-bold-4',
    category: 'Bold',
    text: 'You attend a fine dinner at a friend\'s house. How do you behave?',
    answers: [
      { text: 'Devour the food heartily!', points: { Impish: 4, Naive: 4 } },
      { text: 'Enjoy the meal in polite moderation.', points: { Hardy: 2 } },
      { text: 'Ask to take the leftovers home!', points: { Bold: 4 } },
    ],
  },
]
