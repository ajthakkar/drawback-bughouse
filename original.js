// Every Drawback Chess drawback I could find, with a verdict for bughouse.
//
// o(name, score, rule, verdict, bughouse wording, why, in person only)
//   score    0-100 difficulty from the official glossary (copy saved Nov 4, 2026).
//            0-19 Very Easy, 20-39 Easy, 40-59 Medium, 60-79 Hard, 80+ Very Hard.
//   rule     the original rule, in my own words
//   verdict  KEEP = about as hard in bughouse, so it stays at its level
//            VE/E/M/H/VH = still fun, but it belongs at this level in bughouse
//            CUT = broken, or impossible to track at a real table
//   bughouse wording: what the card says. '' means the original rule works as is.
// p(...) is the same, but the second value is my guess at the level: these are in
// the real game, but missing from the saved glossary, so they have no score.
//
// {square}, {color}, {rank} and so on are rolled when the card is dealt.

const KEEP = 'keep', CUT = 'cut', VE = 0, E = 1, M = 2, H = 3, VH = 4;
const ORIGINAL = [];
const o = (name, score, rule, verdict, bug = '', why = '', inPerson = false) =>
  ORIGINAL.push({ name, score, from: Math.min(4, Math.floor(score / 20)), rule, verdict, bug, why, inPerson });
const p = (name, from, rule, verdict, bug = '', why = '', inPerson = false) =>
  ORIGINAL.push({ name, score: null, from, rule, verdict, bug, why, inPerson });

// ---------------------------------------------------------------- Very Easy
o('Queen Disguise', 5, `Your queen is really a rook or a bishop. Once it moves like one, it can't move like the other.`, KEEP, `Each of your queens is really a rook or a bishop. Once it moves like one, it can't move like the other. A queen you drop gets to choose again.`);
o('Queen Bee', 9, `Once your queen captures, you can't move queens any more.`, KEEP, `Once one of your queens captures, that queen can't move again. A newly dropped queen starts fresh.`);
o('Separation of Church and State', 11, `Your bishops can't move next to a king, and your king can't move next to a bishop.`, KEEP, `You can't move or drop a bishop next to either king, and your king can't move next to any bishop.`);
o('Shapeshifter', 11, `Your queen starts as a bishop and turns into whatever non-pawn you last captured. If that was a knight, it can't move.`, KEEP, `Your queens move like bishops until you capture a non-pawn. Then they move like whatever non-pawn you captured last. If that was a knight, they can't move.`);
o('Snipers', 11, `Your bishops can only capture from at least 4 diagonal squares away.`, KEEP);
o('Battle Fatigue', 12, `A piece that captures has to make a quiet move before it can capture again.`, KEEP);
o('Cess', 12, `You can't move to the h-file.`, KEEP, `You can't move or drop anything on the h-file.`);
o('Crossing the Rubicon', 12, `Once a piece crosses to your opponent's half, it can't come back.`, KEEP, `Once a piece is on your opponent's half, it can't come back. That includes pieces you drop there.`);
o('Evil Twin', 12, `If you can capture a piece with one of the same type, you must.`, KEEP, `If you can capture something with the same type of piece (pawn takes pawn, knight takes knight), you must.`);
o('Shadow Queen', 12, `Your queen can only move to dark squares.`, KEEP, `Your queens can only move to, or be dropped on, dark squares.`);
o('Sleepy King', 12, `Your king can only move when it's in check.`, KEEP);
o('Unspooling', 12, `You get 100 squares of movement for the whole game. Run out and you lose.`, CUT, '', `Nobody can add up distances during a bughouse game.`);
o('Royal Jubilee', 13, `After you capture a non-pawn, your next move has to be with your king or queen.`, M, `After you capture a non-pawn, your next move has to be with your king or queen. Dropping a queen counts.`, `Captures come much more often, and each one costs you a tempo.`);
o('Simplifier', 13, `If you can capture something with a piece worth the same or less, you must.`, E, `If you can capture something with a piece worth the same or less, you must. Your king is never forced.`, `Opponents can drop bait and pull your pieces around.`);
o('Three Check', 13, `If you're checked three times, you lose.`, CUT, '', `Drops make checks free. Three come in a few moves.`);
o('Champing at the Bit', 14, `Your pawns can only make two-square moves.`, KEEP, `Your pawns can only push two squares at a time. Pawn captures and pawn drops are fine.`);
o('Escort Mission', 14, `If your king can capture, it must.`, CUT, '', `One protected piece dropped next to your king wins on the spot.`);
o('Leading the Charge', 14, `While you have a knight, nothing else can move ahead of your most advanced knight.`, KEEP, `While you have a knight on the board, you can't move or drop anything else ahead of your most advanced knight.`);
o('Conscientious Objectors', 15, `Your pawns can't capture.`, KEEP);
o('Just Passing Through', 15, `You can't capture on one random rank.`, KEEP, `You can't capture on your {rank} rank, counting from your side.`);
o('Stay at Home Mom', 15, `Your queen can only move to your two home ranks.`, E, `Your queens can only move to, or be dropped on, your first two ranks.`, `You also lose queen drops near their king, a main way to win.`);
o('Entrenched', 16, `Your rooks can't move more than 2 squares.`, KEEP, `Your rooks can't move more than 2 squares at a time. You can drop them anywhere.`);
o('False Prophets', 16, `Your bishops can't capture.`, KEEP);
o('Separation Anxiety', 16, `Pawns next to your king can't move away from him. He can move away from them.`, KEEP);
o('Simp', 16, `You lose if you have no queen.`, M, `You lose the moment you have no queen on your board. One in your hand doesn't count.`, `Queens get traded early in most bughouse games.`);
o('Velociraptor', 16, `You can only capture a type of piece your opponent moved in their last 3 moves.`, KEEP, `You can only capture a type of piece your opponent moved or dropped in their last 3 turns.`);
o('Active Volcano', 17, `You can't move onto a random square or the squares directly beside, above or below it.`, KEEP, `You can't move or drop onto {square}, or the squares directly beside, above or below it.`);
o('Diplomatic Immunity', 17, `You can't capture a piece that just moved, unless it just captured.`, KEEP, `You can't capture a piece that just moved, unless it just captured. Pieces that were just dropped are fair game.`);
o('Protected Pawns', 17, `Your pawns can only move to squares you defend.`, KEEP, `You can only move or drop pawns on squares you defend.`);
o('Horse Tranquilizer', 18, `Your knights can't capture.`, E, '', `Knights do most of the attacking in bughouse.`);
o('Rook Fan Club', 18, `You can only promote to rooks, and your king and queen can't move diagonally.`, E, `Your king and queens can't move diagonally.`, `A king that can't step diagonally is easy to trap with drops.`);
o('Prince Charming', 19, `If your queen is attacked, you must move a knight if you can.`, M, `If your queen is attacked, you must move or drop a knight if you can.`, `Any dropped piece can hit your queen with tempo.`);
o('Professional Courtesy', 19, `You can't capture a non-pawn with the same type of piece.`, KEEP, `You can't capture a non-pawn with the same type of piece (no knight takes knight, no queen takes queen).`);
o('Skittish', 19, `When you're in check, you must move your king.`, M, `When you're in check, you must move your king. No blocking and no capturing with anything else.`, `Dropping a blocker is the main defense in bughouse.`);
p('Quit Horsing Around', VE, `You can't move a knight two turns in a row.`, KEEP, `You can't move or drop a knight two turns in a row.`);
p('The Duck', VE, `A duck sits on a random square. Your pieces can't land on it or pass through it.`, KEEP, `A duck sits on {square}. You can't land on it, drop on it or pass through it.`);
p('Prima Donna', VE, `You can't have more than one pawn on a file.`, E, `You can't move or drop a pawn onto a file where you already have one.`, `It now blocks most of your pawn drops.`);

// --------------------------------------------------------------------- Easy
o('Stage Fright', 20, `You can't move to the four center squares.`, KEEP, `You can't move or drop anything on the four center squares.`);
o('Crenellations', 21, `Your pawns can only move to squares of one random color.`, KEEP, `You can only move or drop pawns on {color} squares.`);
o('Femme Fatale', 21, `Only your queen can capture their king.`, M, `Only a queen can capture their king. Nothing else you have really gives check.`, `Most bughouse attacks finish with a mix of pieces.`, true);
o('No Shuffling', 21, `Your rooks can't move sideways.`, KEEP, `Your rooks can't move sideways. Castling is fine.`);
o('Out of Breath', 21, `Your king can only move once all game.`, H, `Your king can only move once all game. Castling counts.`, `Your king gets checked far more often.`);
o('Get Down Mr. President', 22, `Your king can't move while it's in check.`, VH, '', `Any knight check you can't capture wins for them.`);
o('The Scent of Blood', 22, `A piece that could capture can't make a quiet move.`, KEEP, `A piece that could capture can't make a quiet move. You can always drop instead.`);
o('Nurturer', 23, `You can't capture their king until you've promoted a pawn.`, CUT, '', `Promotions are too rare, so you could almost never win your board.`);
o('Royal Berth', 23, `You can't move a piece next to your own king.`, M, `You can't move or drop anything next to your own king.`, `You lose most of your blocking drops.`);
o('Secret Garden', 23, `Two squares on your third rank are off limits to you. If your opponent lands on one, you lose.`, CUT, '', `Opponents drop on that rank all game without even trying.`);
o('Bongcloud', 24, `While your king is on its back rank, you can only move pawns and your king.`, VH, `While your king is on your first rank, you can only move or drop pawns, or move your king.`, `An early king walk is much more dangerous with drops.`);
o('Castle Doctrine', 24, `If your opponent captures one of your rooks, you lose.`, M, '', `Dropped knights and bishops reach the corners easily.`);
o('Eisoptrophobia', 24, `You can't capture a piece with the same type of piece, pawns included.`, KEEP);
o('Elephants Fear Mice', 24, `Only your pawns can capture pawns.`, M, `Only your pawns can capture pawns. Your king can't take one either.`, `Pawns are the most common drop, and now they stick.`);
o('Noblesse Oblige', 24, `Your king and queen can only capture kings and queens.`, M, '', `Your king can't take pieces dropped right next to it.`);
o('Ooh Shiny', 24, `If you can capture something without being recaptured, you must.`, KEEP, `If you can capture something and nothing on the board could recapture, you must.`);
o('Power Cells', 24, `You can't move a piece farther than the number of pawns you have.`, KEEP, `You can't move a piece more squares than you have pawns on your board. Drops are fine.`);
o('Respectful', 24, `You can't give check.`, H, `You can't give check, with a move or a drop.`, `Bughouse attacks run on checks.`);
o('Siege', 25, `You must capture a rook by move 20 or you lose.`, CUT, '', `Nobody counts to 20 in bughouse, and many games end sooner.`);
o('Hipster', 26, `You can't move the type of piece your opponent just moved.`, KEEP, `You can't move or drop the type of piece your opponent just moved or dropped.`);
o('Sibling Rivalry', 26, `You can't move a piece next to an enemy piece of the same type.`, KEEP, `You can't move or drop a piece next to an enemy piece of the same type.`);
o('Trophy Wife', 26, `Your queen can't capture.`, KEEP, `Your queens can't capture.`);
o('Absolution', 27, `A non-bishop that captures can't capture again until it has started a turn next to your bishop.`, CUT, '', `You'd have to remember the status of every piece, and the bishops keep leaving.`);
o('Doctor Octopus', 27, `You can only make 8 captures, not counting the king.`, KEEP, `You can only make 8 captures all game. The king doesn't count.`);
o('Outflanked', 27, `You can't capture on the edge of the board, except a king.`, KEEP);
o('Control Center', 28, `Your quiet moves have to land on the four central files.`, M, `Moves that aren't captures have to land on the c, d, e or f-file. Drops too.`, `It takes away half your drops, and kingside castling.`);
o('Haunted', 28, `You can't move to a square you've captured on.`, CUT, '', `You'd have to remember every square you've captured on.`);
o('Inside the Lines', 28, `You can't move onto the edge, unless you started there.`, KEEP, `You can't move a piece onto the edge of the board unless it started there, and you can't drop on the edge.`);
o('Quicksand', 28, `A piece that stays on the same square in the middle two ranks for two turns can never move again.`, KEEP, `Ranks 4 and 5 are quicksand. If you land or drop a piece there and don't move it on your very next turn, it's stuck for good.`);
o('Eye of Sauron', 29, `While you have a rook, your pieces can't go past the farthest rank your rooks can see.`, CUT, '', `Rooks stay boxed in at home in bughouse, so you could hardly drop anything.`);
o('Ladies First', 29, `Your king can only move right after you moved your queen.`, VH, `Your king can only move if your last move was a queen move or a queen drop.`, `In practice your king can't answer a check.`);
o('Punching Down', 29, `Your pieces can't capture anything worth more than they are, except a king.`, M, '', `Your pawns can't take the pieces dropped around your king.`);
o('Remorseful', 29, `You can't capture twice in a row.`, KEEP, `You can't capture two turns in a row. A drop in between counts as a turn.`);
o('Tower Defense', 29, `Your rooks can't move. If you lose them all, you lose.`, KEEP, `Your rooks can't move, so you can't castle. If you have none left on your board, you lose. You can drop new ones.`);
o('Windup Toys', 29, `After move 12, your knights and bishops can't move.`, CUT, '', `It needs a move count.`);
o('Horse Eats First', 30, `While you have a knight, only knights can capture.`, M, `While you have a knight on your board, only your knights can capture.`, `Your king can't take pieces dropped next to it.`);
o('Now Kiss', 30, `Your bishops can't capture until two of them have ended a turn side by side. Same for knights and rooks.`, KEEP, `Your knights can't capture until two of them have ended your turn side by side. Same for your bishops and your rooks. Drops can bring them together.`);
o('Modest', 31, `You lose if you have more pieces than your opponent.`, CUT, '', `Piece counts jump around with every drop.`);
o('Forward March', 32, `You can't move backward.`, KEEP, `You can't move anything backward. Drops are fine.`);
o('King of the Hill', 32, `After turn 1, you lose if you start a turn with nothing on the four center squares.`, M, `After your first turn, you lose if you start a turn with nothing on the four center squares.`, `Drops make it easier to knock out your last center piece.`);
o('Paranoid', 32, `Your king must always be defended by another piece.`, M, `Every turn has to end with your king's square defended by one of your other pieces, or you lose.`, `Early queen trades can leave your king alone.`);
o('Stop Stalling', 32, `Your pieces can't move sideways.`, KEEP, `Your pieces can't move straight sideways, so you can't castle either. Drops are fine.`);
o('Octomom', 34, `You lose if your opponent captures 8 of your pieces.`, M, '', `You lose more pieces in bughouse because you keep dropping new ones.`);
o('Peons First', 34, `You can't move a piece that's directly behind one of your pawns.`, KEEP);
o('Thunderdome', 34, `Once a piece enters the middle 16 squares, it can't leave unless it's the only one there.`, KEEP, `Once a piece is on the middle 16 squares (c3 to f6), it can't leave unless it's the only one of yours in there. Dropping in counts.`);
o('Vegan', 34, `You can't capture knights.`, H, '', `Dropped knights are the main attackers, and you can't block a knight check.`);
o('You Best Not Miss', 34, `If you give check, you must capture their king next turn or you lose.`, M, '', `You lose all the checks that win time.`);
o('Abstinence', 35, `You lose if your opponent ever has two matching non-pawns side by side.`, CUT, '', `They can do it with one drop, and you can't stop it.`);
o('Atomic Bomb', 35, `You lose if your opponent captures a piece next to your king.`, CUT, '', `A sacrifice next to the king happens in almost every game.`);
o('Body Snatcher', 35, `You lose if your opponent captures a non-pawn with the same type of piece.`, M, '', `There are more trades, and more pieces to trade.`);
o('Indecisive', 35, `A piece with more than one possible capture can't capture.`, KEEP);
o('Torpedos', 35, `If you just pushed a pawn and can push or capture with it again, you must.`, KEEP, `If you just pushed a pawn and it can move again, you must move it. Pawn captures and pawn drops don't set this off.`);
o('Bipartisanship', 36, `You can't move left twice in a row, or right twice in a row.`, KEEP, `You can't move left twice in a row, or right twice in a row. Drops and straight moves are neither.`);
o('Bridge Over Troubled Water', 36, `A river runs across the middle. You can't land on it, and can only cross on the central two files.`, KEEP, `Ranks 4 and 5 are a river, with a bridge on the d and e-files. You can't land, drop or cross anywhere else. Pieces dropped on the far side are already across.`);
o('Blinded by the Sun', 37, `You can't end your turn attacking one random square.`, KEEP, `You can't end your turn attacking {square}.`);
o('Chivalry', 37, `Only your knights can capture rooks and queens.`, H, '', `A queen dropped next to your king can't be taken by your king.`);
o('True Gentleman', 38, `You can't capture queens.`, VH, '', `Any queen dropped next to your king is close to mate.`);
o('Gambler', 39, `Each turn, one random type of piece can't move.`, CUT, '', `It needs a new roll every move.`);
p('Rook Buddies', E, `Your rooks can't move until they're connected.`, KEEP, `Your rooks can't move until two of them are connected, so you can't castle. A dropped rook can connect.`);
p('Greedy', E, `You can't capture a piece if you could capture a more valuable one.`, KEEP);
p('Number of the Beast', E, `You can't move to the sixth rank.`, M, `You can't move or drop anything on your sixth rank, counting from your side.`, `The sixth rank is where the best attacking drops go.`);

// ------------------------------------------------------------------- Medium
o('Centralized Command', 40, `You can only capture if your king moved in your last three turns.`, H, '', `Walking your king around is far riskier.`);
o('Pawn Battle', 40, `You lose if you have fewer pawns than your opponent.`, CUT, '', `They can win by dropping a pawn.`);
o('Social Distancing', 40, `Your quiet moves can't land next to an enemy piece.`, H, `Moves that aren't captures can't land next to an enemy piece. Drops too.`, `Most attacking drops land right next to something.`);
o('Comfort Zone', 41, `If you can move to one random square, you must.`, KEEP, `If you can move a piece to {square}, you must. You never have to drop there.`);
o('Ivory Tower', 41, `You lose if an enemy piece is next to your king.`, CUT, '', `They can win by dropping anything next to your king.`);
o('Lethal Attraction', 42, `You can't move a piece farther from their king.`, KEEP, `You can't move a piece farther from their king. Drops are fine.`);
o('Reconnaissance', 42, `You can't capture a type of piece until you've spent a turn able to capture one.`, KEEP, `You can't capture a type of piece until you've let one go: the first time you could take a knight you can't, but from your next turn all knights are fair game. Same for every type except the king.`);
o('Stir Crazy', 42, `If your king hasn't moved for 4 turns, it must move on the fifth.`, H, '', `You can't keep a safe king, and every fifth turn is spent on it.`);
o('Turn the Other Cheek', 42, `You can't recapture.`, H, `You can't recapture: when something of yours is taken, you can't take back on that square next turn.`, `Sacrifices next to your king come free.`);
o('Bishop Fan Club', 43, `You can only promote to bishops, and your king and queen can only move diagonally.`, KEEP, `Your king and queens can only move diagonally.`);
o('Lame Duck', 43, `You can't move your king.`, VH, '', `Any check you can't block or capture wins for them.`);
o('Scouting Ahead', 43, `While you have a pawn, nothing else can move ahead of your most advanced pawn.`, KEEP, `While you have a pawn on your board, you can't move or drop anything else ahead of your most advanced pawn.`);
o('Shellshocked', 43, `When your opponent captures, your pieces next to that square can't move for a turn.`, CUT, '', `Bishop takes f7 (or f2) wins by force, and it's a normal bughouse move.`);
o('Spread Out', 44, `You can't move a non-pawn next to another of your non-pawns, and you can't castle.`, KEEP, `You can't move or drop a non-pawn next to another of your non-pawns, and you can't castle.`);
o('Torchlight', 45, `Your non-pawns can only make moves that start or end next to one of your pawns.`, KEEP, `Your non-pawns can only make moves that start or end next to one of your pawns. Dropped pieces have to land next to one too.`);
o('Unrequited Love', 46, `Your king can't move away from your queen, and can't move without one. Your queen can't move toward your king.`, H, `Your king can't move away from your queen, and can't move if you don't have one on the board. Your queen can't move toward your king.`, `Once queens are traded, your king is frozen.`);
o('Messy Divorce', 47, `Your pieces can't cross between the queenside and the kingside.`, E, `Your pieces can't cross between the a-d files and the e-h files. You can drop on either side.`, `Drops get pieces to the other side for you.`);
o('Stand Your Ground', 47, `Your pieces can only capture while they're being attacked.`, KEEP);
o('Theocracy', 47, `On every other turn, only your bishops can capture.`, H, `On every other turn, starting with your {turn}, only your bishops can capture. Flip a coin over each move to keep track.`, `Half the time you can't take a piece that's attacking your king.`);
o('Truant', 47, `You can't move the same piece twice in a row.`, H, `You can't move the same piece twice in a row. A piece you just dropped has to wait a turn too.`, `Your king can't run from two checks in a row.`);
o('Drag', 48, `Your queen moves like a king, and you lose if it's captured.`, H, `Your queens move like kings, and you lose if any of them is captured.`, `You have two kings to guard against drops.`);
o('Fischer Random', 48, `By move 20, your pieces must be on your home row, on squares they couldn't have started on.`, CUT, '', `It needs a move count, and games rarely last that long.`);
o('Leveling Up', 48, `You have to capture in order: pawn, knight, bishop, rook, queen, king. No skipping ahead.`, H, `You can't capture a knight until you've captured a pawn, a bishop until a knight, a rook until a bishop, or a queen until a rook. The king is always fair game.`, `Queens get dropped near your king long before you've taken a rook.`);
o('Oddball', 48, `You can only capture on odd-numbered turns.`, H, `You can only capture on every other turn, starting with your first. Flip a coin over each move to keep track.`, `Half the time you can't take a piece that's attacking your king.`);
o('Savior Complex', 48, `When you're in check, you must move your queen or lose.`, CUT, '', `The first good check from a drop ends the game.`);
o('Triple Play', 48, `You can only capture their king while you have three of a random piece type.`, KEEP, `You can only capture their king while you have three {trio} on your board. Better tell your partner what you need.`, '', true);
o('Even Keeled', 49, `You can only capture on even-numbered turns.`, H, `You can only capture on every other turn, starting with your second. Flip a coin over each move to keep track.`, `Half the time you can't take a piece that's attacking your king.`);
o('Rook on the Seventh', 49, `By move 15, you must move a rook to the seventh rank.`, CUT, '', `It needs a move count, and one rook drop solves it.`);
o('Moving Day', 50, `From move 21 on, you can't have pieces on your home row.`, CUT, '', `It needs a move count.`);
o('Whites of Their Eyes', 50, `You can only capture from a distance of 2 or less.`, KEEP, `You can only capture from one square away in any direction, or two squares in a straight line. Knights can't capture.`);
o('Guerilla Tactics', 51, `After a capture, the capturing piece must go back where it came from if it can.`, H, '', `Every capture costs a full turn in a much faster game.`);
o('Boastful', 52, `You lose if you have fewer pieces than your opponent.`, CUT, '', `They can win by dropping pieces.`);
o('Cheerleaders', 52, `Your non-pawns can only capture while they're next to one of your pawns.`, KEEP);
o('Glorious Battle', 52, `For four turns in a row, starting on a random move, you must capture or lose.`, CUT, '', `It needs a move count.`);
o('Cowering in Fear', 53, `You can't move a piece worth less than one your opponent has taken.`, CUT, '', `After one queen trade you could only move your king and queens.`);
o('Gloomstalker', 53, `You can only capture from dark squares.`, KEEP, `Only your pieces standing on dark squares can capture.`);
o('Always Check, It Might Be Mate', 54, `If you're checked, you lose.`, CUT, '', `One drop with check ends the game.`);
o('My Kingdom for a Horse', 54, `If your opponent captures a knight, you lose.`, H, '', `There are far more attackers around to chase your knights.`);
o('Spice of Life', 54, `You can't move the same type of piece twice in a row.`, H, `You can't play the same type of piece two turns in a row, whether you move it or drop it.`, `Your king can't run from two checks in a row.`);
o('Warlord', 54, `From move 12 on, your king can't be on your first two ranks, or you lose.`, CUT, '', `It needs a move count, and the king walk loses right away.`);
o('Barbarian Rage', 55, `If you captured last turn, you must capture again if you can.`, KEEP, `If you captured last turn, you must capture again if you can. Your king is never forced.`);
o('Botez Gambit', 55, `At the start of turn 11, you must have no queen and your opponent must have one.`, CUT, '', `It needs a move count, and queens come back as drops.`);
o('Hold Them Back', 55, `You lose if your opponent moves a pawn onto your half.`, CUT, '', `Pawns get dropped on your half all game.`);
o('Medusa', 56, `Your pieces can't move while their queen attacks them.`, VH, '', `A queen drop with check freezes your king, so you have to block or capture.`);
o('Religious Dispute', 56, `If your opponent moves a bishop, you must move one too, or lose.`, VH, `If your opponent moves or drops a bishop, you must move or drop one on your next turn, or you lose.`, `Bishops also come in as drops, often with check.`);
o('True Love', 57, `Your king and queen can only move to squares next to each other. With no queen, your king can't move.`, H, `Your king can only move next to your queen, and can't move without one on the board. Your queen can only move next to your king, or be dropped there.`, `Once queens are traded, your king is frozen.`);
o('Winds of Fate', 57, `Each turn, you randomly can't move left or can't move right.`, CUT, '', `It needs a new roll every move.`);

// --------------------------------------------------------------------- Hard
o('Eye for an Eye', 60, `When your opponent captures, you must capture next turn or lose.`, VH, '', `Captures come every couple of moves.`);
o('Homeland Security', 60, `You lose if your opponent moves onto one of your 16 starting squares.`, CUT, '', `Taking on f7 or f2 is a normal early move in bughouse.`);
o('Simon Says', 60, `You must move to the same color square as your opponent's last move.`, KEEP, `You must move or drop on the same color square your opponent just moved to or dropped on.`);
o('Flatterer', 61, `Answer a pawn move with a pawn move, and a piece move with a piece move.`, KEEP, `If your opponent plays a pawn, you must play a pawn. If they play a piece, you must play a piece. Drops count for both of you.`);
o('Far Sighted', 62, `Your pieces can't capture anything next to them.`, VH, '', `Your king and pawns can't take the pieces dropped around them.`);
o('Irresistible', 62, `If you can move a new piece next to their king, you must, unless you can capture the king.`, KEEP, `If you can move a piece next to their king, and it isn't next to him already, you must. Capturing the king is always allowed, and you never have to drop.`);
o('Monkey See', 62, `You can only capture with types of piece your opponent has captured with.`, KEEP);
o('Crusade', 63, `For four turns in a row, starting on a random move, you must end your turn on a random center square.`, CUT, '', `It needs a move count.`);
o('Left for Dead', 66, `You can only capture to the left.`, KEEP, `You can only capture toward your left.`);
o('Bloodthirsty', 67, `From your fourth move, you can't go three turns without a capture, or you lose.`, KEEP, `After your first three moves, you lose if you go three turns in a row without capturing.`);
o('Eat Your Vegetables', 67, `You can't capture non-pawns until your opponent is down to 4 pawns.`, VH, `You can only capture non-pawns while your opponent has 4 pawns or fewer on the board. The king is always fair game.`, `Your opponent can drop more pawns and lock you out again.`);
o('Rising Water', 69, `Every 10 turns, another rank floods. You can't move to it or from it.`, CUT, '', `It needs a move count. High Tide is my clock version.`);
o('Closed Book', 71, `You lose if you start a turn with a pawnless file on the board.`, VH, `You lose if you start a turn and any file has no pawns on it at all.`, `Pawns disappear faster, and you can't plug the file in time.`);
o('Superstitious', 71, `You can't move to a square your opponent has captured on.`, CUT, '', `You'd have to remember every square they've captured on.`);
o('Expedition', 72, `On a random move number, you must move to a random far-off square.`, CUT, '', `It needs a move count.`);
o('Fog of War', 73, `You can only see your own pieces and the squares they can reach.`, CUT, '', `It only works on a screen.`);
o('Jumpy', 73, `If one of your pieces is attacked and can move, you must move an attacked piece.`, VH, '', `Every drop that attacks something decides your next move.`);
o('Pack Mentality', 74, `You can only move to squares next to another of your pieces.`, KEEP, `You can only move or drop on squares next to another of your pieces.`);
o('Scorched Earth', 74, `You can't move to a square you've moved from.`, CUT, '', `You'd have to remember every square you've left.`);
o('Pacman', 75, `If you can capture a pawn, you must.`, VH, `If you can capture a pawn, you must. Your king is never forced.`, `Opponents can keep dropping pawns as bait.`);
o('Hedonic Treadmill', 76, `You must move a piece worth at least as much as the one your opponent just moved.`, KEEP, `You must play a piece worth at least as much as the one your opponent just played. Drops count for both of you. The king is worth the most.`);
o('Death Wish', 78, `If you can move your king into check, and aren't in check already, you must.`, CUT, '', `One drop covering a square next to your king wins.`);
p('Devil on Your Shoulder', H, `A devil suggests bad moves. Ignore it 7 turns in a row and you must obey on the eighth.`, CUT, '', `It needs a computer to suggest the moves.`);

// ---------------------------------------------------------------- Very Hard
o('Checkers', 81, `If you can capture, you must.`, KEEP, `If you can capture, you must. Your king is never forced.`);
o('Edgelord', 81, `You need at least as many pieces on the edge as your opponent.`, CUT, '', `They can break it with one drop on the edge.`);
o('Inching Forward', 81, `After move 6 your king must leave the home rank, then go one rank farther every six moves.`, CUT, '', `It needs a move count, and the king walk loses right away.`);
o('Colorblind', 83, `Each turn, you can't move to squares of one random color.`, CUT, '', `It needs a new roll every move.`);
o('Fixation', 83, `After moving a pawn, you can't move a different pawn until you move a piece, and the other way around.`, KEEP, `After you play a pawn, you can't play a different pawn until you play a piece. After you play a piece, you can't play a different piece until you play a pawn. Drops count.`);
o('Covering Fire', 85, `You can only capture something if you could capture it two different ways.`, KEEP);
o('Hopscotch', 85, `You must alternate between moving to light squares and dark squares.`, H, `You must alternate between light and dark squares, moving or dropping.`, `Drops make it much easier to find a move on the right color.`);
o('Leaps and Bounds', 86, `You can't move a piece to a square next to where it was.`, KEEP, `You can't move a piece to a square next to where it was. That rules out king steps and pawn captures. Castling and drops are fine.`);
o('Unlucky', 86, `Each turn, a random half of the board is off limits.`, CUT, '', `It needs a new roll every move.`);
o('Exclusivity Clause', 89, `You can't move to a square that more than one of your pieces can reach.`, KEEP, `You can't move or drop on a square that two or more of your pieces could move to.`);
o('Left to Right', 89, `Each move must land on a file to the right of your last one, until you reach the rightmost file and start over.`, KEEP, `Each move or drop must land on a file to the right of your last one. Once you land on the rightmost file, you can start again anywhere.`);
o('Friendly Fire', 90, `You can only move to squares another of your pieces defends.`, KEEP, `You can only move or drop on squares another of your pieces defends.`);
o('Ichthyophobe', 90, `You can't play the move Stockfish would play.`, CUT, '', `It needs an engine.`);
o('Relay Race', 91, `If you can move a piece that's next to where your last move landed, you must.`, KEEP, `If you can move a piece that's next to where your last move or drop landed, you must.`);
o('Cowardly', 92, `When your opponent captures, you must move backward or lose.`, CUT, '', `Captures come so often that this is far harder than the rest of the level.`);
o('Obsession', 93, `Each turn a random square is picked. If you can move there, you must.`, CUT, '', `It needs a new roll every move.`);
o('Reflective', 93, `Your non-pawns can only move to squares whose mirror image across the middle is occupied.`, KEEP, `Your non-pawns can only move to, or be dropped on, a square whose mirror image across the middle has something on it (f3 mirrors f6).`);
o('Alternator', 95, `You must alternate between pawn moves and piece moves.`, KEEP, `You must alternate between playing a pawn and playing a piece. Drops count.`);
o('Boxing with Shadows', 95, `When your opponent moves a piece, you must move to the square it left if you can.`, H, `When your opponent moves a piece, you must move a piece to the square it left if you can. You never have to drop there.`, `Their drops don't leave a square, so you get free turns.`);
o('Going the Distance', 95, `You must move at least as far as your opponent just did, or lose.`, KEEP, `You must move at least as many squares as your opponent just did, or you lose. A diagonal step counts as 2 and a knight move as 3. A drop counts as 0, for both of you.`);
p('Helicopter Parent', VH, `You lose if you have an undefended pawn.`, KEEP, `You lose if you end your turn with an undefended pawn on your board.`);
p('Bottled Lightning', VH, `If you can move your king, you must.`, CUT, '', `A king that walks every turn doesn't last against drops.`);
p('Deer in the Headlights', VH, `You can't move a piece that's under attack.`, KEEP, `You can't move a piece that's under attack. That includes your king when he's in check.`);
p('Noble Steed', VH, `Your other pieces can only move while they're next to one of your knights.`, KEEP, `Everything except your knights can only move while it's next to one of your knights. You can drop anywhere.`);
p('Hand and Brainless', VH, `Each turn, you must move one random type of piece.`, CUT, '', `It needs a new roll every move.`);
p('Hand and Gigabrain', VH, `You must move the type of piece Stockfish picks.`, CUT, '', `It needs an engine.`);
p('Taking Turns', VH, `You can't move a piece again until the others of its type have moved.`, CUT, '', `Pieces keep leaving and arriving, so there's no clean way to track it.`);
