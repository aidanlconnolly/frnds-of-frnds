/**
 * Canned reply lines per candidate, used by the echo chat so a matched
 * conversation feels alive without any backend or AI. Replies cycle through
 * the list; chat.ts falls back to a light echo when a candidate has no script.
 */
export const CHAT_SCRIPTS: Record<string, string[]> = {
  "c-jordan": [
    "wait, Maya talks about you all the time 😄 hi!",
    "ok important question: favorite dumpling spot in the city?",
    "I'm at the pottery studio most Sundays — you should come throw a bowl",
    "this is dangerously easy to talk to, ngl",
  ],
  "c-sam": [
    "heyy! Deon swore we'd get along — guess he was right 🎸",
    "do you actually like jazz or were you being polite on your profile 😅",
    "my band has a tiny show next week if you're brave",
    "ok you're funny, that's a problem",
  ],
  "c-amara": [
    "omg hi! Priya showed me your hiking photos, they're so good ☕",
    "oat latte or die — glad we agree on the important things",
    "I'm always looking for golden-hour spots, got any?",
    "this made my whole afternoon honestly",
  ],
  "c-eli": [
    "hey! small world — Marcus AND Deon, huh 🧗",
    "what are you cooking this week? I'm dangerously into braises rn",
    "top rope or bouldering? this matters a lot to me",
    "ok I'm officially intrigued",
  ],
  "c-nina": [
    "hi!! Lena has the best taste in people so I had high hopes ✈️",
    "last great trip you took? I need ideas",
    "jazz + coffee is basically my whole personality, we're aligned",
    "you're easy to talk to, this never happens",
  ],
  "c-ravi": [
    "Theo finally did something useful and introduced us 😄♟️",
    "fair warning: I will challenge you to chess immediately",
    "what's the last sci-fi thing that actually surprised you?",
    "okay, you've got my attention",
  ],
  "c-mia": [
    "hiii! any friend of Aisha is a friend of mine 🎨",
    "brunch is a competitive sport for me, just so you know",
    "I'd love to see your pottery — trade you a mural sketch",
    "this is fun, you're fun",
  ],
  "c-leo": [
    "hey! Noah said you were cool and he's rarely right, so 🚴",
    "I bake too much bread — you may have to help me eat it",
    "best meal you've cooked recently? be honest",
    "yeah okay, I'm into this",
  ],
  "c-zoe": [
    "hi! Priya's mutual-friend radar strikes again 📷",
    "dawn trail run or chill afternoon hike? curious about your energy",
    "I shoot film — would love a hiking-photo buddy",
    "you seem genuinely great, hi again",
  ],
  "c-hana": [
    "heyy! Aisha and Lena both vouched, so the bar is high 💃",
    "do you dance at all or should I be gentle 😅",
    "natural wine bar this week? low pressure, high vibes",
    "ok this is going well",
  ],
  "c-omar": [
    "what's up! Marcus said we'd click 🏀",
    "give me your top podcast, I'll judge you fairly (I won't)",
    "pickup game sometime? or are you strictly a watcher",
    "haha okay you're alright",
  ],
  "c-cleo": [
    "hi!! we have like three mutual friends, this feels fated 🍜",
    "defend your favorite film. I'm a snob but a loving one",
    "best ramen in the city — go, I'll wait",
    "you're trouble, I can tell already 😄",
  ],
};
