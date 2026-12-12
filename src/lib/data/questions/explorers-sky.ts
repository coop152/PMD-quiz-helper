import type { Question } from '../types'

/**
 * Explorers of Sky's personality quiz. Mostly the same as Time and Darkness,
 * but with lots of the questions reworded.
 *
 * Has an extra question at the start, asking if you played Time or Darkness (see `Game.returningPlayer`).
 * 
 * Data taken from Bulbapedia's "Personality quiz" page (https://bulbapedia.bulbagarden.net/wiki/Personality_quiz).
 */
export const explorersSkyQuestions: Question[] = [
  // Hardy
  {
    id: 'sky-hardy-1',
    category: 'Hardy',
    text: 'You\'re running a marathon, and at the start you fall flat on your face! What will you do?',
    answers: [
      { text: 'I\'m not giving up yet!', points: { Hardy: 4, Brave: 2 } },
      { text: 'Just give up.', points: { Quirky: 4 } },
      { text: 'Shout, "START OVER!"', points: { Bold: 4, Rash: 2 } },
    ],
  },
  {
    id: 'sky-hardy-2',
    category: 'Hardy',
    text: 'You\'re at a movie theater. What are you there to see?',
    answers: [
      { text: 'An action movie.', points: { Impish: 4, Sassy: 2 } },
      { text: 'A drama.', points: { Hardy: 4 } },
      { text: 'A romantic movie.', points: { Quirky: 4 } },
    ],
  },
  {
    id: 'sky-hardy-3',
    category: 'Hardy',
    text: 'What\'s your studying style?',
    answers: [
      { text: 'Working hard, every day.', points: { Hardy: 4 } },
      { text: 'If I remember to...', points: { Quirky: 4, Hasty: 2 } },
      { text: 'I just cover what I need to.', points: { Quiet: 2 } },
      { text: 'I can\'t really do it alone...', points: { Lonely: 4 } },
    ],
  },
  {
    id: 'sky-hardy-4',
    category: 'Hardy',
    text: 'You\'ve been asked to do a difficult task. What will you do?',
    answers: [
      { text: 'Do it myself.', points: { Hardy: 4, Brave: 2 } },
      { text: 'Ask someone to help.', points: { Docile: 2 } },
      { text: 'Make someone else do it!', points: { Bold: 4, Sassy: 2 } },
    ],
  },
  // Docile
  {
    id: 'sky-docile-1',
    category: 'Docile',
    text: 'Are you truly sincere when you apologize?',
    answers: [
      { text: 'Of course.', points: { Docile: 4, Bold: 2 } },
      { text: 'That\'s not easy to admit!', points: { Timid: 4, Lonely: 2 } },
    ],
  },
  {
    id: 'sky-docile-2',
    category: 'Docile',
    text: 'Do you think you have good study habits?',
    answers: [
      { text: 'Yes.', points: { Docile: 4 } },
      { text: 'No.', points: { Naive: 4, Rash: 2 } },
      { text: 'Well, I never lose at sports!', points: { Impish: 4 } },
    ],
  },
  {
    id: 'sky-docile-3',
    category: 'Docile',
    text: 'There\'s a rumor around about a ghost haunting the school bathrooms! What do you do?',
    answers: [
      { text: 'Scary...bathrooms!', points: { Docile: 4, Timid: 2 } },
      { text: 'Go in there anyway.', points: { Jolly: 4, Relaxed: 2, Bold: 2 } },
    ],
  },
  {
    id: 'sky-docile-4',
    category: 'Docile',
    text: 'Everyone\'s sharing a dessert, and there\'s an extra piece. What do you do?',
    answers: [
      { text: 'Don\'t tell anyone.', points: { Bold: 4, Timid: 2 } },
      { text: 'Let everyone know.', points: { Rash: 4, Docile: 4 } },
      { text: 'First come, first served!', points: { Impish: 4 } },
    ],
  },
  // Brave
  {
    id: 'sky-brave-1',
    category: 'Brave',
    text: 'How are your mornings?',
    answers: [
      { text: 'Always in a rush!', points: { Brave: 4, Impish: 4 } },
      { text: 'Always perfect.', points: { Quiet: 2 } },
      { text: 'They are OK.', points: { Timid: 4, Docile: 2 } },
    ],
  },
  {
    id: 'sky-brave-2',
    category: 'Brave',
    text: 'Everyone around you is laughing hard at something you think is pretty boring. What do you do?',
    answers: [
      { text: 'Nothing, really.', points: { Brave: 4, Bold: 2 } },
      { text: 'Laugh along.', points: { Lonely: 4, Timid: 2 } },
      { text: 'It depends on the situation.', points: { Quiet: 2, Quirky: 2 } },
    ],
  },
  {
    id: 'sky-brave-3',
    category: 'Brave',
    text: 'You want to reveal that you like someone a whole bunch! What do you do?',
    answers: [
      { text: 'Show it a little by playing together.', points: { Jolly: 4, Quiet: 2 } },
      { text: 'Make it obvious by...playing a prank!', points: { Lonely: 4, Naive: 2 } },
      { text: 'State it clearly for all to hear!', points: { Brave: 4, Impish: 4, Bold: 2 } },
      { text: 'Keep it to myself! It\'s too risky!', points: { Timid: 2 } },
    ],
  },
  {
    id: 'sky-brave-4',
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
    id: 'sky-jolly-1',
    category: 'Jolly',
    text: 'Do you like lively parties?',
    answers: [
      { text: 'Yes.', points: { Jolly: 4, Lonely: 2 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'sky-jolly-2',
    category: 'Jolly',
    text: 'The people at the next table are singing for someone\'s birthday. What do you do?',
    answers: [
      { text: 'Stay on the sidelines.', points: { Calm: 2 } },
      { text: 'Sing along!', points: { Jolly: 4, Naive: 4 } },
      { text: 'Walk away.', points: { Sassy: 4, Lonely: 2 } },
    ],
  },
  {
    id: 'sky-jolly-3',
    category: 'Jolly',
    text: 'You\'re in a completely silent assembly when you suddenly hear someone pass gas! How do you react?',
    answers: [
      { text: 'Roll on the floor laughing!', points: { Jolly: 4, Naive: 2 } },
      { text: 'Just let it go by...', points: { Impish: 2, Docile: 2 } },
      { text: 'Who was that?!', points: { Brave: 4 } },
    ],
  },
  {
    id: 'sky-jolly-4',
    category: 'Jolly',
    text: 'Do you like karaoke?',
    answers: [
      { text: 'Yes.', points: { Jolly: 4, Bold: 4 } },
      { text: 'No.', points: { Docile: 2, Timid: 2 } },
    ],
  },
  // Impish
  {
    id: 'sky-impish-1',
    category: 'Impish',
    text: 'Do you prefer to play outside rather than inside?',
    answers: [
      { text: 'Yes.', points: { Impish: 4, Rash: 4 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'sky-impish-2',
    category: 'Impish',
    text: 'You see a big and comfortable bed. Your first reaction is to...',
    answers: [
      { text: 'Jump on it!', points: { Hasty: 2, Sassy: 2 } },
      { text: 'Belly flop!', points: { Impish: 4 } },
      { text: 'Curl up.', points: { Lonely: 4 } },
    ],
  },
  {
    id: 'sky-impish-3',
    category: 'Impish',
    text: 'You\'re hiking up a mountain when you reach diverging paths. Which kind do you take?',
    answers: [
      { text: 'Narrow.', points: { Impish: 4, Naive: 2 } },
      { text: 'Wide.', points: { Quirky: 4, Timid: 2 } },
    ],
  },
  {
    id: 'sky-impish-4',
    category: 'Impish',
    text: 'You discover a beat-up-looking treasure chest in some ruins. What do you do?',
    answers: [
      { text: 'Open it!', points: { Brave: 4, Impish: 4, Hasty: 4, Rash: 2 } },
      { text: 'Get help opening it.', points: { Timid: 2 } },
    ],
  },
  // Naive
  {
    id: 'sky-naive-1',
    category: 'Naive',
    text: 'Your friend takes a spectacular fall! What do you do?',
    answers: [
      { text: 'Help my friend up!', points: { Brave: 4, Lonely: 2 } },
      { text: 'Laugh! It\'s too funny!', points: { Impish: 4, Naive: 4, Rash: 2 } },
    ],
  },
  {
    id: 'sky-naive-2',
    category: 'Naive',
    text: 'You\'re daydreaming...when your friend sprays you with water! What do you do?',
    answers: [
      { text: 'Get mad.', points: { Hasty: 4 } },
      { text: 'Get sad.', points: { Lonely: 4 } },
      { text: 'Woo-hoo! Water fight!', points: { Impish: 4, Jolly: 4, Naive: 4 } },
    ],
  },
  {
    id: 'sky-naive-3',
    category: 'Naive',
    text: 'Have you ever thought that if you dug in your backyard you could find buried treasure?',
    answers: [
      { text: 'Yes.', points: { Naive: 4 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'sky-naive-4',
    category: 'Naive',
    text: 'Have you ever told a joke that just completely fell flat?',
    answers: [
      { text: 'Yes.', points: { Naive: 4, Impish: 2 } },
      { text: 'No.', points: { Calm: 4 } },
    ],
  },
  // Timid
  {
    id: 'sky-timid-1',
    category: 'Timid',
    text: 'Hey, what\'s that? There\'s someone behind you! So...did you look just now?',
    answers: [
      { text: 'Don\'t do that! It scared me!', points: { Timid: 4 } },
      { text: 'OK, I admit it. You tricked me.', points: { Docile: 4 } },
      { text: 'No way. I didn\'t fall for it.', points: { Lonely: 4, Sassy: 4 } },
      { text: 'Huh? What?', points: { Relaxed: 4 } },
    ],
  },
  {
    id: 'sky-timid-2',
    category: 'Timid',
    text: 'Your friend has made a meal that tastes terrible. They ask, "How is it?" You say...?',
    answers: [
      { text: '"Terrible!"', points: { Brave: 2, Quiet: 2 } },
      { text: 'Just smile.', points: { Calm: 4, Lonely: 2 } },
      { text: '"Um, it\'s...good."', points: { Rash: 2, Timid: 2 } },
    ],
  },
  {
    id: 'sky-timid-3',
    category: 'Timid',
    text: 'You run into a new person that you haven\'t talked to very much before. What do you do?',
    answers: [
      { text: 'Make small talk.', points: { Calm: 2 } },
      { text: 'Say nothing!', points: { Quirky: 2 } },
      { text: 'Make an excuse to get away!', points: { Timid: 4 } },
    ],
  },
  {
    id: 'sky-timid-4',
    category: 'Timid',
    text: 'Good news and bad news... Which one do you want to hear first?',
    answers: [
      { text: 'The good news.', points: { Relaxed: 4 } },
      { text: 'The bad news.', points: { Naive: 4, Bold: 2 } },
      { text: 'I don\'t want either.', points: { Timid: 4 } },
    ],
  },
  // Hasty
  {
    id: 'sky-hasty-1',
    category: 'Hasty',
    text: 'Have you ever realized you were hogging the conversation?',
    answers: [
      { text: 'Yes.', points: { Hasty: 4, Rash: 4 } },
      { text: 'No.', points: { Docile: 2, Quiet: 2 } },
    ],
  },
  {
    id: 'sky-hasty-2',
    category: 'Hasty',
    text: 'When you see a switch, do you feel an overwhelming urge to flip it?',
    answers: [
      { text: 'Yes.', points: { Hasty: 4 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'sky-hasty-3',
    category: 'Hasty',
    text: 'You find something at a great bargain price! What do you do?',
    answers: [
      { text: 'Buy it right away!', points: { Hasty: 4 } },
      { text: 'Think about whether you need it.', points: { Quiet: 2 } },
      { text: 'Demand an even bigger discount!', points: { Bold: 4 } },
    ],
  },
  {
    id: 'sky-hasty-4',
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
    id: 'sky-sassy-1',
    category: 'Sassy',
    text: 'Do you want to be taller someday?',
    answers: [
      { text: 'Totally!', points: { Sassy: 4 } },
      { text: 'Of course not.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'sky-sassy-2',
    category: 'Sassy',
    text: 'Do you think it\'s important to always aim to be the best?',
    answers: [
      { text: 'Of course!', points: { Sassy: 4, Lonely: 2 } },
      { text: 'No.', points: { Calm: 4, Quirky: 2 } },
    ],
  },
  {
    id: 'sky-sassy-3',
    category: 'Sassy',
    text: 'Have you ever looked at your reflection in a mirror and thought, "What a cool person"?',
    answers: [
      { text: 'Certainly!', points: { Sassy: 4, Jolly: 2, Naive: 2 } },
      { text: 'Well, not really...', points: { Hardy: 2 } },
    ],
  },
  {
    id: 'sky-sassy-4',
    category: 'Sassy',
    text: 'If you saw someone doing something bad, could you scold them?',
    answers: [
      { text: 'Of course!', points: { Brave: 4, Sassy: 4, Bold: 2 } },
      { text: 'Not really.', points: { Timid: 2 } },
    ],
  },
  // Calm
  {
    id: 'sky-calm-1',
    category: 'Calm',
    text: 'Do you prefer to be busy or to have a lot of free time?',
    answers: [
      { text: 'Being busy.', points: { Lonely: 4, Sassy: 2 } },
      { text: 'Free time!', points: { Calm: 4 } },
      { text: 'In between.', points: { Quirky: 4 } },
    ],
  },
  {
    id: 'sky-calm-2',
    category: 'Calm',
    text: 'You\'re about to buy a popular game when someone else gets the last copy! How do you feel?',
    answers: [
      { text: 'Whatever.', points: { Calm: 4 } },
      { text: 'Annoyed. I was here first!', points: { Jolly: 4, Relaxed: 4 } },
      { text: 'I shed a few tears.', points: { Lonely: 4 } },
    ],
  },
  {
    id: 'sky-calm-3',
    category: 'Calm',
    text: 'You notice that a toy you bought for full price yesterday is marked down to half price today! How do you feel?',
    answers: [
      { text: 'Heartbroken...', points: { Hardy: 4 } },
      { text: 'Aaaargh!', points: { Docile: 4 } },
      { text: 'Bad timing, I guess...', points: { Bold: 4, Calm: 4 } },
    ],
  },
  // Relaxed
  {
    id: 'sky-relaxed-1',
    category: 'Relaxed',
    text: 'Your friend is running a little late to meet you. Is that OK?',
    answers: [
      { text: 'Yes.', points: { Bold: 4, Relaxed: 2 } },
      { text: 'Not at all!', points: { Lonely: 4, Hasty: 2 } },
    ],
  },
  {
    id: 'sky-relaxed-2',
    category: 'Relaxed',
    text: 'You\'ve just stuffed yourself with a good meal when a great dessert arrives. What do you do?',
    answers: [
      { text: 'Eat it. Who cares if I\'m stuffed?', points: { Hasty: 4, Rash: 2 } },
      { text: 'Turn it down. It\'s too fattening!', points: { Hardy: 2 } },
      { text: 'Yum! I love dessert the most! ♪', points: { Bold: 4, Jolly: 4, Relaxed: 2 } },
    ],
  },
  {
    id: 'sky-relaxed-3',
    category: 'Relaxed',
    text: 'You have a really important test tomorrow! What do you do?',
    answers: [
      { text: 'Study all night long.', points: { Hardy: 4 } },
      { text: 'Wing it! I\'m sure it will be fine!', points: { Relaxed: 4 } },
      { text: 'Test?! I think I have a fever...', points: { Naive: 4 } },
    ],
  },
  {
    id: 'sky-relaxed-4',
    category: 'Relaxed',
    text: 'You\'ve been invited to a wonderful party. It\'s time for the party to start, but there\'s nobody there! You think...?',
    answers: [
      { text: 'Did something happen?', points: { Lonely: 4, Docile: 4 } },
      { text: 'Maybe I have the day wrong?', points: { Jolly: 4, Relaxed: 4 } },
      { text: 'Let\'s get this party started!', points: { Bold: 4 } },
    ],
  },
  {
    id: 'sky-relaxed-5',
    category: 'Relaxed',
    text: 'Do you think that, no matter what, life goes on?',
    answers: [
      { text: 'All the time!', points: { Relaxed: 4, Jolly: 2 } },
      { text: 'Never.', points: { Quiet: 2 } },
    ],
  },
  // Lonely
  {
    id: 'sky-lonely-1',
    category: 'Lonely',
    text: 'The phone\'s ringing! What do you do?',
    answers: [
      { text: 'Answer right away!', points: { Hasty: 4, Lonely: 4 } },
      { text: 'Wait a bit before answering.', points: { Quiet: 2 } },
      { text: 'Ignore it and let it ring.', points: { Timid: 2 } },
    ],
  },
  {
    id: 'sky-lonely-2',
    category: 'Lonely',
    text: 'Your friends seem to be making plans to hang out, just out of earshot. You think...',
    answers: [
      { text: 'I want to go too!', points: { Naive: 4 } },
      { text: 'No big deal.', points: { Lonely: 4 } },
      { text: 'Will they invite me?', points: { Timid: 2 } },
    ],
  },
  {
    id: 'sky-lonely-3',
    category: 'Lonely',
    text: 'Do you want to be famous?',
    answers: [
      { text: 'Yes.', points: { Lonely: 4, Sassy: 4 } },
      { text: 'No.', points: { Relaxed: 2 } },
    ],
  },
  {
    id: 'sky-lonely-4',
    category: 'Lonely',
    text: 'You\'ve been handed a large bag as a souvenir. What do you do?',
    answers: [
      { text: 'Wait until I get home to open it.', points: { Docile: 4 } },
      { text: 'Shake it!', points: { Naive: 4 } },
      { text: 'Open it!', points: { Rash: 4 } },
      { text: 'It\'s smaller than everyone else\'s...', points: { Lonely: 4 } },
    ],
  },
  // Quirky
  {
    id: 'sky-quirky-1',
    category: 'Quirky',
    text: 'Have you ever forgotten you bought something and bought another one?',
    answers: [
      { text: 'Yes.', points: { Quirky: 4, Hasty: 2, Rash: 2 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'sky-quirky-2',
    category: 'Quirky',
    text: 'Once you\'ve decided something, do you see it through to the end?',
    answers: [
      { text: 'Yes.', points: { Hardy: 4 } },
      { text: 'No.', points: { Hasty: 2, Quirky: 4 } },
    ],
  },
  {
    id: 'sky-quirky-3',
    category: 'Quirky',
    text: 'Have you ever said "nice to meet you" to someone you\'ve met previously?',
    answers: [
      { text: 'Yes.', points: { Quirky: 4, Rash: 4 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'sky-quirky-4',
    category: 'Quirky',
    text: 'Did you make any New Year\'s resolutions?',
    answers: [
      { text: 'Of course!', points: { Hardy: 4 } },
      { text: 'Nope.', points: { Quirky: 4, Rash: 2 } },
      { text: 'What are those?', points: { Relaxed: 4 } },
    ],
  },
  // Quiet
  {
    id: 'sky-quiet-1',
    category: 'Quiet',
    text: 'Do you think it\'s important to be fashionably late?',
    answers: [
      { text: 'Yes.', points: { Bold: 4, Quiet: 4 } },
      { text: 'No.', points: { Brave: 4 } },
      { text: 'I don\'t know.', points: { Docile: 4 } },
    ],
  },
  {
    id: 'sky-quiet-2',
    category: 'Quiet',
    text: 'You\'ve won big on a raffle ticket! You say...',
    answers: [
      { text: 'Woo-hoo!', points: { Naive: 4, Jolly: 2 } },
      { text: 'I can\'t believe it...', points: { Timid: 2 } },
      { text: 'This is my little secret.', points: { Quiet: 4 } },
    ],
  },
  {
    id: 'sky-quiet-3',
    category: 'Quiet',
    text: 'Do you think blaming something you did on someone else is sometimes necessary?',
    answers: [
      { text: 'Of course!', points: { Quiet: 4, Sassy: 4 } },
      { text: 'No way!', points: { Brave: 4 } },
    ],
  },
  {
    id: 'sky-quiet-4',
    category: 'Quiet',
    text: 'Your friend suddenly won\'t listen to you, when everything was fine yesterday. What happened?',
    answers: [
      { text: 'Maybe they\'re sick.', points: { Hasty: 4 } },
      { text: 'They\'re lost in thought.', points: { Quiet: 4 } },
      { text: 'What?! Why?!', points: { Timid: 2 } },
    ],
  },
  // Rash
  {
    id: 'sky-rash-1',
    category: 'Rash',
    text: 'You take off your shoes to realize your socks are two different colors! What do you do?',
    answers: [
      { text: 'Get embarrassed!', points: { Docile: 4 } },
      { text: 'Again?!', points: { Rash: 4 } },
      { text: 'I meant to do that!', points: { Jolly: 4 } },
    ],
  },
  {
    id: 'sky-rash-2',
    category: 'Rash',
    text: 'You fail miserably! Everyone found out, and they\'re disappointed in you... What do you do?',
    answers: [
      { text: 'Try and hide.', points: { Timid: 2 } },
      { text: 'Think of an excuse.', points: { Naive: 4, Sassy: 2 } },
      { text: 'Drop down and play dead!', points: { Rash: 4 } },
    ],
  },
  {
    id: 'sky-rash-3',
    category: 'Rash',
    text: 'Have you ever accidentally called a teacher "Mom" or "Dad"?',
    answers: [
      { text: 'Yes.', points: { Rash: 4, Bold: 2 } },
      { text: 'No.', points: { Quiet: 2 } },
    ],
  },
  {
    id: 'sky-rash-4',
    category: 'Rash',
    text: 'Have you ever blurted something out without thinking about the consequences first?',
    answers: [
      { text: 'Yes.', points: { Lonely: 4, Rash: 4 } },
      { text: 'No.', points: { Hardy: 2 } },
    ],
  },
  // Bold
  {
    id: 'sky-bold-1',
    category: 'Bold',
    text: 'You\'re in class when you realize that you really have to go to the restroom! What do you do?',
    answers: [
      { text: 'Ask for permission to leave.', points: { Brave: 4, Bold: 4 } },
      { text: 'Sneak out.', points: { Hasty: 2 } },
      { text: 'Hold on until class ends!', points: { Timid: 2 } },
    ],
  },
  {
    id: 'sky-bold-2',
    category: 'Bold',
    text: 'Your friend offers to treat you to dinner. What do you do?',
    answers: [
      { text: 'I\'m there!', points: { Bold: 4 } },
      { text: 'Allow me.', points: { Jolly: 4 } },
      { text: 'Thanks...', points: { Quirky: 4 } },
    ],
  },
  {
    id: 'sky-bold-3',
    category: 'Bold',
    text: 'You see a cake that is past its expiration date, but only by one day. What do you do?',
    answers: [
      { text: 'Not a problem! Chow time!', points: { Brave: 4, Relaxed: 2 } },
      { text: 'Think about it briefly, then decide.', points: { Timid: 2 } },
      { text: 'Get someone to try it first.', points: { Bold: 4 } },
    ],
  },
  {
    id: 'sky-bold-4',
    category: 'Bold',
    text: 'You\'re eating at a very fancy restaurant known for its food. Which course do you select?',
    answers: [
      { text: 'Seared steak.', points: { Impish: 4, Naive: 4 } },
      { text: 'Healthy fish.', points: { Hardy: 2 } },
      { text: 'Anything! It\'s all good!', points: { Bold: 4 } },
    ],
  },
]
