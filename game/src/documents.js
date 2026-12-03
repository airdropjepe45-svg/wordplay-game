// The archive: forty short documents, each with exactly three words blacked
// out (written [[like this]]). The answers are fixed per document, so the game
// needs no dictionary — the context has to do the work. Tier 1 reads at a
// glance, tier 3 makes you think. Every document is an original two or three
// sentences in the voice of a log, a label, a letter, or a note.

export const DOCUMENTS = [
  // ---- Tier 1: the context all but shouts the word ----
  { title: 'Lighthouse Log', tier: 1, text: 'The [[lamp]] went out at midnight, so I lit the spare [[lantern]] and watched the ships until [[dawn]].' },
  { title: 'Recipe Card', tier: 1, text: 'Fold the [[flour]] into the batter a little at a time, then bake until the top turns [[golden]] and a knife comes out [[clean]].' },
  { title: 'Weather Report', tier: 1, text: 'A cold [[front]] moves in tonight, bringing [[frost]] to the valleys and the first [[snow]] of the year to the hills.' },
  { title: 'Library Notice', tier: 1, text: 'Please return every [[book]] by Friday; the reading [[room]] closes early while we repair the [[roof]].' },
  { title: 'Station Announcement', tier: 1, text: 'The 8:15 to the coast is delayed because [[leaves]] are on the [[track]]; passengers should wait on [[platform]] two.' },
  { title: 'Garden Diary', tier: 1, text: 'The [[tomatoes]] finally ripened, so I picked a full [[basket]] and left the green ones on the [[vine]].' },
  { title: 'Museum Label', tier: 1, text: 'This [[vase]] was painted by hand over two hundred years ago; please do not [[touch]] the glass or use [[flash]] photography.' },
  { title: 'Ship Manifest', tier: 1, text: 'Cargo: forty crates of [[oranges]], twelve barrels of [[oil]], and one very nervous [[goat]].' },
  { title: 'Bakery Note', tier: 1, text: 'The [[oven]] runs hot on the left side, so turn the [[trays]] halfway through or the [[rolls]] will burn.' },
  { title: 'School Letter', tier: 1, text: 'Dear parents, the [[library]] opens at nine; children may borrow two [[books]] each and must bring a [[bag]].' },
  { title: 'Fishing Report', tier: 1, text: 'We caught nothing all morning until the [[tide]] turned; then the [[net]] came up full of [[herring]].' },
  { title: 'Post Office Note', tier: 1, text: 'Your [[parcel]] is too heavy for the small scale, so use the big one by the [[door]] and mind the [[queue]].' },
  { title: 'Camp Rules', tier: 1, text: 'No swimming after [[dark]], keep food away from the [[tents]], and hang the [[lantern]] where everyone can see it.' },
  { title: 'Bus Depot Sign', tier: 1, text: 'The last [[bus]] leaves at eleven; if you miss it, the night [[ferry]] is your only way [[home]].' },

  // ---- Tier 2: you have to read the whole document ----
  { title: 'Observatory Note', tier: 2, text: 'The [[comet]] returns every seventy-six years; last time, crowds watched it from the [[hill]] with borrowed [[telescopes]].' },
  { title: "Beekeeper's Log", tier: 2, text: 'The [[queen]] has stopped laying, so the hive sounds restless; I will check the [[frames]] for [[honey]] tomorrow.' },
  { title: "Clockmaker's Bench", tier: 2, text: 'The [[pendulum]] swings a fraction slow, which is why the tower [[clock]] loses a minute every [[week]].' },
  { title: "Cartographer's Margin", tier: 2, text: 'I marked the [[river]] in blue and the old [[border]] in red, though neither has stayed still for a [[century]].' },
  { title: 'Theatre Review', tier: 2, text: 'The [[actor]] forgot his lines twice, but the [[audience]] forgave him when the final [[scene]] landed perfectly.' },
  { title: 'Orchestra Memo', tier: 2, text: 'The [[violin]] section sits left of the conductor; latecomers must wait for the [[interval]] before taking their [[seats]].' },
  { title: 'Harbor Log', tier: 2, text: 'Fog swallowed the [[harbor]] by six; the [[foghorn]] sounded every twenty seconds until the [[fleet]] came in.' },
  { title: 'Vineyard Diary', tier: 2, text: 'We pick the [[grapes]] at dawn while they are still cold, then crush them before the [[sun]] can warm the [[juice]].' },
  { title: 'Archive Memo', tier: 2, text: 'File the [[letters]] by year, not by sender; the 1911 box is missing its [[index]] and smells of [[smoke]].' },
  { title: 'Submarine Log', tier: 2, text: 'We dove below the [[storm]] and listened to the [[hull]] creak; the cook served soup in [[mugs]] so nothing would spill.' },
  { title: "Tailor's Note", tier: 2, text: 'The [[sleeve]] needs another inch, and the [[buttons]] are mismatched; bring the spare [[cloth]] on Thursday.' },
  { title: 'Ice Rink Report', tier: 2, text: 'The [[ice]] was resurfaced at noon, but by three the [[skaters]] had carved it into [[powder]].' },
  { title: 'Desert Crossing', tier: 2, text: 'We rationed the [[water]] to a cup an hour and walked only when the [[shadow]] of the dune covered the [[path]].' },

  // ---- Tier 3: the last word is rarely the first you think of ----
  { title: "Falconer's Handbook", tier: 3, text: 'The [[falcon]] stoops at two hundred miles an hour; the [[glove]] is thick leather because her [[talons]] are not ceremonial.' },
  { title: "Printer's Instruction", tier: 3, text: 'Set the [[type]] backwards, ink the [[plate]], and pull the lever once — the [[proof]] will tell you if the page is honest.' },
  { title: 'Tidal Mill', tier: 3, text: 'The [[millstone]] turns only when the tide fills the [[pond]]; at slack water the whole building [[sleeps]].' },
  { title: "Conductor's Notebook", tier: 3, text: 'I punched every [[ticket]] twice and woke the [[passenger]] at the border so the [[officer]] could stamp his papers.' },
  { title: "Perfumer's Rule", tier: 3, text: 'Add the [[jasmine]] last, never first; heat kills it, and the [[bottle]] must rest a month before anyone [[smells]] it.' },
  { title: 'Glacier Survey', tier: 3, text: 'The [[glacier]] retreated forty metres this year; our [[stakes]] from last summer now stand on bare [[rock]].' },
  { title: 'Opera House, Row K', tier: 3, text: 'The [[soprano]] held the note until the [[chandelier]] trembled; somewhere in the cheap seats a man began to [[weep]].' },
  { title: 'Salt Works', tier: 3, text: 'We rake the [[salt]] into white pyramids and let the [[wind]] dry them; rain would dissolve a week of [[harvest]].' },
  { title: "Clock Keeper's Chore", tier: 3, text: 'I wind the [[weights]] every Sunday; if I forget, the [[bell]] stops midweek and the whole town [[notices]].' },
  { title: 'Map Room Warning', tier: 3, text: 'Every [[map]] in this room lies a little; the [[coastline]] on the oldest one wanders a mile from the [[truth]].' },
  { title: 'Apiary, Winter', tier: 3, text: 'Wrap the [[hive]] in straw before the first [[frost]]; the bees will cluster around the [[queen]] and hum until spring.' },
  { title: "Keeper's Cat", tier: 3, text: 'The [[cat]] sleeps on the logbook and wakes at every [[ship]] bell; she has never once missed the [[mail]] boat.' },
  { title: 'Seed Vault Charter', tier: 3, text: 'Each [[seed]] is dried, sealed, and frozen; if the world outside fails, this [[vault]] remembers how to [[begin]] again.' },
];
