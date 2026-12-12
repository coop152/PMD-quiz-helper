import type { Question } from '../types'

/**
 * Red/Blue Rescue Team's personality quiz.
 *
 * The quiz asks 8 questions, one from each of 8 categories, then asks your gender. 
 * Annoyingly, this game features one sole follow-up question (the alien invasion one),
 * so some special handling is necessary for that.
 * 
 * Data taken from Bulbapedia's "Personality quiz" page (https://bulbapedia.bulbagarden.net/wiki/Personality_quiz).
 */
export const rescueTeamQuestions: Question[] = [
  // Hardy
  {
    id: 'rt-hardy-1',
    category: 'Hardy',
    text: 'A test is coming up. How do you study for it?',
    answers: [
      { text: 'Study hard.', points: { Hardy: 2 } },
      { text: 'At the last second.', points: { Relaxed: 2 } },
      { text: 'Ignore it and play.', points: { Impish: 2 } },
    ],
  },
  {
    id: 'rt-hardy-2',
    category: 'Hardy',
    text: 'Can you focus on something you like?',
    answers: [
      { text: 'Yes.', points: { Hardy: 2, Docile: 1 } },
      { text: 'No.', points: { Quirky: 2 } },
    ],
  },
  {
    id: 'rt-hardy-3',
    category: 'Hardy',
    text: 'When the going gets tough, do you get going?',
    answers: [
      { text: 'Yes.', points: { Hardy: 2, Brave: 2 } },
      { text: 'No.', points: { Sassy: 2, Quirky: 2 } },
    ],
  },
  {
    id: 'rt-hardy-4',
    category: 'Hardy',
    text: 'There is a bucket. If you put water in it, how high will you fill it?',
    answers: [
      { text: 'Full.', points: { Hardy: 2 } },
      { text: 'Half.', points: { Calm: 2 } },
      { text: 'A little.', points: { Quirky: 2 } },
    ],
  },
  // Docile
  {
    id: 'rt-docile-1',
    category: 'Docile',
    text: 'You are offered a choice of two gifts. Which one will you take?',
    answers: [
      { text: 'Big box.', points: { Docile: 2, Naive: 1 } },
      { text: 'Small box.', points: { Timid: 2, Calm: 1 } },
    ],
  },
  {
    id: 'rt-docile-2',
    category: 'Docile',
    text: 'You broke a rotten egg in your room! What will you do?',
    answers: [
      { text: 'Open a window right away.', points: { Docile: 2, Hasty: 1 } },
      { text: 'Take a sniff first.', points: { Naive: 2, Relaxed: 1 } },
    ],
  },
  {
    id: 'rt-docile-3',
    category: 'Docile',
    text: 'A friend brought over something you\'d forgotten. How do you thank your friend?',
    answers: [
      { text: 'Say thank you regularly.', points: { Docile: 2 } },
      { text: 'Say thanks with a joke.', points: { Naive: 1, Lonely: 1 } },
      { text: 'Say thanks, but be cool.', points: { Sassy: 2 } },
    ],
  },
  {
    id: 'rt-docile-4',
    category: 'Docile',
    text: 'There is a wallet at the side of a road.',
    answers: [
      { text: 'Turn it in to the police!', points: { Docile: 2 } },
      { text: 'Yay! Yay!', points: { Naive: 2 } },
      { text: 'Is anyone watching...?', points: { Impish: 2 } },
    ],
  },
  // Brave
  {
    id: 'rt-brave-1',
    category: 'Brave',
    text: 'You\'re going bungee jumping for the first time. Since it\'s scary, you decide to test the jump with a doll... And the bungee cord snaps! Will you still try to make a jump anyway?',
    answers: [
      { text: 'Yes.', points: { Brave: 3, Impish: 1 } },
      { text: 'No.', points: { Docile: 2, Timid: 1 } },
    ],
  },
  {
    id: 'rt-brave-2',
    category: 'Brave',
    text: 'There is an alien invasion! What will you do?',
    answers: [
      {
        text: 'Fight.',
        points: {},
        followUp: {
          id: 'rt-brave-2b',
          category: 'Brave',
          text: 'You valiantly fight the aliens... But, you are defeated... An alien says to you... "YOU HAVE IMPRESSED US. IT WAS A PLEASURE TO SEE. JOIN US, AND TOGETHER WE SHALL RULE THE WORLD." What will you do?',
          answers: [
            { text: 'Rule with the aliens.', points: { Sassy: 1, Relaxed: 1 } },
            { text: 'Refuse.', points: { Brave: 4 } },
          ],
        },
      },
      { text: 'Run.', points: { Timid: 2 } },
      { text: 'Ignore it.', points: { Relaxed: 2 } },
    ],
  },
  {
    id: 'rt-brave-3',
    category: 'Brave',
    text: 'There is a scream from behind a door! How will you react?',
    answers: [
      { text: 'Yank open the door.', points: { Hardy: 1, Brave: 2 } },
      { text: 'Scream in unison.', points: { Naive: 2 } },
    ],
  },
  {
    id: 'rt-brave-4',
    category: 'Brave',
    text: 'A delinquent is hassling a girl on a busy city street! What will you do?',
    answers: [
      { text: 'Help without hesitation.', points: { Brave: 3 } },
      { text: 'Help, even if scared.', points: { Hardy: 2, Brave: 2 } },
      { text: 'Call the police.', points: { Docile: 1, Timid: 1, Relaxed: 1 } },
      { text: 'Do nothing out of fear.', points: { Timid: 2 } },
    ],
  },
  // Jolly
  {
    id: 'rt-jolly-1',
    category: 'Jolly',
    text: 'Are you a cheerful personality?',
    answers: [
      { text: 'Yes.', points: { Jolly: 2, Naive: 1 } },
      { text: 'No.', points: { Sassy: 1, Quirky: 1 } },
    ],
  },
  {
    id: 'rt-jolly-2',
    category: 'Jolly',
    text: 'Do you like to noisily enjoy yourself with others?',
    answers: [
      { text: 'Yes.', points: { Jolly: 2, Lonely: 1 } },
      { text: 'No.', points: { Timid: 1 } },
    ],
  },
  {
    id: 'rt-jolly-3',
    category: 'Jolly',
    text: 'It\'s the summer holidays! Where would you like to go?',
    answers: [
      { text: 'The beach!', points: { Jolly: 2 } },
      { text: 'Spas.', points: { Calm: 2 } },
      { text: 'Anywhere.', points: { Quirky: 2 } },
    ],
  },
  {
    id: 'rt-jolly-4',
    category: 'Jolly',
    text: 'A foreign person has started up a conversation with you. To be honest, you don\'t have a clue what this fellow is saying. How do you reply?',
    answers: [
      { text: 'Haha! Yes. Very funny!', points: { Jolly: 3 } },
      { text: 'Um... Could you say that again?', points: { Hardy: 2 } },
      { text: 'Right... Well, I gotta go.', points: { Timid: 2 } },
    ],
  },
  // Impish
  {
    id: 'rt-impish-1',
    category: 'Impish',
    text: 'Have you ever made a pitfall trap?',
    answers: [
      { text: 'Yes.', points: { Impish: 2, Lonely: 1 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'rt-impish-2',
    category: 'Impish',
    text: 'Do you like pranks?',
    answers: [
      { text: 'Yes.', points: { Impish: 2 } },
      { text: 'No.', points: { Docile: 1, Relaxed: 1 } },
    ],
  },
  {
    id: 'rt-impish-3',
    category: 'Impish',
    text: 'Are there many things that you would like to do?',
    answers: [
      { text: 'Yes.', points: { Hardy: 1, Impish: 2 } },
      { text: 'No.', points: { Sassy: 1, Quirky: 2 } },
    ],
  },
  {
    id: 'rt-impish-4',
    category: 'Impish',
    text: 'Your friend is being bullied! What do you do?',
    answers: [
      { text: 'Face up to the bully.', points: { Brave: 3 } },
      { text: 'Caution the bully from afar.', points: { Timid: 2 } },
      { text: 'Heckle the bully from behind.', points: { Impish: 2 } },
    ],
  },
  // Naive
  {
    id: 'rt-naive-1',
    category: 'Naive',
    text: 'Do you like groan-inducing puns?',
    answers: [
      { text: 'Love them!', points: { Impish: 1, Naive: 3 } },
      { text: 'A little.', points: { Jolly: 2 } },
      { text: 'Spare me.', points: { Sassy: 2 } },
    ],
  },
  {
    id: 'rt-naive-2',
    category: 'Naive',
    text: 'Do you tend to laugh a lot?',
    answers: [
      { text: 'Yes.', points: { Docile: 1, Naive: 2 } },
      { text: 'No.', points: { Quirky: 2 } },
    ],
  },
  {
    id: 'rt-naive-3',
    category: 'Naive',
    text: 'Do others often call you childish?',
    answers: [
      { text: 'Yes.', points: { Jolly: 1, Naive: 2 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'rt-naive-4',
    category: 'Naive',
    text: 'Do you like to imagine things for your amusement?',
    answers: [
      { text: 'Yes.', points: { Naive: 2 } },
      { text: 'No.', points: { Hasty: 2 } },
    ],
  },
  // Timid
  {
    id: 'rt-timid-1',
    category: 'Timid',
    text: 'A human hand extends out of a toilet! What would you do?',
    answers: [
      { text: 'Scream and run.', points: { Timid: 2 } },
      { text: 'Close the lid without a word.', points: { Hardy: 1, Calm: 2 } },
      { text: 'Shake hands with it.', points: { Brave: 2, Impish: 1, Naive: 1 } },
    ],
  },
  {
    id: 'rt-timid-2',
    category: 'Timid',
    text: 'Grab any digit on your left hand with your right hand. Which digit did you grab?',
    answers: [
      { text: 'Thumb.', points: { Timid: 2 } },
      { text: 'Index finger.', points: { Hasty: 2 } },
      { text: 'Middle finger.', points: { Jolly: 2 } },
      { text: 'Ring finger.', points: { Sassy: 2 } },
      { text: 'Little finger.', points: { Lonely: 2 } },
    ],
  },
  {
    id: 'rt-timid-3',
    category: 'Timid',
    text: 'You are suddenly locked inside a pitch-black room! What do you do?',
    answers: [
      { text: 'Kick the door.', points: { Timid: 2 } },
      { text: 'Cry.', points: { Lonely: 2 } },
      { text: 'Clean it.', points: { Impish: 2, Quirky: 1 } },
    ],
  },
  {
    id: 'rt-timid-4',
    category: 'Timid',
    text: 'Can you go into a haunted house?',
    answers: [
      { text: 'No problem!', points: { Brave: 3 } },
      { text: 'Uh... N-no...', points: { Timid: 2 } },
      { text: 'With someone I like.', points: { Sassy: 2 } },
    ],
  },
  // Hasty
  {
    id: 'rt-hasty-1',
    category: 'Hasty',
    text: 'You receive a gift! But you don\'t know what\'s in it. You\'re curious, so what do you do?',
    answers: [
      { text: 'Open it now.', points: { Hasty: 2 } },
      { text: 'Open it later.', points: { Calm: 2 } },
      { text: 'Get someone to open it.', points: { Timid: 2 } },
    ],
  },
  {
    id: 'rt-hasty-2',
    category: 'Hasty',
    text: 'You win a lottery! What do you do with the money?',
    answers: [
      { text: 'Spend it now.', points: { Jolly: 2, Hasty: 1 } },
      { text: 'Save it.', points: { Hardy: 1, Calm: 1 } },
      { text: 'Give it away.', points: { Brave: 2, Quirky: 2 } },
    ],
  },
  {
    id: 'rt-hasty-3',
    category: 'Hasty',
    text: 'You come across a treasure chest! What do you do?',
    answers: [
      { text: 'Open it right away!', points: { Hasty: 2 } },
      { text: 'No... Could be a trap...', points: { Timid: 2 } },
      { text: 'It\'s going to be empty...', points: { Sassy: 2 } },
    ],
  },
  {
    id: 'rt-hasty-4',
    category: 'Hasty',
    text: 'Your friend fails to show up for a meeting at the promised time. What do you do?',
    answers: [
      { text: 'Become irritated.', points: { Docile: 1, Hasty: 2 } },
      { text: 'Wait patiently.', points: { Relaxed: 2 } },
      { text: 'Get angry and bail.', points: { Hasty: 3 } },
    ],
  },
  // Sassy
  {
    id: 'rt-sassy-1',
    category: 'Sassy',
    text: 'Your country\'s leader is in front of you. How do you speak to him or her?',
    answers: [
      { text: 'Speak calmly.', points: { Hardy: 2 } },
      { text: 'Speak nervously.', points: { Docile: 2 } },
      { text: 'WHATEVER!!', points: { Sassy: 2 } },
    ],
  },
  {
    id: 'rt-sassy-2',
    category: 'Sassy',
    text: 'Do others tell you to watch what you say?',
    answers: [
      { text: 'Yes.', points: { Impish: 1, Sassy: 2 } },
      { text: 'No.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'rt-sassy-3',
    category: 'Sassy',
    text: 'Do you think you are cool? Be honest.',
    answers: [
      { text: 'Yes.', points: { Sassy: 2 } },
      { text: 'No.', points: { Relaxed: 2 } },
    ],
  },
  {
    id: 'rt-sassy-4',
    category: 'Sassy',
    text: 'Can you sincerely thank someone when you feel grateful?',
    answers: [
      { text: 'Yes.', points: { Docile: 2, Calm: 1 } },
      { text: 'No.', points: { Sassy: 2, Quirky: 1 } },
    ],
  },
  // Calm
  {
    id: 'rt-calm-1',
    category: 'Calm',
    text: 'Do you occasionally consider yourself dull and overly cautious?',
    answers: [
      { text: 'Yes.', points: { Calm: 2, Lonely: 1 } },
      { text: 'No.', points: { Hardy: 2 } },
    ],
  },
  {
    id: 'rt-calm-2',
    category: 'Calm',
    text: 'Do you dream of lounging around idly without much excitement?',
    answers: [
      { text: 'Yes.', points: { Calm: 2 } },
      { text: 'No.', points: { Impish: 2 } },
    ],
  },
  {
    id: 'rt-calm-3',
    category: 'Calm',
    text: 'Do you like to fight?',
    answers: [
      { text: 'Yes.', points: { Impish: 1, Timid: 2 } },
      { text: 'No.', points: { Calm: 2, Lonely: 1 } },
    ],
  },
  {
    id: 'rt-calm-4',
    category: 'Calm',
    text: 'Do you often yawn?',
    answers: [
      { text: 'Yes.', points: { Calm: 2, Relaxed: 1 } },
      { text: 'No.', points: { Hardy: 1, Hasty: 2 } },
    ],
  },
  // Relaxed
  {
    id: 'rt-relaxed-1',
    category: 'Relaxed',
    text: 'Are you often late for school or meetings?',
    answers: [
      { text: 'Yes.', points: { Sassy: 1, Relaxed: 2 } },
      { text: 'No.', points: { Hardy: 2, Hasty: 1 } },
    ],
  },
  {
    id: 'rt-relaxed-2',
    category: 'Relaxed',
    text: 'Do you get the feeling that you\'ve slowed down lately?',
    answers: [
      { text: 'Yes.', points: { Relaxed: 2 } },
      { text: 'No.', points: { Impish: 1, Hasty: 2 } },
    ],
  },
  {
    id: 'rt-relaxed-3',
    category: 'Relaxed',
    text: 'It is a pleasant day at the beach. How do you feel?',
    answers: [
      { text: 'This feels great!', points: { Jolly: 2 } },
      { text: 'Snore...', points: { Relaxed: 2 } },
      { text: 'I want to go home soon!', points: { Hasty: 2 } },
    ],
  },
  {
    id: 'rt-relaxed-4',
    category: 'Relaxed',
    text: 'Do you fall asleep without noticing?',
    answers: [
      { text: 'Yes.', points: { Calm: 1, Relaxed: 2 } },
      { text: 'No.', points: { Hardy: 2 } },
    ],
  },
  // Lonely
  {
    id: 'rt-lonely-1',
    category: 'Lonely',
    text: 'Do you feel lonesome when you are alone?',
    answers: [
      { text: 'Yes.', points: { Timid: 1, Lonely: 2 } },
      { text: 'No.', points: { Sassy: 2 } },
    ],
  },
  {
    id: 'rt-lonely-2',
    category: 'Lonely',
    text: 'Do you hate to be the last person to leave class at the end of a school day?',
    answers: [
      { text: 'Yes.', points: { Timid: 1, Lonely: 2 } },
      { text: 'No.', points: { Brave: 3, Relaxed: 1 } },
    ],
  },
  {
    id: 'rt-lonely-3',
    category: 'Lonely',
    text: 'What do you do with your room\'s light when you\'re going to bed at night?',
    answers: [
      { text: 'Leave it on.', points: { Timid: 1, Lonely: 2 } },
      { text: 'Turn it off.', points: { Calm: 2 } },
    ],
  },
  {
    id: 'rt-lonely-4',
    category: 'Lonely',
    text: 'It\'s a weekend, but no one will play with you... What do you do?',
    answers: [
      { text: 'Go on a trip.', points: { Jolly: 1, Lonely: 1 } },
      { text: 'Hang around vacantly.', points: { Calm: 1, Relaxed: 2 } },
      { text: 'Huddle in a corner.', points: { Timid: 1, Lonely: 3 } },
    ],
  },
  // Quirky
  {
    id: 'rt-quirky-1',
    category: 'Quirky',
    text: 'Do you sometimes run out of things to do all of a sudden?',
    answers: [
      { text: 'Yes.', points: { Quirky: 2 } },
      { text: 'No.', points: { Hardy: 2 } },
    ],
  },
  {
    id: 'rt-quirky-2',
    category: 'Quirky',
    text: 'How quickly do you respond to an e-mail?',
    answers: [
      { text: 'Reply right away.', points: { Hardy: 1, Hasty: 1 } },
      { text: 'May reply, may not.', points: { Quirky: 2 } },
      { text: 'Too much trouble.', points: { Sassy: 2 } },
    ],
  },
  {
    id: 'rt-quirky-3',
    category: 'Quirky',
    text: 'There is a person you like... But there\'s no opportunity to get close. What do you do?',
    answers: [
      { text: 'Bravely declare my love.', points: { Hardy: 1, Brave: 3 } },
      { text: 'Might say hello...', points: { Quirky: 2 } },
      { text: 'Pull a prank to get attention.', points: { Impish: 2 } },
      { text: 'Look from afar.', points: { Timid: 2 } },
    ],
  },
  {
    id: 'rt-quirky-4',
    category: 'Quirky',
    text: 'The road forks to the right and left. You are told there is a treasure on the right side. What do you do?',
    answers: [
      { text: 'Instantly go right.', points: { Docile: 2 } },
      { text: 'It\'s a trap! Go left.', points: { Sassy: 2 } },
      { text: 'Choose either side.', points: { Quirky: 2 } },
    ],
  },
  // Misc
  {
    id: 'rt-misc-1',
    category: 'Misc',
    text: 'On vacation outings, you want to...',
    answers: [
      { text: 'Go alone.', points: { Hasty: 1, Quirky: 1 } },
      { text: 'Go with others.', points: { Jolly: 1, Lonely: 1 } },
    ],
  },
  {
    id: 'rt-misc-2',
    category: 'Misc',
    text: 'It\'s the summer festival! Do you like carnivals?',
    answers: [
      { text: 'Love them!', points: { Jolly: 2 } },
      { text: 'Don\'t care.', points: { Sassy: 1, Quirky: 1 } },
    ],
  },
  {
    id: 'rt-misc-3',
    category: 'Misc',
    text: 'Somebody calls you "weird but funny." How does that make you feel?',
    answers: [
      { text: 'Happy!', points: { Naive: 1, Lonely: 1 } },
      { text: 'Not happy.', points: { Hasty: 1, Sassy: 1 } },
    ],
  },
]
