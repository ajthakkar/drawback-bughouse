// New drawbacks written for bughouse.
// n(level, name, rule, in person only)
// "In person only" cards need talking, looking around, or handling the captured pieces yourselves.

const NEW = [];
const n = (level, name, rule, inPerson = false) => NEW.push({ name, level, rule, inPerson });

// ---------------------------------------------------------------- Very Easy
n(VE, 'Muddy Hooves', `You can't drop knights on the edge of the board.`);
n(VE, 'Narrow Gate', `You can't drop pawns on the a-file or the h-file.`);
n(VE, 'One Parish', `You can only drop bishops on {color} squares.`);
n(VE, 'Dessert Last', `You can't drop a queen while you're holding anything else.`);
n(VE, 'Polite Guest', `You can't drop anything on your opponent's back rank.`);
n(VE, 'Crowded Elevator', `You can't drop on a file where you already have three or more pieces. Pawns count.`);
n(VE, 'Buttoned Up', `You can't castle.`);
n(VE, 'Paper Crowns', `Your pawns can't promote or move to the last rank.`);
n(VE, 'Icebreaker', `The first thing you drop all game has to be a pawn.`);
n(VE, 'Country Bishops', `You can only drop bishops on your own half.`);
n(VE, 'Quiet Rooks', `You can't drop a rook with check.`);
n(VE, 'Elbow Room', `You can't drop anything next to your own queen.`);
n(VE, 'No Copying', `You can't drop the same type of piece your opponent just dropped.`);
n(VE, 'Too Soon', `You can't drop on the square where your opponent just captured something.`);
n(VE, 'Pet Names', `You can't say pawn, knight, horse, bishop, rook or queen out loud. Find other words. Say one and you can't drop on your next turn.`, true);
n(VE, 'Wrong Hand', `Play the whole game with your weaker hand, clock included. Use the other one and you can't drop on your next turn.`, true);
n(VE, 'Town Crier', `Say "check" out loud every time you give check. Forget and you can't drop on your next turn.`, true);

// --------------------------------------------------------------------- Easy
n(E, 'Jet Lag', `Anything your partner passes you has to sit out your next turn before you can drop it.`);
n(E, 'Soft Landing', `A piece you just dropped can't capture on your next turn.`);
n(E, 'Arm\'s Length', `You can't drop a queen next to their king.`);
n(E, 'Rook Garage', `You can only drop rooks on your first two ranks.`);
n(E, 'Pawn Shop', `You can only drop pawns on your own half.`);
n(E, 'Rainy Day Fund', `You can't drop the last piece in your hand. Always keep one.`);
n(E, 'Small Pockets', `If you start your turn holding four or more pieces, you must drop one if you can. Pawns count.`);
n(E, 'Hot Potato', `If you're holding a queen at the start of your turn, you must drop it if you can.`);
n(E, 'Do Not Enter', `You can't drop anything on your opponent's first two ranks.`);
n(E, 'Locked Basement', `You can't drop anything on your own first rank.`);
n(E, 'Silent Hooves', `You can't drop a knight with check.`);
n(E, 'Original Equipment', `You can't drop a piece if that gives you more of its type than you started with: one queen, two of each other piece, eight pawns.`);
n(E, 'After You', `You can't capture anything until your partner has made a capture.`);
n(E, 'Poker Face', `You can't tell your partner, or hint, which pieces you need.`, true);
n(E, 'Blinders', `You can't look at your partner's board.`, true);
n(E, 'Lost in the Mail', `Queens you capture leave the game. Your partner doesn't get them.`, true);
n(E, 'Slow Mail', `Hold on to each piece you capture until you've finished your next turn. Then pass it.`, true);

// ------------------------------------------------------------------- Medium
n(M, 'One at a Time', `You can't drop two turns in a row.`);
n(M, 'Half the Floor', `You can only drop on {color} squares.`);
n(M, 'Short Leash', `You can only drop knights on your own half.`);
n(M, 'Sore Loser', `When your opponent captures something, you can't drop on your next turn.`);
n(M, 'No Surprises', `You can't drop anything with check.`);
n(M, 'Pawn Allergy', `You can't drop anything next to an enemy pawn.`);
n(M, 'Buddy System', `You can only drop next to one of your own pieces. Pawns count.`);
n(M, 'Wet Cement', `A piece you drop can't move for your next two turns.`);
n(M, 'First In, First Out', `You have to drop pieces in the order you got them. Line them up so you don't lose track.`);
n(M, 'Dominoes', `Each drop has to land on the same file as your last drop, or the file next to it. Your first can go anywhere.`);
n(M, 'Split Shift', `You can only drop on the {side} files.`);
n(M, 'Ants in Your Pants', `No sitting. You have to play every move within ten seconds.`);
n(M, 'Overslept', `You can't make your first move until a quarter of your clock is gone.`);
n(M, 'Sympathy Pains', `While your partner is in check, you can't capture anything.`);
n(M, 'Butterfingers', `Knights and queens you capture leave the game. Your partner doesn't get them.`, true);
n(M, 'Vow of Silence', `You can't talk, gesture or point until the game is over.`, true);

// --------------------------------------------------------------------- Hard
n(H, 'Border Patrol', `You can only drop on your own half.`);
n(H, 'Thin Ice', `You can't drop on a square your opponent attacks. That means you can't block a check with a drop.`);
n(H, 'New Toy', `After you drop a piece, your next move has to be with that piece if it can move.`);
n(H, 'Panic Button', `You can't drop while you're in check.`);
n(H, 'Burning Pockets', `If you start your turn holding two or more pieces, you must drop one if you can. Pawns count.`);
n(H, 'Personal Space', `You can't drop next to an enemy piece. Pawns count.`);
n(H, 'Cheapest First', `You always have to drop the least valuable piece you're holding. Pawns go before everything. Knights and bishops are worth the same.`);
n(H, 'Specialist', `You can only drop {specialty}.`);
n(H, 'Tit for Tat', `You can only drop if your opponent's last move was a drop.`);
n(H, 'Cash Only', `You can only drop if your last move was a capture.`);
n(H, 'Open House', `You can't drop anything on your first three ranks.`);
n(H, 'Restraining Order', `You can't move or drop anything next to their king. Capturing him is fine.`);
n(H, 'Hands Full', `You can't move a type of piece on the board while you're holding one in your hand.`);
n(H, 'Half a Tank', `You lose once half your clock is gone.`);
n(H, 'Speed Limit Five', `You have to play every move within five seconds.`);
n(H, 'High Tide', `Each time another fifth of your clock is gone, another rank floods, starting with your first. You can't move or drop onto a flooded rank, or move off one.`);
n(H, 'Embezzler', `Every other piece you capture leaves the game, starting with the first. Your partner doesn't get it.`, true);

// ---------------------------------------------------------------- Very Hard
n(VH, 'Empty Pockets', `You can never drop anything.`);
n(VH, 'Show-Off', `If you're holding anything at the start of your turn, you must drop something if you can.`);
n(VH, 'Heavy Lifting', `You can only drop rooks and queens.`);
n(VH, 'Magnet', `You can only drop next to the square your opponent just moved to or dropped on.`);
n(VH, 'Metronome', `After a drop, you must move a piece on the board. After a board move, you must drop if you're holding anything.`);
n(VH, 'Bullet Train', `You have to play every move within three seconds.`);
n(VH, 'Running on Fumes', `You lose once a third of your clock is gone.`);
n(VH, 'Copycat', `You can only drop the type of piece your opponent dropped last. Until they drop something, you can't.`);
n(VH, 'Elevator Shaft', `You can only drop on the {file}-file.`);
n(VH, 'Customs Check', `You can't capture while you're holding anything. The king is always fair game.`);
n(VH, 'Overpacked', `You can't move your king while you're holding anything.`);
n(VH, 'Breather', `After you capture or drop, your next move has to be a board move that isn't a capture. The king is always fair game.`);
n(VH, 'Attention Seeker', `From your first drop on, you lose if you go five turns in a row without giving check.`);
n(VH, 'Black Hole', `Everything you capture leaves the game. Your partner gets nothing from you.`, true);
n(VH, 'Backseat Driver', `While it's your opponent's turn, you have to look at your partner's board, not yours.`, true);

// Anything in {braces} on a card is rolled when it's dealt.
const ROLLS = {
  square: { any: 'a random center square', pick: ['c4', 'd4', 'e4', 'f4', 'c5', 'd5', 'e5', 'f5'] },
  color: { any: 'light (or dark, picked at random)', pick: ['light', 'dark'] },
  rank: { any: 'third, fourth, fifth or sixth (picked at random)', pick: ['third', 'fourth', 'fifth', 'sixth'] },
  turn: { any: 'first or second turn (picked at random)', pick: ['first turn', 'second turn'] },
  trio: { any: 'knights, bishops or rooks (picked at random)', pick: ['knights', 'bishops', 'rooks'] },
  side: { any: 'a to d or e to h (picked at random)', pick: ['a to d', 'e to h'] },
  specialty: { any: 'pawns, knights or bishops (picked at random)', pick: ['pawns', 'knights', 'bishops'] },
  file: { any: 'c, d, e or f (picked at random)', pick: ['c', 'd', 'e', 'f'] },
};

const LEVELS = ['Very Easy', 'Easy', 'Medium', 'Hard', 'Very Hard'];

// The deck the app deals from: originals that survived, plus the new ones.
const DECK = [
  ...ORIGINAL.filter(d => d.verdict !== CUT).map(d => ({
    name: d.name,
    level: d.verdict === KEEP ? d.from : d.verdict,
    rule: d.bug || d.rule,
    kind: d.verdict === KEEP ? 'kept' : 'moved',
    from: d.from,
    inPerson: d.inPerson,
  })),
  ...NEW.map(d => ({ ...d, kind: 'new' })),
];
