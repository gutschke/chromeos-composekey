# Compose Key for ChromeOS

This extension turns the right Alt key (or another key of your choice) into a
Compose key on several English keyboard layouts, including US, Canadian and
UK.

The key sequences follow
[Xlib](https://www.x.org/releases/current/doc/libX11/i18n/compose/en_US.UTF-8.html)
for the en_US.UTF-8 locale: every Xlib sequence that can be typed on a US
keyboard is built in. On top of that come emoticons (`:-)` → 🙂), arrows
(`-->` → ⟶), sequences from pointless-xcompose and kragen/xcompose, and
popular emoji by name (Compose `fire` → 🔥). Where sources disagree,
upstream's original table wins, then Xlib. A few
sequences were changed on purpose; `sequences/00-fixes.compose` and
`00-retired.compose` say which and why.

## Configuration

In Settings, under Keyboard and inputs, Input (the wording varies between
ChromeOS versions), add "Compose Key (US)" or the variant for your layout,
and switch to it. See https://support.google.com/chromebook/answer/1059492 for
how to get there.

The extension's Options page sets which key acts as Compose, and takes custom
XCompose sequences.

## How to use

1. Press and release the Compose key (right Alt by default).
2. Type one of the sequences below. The character appears when the
   sequence matches.
3. Escape cancels at any point.

### Holding vs. tapping Compose

You can tap Compose and then type the sequence, or hold Compose down while
typing it. Holding needs "Keep modifier" switched off in the options (the
default).

Known problem: while right Alt is held, ChromeOS acts on its own Alt shortcuts
before the extension sees the key, even though the extension suppresses it.
For example Alt + `-` minimizes the window, which also ends the composition.
Sequences containing such keys (`-`, `=`, `[`, `]`, and possibly digits) only
work in tap mode.

Some apps open their menu bar when Alt is pressed. For those, choose "Right
Alt or Right Control" as the Compose key in the options; either key then
works as Compose, and Right Control leaves the menu alone. Holding Right
Control may run into Ctrl shortcuts in the same way.

### Keys and names

After Compose, type a few keys or a name. Compose `" a` is ä, `o o` is °,
`fire` is 🔥; so are `yen` ¥, `times` ×, `delta` δ, `Delta` Δ, `pm` ±. Keys
or a name are typed as soon as nothing longer could mean something else;
otherwise the next key decides. Compose `pin` waits, as it could become
`pint`: Space types 📌 and a space, `t` makes it 🍺. Enter also completes a
name you have started, if only one fits: `multip`, Enter, is ×.

A few sequences are also the start of a name: Compose `m u` is µ, but
`multiplication` is ×. Such a sequence shows its character at once,
underlined, and the next key settles it: Compose `m u m` is µm. An option
types it by itself after a pause. It is off by default, because a pause in the
middle of a word then typed the wrong thing.

Anything that doesn't match stays underlined, with suggestions. Enter takes
the highlighted one (▸); with none highlighted, Enter, Space or punctuation
give exactly what you typed. A misspelt name is offered fixed (`fier`: 🔥),
and old habits from other tables are offered with their keys here (`c s`:
Compose `< s`, š). Backspace takes back one key.

If you are stuck, pause, and a list shows what can follow. Compose, then Tab,
or Compose twice, searches by name. Pick a row with the arrow keys (or Page
Up/Down) and Enter, or click it. Escape cancels. With left Alt as the Compose
key, release it before pressing Tab: ChromeOS keeps left Alt + Tab for
switching windows.

Accents are punctuation and work on either side of the letter: `" a` or
`a "` ä, `< c` or `c <` č, `U a` or `a (` ă, `: u` ü. Letters are never
accents. `*` before a letter is Greek: `* a` α, `* w` ω. Doubled, `_` and
`^` give sub- and superscripts: `_ _ i` ᵢ, `^ ^ n` ⁿ, `_ _ 4` ₄; for digits
one is enough, `_ 2` ₂ and `^ 2` ². If you prefer a sequence from another
table, add it to your own rules in the options; it behaves like a built-in
one.

### More emoji

The built-in table has about 150 popular emoji. "More emoji" in the options
adds the rest of what an Android phone offers, about 1,700 more, plus their
skin tones. Search finds them by name or by everyday words (Compose, Tab,
`wizard` finds 🧙, which Unicode calls "mage"), and nearly 800 can be typed
by name after Compose: `sloth`, `violin`, `piano`. A skin tone shows up when
the search asks for it, as in `thumbs up dark`. Flags are search-only: as names, `turkey` and
`jersey` would be ambiguous.

The checkbox adds a line `#@include emoji` to your file. The names come from
Unicode's CLDR data, reviewed by hand in `sequences/emoji-extra-names.tsv`.
With them on, a built-in name that is the start of an extra one waits for
the next key, the way built-in `heart` ❤️ waits for `hearts` 💕: Compose
`fireworks` is 🎆, and `fire` followed by Space is still 🔥.

### Naming your own sequences

In your own file, a comment at the end of a line names its result for the
list and for search, and words after `|` are more search words:

    <Multi_key> <s> <m> : "⛄"  # snowman | frosty

A line `<Multi_key> <Multi_key>` followed by three or more lowercase letters
makes that word a name typed after Compose, as with the built-in names, and
yours win over them. Other XCompose programs read the comment as a comment
and the `<Multi_key> <Multi_key>` line as an ordinary sequence, so the file
still works in X11.

## Event log

The options page shows the last 2000 events the extension has seen, so that a
problem can be looked at after it has happened: when each key came, what kind
of key it was (a character, a modifier, the Compose key, or the name of a key
such as Enter), how long the answer took, what the suggestion list showed,
focus changes, commits and their errors, and restarts of the service worker.
It does not record which keys were pressed or what was composed. It is always
on and kept only in memory, so a browser restart or a reload of the extension
clears it.

To record the keys themselves, run
`chrome.storage.local.set({debugLog: true})` in the service worker's console;
they are then logged to that console until it is set to `false`.

## Full list of built-in sequences

Sequences are grouped by where they come from. When two sources define the same
sequence, the earlier group wins: the original table first, then X11, then the
rest. A sequence that is complete but also starts a longer one (for example
`:-` and `:-)`) waits for the next key; release or press Compose again to get
the shorter one. "Compose Compose name" sequences need Compose pressed twice.

The table is generated from `sequences/*.compose` by `tools/gen-sequences.py`;
edit those files, not this list.

<!-- BEGIN GENERATED by tools/gen-sequences.py -->
### Fixes: sequence cleanup (consistent key order, accents, Greek)

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| đ | d- | LATIN SMALL LETTER D WITH STROKE |
| ę | ,e | LATIN SMALL LETTER E WITH OGONEK |
| Ę | ,E | LATIN CAPITAL LETTER E WITH OGONEK |
| ơ | o+ | LATIN SMALL LETTER O WITH HORN |
| ǵ | g' | LATIN SMALL LETTER G WITH ACUTE |
| Ǵ | G' | LATIN CAPITAL LETTER G WITH ACUTE |
| Ĉ | C^ | LATIN CAPITAL LETTER C WITH CIRCUMFLEX |
| ĉ | c^ | LATIN SMALL LETTER C WITH CIRCUMFLEX |
| Ĝ | G^ | LATIN CAPITAL LETTER G WITH CIRCUMFLEX |
| ĝ | g^ | LATIN SMALL LETTER G WITH CIRCUMFLEX |
| Ĥ | H^ | LATIN CAPITAL LETTER H WITH CIRCUMFLEX |
| ĥ | h^ | LATIN SMALL LETTER H WITH CIRCUMFLEX |
| Ĵ | J^ | LATIN CAPITAL LETTER J WITH CIRCUMFLEX |
| ĵ | j^ | LATIN SMALL LETTER J WITH CIRCUMFLEX |
| Ő | O= | LATIN CAPITAL LETTER O WITH DOUBLE ACUTE |
| ő | o= | LATIN SMALL LETTER O WITH DOUBLE ACUTE |
| Ŝ | S^ | LATIN CAPITAL LETTER S WITH CIRCUMFLEX |
| ŝ | s^ | LATIN SMALL LETTER S WITH CIRCUMFLEX |
| Ű | U= | LATIN CAPITAL LETTER U WITH DOUBLE ACUTE |
| ű | u= | LATIN SMALL LETTER U WITH DOUBLE ACUTE |
| Ơ | O+ | LATIN CAPITAL LETTER O WITH HORN |
| Ư | U+ | LATIN CAPITAL LETTER U WITH HORN |
| ư | u+ | LATIN SMALL LETTER U WITH HORN |
| Ǹ | N&#96; | LATIN CAPITAL LETTER N WITH GRAVE |
| ǹ | n&#96; | LATIN SMALL LETTER N WITH GRAVE |
| Ȳ | Y\_ | LATIN CAPITAL LETTER Y WITH MACRON |
| ȳ | y\_ | LATIN SMALL LETTER Y WITH MACRON |
| Ḡ | G\_ | LATIN CAPITAL LETTER G WITH MACRON |
| ḡ | g\_ | LATIN SMALL LETTER G WITH MACRON |
| Ḧ | H" | LATIN CAPITAL LETTER H WITH DIAERESIS |
| ḧ | h" | LATIN SMALL LETTER H WITH DIAERESIS |
| Ḱ | K' | LATIN CAPITAL LETTER K WITH ACUTE |
| ḱ | k' | LATIN SMALL LETTER K WITH ACUTE |
| Ḿ | M' | LATIN CAPITAL LETTER M WITH ACUTE |
| ḿ | m' | LATIN SMALL LETTER M WITH ACUTE |
| Ṕ | P' | LATIN CAPITAL LETTER P WITH ACUTE |
| ṕ | p' | LATIN SMALL LETTER P WITH ACUTE |
| Ṽ | V~ | LATIN CAPITAL LETTER V WITH TILDE |
| ṽ | v~ | LATIN SMALL LETTER V WITH TILDE |
| Ẁ | W&#96; | LATIN CAPITAL LETTER W WITH GRAVE |
| ẁ | w&#96; | LATIN SMALL LETTER W WITH GRAVE |
| Ẃ | W' | LATIN CAPITAL LETTER W WITH ACUTE |
| ẃ | w' | LATIN SMALL LETTER W WITH ACUTE |
| Ẅ | W" | LATIN CAPITAL LETTER W WITH DIAERESIS |
| ẅ | w" | LATIN SMALL LETTER W WITH DIAERESIS |
| Ẍ | X" | LATIN CAPITAL LETTER X WITH DIAERESIS |
| ẍ | x" | LATIN SMALL LETTER X WITH DIAERESIS |
| Ẑ | Z^ | LATIN CAPITAL LETTER Z WITH CIRCUMFLEX |
| ẑ | z^ | LATIN SMALL LETTER Z WITH CIRCUMFLEX |
| ẗ | t" | LATIN SMALL LETTER T WITH DIAERESIS |
| Ẽ | E~ | LATIN CAPITAL LETTER E WITH TILDE |
| ẽ | e~ | LATIN SMALL LETTER E WITH TILDE |
| Ỳ | Y&#96; | LATIN CAPITAL LETTER Y WITH GRAVE |
| ỳ | y&#96; | LATIN SMALL LETTER Y WITH GRAVE |
| Ỹ | Y~ | LATIN CAPITAL LETTER Y WITH TILDE |
| ỹ | y~ | LATIN SMALL LETTER Y WITH TILDE |
| Ȧ | A. | LATIN CAPITAL LETTER A WITH DOT ABOVE |
| ȧ | a. | LATIN SMALL LETTER A WITH DOT ABOVE |
| Ḅ | B! | LATIN CAPITAL LETTER B WITH DOT BELOW |
| Ḍ | D! | LATIN CAPITAL LETTER D WITH DOT BELOW |
| ḍ | d! | LATIN SMALL LETTER D WITH DOT BELOW |
| Ḣ | H. | LATIN CAPITAL LETTER H WITH DOT ABOVE |
| ḣ | h. | LATIN SMALL LETTER H WITH DOT ABOVE |
| Ḥ | H! | LATIN CAPITAL LETTER H WITH DOT BELOW |
| ḥ | h! | LATIN SMALL LETTER H WITH DOT BELOW |
| Ḳ | K! | LATIN CAPITAL LETTER K WITH DOT BELOW |
| ḳ | k! | LATIN SMALL LETTER K WITH DOT BELOW |
| Ḷ | L! | LATIN CAPITAL LETTER L WITH DOT BELOW |
| ḷ | l! | LATIN SMALL LETTER L WITH DOT BELOW |
| Ṃ | M! | LATIN CAPITAL LETTER M WITH DOT BELOW |
| ṃ | m! | LATIN SMALL LETTER M WITH DOT BELOW |
| Ṅ | N. | LATIN CAPITAL LETTER N WITH DOT ABOVE |
| ṅ | n. | LATIN SMALL LETTER N WITH DOT ABOVE |
| Ṇ | N! | LATIN CAPITAL LETTER N WITH DOT BELOW |
| ṇ | n! | LATIN SMALL LETTER N WITH DOT BELOW |
| Ṙ | R. | LATIN CAPITAL LETTER R WITH DOT ABOVE |
| ṙ | r. | LATIN SMALL LETTER R WITH DOT ABOVE |
| Ṛ | R! | LATIN CAPITAL LETTER R WITH DOT BELOW |
| ṛ | r! | LATIN SMALL LETTER R WITH DOT BELOW |
| Ṭ | T! | LATIN CAPITAL LETTER T WITH DOT BELOW |
| ṭ | t! | LATIN SMALL LETTER T WITH DOT BELOW |
| Ṿ | V! | LATIN CAPITAL LETTER V WITH DOT BELOW |
| ṿ | v! | LATIN SMALL LETTER V WITH DOT BELOW |
| Ẇ | W. | LATIN CAPITAL LETTER W WITH DOT ABOVE |
| ẇ | w. | LATIN SMALL LETTER W WITH DOT ABOVE |
| Ẉ | W! | LATIN CAPITAL LETTER W WITH DOT BELOW |
| ẉ | w! | LATIN SMALL LETTER W WITH DOT BELOW |
| Ẋ | X. | LATIN CAPITAL LETTER X WITH DOT ABOVE |
| ẋ | x. | LATIN SMALL LETTER X WITH DOT ABOVE |
| Ẏ | Y. | LATIN CAPITAL LETTER Y WITH DOT ABOVE |
| ẏ | y. | LATIN SMALL LETTER Y WITH DOT ABOVE |
| Ẓ | Z! | LATIN CAPITAL LETTER Z WITH DOT BELOW |
| ẓ | z! | LATIN SMALL LETTER Z WITH DOT BELOW |
| Ạ | A! | LATIN CAPITAL LETTER A WITH DOT BELOW |
| ạ | a! | LATIN SMALL LETTER A WITH DOT BELOW |
| Ả | A? | LATIN CAPITAL LETTER A WITH HOOK ABOVE |
| ả | a? | LATIN SMALL LETTER A WITH HOOK ABOVE |
| Ẹ | E! | LATIN CAPITAL LETTER E WITH DOT BELOW |
| ẹ | e! | LATIN SMALL LETTER E WITH DOT BELOW |
| Ẻ | E? | LATIN CAPITAL LETTER E WITH HOOK ABOVE |
| ẻ | e? | LATIN SMALL LETTER E WITH HOOK ABOVE |
| Ỉ | I? | LATIN CAPITAL LETTER I WITH HOOK ABOVE |
| ỉ | i? | LATIN SMALL LETTER I WITH HOOK ABOVE |
| Ị | I! | LATIN CAPITAL LETTER I WITH DOT BELOW |
| ị | i! | LATIN SMALL LETTER I WITH DOT BELOW |
| Ọ | O! | LATIN CAPITAL LETTER O WITH DOT BELOW |
| ọ | o! | LATIN SMALL LETTER O WITH DOT BELOW |
| Ỏ | O? | LATIN CAPITAL LETTER O WITH HOOK ABOVE |
| ỏ | o? | LATIN SMALL LETTER O WITH HOOK ABOVE |
| ụ | u! | LATIN SMALL LETTER U WITH DOT BELOW |
| Ủ | U? | LATIN CAPITAL LETTER U WITH HOOK ABOVE |
| ủ | u? | LATIN SMALL LETTER U WITH HOOK ABOVE |
| Ỵ | Y! | LATIN CAPITAL LETTER Y WITH DOT BELOW |
| ỵ | y! | LATIN SMALL LETTER Y WITH DOT BELOW |
| Ỷ | Y? | LATIN CAPITAL LETTER Y WITH HOOK ABOVE |
| ỷ | y? | LATIN SMALL LETTER Y WITH HOOK ABOVE |
| Ȳ | Y- | LATIN CAPITAL LETTER Y WITH MACRON |
| ȳ | y- | LATIN SMALL LETTER Y WITH MACRON |
| Ḡ | G- | LATIN CAPITAL LETTER G WITH MACRON |
| ḡ | g- | LATIN SMALL LETTER G WITH MACRON |
| Ǎ | &lt;A | LATIN CAPITAL LETTER A WITH CARON |
| Ǎ | A&lt; | LATIN CAPITAL LETTER A WITH CARON |
| ǎ | &lt;a | LATIN SMALL LETTER A WITH CARON |
| ǎ | a&lt; | LATIN SMALL LETTER A WITH CARON |
| Ǐ | &lt;I | LATIN CAPITAL LETTER I WITH CARON |
| Ǐ | I&lt; | LATIN CAPITAL LETTER I WITH CARON |
| ǐ | &lt;i | LATIN SMALL LETTER I WITH CARON |
| ǐ | i&lt; | LATIN SMALL LETTER I WITH CARON |
| Ǒ | &lt;O | LATIN CAPITAL LETTER O WITH CARON |
| Ǒ | O&lt; | LATIN CAPITAL LETTER O WITH CARON |
| ǒ | &lt;o | LATIN SMALL LETTER O WITH CARON |
| ǒ | o&lt; | LATIN SMALL LETTER O WITH CARON |
| Ǔ | &lt;U | LATIN CAPITAL LETTER U WITH CARON |
| Ǔ | U&lt; | LATIN CAPITAL LETTER U WITH CARON |
| ǔ | &lt;u | LATIN SMALL LETTER U WITH CARON |
| ǔ | u&lt; | LATIN SMALL LETTER U WITH CARON |
| Ǧ | &lt;G | LATIN CAPITAL LETTER G WITH CARON |
| Ǧ | G&lt; | LATIN CAPITAL LETTER G WITH CARON |
| ǧ | &lt;g | LATIN SMALL LETTER G WITH CARON |
| ǧ | g&lt; | LATIN SMALL LETTER G WITH CARON |
| Ǩ | &lt;K | LATIN CAPITAL LETTER K WITH CARON |
| Ǩ | K&lt; | LATIN CAPITAL LETTER K WITH CARON |
| ǩ | &lt;k | LATIN SMALL LETTER K WITH CARON |
| ǩ | k&lt; | LATIN SMALL LETTER K WITH CARON |
| ǰ | &lt;j | LATIN SMALL LETTER J WITH CARON |
| ǰ | j&lt; | LATIN SMALL LETTER J WITH CARON |
| Ȟ | &lt;H | LATIN CAPITAL LETTER H WITH CARON |
| Ȟ | H&lt; | LATIN CAPITAL LETTER H WITH CARON |
| ȟ | &lt;h | LATIN SMALL LETTER H WITH CARON |
| ȟ | h&lt; | LATIN SMALL LETTER H WITH CARON |
| ĕ | e( | LATIN SMALL LETTER E WITH BREVE |
| ĭ | i( | LATIN SMALL LETTER I WITH BREVE |
| ŏ | o( | LATIN SMALL LETTER O WITH BREVE |
| ŭ | u( | LATIN SMALL LETTER U WITH BREVE |
| Ĕ | E( | LATIN CAPITAL LETTER E WITH BREVE |
| Ĭ | I( | LATIN CAPITAL LETTER I WITH BREVE |
| Ŏ | O( | LATIN CAPITAL LETTER O WITH BREVE |
| Ŭ | U( | LATIN CAPITAL LETTER U WITH BREVE |
| ä | :a | LATIN SMALL LETTER A WITH DIAERESIS |
| ä | a: | LATIN SMALL LETTER A WITH DIAERESIS |
| ë | :e | LATIN SMALL LETTER E WITH DIAERESIS |
| ë | e: | LATIN SMALL LETTER E WITH DIAERESIS |
| ï | :i | LATIN SMALL LETTER I WITH DIAERESIS |
| ï | i: | LATIN SMALL LETTER I WITH DIAERESIS |
| ö | :o | LATIN SMALL LETTER O WITH DIAERESIS |
| ö | o: | LATIN SMALL LETTER O WITH DIAERESIS |
| ü | :u | LATIN SMALL LETTER U WITH DIAERESIS |
| ü | u: | LATIN SMALL LETTER U WITH DIAERESIS |
| ÿ | :y | LATIN SMALL LETTER Y WITH DIAERESIS |
| ÿ | y: | LATIN SMALL LETTER Y WITH DIAERESIS |
| Ä | :A | LATIN CAPITAL LETTER A WITH DIAERESIS |
| Ä | A: | LATIN CAPITAL LETTER A WITH DIAERESIS |
| Ë | :E | LATIN CAPITAL LETTER E WITH DIAERESIS |
| Ë | E: | LATIN CAPITAL LETTER E WITH DIAERESIS |
| Ï | :I | LATIN CAPITAL LETTER I WITH DIAERESIS |
| Ï | I: | LATIN CAPITAL LETTER I WITH DIAERESIS |
| Ö | :O | LATIN CAPITAL LETTER O WITH DIAERESIS |
| Ö | O: | LATIN CAPITAL LETTER O WITH DIAERESIS |
| Ü | :U | LATIN CAPITAL LETTER U WITH DIAERESIS |
| Ü | U: | LATIN CAPITAL LETTER U WITH DIAERESIS |
| Ÿ | :Y | LATIN CAPITAL LETTER Y WITH DIAERESIS |
| Ÿ | Y: | LATIN CAPITAL LETTER Y WITH DIAERESIS |
| α | \*a | GREEK SMALL LETTER ALPHA |
| Α | \*A | GREEK CAPITAL LETTER ALPHA |
| θ | \*u | GREEK SMALL LETTER THETA |
| Θ | \*U | GREEK CAPITAL LETTER THETA |
| χ | \*x | GREEK SMALL LETTER CHI |
| ω | \*w | GREEK SMALL LETTER OMEGA |
| Ω | \*W | GREEK CAPITAL LETTER OMEGA |
| ů | uo | LATIN SMALL LETTER U WITH RING ABOVE |
| &nbsp; | Compose nbsp | NO-BREAK SPACE |
| ⁠ | Compose wj | WORD JOINER |
| ‎ | Compose lrm | LEFT-TO-RIGHT MARK |
| ‏ | Compose rlm | RIGHT-TO-LEFT MARK |
| ‪ | Compose lre | LEFT-TO-RIGHT EMBEDDING |
| ‫ | Compose rle | RIGHT-TO-LEFT EMBEDDING |
| ‬ | Compose pdf | POP DIRECTIONAL FORMATTING |
| ‭ | Compose lro | LEFT-TO-RIGHT OVERRIDE |
| ‮ | Compose rlo | RIGHT-TO-LEFT OVERRIDE |
| ­ | Compose shy | SOFT HYPHEN |
| ‍ | Compose zwj | ZERO WIDTH JOINER |
| ≈ | ~= | ALMOST EQUAL TO |
| ≅ | =~ | APPROXIMATELY EQUAL TO (congruent) |
| ₐ | \_\_a | LATIN SUBSCRIPT SMALL LETTER A |
| ₑ | \_\_e | LATIN SUBSCRIPT SMALL LETTER E |
| ₒ | \_\_o | LATIN SUBSCRIPT SMALL LETTER O |
| ₓ | \_\_x | LATIN SUBSCRIPT SMALL LETTER X |
| ₕ | \_\_h | LATIN SUBSCRIPT SMALL LETTER H |
| ₖ | \_\_k | LATIN SUBSCRIPT SMALL LETTER K |
| ₗ | \_\_l | LATIN SUBSCRIPT SMALL LETTER L |
| ₘ | \_\_m | LATIN SUBSCRIPT SMALL LETTER M |
| ₙ | \_\_n | LATIN SUBSCRIPT SMALL LETTER N |
| ₚ | \_\_p | LATIN SUBSCRIPT SMALL LETTER P |
| ₛ | \_\_s | LATIN SUBSCRIPT SMALL LETTER S |
| ₜ | \_\_t | LATIN SUBSCRIPT SMALL LETTER T |
| ᵢ | \_\_i | LATIN SUBSCRIPT SMALL LETTER I |
| ᵣ | \_\_r | LATIN SUBSCRIPT SMALL LETTER R |
| ᵤ | \_\_u | LATIN SUBSCRIPT SMALL LETTER U |
| ᵥ | \_\_v | LATIN SUBSCRIPT SMALL LETTER V |
| ⱼ | \_\_j | LATIN SUBSCRIPT SMALL LETTER J |
| ᵦ | \_\_\*b | GREEK SUBSCRIPT SMALL LETTER BETA |
| ᵧ | \_\_\*g | GREEK SUBSCRIPT SMALL LETTER GAMMA |
| ᵨ | \_\_\*r | GREEK SUBSCRIPT SMALL LETTER RHO |
| ᵩ | \_\_\*f | GREEK SUBSCRIPT SMALL LETTER PHI |
| ᵪ | \_\_\*x | GREEK SUBSCRIPT SMALL LETTER CHI |
| ᴬ | ^^A | MODIFIER LETTER CAPITAL A |
| ᴮ | ^^B | MODIFIER LETTER CAPITAL B |
| ᴰ | ^^D | MODIFIER LETTER CAPITAL D |
| ᴱ | ^^E | MODIFIER LETTER CAPITAL E |
| ᴳ | ^^G | MODIFIER LETTER CAPITAL G |
| ᴴ | ^^H | MODIFIER LETTER CAPITAL H |
| ᴵ | ^^I | MODIFIER LETTER CAPITAL I |
| ᴶ | ^^J | MODIFIER LETTER CAPITAL J |
| ᴷ | ^^K | MODIFIER LETTER CAPITAL K |
| ᴸ | ^^L | MODIFIER LETTER CAPITAL L |
| ᴹ | ^^M | MODIFIER LETTER CAPITAL M |
| ᴺ | ^^N | MODIFIER LETTER CAPITAL N |
| ᴼ | ^^O | MODIFIER LETTER CAPITAL O |
| ᴾ | ^^P | MODIFIER LETTER CAPITAL P |
| ᴿ | ^^R | MODIFIER LETTER CAPITAL R |
| ᵀ | ^^T | MODIFIER LETTER CAPITAL T |
| ᵁ | ^^U | MODIFIER LETTER CAPITAL U |
| ⱽ | ^^V | MODIFIER LETTER CAPITAL V |
| ᵂ | ^^W | MODIFIER LETTER CAPITAL W |
| ᵃ | ^^a | MODIFIER LETTER SMALL A |
| ᵇ | ^^b | MODIFIER LETTER SMALL B |
| ᶜ | ^^c | MODIFIER LETTER SMALL C |
| ᵈ | ^^d | MODIFIER LETTER SMALL D |
| ᵉ | ^^e | MODIFIER LETTER SMALL E |
| ᶠ | ^^f | MODIFIER LETTER SMALL F |
| ᵍ | ^^g | MODIFIER LETTER SMALL G |
| ʰ | ^^h | MODIFIER LETTER SMALL H |
| ʲ | ^^j | MODIFIER LETTER SMALL J |
| ᵏ | ^^k | MODIFIER LETTER SMALL K |
| ˡ | ^^l | MODIFIER LETTER SMALL L |
| ᵐ | ^^m | MODIFIER LETTER SMALL M |
| ᵒ | ^^o | MODIFIER LETTER SMALL O |
| ᵖ | ^^p | MODIFIER LETTER SMALL P |
| ʳ | ^^r | MODIFIER LETTER SMALL R |
| ˢ | ^^s | MODIFIER LETTER SMALL S |
| ᵗ | ^^t | MODIFIER LETTER SMALL T |
| ᵘ | ^^u | MODIFIER LETTER SMALL U |
| ᵛ | ^^v | MODIFIER LETTER SMALL V |
| ʷ | ^^w | MODIFIER LETTER SMALL W |
| ˣ | ^^x | MODIFIER LETTER SMALL X |
| ʸ | ^^y | MODIFIER LETTER SMALL Y |
| ᶻ | ^^z | MODIFIER LETTER SMALL Z |
| ₀ | \_\_0 | SUBSCRIPT ZERO |
| ₁ | \_\_1 | SUBSCRIPT ONE |
| ₂ | \_\_2 | SUBSCRIPT TWO |
| ₃ | \_\_3 | SUBSCRIPT THREE |
| ₄ | \_\_4 | SUBSCRIPT FOUR |
| ₅ | \_\_5 | SUBSCRIPT FIVE |
| ₆ | \_\_6 | SUBSCRIPT SIX |
| ₇ | \_\_7 | SUBSCRIPT SEVEN |
| ₈ | \_\_8 | SUBSCRIPT EIGHT |
| ₉ | \_\_9 | SUBSCRIPT NINE |
| ₊ | \_\_+ | SUBSCRIPT PLUS SIGN |
| ₋ | \_\_- | SUBSCRIPT MINUS |
| ₌ | \_\_= | SUBSCRIPT EQUALS SIGN |
| ₍ | \_\_( | SUBSCRIPT LEFT PARENTHESIS |
| ₎ | \_\_) | SUBSCRIPT RIGHT PARENTHESIS |
| ⁰ | ^^0 | SUPERSCRIPT ZERO |
| ¹ | ^^1 | SUPERSCRIPT ONE |
| ² | ^^2 | SUPERSCRIPT TWO |
| ³ | ^^3 | SUPERSCRIPT THREE |
| ⁴ | ^^4 | SUPERSCRIPT FOUR |
| ⁵ | ^^5 | SUPERSCRIPT FIVE |
| ⁶ | ^^6 | SUPERSCRIPT SIX |
| ⁷ | ^^7 | SUPERSCRIPT SEVEN |
| ⁸ | ^^8 | SUPERSCRIPT EIGHT |
| ⁹ | ^^9 | SUPERSCRIPT NINE |
| ⁺ | ^^+ | SUPERSCRIPT PLUS SIGN |
| ⁻ | ^^- | SUPERSCRIPT MINUS |
| ⁼ | ^^= | SUPERSCRIPT EQUALS SIGN |
| ⁽ | ^^( | SUPERSCRIPT LEFT PARENTHESIS |
| ⁾ | ^^) | SUPERSCRIPT RIGHT PARENTHESIS |

### Original built-in sequences

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| ½ | 12 | VULGAR FRACTION ONE HALF |
| ¼ | 14 | VULGAR FRACTION ONE QUARTER |
| ¾ | 34 | VULGAR FRACTION THREE QUARTERS |
| &nbsp; | "  " | nobreakspace # NO-BREAK SPACE |
| ¡ | !! | exclamdown # INVERTED EXCLAMATION MARK |
| ¢ | &#124;c | CENT SIGN |
| ¢ | c&#124; | CENT SIGN |
| ¢ | c/ | CENT SIGN |
| ¢ | /c | CENT SIGN |
| £ | L- | POUND SIGN |
| £ | -L | POUND SIGN |
| ¤ | ox | currency # CURRENCY SIGN |
| ¤ | xo | currency # CURRENCY SIGN |
| ¥ | Y= | yen # YEN SIGN |
| ¥ | =Y | yen # YEN SIGN |
| ¦ | !^ | brokenbar # BROKEN BAR |
| § | so | section # SECTION SIGN |
| § | os | section # SECTION SIGN |
| © | oc | copyright # COPYRIGHT SIGN |
| © | oC | copyright # COPYRIGHT SIGN |
| © | Oc | copyright # COPYRIGHT SIGN |
| © | OC | copyright # COPYRIGHT SIGN |
| ª | ^\_a | ordfeminine # FEMININE ORDINAL INDICATOR |
| « | &lt;&lt; | guillemotleft # LEFT-POINTING DOUBLE ANGLE QUOTATION MARK |
| ¬ | ,- | NOT SIGN |
| ¬ | -, | NOT SIGN |
| ® | or | registered # REGISTERED SIGN |
| ® | oR | registered # REGISTERED SIGN |
| ® | Or | registered # REGISTERED SIGN |
| ® | OR | registered # REGISTERED SIGN |
| ° | oo | degree # DEGREE SIGN |
| ± | +- | plusminus # PLUS-MINUS SIGN |
| ² | ^2 | SUPERSCRIPT TWO |
| ³ | ^3 | SUPERSCRIPT THREE |
| µ | mu | MICRO SIGN |
| ¶ | p! | paragraph # PILCROW SIGN |
| ¶ | P! | paragraph # PILCROW SIGN |
| ¶ | PP | paragraph # PILCROW SIGN |
| · | .- | MIDDLE DOT |
| • | .= | BULLET |
| … | .. | HORIZONTAL ELLIPSIS |
| ¸ | ", " | cedilla # CEDILLA |
| ¸ | " ," | cedilla # CEDILLA |
| ¸ | ,, | cedilla # CEDILLA |
| ¹ | ^1 | SUPERSCRIPT ONE |
| º | ^\_o | MASCULINE ORDINAL INDICATOR |
| » | &gt;&gt; | guillemotright # RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK |
| ¿ | ?? | questiondown # INVERTED QUESTION MARK |
| À | &#96;A | LATIN CAPITAL LETTER A WITH GRAVE |
| À | A&#96; | LATIN CAPITAL LETTER A WITH GRAVE |
| Á | 'A | LATIN CAPITAL LETTER A WITH ACUTE |
| Á | A' | LATIN CAPITAL LETTER A WITH ACUTE |
| Â | ^A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX |
| Â | &gt;A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX |
| Â | A&gt; | LATIN CAPITAL LETTER A WITH CIRCUMFLEX |
| Ã | ~A | LATIN CAPITAL LETTER A WITH TILDE |
| Ã | A~ | LATIN CAPITAL LETTER A WITH TILDE |
| Ä | "A | LATIN CAPITAL LETTER A WITH DIAERESIS |
| Ä | A" | LATIN CAPITAL LETTER A WITH DIAERESIS |
| Å | oA | LATIN CAPITAL LETTER A WITH RING ABOVE |
| Å | AA | LATIN CAPITAL LETTER A WITH RING ABOVE |
| Æ | AE | AE # LATIN CAPITAL LETTER AE |
| Ç | ,C | LATIN CAPITAL LETTER C WITH CEDILLA |
| Ç | C, | LATIN CAPITAL LETTER C WITH CEDILLA |
| È | &#96;E | LATIN CAPITAL LETTER E WITH GRAVE |
| È | E&#96; | LATIN CAPITAL LETTER E WITH GRAVE |
| É | 'E | LATIN CAPITAL LETTER E WITH ACUTE |
| É | E' | LATIN CAPITAL LETTER E WITH ACUTE |
| Ê | ^E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX |
| Ê | &gt;E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX |
| Ê | E&gt; | LATIN CAPITAL LETTER E WITH CIRCUMFLEX |
| Ë | "E | LATIN CAPITAL LETTER E WITH DIAERESIS |
| Ë | E" | LATIN CAPITAL LETTER E WITH DIAERESIS |
| Ì | &#96;I | LATIN CAPITAL LETTER I WITH GRAVE |
| Ì | I&#96; | LATIN CAPITAL LETTER I WITH GRAVE |
| Í | 'I | LATIN CAPITAL LETTER I WITH ACUTE |
| Í | I' | LATIN CAPITAL LETTER I WITH ACUTE |
| Î | ^I | LATIN CAPITAL LETTER I WITH CIRCUMFLEX |
| Î | &gt;I | LATIN CAPITAL LETTER I WITH CIRCUMFLEX |
| Î | I&gt; | LATIN CAPITAL LETTER I WITH CIRCUMFLEX |
| Ï | "I | LATIN CAPITAL LETTER I WITH DIAERESIS |
| Ï | I" | LATIN CAPITAL LETTER I WITH DIAERESIS |
| Ð | DH | LATIN CAPITAL LETTER ETH |
| Ñ | ~N | LATIN CAPITAL LETTER N WITH TILDE |
| Ñ | N~ | LATIN CAPITAL LETTER N WITH TILDE |
| Ò | &#96;O | LATIN CAPITAL LETTER O WITH GRAVE |
| Ò | O&#96; | LATIN CAPITAL LETTER O WITH GRAVE |
| Ó | 'O | LATIN CAPITAL LETTER O WITH ACUTE |
| Ó | O' | LATIN CAPITAL LETTER O WITH ACUTE |
| Ô | ^O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX |
| Ô | &gt;O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX |
| Ô | O&gt; | LATIN CAPITAL LETTER O WITH CIRCUMFLEX |
| Õ | ~O | LATIN CAPITAL LETTER O WITH TILDE |
| Õ | O~ | LATIN CAPITAL LETTER O WITH TILDE |
| Ö | "O | LATIN CAPITAL LETTER O WITH DIAERESIS |
| Ö | O" | LATIN CAPITAL LETTER O WITH DIAERESIS |
| × | xx | MULTIPLICATION SIGN |
| Ø | /O | LATIN CAPITAL LETTER O WITH STROKE |
| Ø | O/ | LATIN CAPITAL LETTER O WITH STROKE |
| Ù | &#96;U | LATIN CAPITAL LETTER U WITH GRAVE |
| Ù | U&#96; | LATIN CAPITAL LETTER U WITH GRAVE |
| Ú | 'U | LATIN CAPITAL LETTER U WITH ACUTE |
| Ú | U' | LATIN CAPITAL LETTER U WITH ACUTE |
| Û | ^U | LATIN CAPITAL LETTER U WITH CIRCUMFLEX |
| Û | &gt;U | LATIN CAPITAL LETTER U WITH CIRCUMFLEX |
| Û | U&gt; | LATIN CAPITAL LETTER U WITH CIRCUMFLEX |
| Ü | "U | LATIN CAPITAL LETTER U WITH DIAERESIS |
| Ü | U" | LATIN CAPITAL LETTER U WITH DIAERESIS |
| Ý | 'Y | LATIN CAPITAL LETTER Y WITH ACUTE |
| Ý | Y' | LATIN CAPITAL LETTER Y WITH ACUTE |
| Þ | TH | LATIN CAPITAL LETTER THORN |
| ß | ss | ssharp # LATIN SMALL LETTER SHARP S |
| à | &#96;a | LATIN SMALL LETTER A WITH GRAVE |
| à | a&#96; | LATIN SMALL LETTER A WITH GRAVE |
| á | 'a | LATIN SMALL LETTER A WITH ACUTE |
| á | a' | LATIN SMALL LETTER A WITH ACUTE |
| â | ^a | LATIN SMALL LETTER A WITH CIRCUMFLEX |
| â | &gt;a | LATIN SMALL LETTER A WITH CIRCUMFLEX |
| â | a&gt; | LATIN SMALL LETTER A WITH CIRCUMFLEX |
| ã | ~a | LATIN SMALL LETTER A WITH TILDE |
| ã | a~ | LATIN SMALL LETTER A WITH TILDE |
| ä | "a | LATIN SMALL LETTER A WITH DIAERESIS |
| ä | a" | LATIN SMALL LETTER A WITH DIAERESIS |
| å | oa | LATIN SMALL LETTER A WITH RING ABOVE |
| æ | ae | ae # LATIN SMALL LETTER AE |
| ç | ,c | LATIN SMALL LETTER C WITH CEDILLA |
| ç | c, | LATIN SMALL LETTER C WITH CEDILLA |
| è | &#96;e | LATIN SMALL LETTER E WITH GRAVE |
| è | e&#96; | LATIN SMALL LETTER E WITH GRAVE |
| é | 'e | LATIN SMALL LETTER E WITH ACUTE |
| é | e' | LATIN SMALL LETTER E WITH ACUTE |
| ê | ^e | LATIN SMALL LETTER E WITH CIRCUMFLEX |
| ê | &gt;e | LATIN SMALL LETTER E WITH CIRCUMFLEX |
| ê | e&gt; | LATIN SMALL LETTER E WITH CIRCUMFLEX |
| ë | "e | LATIN SMALL LETTER E WITH DIAERESIS |
| ë | e" | LATIN SMALL LETTER E WITH DIAERESIS |
| ì | &#96;i | LATIN SMALL LETTER I WITH GRAVE |
| ì | i&#96; | LATIN SMALL LETTER I WITH GRAVE |
| í | 'i | LATIN SMALL LETTER I WITH ACUTE |
| í | i' | LATIN SMALL LETTER I WITH ACUTE |
| î | ^i | LATIN SMALL LETTER I WITH CIRCUMFLEX |
| î | &gt;i | LATIN SMALL LETTER I WITH CIRCUMFLEX |
| î | i&gt; | LATIN SMALL LETTER I WITH CIRCUMFLEX |
| ï | "i | LATIN SMALL LETTER I WITH DIAERESIS |
| ï | i" | LATIN SMALL LETTER I WITH DIAERESIS |
| ð | dh | LATIN SMALL LETTER ETH |
| ñ | ~n | LATIN SMALL LETTER N WITH TILDE |
| ñ | n~ | LATIN SMALL LETTER N WITH TILDE |
| ò | &#96;o | LATIN SMALL LETTER O WITH GRAVE |
| ò | o&#96; | LATIN SMALL LETTER O WITH GRAVE |
| ó | 'o | LATIN SMALL LETTER O WITH ACUTE |
| ó | o' | LATIN SMALL LETTER O WITH ACUTE |
| ô | ^o | LATIN SMALL LETTER O WITH CIRCUMFLEX |
| ô | &gt;o | LATIN SMALL LETTER O WITH CIRCUMFLEX |
| ô | o&gt; | LATIN SMALL LETTER O WITH CIRCUMFLEX |
| õ | ~o | LATIN SMALL LETTER O WITH TILDE |
| õ | o~ | LATIN SMALL LETTER O WITH TILDE |
| ö | "o | LATIN SMALL LETTER O WITH DIAERESIS |
| ö | o" | LATIN SMALL LETTER O WITH DIAERESIS |
| ÷ | :- | DIVISION SIGN |
| ÷ | -: | DIVISION SIGN |
| ø | /o | LATIN SMALL LETTER O WITH STROKE |
| ù | &#96;u | LATIN SMALL LETTER U WITH GRAVE |
| ù | u&#96; | LATIN SMALL LETTER U WITH GRAVE |
| ú | 'u | LATIN SMALL LETTER U WITH ACUTE |
| ú | u' | LATIN SMALL LETTER U WITH ACUTE |
| û | ^u | LATIN SMALL LETTER U WITH CIRCUMFLEX |
| û | &gt;u | LATIN SMALL LETTER U WITH CIRCUMFLEX |
| û | u&gt; | LATIN SMALL LETTER U WITH CIRCUMFLEX |
| ü | "u | LATIN SMALL LETTER U WITH DIAERESIS |
| ü | u" | LATIN SMALL LETTER U WITH DIAERESIS |
| ý | 'y | LATIN SMALL LETTER Y WITH ACUTE |
| ý | y' | LATIN SMALL LETTER Y WITH ACUTE |
| þ | th | LATIN SMALL LETTER THORN |
| ÿ | "y | LATIN SMALL LETTER Y WITH DIAERESIS |
| ÿ | y" | LATIN SMALL LETTER Y WITH DIAERESIS |
| Ā | \_A | LATIN CAPITAL LETTER A WITH MACRON |
| Ā | A\_ | LATIN CAPITAL LETTER A WITH MACRON |
| Ā | -A | LATIN CAPITAL LETTER A WITH MACRON |
| Ā | A- | LATIN CAPITAL LETTER A WITH MACRON |
| ā | \_a | LATIN SMALL LETTER A WITH MACRON |
| ā | a\_ | LATIN SMALL LETTER A WITH MACRON |
| ā | -a | LATIN SMALL LETTER A WITH MACRON |
| ā | a- | LATIN SMALL LETTER A WITH MACRON |
| Ă | UA | LATIN CAPITAL LETTER A WITH BREVE |
| ă | Ua | LATIN SMALL LETTER A WITH BREVE |
| Ą | ;A | LATIN CAPITAL LETTER A WITH OGONEK |
| Ą | ,A | LATIN CAPITAL LETTER A WITH OGONEK |
| Ą | A, | LATIN CAPITAL LETTER A WITH OGONEK |
| ą | ;a | LATIN SMALL LETTER A WITH OGONEK |
| ą | ,a | LATIN SMALL LETTER A WITH OGONEK |
| ą | a, | LATIN SMALL LETTER A WITH OGONEK |
| Ć | 'C | LATIN CAPITAL LETTER C WITH ACUTE |
| Ć | C' | LATIN CAPITAL LETTER C WITH ACUTE |
| ć | 'c | LATIN SMALL LETTER C WITH ACUTE |
| ć | c' | LATIN SMALL LETTER C WITH ACUTE |
| Ĉ | ^C | LATIN CAPITAL LETTER C WITH CIRCUMFLEX |
| ĉ | ^c | LATIN SMALL LETTER C WITH CIRCUMFLEX |
| Č | &lt;C | LATIN CAPITAL LETTER C WITH CARON |
| Č | C&lt; | LATIN CAPITAL LETTER C WITH CARON |
| č | &lt;c | LATIN SMALL LETTER C WITH CARON |
| č | c&lt; | LATIN SMALL LETTER C WITH CARON |
| Ď | &lt;D | LATIN CAPITAL LETTER D WITH CARON |
| Ď | D&lt; | LATIN CAPITAL LETTER D WITH CARON |
| ď | &lt;d | LATIN SMALL LETTER D WITH CARON |
| ď | d&lt; | LATIN SMALL LETTER D WITH CARON |
| Đ | -D | Dstroke # LATIN CAPITAL LETTER D WITH STROKE |
| Đ | D- | Dstroke # LATIN CAPITAL LETTER D WITH STROKE |
| Đ | /D | Dstroke # LATIN CAPITAL LETTER D WITH STROKE |
| đ | -d | dstroke # LATIN SMALL LETTER D WITH STROKE |
| đ | /d | dstroke # LATIN SMALL LETTER D WITH STROKE |
| Ē | \_E | LATIN CAPITAL LETTER E WITH MACRON |
| Ē | E\_ | LATIN CAPITAL LETTER E WITH MACRON |
| Ē | -E | LATIN CAPITAL LETTER E WITH MACRON |
| Ē | E- | LATIN CAPITAL LETTER E WITH MACRON |
| ē | \_e | LATIN SMALL LETTER E WITH MACRON |
| ē | e\_ | LATIN SMALL LETTER E WITH MACRON |
| ē | -e | LATIN SMALL LETTER E WITH MACRON |
| ē | e- | LATIN SMALL LETTER E WITH MACRON |
| Ĕ | UE | LATIN CAPITAL LETTER E WITH BREVE |
| ĕ | Ue | LATIN SMALL LETTER E WITH BREVE |
| Ę | ;E | LATIN CAPITAL LETTER E WITH OGONEK |
| Ę | E, | LATIN CAPITAL LETTER E WITH OGONEK |
| ę | ;e | LATIN SMALL LETTER E WITH OGONEK |
| ę | e, | LATIN SMALL LETTER E WITH OGONEK |
| Ě | &lt;E | LATIN CAPITAL LETTER E WITH CARON |
| Ě | E&lt; | LATIN CAPITAL LETTER E WITH CARON |
| ě | &lt;e | LATIN SMALL LETTER E WITH CARON |
| ě | e&lt; | LATIN SMALL LETTER E WITH CARON |
| Ĝ | ^G | LATIN CAPITAL LETTER G WITH CIRCUMFLEX |
| ĝ | ^g | LATIN SMALL LETTER G WITH CIRCUMFLEX |
| Ğ | UG | LATIN CAPITAL LETTER G WITH BREVE |
| Ğ | GU | LATIN CAPITAL LETTER G WITH BREVE |
| ğ | Ug | LATIN SMALL LETTER G WITH BREVE |
| ğ | gU | LATIN SMALL LETTER G WITH BREVE |
| Ģ | ,G | LATIN CAPITAL LETTER G WITH CEDILLA |
| Ģ | G, | LATIN CAPITAL LETTER G WITH CEDILLA |
| ģ | ,g | LATIN SMALL LETTER G WITH CEDILLA |
| ģ | g, | LATIN SMALL LETTER G WITH CEDILLA |
| Ĥ | ^H | LATIN CAPITAL LETTER H WITH CIRCUMFLEX |
| ĥ | ^h | LATIN SMALL LETTER H WITH CIRCUMFLEX |
| Ħ | /H | LATIN CAPITAL LETTER H WITH STROKE |
| ħ | /h | LATIN SMALL LETTER H WITH STROKE |
| Ĩ | ~I | LATIN CAPITAL LETTER I WITH TILDE |
| Ĩ | I~ | LATIN CAPITAL LETTER I WITH TILDE |
| ĩ | ~i | LATIN SMALL LETTER I WITH TILDE |
| ĩ | i~ | LATIN SMALL LETTER I WITH TILDE |
| Ī | \_I | LATIN CAPITAL LETTER I WITH MACRON |
| Ī | I\_ | LATIN CAPITAL LETTER I WITH MACRON |
| Ī | -I | LATIN CAPITAL LETTER I WITH MACRON |
| Ī | I- | LATIN CAPITAL LETTER I WITH MACRON |
| ī | \_i | LATIN SMALL LETTER I WITH MACRON |
| ī | i\_ | LATIN SMALL LETTER I WITH MACRON |
| ī | -i | LATIN SMALL LETTER I WITH MACRON |
| ī | i- | LATIN SMALL LETTER I WITH MACRON |
| Ĭ | UI | LATIN CAPITAL LETTER I WITH BREVE |
| ĭ | Ui | LATIN SMALL LETTER I WITH BREVE |
| Į | ;I | LATIN CAPITAL LETTER I WITH OGONEK |
| Į | ,I | LATIN CAPITAL LETTER I WITH OGONEK |
| Į | I, | LATIN CAPITAL LETTER I WITH OGONEK |
| į | ;i | LATIN SMALL LETTER I WITH OGONEK |
| į | ,i | LATIN SMALL LETTER I WITH OGONEK |
| į | i, | LATIN SMALL LETTER I WITH OGONEK |
| ı | i. | LATIN SMALL LETTER DOTLESS I |
| ı | .i | LATIN SMALL LETTER DOTLESS I |
| Ĵ | ^J | LATIN CAPITAL LETTER J WITH CIRCUMFLEX |
| ĵ | ^j | LATIN SMALL LETTER J WITH CIRCUMFLEX |
| Ķ | ,K | LATIN CAPITAL LETTER K WITH CEDILLA |
| Ķ | K, | LATIN CAPITAL LETTER K WITH CEDILLA |
| ķ | ,k | LATIN SMALL LETTER K WITH CEDILLA |
| ķ | k, | LATIN SMALL LETTER K WITH CEDILLA |
| ĸ | kk | LATIN SMALL LETTER KRA |
| Ĺ | 'L | LATIN CAPITAL LETTER L WITH ACUTE |
| Ĺ | L' | LATIN CAPITAL LETTER L WITH ACUTE |
| ĺ | 'l | LATIN SMALL LETTER L WITH ACUTE |
| ĺ | l' | LATIN SMALL LETTER L WITH ACUTE |
| Ļ | ,L | LATIN CAPITAL LETTER L WITH CEDILLA |
| Ļ | L, | LATIN CAPITAL LETTER L WITH CEDILLA |
| ļ | ,l | LATIN SMALL LETTER L WITH CEDILLA |
| ļ | l, | LATIN SMALL LETTER L WITH CEDILLA |
| Ľ | &lt;L | LATIN CAPITAL LETTER L WITH CARON |
| Ľ | L&lt; | LATIN CAPITAL LETTER L WITH CARON |
| ľ | &lt;l | LATIN SMALL LETTER L WITH CARON |
| ľ | l&lt; | LATIN SMALL LETTER L WITH CARON |
| Ł | /L | LATIN CAPITAL LETTER L WITH STROKE |
| Ł | L/ | LATIN CAPITAL LETTER L WITH STROKE |
| ł | /l | LATIN SMALL LETTER L WITH STROKE |
| ł | l/ | LATIN SMALL LETTER L WITH STROKE |
| Ń | 'N | LATIN CAPITAL LETTER N WITH ACUTE |
| Ń | N' | LATIN CAPITAL LETTER N WITH ACUTE |
| ń | 'n | LATIN SMALL LETTER N WITH ACUTE |
| ń | n' | LATIN SMALL LETTER N WITH ACUTE |
| Ņ | ,N | LATIN CAPITAL LETTER N WITH CEDILLA |
| Ņ | N, | LATIN CAPITAL LETTER N WITH CEDILLA |
| ņ | ,n | LATIN SMALL LETTER N WITH CEDILLA |
| ņ | n, | LATIN SMALL LETTER N WITH CEDILLA |
| Ň | &lt;N | LATIN CAPITAL LETTER N WITH CARON |
| Ň | N&lt; | LATIN CAPITAL LETTER N WITH CARON |
| ň | &lt;n | LATIN SMALL LETTER N WITH CARON |
| ň | n&lt; | LATIN SMALL LETTER N WITH CARON |
| Ŋ | NG | LATIN CAPITAL LETTER ENG |
| ŋ | ng | LATIN SMALL LETTER ENG |
| Ō | \_O | LATIN CAPITAL LETTER O WITH MACRON |
| Ō | O\_ | LATIN CAPITAL LETTER O WITH MACRON |
| Ō | -O | LATIN CAPITAL LETTER O WITH MACRON |
| Ō | O- | LATIN CAPITAL LETTER O WITH MACRON |
| ō | \_o | LATIN SMALL LETTER O WITH MACRON |
| ō | o\_ | LATIN SMALL LETTER O WITH MACRON |
| ō | -o | LATIN SMALL LETTER O WITH MACRON |
| ō | o- | LATIN SMALL LETTER O WITH MACRON |
| Ŏ | UO | LATIN CAPITAL LETTER O WITH BREVE |
| ŏ | Uo | LATIN SMALL LETTER O WITH BREVE |
| Ő | =O | LATIN CAPITAL LETTER O WITH DOUBLE ACUTE |
| ő | =o | LATIN SMALL LETTER O WITH DOUBLE ACUTE |
| Œ | OE | OE # LATIN CAPITAL LIGATURE OE |
| œ | oe | oe # LATIN SMALL LIGATURE OE |
| Ŕ | 'R | LATIN CAPITAL LETTER R WITH ACUTE |
| Ŕ | R' | LATIN CAPITAL LETTER R WITH ACUTE |
| ŕ | 'r | LATIN SMALL LETTER R WITH ACUTE |
| ŕ | r' | LATIN SMALL LETTER R WITH ACUTE |
| Ŗ | ,R | LATIN CAPITAL LETTER R WITH CEDILLA |
| ŗ | ,r | LATIN SMALL LETTER R WITH CEDILLA |
| Ř | &lt;R | LATIN CAPITAL LETTER R WITH CARON |
| Ř | R&lt; | LATIN CAPITAL LETTER R WITH CARON |
| ř | &lt;r | LATIN SMALL LETTER R WITH CARON |
| ř | r&lt; | LATIN SMALL LETTER R WITH CARON |
| Ś | 'S | LATIN CAPITAL LETTER S WITH ACUTE |
| Ś | S' | LATIN CAPITAL LETTER S WITH ACUTE |
| ś | 's | LATIN SMALL LETTER S WITH ACUTE |
| ś | s' | LATIN SMALL LETTER S WITH ACUTE |
| Ŝ | ^S | LATIN CAPITAL LETTER S WITH CIRCUMFLEX |
| ŝ | ^s | LATIN SMALL LETTER S WITH CIRCUMFLEX |
| Ş | ,S | LATIN CAPITAL LETTER S WITH CEDILLA |
| Ş | S, | LATIN CAPITAL LETTER S WITH CEDILLA |
| ş | ,s | LATIN SMALL LETTER S WITH CEDILLA |
| ş | s, | LATIN SMALL LETTER S WITH CEDILLA |
| Š | &lt;S | LATIN CAPITAL LETTER S WITH CARON |
| Š | S&lt; | LATIN CAPITAL LETTER S WITH CARON |
| š | &lt;s | LATIN SMALL LETTER S WITH CARON |
| š | s&lt; | LATIN SMALL LETTER S WITH CARON |
| Ţ | ,T | LATIN CAPITAL LETTER T WITH CEDILLA |
| Ţ | T, | LATIN CAPITAL LETTER T WITH CEDILLA |
| ţ | ,t | LATIN SMALL LETTER T WITH CEDILLA |
| ţ | t, | LATIN SMALL LETTER T WITH CEDILLA |
| Ť | &lt;T | LATIN CAPITAL LETTER T WITH CARON |
| Ť | T&lt; | LATIN CAPITAL LETTER T WITH CARON |
| ť | &lt;t | LATIN SMALL LETTER T WITH CARON |
| ť | t&lt; | LATIN SMALL LETTER T WITH CARON |
| Ŧ | /T | LATIN CAPITAL LETTER T WITH STROKE |
| Ŧ | T/ | LATIN CAPITAL LETTER T WITH STROKE |
| Ŧ | T- | LATIN CAPITAL LETTER T WITH STROKE |
| ŧ | /t | LATIN SMALL LETTER T WITH STROKE |
| ŧ | t/ | LATIN SMALL LETTER T WITH STROKE |
| ŧ | t- | LATIN SMALL LETTER T WITH STROKE |
| Ũ | ~U | LATIN CAPITAL LETTER U WITH TILDE |
| Ũ | U~ | LATIN CAPITAL LETTER U WITH TILDE |
| ũ | ~u | LATIN SMALL LETTER U WITH TILDE |
| ũ | u~ | LATIN SMALL LETTER U WITH TILDE |
| Ū | \_U | LATIN CAPITAL LETTER U WITH MACRON |
| Ū | U\_ | LATIN CAPITAL LETTER U WITH MACRON |
| Ū | -U | LATIN CAPITAL LETTER U WITH MACRON |
| Ū | U- | LATIN CAPITAL LETTER U WITH MACRON |
| ū | \_u | LATIN SMALL LETTER U WITH MACRON |
| ū | u\_ | LATIN SMALL LETTER U WITH MACRON |
| ū | -u | LATIN SMALL LETTER U WITH MACRON |
| ū | u- | LATIN SMALL LETTER U WITH MACRON |
| Ŭ | UU | LATIN CAPITAL LETTER U WITH BREVE |
| ŭ | Uu | LATIN SMALL LETTER U WITH BREVE |
| Ů | oU | LATIN CAPITAL LETTER U WITH RING ABOVE |
| ů | ou | LATIN SMALL LETTER U WITH RING ABOVE |
| Ű | =U | LATIN CAPITAL LETTER U WITH DOUBLE ACUTE |
| ű | =u | LATIN SMALL LETTER U WITH DOUBLE ACUTE |
| Ų | ;U | LATIN CAPITAL LETTER U WITH OGONEK |
| Ų | ,U | LATIN CAPITAL LETTER U WITH OGONEK |
| Ų | U, | LATIN CAPITAL LETTER U WITH OGONEK |
| ų | ;u | LATIN SMALL LETTER U WITH OGONEK |
| ų | ,u | LATIN SMALL LETTER U WITH OGONEK |
| ų | u, | LATIN SMALL LETTER U WITH OGONEK |
| Ŵ | ^W | LATIN CAPITAL LETTER W WITH CIRCUMFLEX |
| Ŵ | W^ | LATIN CAPITAL LETTER W WITH CIRCUMFLEX |
| ŵ | ^w | LATIN SMALL LETTER W WITH CIRCUMFLEX |
| ŵ | w^ | LATIN SMALL LETTER W WITH CIRCUMFLEX |
| Ŷ | ^Y | LATIN CAPITAL LETTER Y WITH CIRCUMFLEX |
| Ŷ | Y^ | LATIN CAPITAL LETTER Y WITH CIRCUMFLEX |
| ŷ | ^y | LATIN SMALL LETTER Y WITH CIRCUMFLEX |
| ŷ | y^ | LATIN SMALL LETTER Y WITH CIRCUMFLEX |
| Ÿ | "Y | LATIN CAPITAL LETTER Y WITH DIAERESIS |
| Ÿ | Y" | LATIN CAPITAL LETTER Y WITH DIAERESIS |
| Ź | 'Z | LATIN CAPITAL LETTER Z WITH ACUTE |
| Ź | Z' | LATIN CAPITAL LETTER Z WITH ACUTE |
| ź | 'z | LATIN SMALL LETTER Z WITH ACUTE |
| ź | z' | LATIN SMALL LETTER Z WITH ACUTE |
| Ž | &lt;Z | LATIN CAPITAL LETTER Z WITH CARON |
| Ž | Z&lt; | LATIN CAPITAL LETTER Z WITH CARON |
| ž | &lt;z | LATIN SMALL LETTER Z WITH CARON |
| ž | z&lt; | LATIN SMALL LETTER Z WITH CARON |
| ſ | fs | LATIN SMALL LETTER LONG S |
| ſ | fS | LATIN SMALL LETTER LONG S |
| ƀ | /b | LATIN SMALL LETTER B WITH STROKE |
| Ɨ | /I | LATIN CAPITAL LETTER I WITH STROKE |
| Ơ | +O | LATIN CAPITAL LETTER O WITH HORN |
| ơ | +o | LATIN SMALL LETTER O WITH HORN |
| Ư | +U | LATIN CAPITAL LETTER U WITH HORN |
| ư | +u | LATIN SMALL LETTER U WITH HORN |
| Ƶ | /Z | LATIN CAPITAL LETTER Z WITH STROKE |
| ƶ | /z | LATIN SMALL LETTER Z WITH STROKE |
| Ǥ | /G | LATIN CAPITAL LETTER G WITH STROKE |
| ǥ | /g | LATIN SMALL LETTER G WITH STROKE |
| Ǫ | ;O | LATIN CAPITAL LETTER O WITH OGONEK |
| ǫ | ;o | LATIN SMALL LETTER O WITH OGONEK |
| Ǵ | 'G | LATIN CAPITAL LETTER G WITH ACUTE |
| ǵ | 'g | LATIN SMALL LETTER G WITH ACUTE |
| Ǹ | &#96;N | LATIN CAPITAL LETTER N WITH GRAVE |
| ǹ | &#96;n | LATIN SMALL LETTER N WITH GRAVE |
| Ȳ | \_Y | LATIN CAPITAL LETTER Y WITH MACRON |
| ȳ | \_y | LATIN SMALL LETTER Y WITH MACRON |
| ə | ee | LATIN SMALL LETTER SCHWA |
| ɨ | /i | LATIN SMALL LETTER I WITH STROKE |
| Ḑ | ,D | LATIN CAPITAL LETTER D WITH CEDILLA |
| Ḑ | D, | LATIN CAPITAL LETTER D WITH CEDILLA |
| ḑ | ,d | LATIN SMALL LETTER D WITH CEDILLA |
| ḑ | d, | LATIN SMALL LETTER D WITH CEDILLA |
| Ḡ | \_G | LATIN CAPITAL LETTER G WITH MACRON |
| ḡ | \_g | LATIN SMALL LETTER G WITH MACRON |
| Ḧ | "H | LATIN CAPITAL LETTER H WITH DIAERESIS |
| ḧ | "h | LATIN SMALL LETTER H WITH DIAERESIS |
| Ḩ | ,H | LATIN CAPITAL LETTER H WITH CEDILLA |
| Ḩ | H, | LATIN CAPITAL LETTER H WITH CEDILLA |
| ḩ | ,h | LATIN SMALL LETTER H WITH CEDILLA |
| ḩ | h, | LATIN SMALL LETTER H WITH CEDILLA |
| Ḱ | 'K | LATIN CAPITAL LETTER K WITH ACUTE |
| ḱ | 'k | LATIN SMALL LETTER K WITH ACUTE |
| Ḿ | 'M | LATIN CAPITAL LETTER M WITH ACUTE |
| ḿ | 'm | LATIN SMALL LETTER M WITH ACUTE |
| Ṕ | 'P | LATIN CAPITAL LETTER P WITH ACUTE |
| ṕ | 'p | LATIN SMALL LETTER P WITH ACUTE |
| Ṽ | ~V | LATIN CAPITAL LETTER V WITH TILDE |
| ṽ | ~v | LATIN SMALL LETTER V WITH TILDE |
| Ẁ | &#96;W | LATIN CAPITAL LETTER W WITH GRAVE |
| ẁ | &#96;w | LATIN SMALL LETTER W WITH GRAVE |
| Ẃ | 'W | LATIN CAPITAL LETTER W WITH ACUTE |
| ẃ | 'w | LATIN SMALL LETTER W WITH ACUTE |
| Ẅ | "W | LATIN CAPITAL LETTER W WITH DIAERESIS |
| ẅ | "w | LATIN SMALL LETTER W WITH DIAERESIS |
| Ẍ | "X | LATIN CAPITAL LETTER X WITH DIAERESIS |
| ẍ | "x | LATIN SMALL LETTER X WITH DIAERESIS |
| Ẑ | ^Z | LATIN CAPITAL LETTER Z WITH CIRCUMFLEX |
| ẑ | ^z | LATIN SMALL LETTER Z WITH CIRCUMFLEX |
| ẗ | "t | LATIN SMALL LETTER T WITH DIAERESIS |
| ẘ | ow | LATIN SMALL LETTER W WITH RING ABOVE |
| ẙ | oy | LATIN SMALL LETTER Y WITH RING ABOVE |
| Ẽ | ~E | LATIN CAPITAL LETTER E WITH TILDE |
| ẽ | ~e | LATIN SMALL LETTER E WITH TILDE |
| Ỳ | &#96;Y | LATIN CAPITAL LETTER Y WITH GRAVE |
| ỳ | &#96;y | LATIN SMALL LETTER Y WITH GRAVE |
| Ỹ | ~Y | LATIN CAPITAL LETTER Y WITH TILDE |
| ỹ | ~y | LATIN SMALL LETTER Y WITH TILDE |
| &nbsp; | " ." | PUNCTUATION SPACE |
| – | --. | EN DASH |
| — | --- | EM DASH |
| ‘ | &lt;' | LEFT SINGLE QUOTATION MARK |
| ‘ | '&lt; | LEFT SINGLE QUOTATION MARK |
| ’ | &gt;' | RIGHT SINGLE QUOTATION MARK |
| ’ | '&gt; | RIGHT SINGLE QUOTATION MARK |
| ‚ | ,' | SINGLE LOW-9 QUOTATION MARK |
| ‚ | ', | SINGLE LOW-9 QUOTATION MARK |
| “ | &lt;" | LEFT DOUBLE QUOTATION MARK |
| “ | "&lt; | LEFT DOUBLE QUOTATION MARK |
| ” | &gt;" | RIGHT DOUBLE QUOTATION MARK |
| ” | "&gt; | RIGHT DOUBLE QUOTATION MARK |
| „ | ," | DOUBLE LOW-9 QUOTATION MARK |
| „ | ", | DOUBLE LOW-9 QUOTATION MARK |
| ‰ | %o | PER MILLE SIGN |
| › | .&gt; | SINGLE RIGHT-POINTING ANGLE QUOTATION MARK |
| ‹ | .&lt; | SINGLE LEFT-POINTING ANGLE QUOTATION MARK |
| ‽ | !? | INTERROBANG |
| ⁰ | ^0 | SUPERSCRIPT ZERO |
| ⁱ | ^\_i | SUPERSCRIPT LATIN SMALL LETTER I |
| ⁴ | ^4 | SUPERSCRIPT FOUR |
| ⁵ | ^5 | SUPERSCRIPT FIVE |
| ⁶ | ^6 | SUPERSCRIPT SIX |
| ⁷ | ^7 | SUPERSCRIPT SEVEN |
| ⁸ | ^8 | SUPERSCRIPT EIGHT |
| ⁹ | ^9 | SUPERSCRIPT NINE |
| ⁺ | ^+ | SUPERSCRIPT PLUS SIGN |
| ⁼ | ^= | SUPERSCRIPT EQUALS SIGN |
| ⁽ | ^( | SUPERSCRIPT LEFT PARENTHESIS |
| ⁾ | ^) | SUPERSCRIPT RIGHT PARENTHESIS |
| ⁿ | ^\_n | SUPERSCRIPT LATIN SMALL LETTER N |
| ₀ | \_0 | SUBSCRIPT ZERO |
| ₁ | \_1 | SUBSCRIPT ONE |
| ₂ | \_2 | SUBSCRIPT TWO |
| ₃ | \_3 | SUBSCRIPT THREE |
| ₄ | \_4 | SUBSCRIPT FOUR |
| ₅ | \_5 | SUBSCRIPT FIVE |
| ₆ | \_6 | SUBSCRIPT SIX |
| ₇ | \_7 | SUBSCRIPT SEVEN |
| ₈ | \_8 | SUBSCRIPT EIGHT |
| ₉ | \_9 | SUBSCRIPT NINE |
| ₊ | \_+ | SUBSCRIPT PLUS SIGN |
| ₌ | \_= | SUBSCRIPT EQUALS SIGN |
| ₍ | \_( | SUBSCRIPT LEFT PARENTHESIS |
| ₎ | \_) | SUBSCRIPT RIGHT PARENTHESIS |
| ₠ | CE | EURO-CURRENCY SIGN |
| ₡ | C/ | COLON SIGN |
| ₡ | /C | COLON SIGN |
| ₢ | Cr | CRUZEIRO SIGN |
| ₣ | Fr | FRENCH FRANC SIGN |
| ₤ | L= | LIRA SIGN |
| ₤ | =L | LIRA SIGN |
| ₥ | m/ | MILL SIGN |
| ₥ | /m | MILL SIGN |
| ₦ | N= | NAIRA SIGN |
| ₦ | =N | NAIRA SIGN |
| ₧ | Pt | PESETA SIGN |
| ₨ | Rs | RUPEE SIGN |
| ₩ | W= | WON SIGN |
| ₩ | =W | WON SIGN |
| € | C= | EuroSign # EURO SIGN |
| € | =C | EuroSign # EURO SIGN |
| € | c= | EuroSign # EURO SIGN |
| € | =c | EuroSign # EURO SIGN |
| € | E= | EuroSign # EURO SIGN |
| € | =E | EuroSign # EURO SIGN |
| ℠ | SM | SERVICE MARK |
| ™ | TM | TRADE MARK SIGN |
| ™ | tM | TRADE MARK SIGN |
| ™ | Tm | TRADE MARK SIGN |
| ™ | tm | TRADE MARK SIGN |
| ← | &lt;- | LEFTWARDS ARROW |
| → | -&gt; | RIGHTWARDS ARROW |
| ≤ | &lt;= | LESS-THAN OR EQUAL TO |
| ≥ | &gt;= | GREATER-THAN OR EQUAL TO |
| ⇐ | =&lt; | LEFTWARDS DOUBLE ARROW |
| ⇒ | =&gt; | RIGHWARDS DOUBLE ARROW |
| ≠ | /= | NOT EQUAL TO |
| ≠ | =/ | NOT EQUAL TO |
| ⸘ | ?! | INVERTED INTERROBANG |
| 〝 | &#92;&#92; | REVERSED DOUBLE PRIME QUOTATION MARK |
| 〞 | // | DOUBLE PRIME QUOTATION MARK |

### From X11 (libX11 en_US.UTF-8)

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| ~ | "- " | TILDE |
| ~ | " -" | TILDE |
| ´ | '' | ACUTE ACCENT |
| ^ | "&gt; " | CIRCUMFLEX ACCENT |
| ^ | " &gt;" | CIRCUMFLEX ACCENT |
| ° | \*0 | DEGREE SIGN |
| ° | 0\* | DEGREE SIGN |
| ¯ | -^ | MACRON |
| ¯ | "\_ " | MACRON |
| ¯ | " \_" | MACRON |
| ¯ | \_^ | MACRON |
| ˘ | "( " | BREVE |
| ˘ | " (" | BREVE |
| ˙ | ". " | DOT ABOVE |
| ¨ | "" " | DIAERESIS |
| ¨ | "" | DIAERESIS |
| ˇ | "&lt; " | CARON |
| ˇ | " &lt;" | CARON |
| ˛ | "; " | OGONEK |
| # | ++ | NUMBER SIGN |
| @ | AT | COMMERCIAL AT |
| [ | (( | LEFT SQUARE BRACKET |
| ] | )) | RIGHT SQUARE BRACKET |
| &#92; | /&lt; | REVERSE SOLIDUS |
| { | (- | LEFT CURLY BRACKET |
| { | -( | LEFT CURLY BRACKET |
| } | )- | RIGHT CURLY BRACKET |
| } | -) | RIGHT CURLY BRACKET |
| &#124; | /^ | VERTICAL LINE |
| &#124; | ^/ | VERTICAL LINE |
| © | CO | COPYRIGHT SIGN |
| ® | RO | REGISTERED SIGN |
| 🄯 | ()) | COPYLEFT SYMBOL |
| · | .^ | MIDDLE DOT |
| · | ^. | MIDDLE DOT |
| ± | -+ | PLUS-MINUS SIGN |
| † | &#124;- | DAGGER |
| ‡ | &#124;= | DOUBLE DAGGER |
| ẞ | SS | LATIN CAPITAL LETTER SHARP S |
| ĳ | ij | LATIN SMALL LIGATURE IJ |
| Ĳ | Ij | LATIN CAPITAL LIGATURE IJ |
| Ĳ | IJ | LATIN CAPITAL LIGATURE IJ |
| $ | S&#124; | DOLLAR SIGN |
| $ | &#124;S | DOLLAR SIGN |
| £ | l- | POUND SIGN |
| £ | -l | POUND SIGN |
| ¥ | y= | YEN SIGN |
| ¥ | =y | YEN SIGN |
| ฿ | B&#124; | THAI CURRENCY SYMBOL BAHT |
| ฿ | &#124;B | THAI CURRENCY SYMBOL BAHT |
| ₫ | d= | DONG SIGN |
| ₫ | =d | DONG SIGN |
| € | e= | EURO SIGN |
| € | =e | EURO SIGN |
| ₭ | K- | KIP SIGN |
| ₭ | -K | KIP SIGN |
| ₮ | T= | TUGRIK SIGN |
| ₮ | =T | TUGRIK SIGN |
| ₲ | G&#124; | GUARANI SIGN |
| ₲ | &#124;G | GUARANI SIGN |
| ₴ | H= | HRYVNIA SIGN |
| ₴ | =H | HRYVNIA SIGN |
| ₴ | h= | HRYVNIA SIGN |
| ₴ | =h | HRYVNIA SIGN |
| ₵ | C&#124; | CEDI SIGN |
| ₵ | &#124;C | CEDI SIGN |
| ₹ | R= | INDIAN RUPEE SIGN |
| ₹ | =R | INDIAN RUPEE SIGN |
| ₹ | r= | INDIAN RUPEE SIGN |
| ₹ | =r | INDIAN RUPEE SIGN |
| ₽ | P= | ROUBLE SIGN |
| ₽ | =P | ROUBLE SIGN |
| ₽ | p= | ROUBLE SIGN |
| ₽ | =p | ROUBLE SIGN |
| ♩ | #q | QUARTER NOTE |
| ♪ | #e | EIGHTH NOTE |
| ♫ | #E | BEAMED EIGHTH NOTES |
| ♬ | #S | BEAMED SIXTEENTH NOTES |
| ♭ | #b | MUSIC FLAT SIGN |
| ♮ | #f | MUSIC NATURAL SIGN |
| ♯ | ## | MUSIC SHARP SIGN |
| § | SO | SECTION SIGN |
| § | OS | SECTION SIGN |
| § | s! | SECTION SIGN |
| § | S! | SECTION SIGN |
| ¤ | OX | CURRENCY SIGN |
| ¤ | XO | CURRENCY SIGN |
| № | No | NUMERO SIGN |
| № | NO | NUMERO SIGN |
| ☭ | ?&#92; | HAMMER AND SICKLE |
| ☭ | &#92;? | HAMMER AND SICKLE |
| ☮ | OY | PEACE SYMBOL |
| Ⓐ | OA | CIRCLED LATIN CAPITAL LETTER A |
| ♥ | &lt;3 | BLACK HEART SUIT |
| ☺ | :) | WHITE SMILING FACE |
| ☹ | :( | WHITE FROWNING FACE |
| 🙌 | &#92;o/ | PERSON RAISING BOTH HANDS IN CELEBRATION |
| 💩 | poo | PILE OF POO |
| 🖕 | FU | REVERSED HAND WITH MIDDLE FINGER EXTENDED |
| 🖖 | LLAP | RAISED HAND WITH PART BETWEEN MIDDLE AND RING FINGERS |
| ¹ | 1^ | SUPERSCRIPT ONE |
| ² | 2^ | SUPERSCRIPT TWO |
| ³ | 3^ | SUPERSCRIPT THREE |
| µ | /u | MICRO SIGN |
| µ | u/ | MICRO SIGN |
| Â | A^ | LATIN CAPITAL LETTER A WITH CIRCUMFLEX |
| Ê | E^ | LATIN CAPITAL LETTER E WITH CIRCUMFLEX |
| Î | I^ | LATIN CAPITAL LETTER I WITH CIRCUMFLEX |
| J́ | 'J | LATIN CAPITAL LETTER J plus COMBINING ACUTE |
| J́ | J' | LATIN CAPITAL LETTER J plus COMBINING ACUTE |
| Ô | O^ | LATIN CAPITAL LETTER O WITH CIRCUMFLEX |
| Û | U^ | LATIN CAPITAL LETTER U WITH CIRCUMFLEX |
| â | a^ | LATIN SMALL LETTER A WITH CIRCUMFLEX |
| å | aa | LATIN SMALL LETTER A WITH RING ABOVE |
| ê | e^ | LATIN SMALL LETTER E WITH CIRCUMFLEX |
| î | i^ | LATIN SMALL LETTER I WITH CIRCUMFLEX |
| j́ | 'j | LATIN SMALL LETTER J plus COMBINING ACUTE |
| j́ | j' | LATIN SMALL LETTER J plus COMBINING ACUTE |
| ô | o^ | LATIN SMALL LETTER O WITH CIRCUMFLEX |
| ø | o/ | LATIN SMALL LETTER O WITH STROKE |
| û | u^ | LATIN SMALL LETTER U WITH CIRCUMFLEX |
| Ă | A( | LATIN CAPITAL LETTER A WITH BREVE |
| ă | a( | LATIN SMALL LETTER A WITH BREVE |
| Ą | A; | LATIN CAPITAL LETTER A WITH OGONEK |
| ą | a; | LATIN SMALL LETTER A WITH OGONEK |
| Ċ | .C | LATIN CAPITAL LETTER C WITH DOT ABOVE |
| Ċ | C. | LATIN CAPITAL LETTER C WITH DOT ABOVE |
| ċ | .c | LATIN SMALL LETTER C WITH DOT ABOVE |
| ċ | c. | LATIN SMALL LETTER C WITH DOT ABOVE |
| Ė | .E | LATIN CAPITAL LETTER E WITH DOT ABOVE |
| Ė | E. | LATIN CAPITAL LETTER E WITH DOT ABOVE |
| ė | .e | LATIN SMALL LETTER E WITH DOT ABOVE |
| ė | e. | LATIN SMALL LETTER E WITH DOT ABOVE |
| Ę | E; | LATIN CAPITAL LETTER E WITH OGONEK |
| ę | e; | LATIN SMALL LETTER E WITH OGONEK |
| Ğ | G( | LATIN CAPITAL LETTER G WITH BREVE |
| ğ | g( | LATIN SMALL LETTER G WITH BREVE |
| Ġ | .G | LATIN CAPITAL LETTER G WITH DOT ABOVE |
| Ġ | G. | LATIN CAPITAL LETTER G WITH DOT ABOVE |
| ġ | .g | LATIN SMALL LETTER G WITH DOT ABOVE |
| ġ | g. | LATIN SMALL LETTER G WITH DOT ABOVE |
| Į | I; | LATIN CAPITAL LETTER I WITH OGONEK |
| į | i; | LATIN SMALL LETTER I WITH OGONEK |
| İ | .I | LATIN CAPITAL LETTER I WITH DOT ABOVE |
| İ | I. | LATIN CAPITAL LETTER I WITH DOT ABOVE |
| Ŗ | R, | LATIN CAPITAL LETTER R WITH CEDILLA |
| ŗ | r, | LATIN SMALL LETTER R WITH CEDILLA |
| Ų | U; | LATIN CAPITAL LETTER U WITH OGONEK |
| ų | u; | LATIN SMALL LETTER U WITH OGONEK |
| Ż | .Z | LATIN CAPITAL LETTER Z WITH DOT ABOVE |
| Ż | Z. | LATIN CAPITAL LETTER Z WITH DOT ABOVE |
| ż | .z | LATIN SMALL LETTER Z WITH DOT ABOVE |
| ż | z. | LATIN SMALL LETTER Z WITH DOT ABOVE |
| Ə | EE | LATIN CAPITAL LETTER SCHWA |
| Ʒ | ZH | LATIN CAPITAL LETTER EZH |
| Ǖ | \_"U | LATIN CAPITAL LETTER U WITH DIAERESIS AND MACRON |
| ǖ | \_"u | LATIN SMALL LETTER U WITH DIAERESIS AND MACRON |
| Ǘ | '"U | LATIN CAPITAL LETTER U WITH DIAERESIS AND ACUTE |
| ǘ | '"u | LATIN SMALL LETTER U WITH DIAERESIS AND ACUTE |
| Ǚ | c"U | LATIN CAPITAL LETTER U WITH DIAERESIS AND CARON |
| ǚ | c"u | LATIN SMALL LETTER U WITH DIAERESIS AND CARON |
| Ǜ | &#96;"U | LATIN CAPITAL LETTER U WITH DIAERESIS AND GRAVE |
| ǜ | &#96;"u | LATIN SMALL LETTER U WITH DIAERESIS AND GRAVE |
| Ǟ | \_"A | LATIN CAPITAL LETTER A WITH DIAERESIS AND MACRON |
| ǟ | \_"a | LATIN SMALL LETTER A WITH DIAERESIS AND MACRON |
| Ǡ | \_.A | LATIN CAPITAL LETTER A WITH DOT ABOVE AND MACRON |
| ǡ | \_.a | LATIN SMALL LETTER A WITH DOT ABOVE AND MACRON |
| Ǫ | O; | LATIN CAPITAL LETTER O WITH OGONEK |
| Ǫ | ,O | LATIN CAPITAL LETTER O WITH OGONEK |
| Ǫ | O, | LATIN CAPITAL LETTER O WITH OGONEK |
| ǫ | o; | LATIN SMALL LETTER O WITH OGONEK |
| ǫ | ,o | LATIN SMALL LETTER O WITH OGONEK |
| ǫ | o, | LATIN SMALL LETTER O WITH OGONEK |
| Ǭ | \_;O | LATIN CAPITAL LETTER O WITH OGONEK AND MACRON |
| ǭ | \_;o | LATIN SMALL LETTER O WITH OGONEK AND MACRON |
| Ǯ | "c ZH" | LATIN CAPITAL LETTER EZH WITH CARON |
| Ǯ | "v ZH" | LATIN CAPITAL LETTER EZH WITH CARON |
| ǯ | "c zh" | LATIN SMALL LETTER EZH WITH CARON |
| ǯ | "v zh" | LATIN SMALL LETTER EZH WITH CARON |
| Ǻ | \*'A | LATIN CAPITAL LETTER A WITH RING ABOVE AND ACUTE |
| ǻ | \*'a | LATIN SMALL LETTER A WITH RING ABOVE AND ACUTE |
| Ǿ | '/O | LATIN CAPITAL LETTER O WITH STROKE AND ACUTE |
| ǿ | '/o | LATIN SMALL LETTER O WITH STROKE AND ACUTE |
| Ș | ;S | LATIN CAPITAL LETTER S WITH COMMA BELOW |
| Ș | S; | LATIN CAPITAL LETTER S WITH COMMA BELOW |
| ș | ;s | LATIN SMALL LETTER S WITH COMMA BELOW |
| ș | s; | LATIN SMALL LETTER S WITH COMMA BELOW |
| Ț | ;T | LATIN CAPITAL LETTER T WITH COMMA BELOW |
| Ț | T; | LATIN CAPITAL LETTER T WITH COMMA BELOW |
| ț | ;t | LATIN SMALL LETTER T WITH COMMA BELOW |
| ț | t; | LATIN SMALL LETTER T WITH COMMA BELOW |
| Ȧ | .A | LATIN CAPITAL LETTER A WITH DOT ABOVE |
| ȧ | .a | LATIN SMALL LETTER A WITH DOT ABOVE |
| Ȫ | \_"O | LATIN CAPITAL LETTER O WITH DIAERESIS AND MACRON |
| ȫ | \_"o | LATIN SMALL LETTER O WITH DIAERESIS AND MACRON |
| Ȭ | \_~O | LATIN CAPITAL LETTER O WITH TILDE AND MACRON |
| ȭ | \_~o | LATIN SMALL LETTER O WITH TILDE AND MACRON |
| Ȯ | .O | LATIN CAPITAL LETTER O WITH DOT ABOVE |
| ȯ | .o | LATIN SMALL LETTER O WITH DOT ABOVE |
| Ȱ | \_.O | LATIN CAPITAL LETTER O WITH DOT ABOVE AND MACRON |
| ȱ | \_.o | LATIN SMALL LETTER O WITH DOT ABOVE AND MACRON |
| Ƀ | /B | LATIN CAPITAL LETTER B WITH STROKE |
| Ė̄ | -.E | LATIN CAPITAL LETTER E WITH DOT ABOVE plus combining macron |
| Ė̄ | \_.E | LATIN CAPITAL LETTER E WITH DOT ABOVE plus combining macron |
| ė̄ | -.e | LATIN SMALL LETTER E WITH DOT ABOVE plus combining macron |
| ė̄ | \_.e | LATIN SMALL LETTER E WITH DOT ABOVE plus combining macron |
| ʒ | zh | LATIN SMALL LETTER EZH |
| ʰ | ^\_h | MODIFIER LETTER SMALL H |
| ʲ | ^\_j | MODIFIER LETTER SMALL J |
| ʳ | ^\_r | MODIFIER LETTER SMALL R |
| ʷ | ^\_w | MODIFIER LETTER SMALL W |
| ʸ | ^\_y | MODIFIER LETTER SMALL Y |
| ˡ | ^\_l | MODIFIER LETTER SMALL L |
| ˢ | ^\_s | MODIFIER LETTER SMALL S |
| ˣ | ^\_x | MODIFIER LETTER SMALL X |
| ΅ | "'" " | GREEK DIALYTIKA TONOS |
| Ḃ | .B | LATIN CAPITAL LETTER B WITH DOT ABOVE |
| Ḃ | B. | LATIN CAPITAL LETTER B WITH DOT ABOVE |
| ḃ | .b | LATIN SMALL LETTER B WITH DOT ABOVE |
| ḃ | b. | LATIN SMALL LETTER B WITH DOT ABOVE |
| Ḅ | !B | LATIN CAPITAL LETTER B WITH DOT BELOW |
| ḅ | !b | LATIN SMALL LETTER B WITH DOT BELOW |
| Ḋ | .D | LATIN CAPITAL LETTER D WITH DOT ABOVE |
| Ḋ | D. | LATIN CAPITAL LETTER D WITH DOT ABOVE |
| ḋ | .d | LATIN SMALL LETTER D WITH DOT ABOVE |
| ḋ | d. | LATIN SMALL LETTER D WITH DOT ABOVE |
| Ḍ | !D | LATIN CAPITAL LETTER D WITH DOT BELOW |
| ḍ | !d | LATIN SMALL LETTER D WITH DOT BELOW |
| Ḕ | &#96;\_E | LATIN CAPITAL LETTER E WITH MACRON AND GRAVE |
| ḕ | &#96;\_e | LATIN SMALL LETTER E WITH MACRON AND GRAVE |
| Ḗ | '\_E | LATIN CAPITAL LETTER E WITH MACRON AND ACUTE |
| ḗ | '\_e | LATIN SMALL LETTER E WITH MACRON AND ACUTE |
| Ḝ | "U ,E" | LATIN CAPITAL LETTER E WITH CEDILLA AND BREVE |
| Ḝ | b,E | LATIN CAPITAL LETTER E WITH CEDILLA AND BREVE |
| ḝ | "U ,e" | LATIN SMALL LETTER E WITH CEDILLA AND BREVE |
| ḝ | b,e | LATIN SMALL LETTER E WITH CEDILLA AND BREVE |
| Ḟ | .F | LATIN CAPITAL LETTER F WITH DOT ABOVE |
| Ḟ | F. | LATIN CAPITAL LETTER F WITH DOT ABOVE |
| ḟ | .f | LATIN SMALL LETTER F WITH DOT ABOVE |
| ḟ | f. | LATIN SMALL LETTER F WITH DOT ABOVE |
| Ḣ | .H | LATIN CAPITAL LETTER H WITH DOT ABOVE |
| ḣ | .h | LATIN SMALL LETTER H WITH DOT ABOVE |
| Ḥ | !H | LATIN CAPITAL LETTER H WITH DOT BELOW |
| ḥ | !h | LATIN SMALL LETTER H WITH DOT BELOW |
| Ḯ | '"I | LATIN CAPITAL LETTER I WITH DIAERESIS AND ACUTE |
| ḯ | '"i | LATIN SMALL LETTER I WITH DIAERESIS AND ACUTE |
| Ḳ | !K | LATIN CAPITAL LETTER K WITH DOT BELOW |
| ḳ | !k | LATIN SMALL LETTER K WITH DOT BELOW |
| Ḷ | !L | LATIN CAPITAL LETTER L WITH DOT BELOW |
| ḷ | !l | LATIN SMALL LETTER L WITH DOT BELOW |
| Ḹ | \_!L | LATIN CAPITAL LETTER L WITH DOT BELOW AND MACRON |
| ḹ | \_!l | LATIN SMALL LETTER L WITH DOT BELOW AND MACRON |
| Ṁ | .M | LATIN CAPITAL LETTER M WITH DOT ABOVE |
| Ṁ | M. | LATIN CAPITAL LETTER M WITH DOT ABOVE |
| ṁ | .m | LATIN SMALL LETTER M WITH DOT ABOVE |
| ṁ | m. | LATIN SMALL LETTER M WITH DOT ABOVE |
| Ṃ | !M | LATIN CAPITAL LETTER M WITH DOT BELOW |
| ṃ | !m | LATIN SMALL LETTER M WITH DOT BELOW |
| Ṅ | .N | LATIN CAPITAL LETTER N WITH DOT ABOVE |
| ṅ | .n | LATIN SMALL LETTER N WITH DOT ABOVE |
| Ṇ | !N | LATIN CAPITAL LETTER N WITH DOT BELOW |
| ṇ | !n | LATIN SMALL LETTER N WITH DOT BELOW |
| Ṍ | '~O | LATIN CAPITAL LETTER O WITH TILDE AND ACUTE |
| ṍ | '~o | LATIN SMALL LETTER O WITH TILDE AND ACUTE |
| Ṏ | "~O | LATIN CAPITAL LETTER O WITH TILDE AND DIAERESIS |
| ṏ | "~o | LATIN SMALL LETTER O WITH TILDE AND DIAERESIS |
| Ṑ | &#96;\_O | LATIN CAPITAL LETTER O WITH MACRON AND GRAVE |
| ṑ | &#96;\_o | LATIN SMALL LETTER O WITH MACRON AND GRAVE |
| Ṓ | '\_O | LATIN CAPITAL LETTER O WITH MACRON AND ACUTE |
| ṓ | '\_o | LATIN SMALL LETTER O WITH MACRON AND ACUTE |
| Ṗ | .P | LATIN CAPITAL LETTER P WITH DOT ABOVE |
| Ṗ | P. | LATIN CAPITAL LETTER P WITH DOT ABOVE |
| ṗ | .p | LATIN SMALL LETTER P WITH DOT ABOVE |
| ṗ | p. | LATIN SMALL LETTER P WITH DOT ABOVE |
| Ṙ | .R | LATIN CAPITAL LETTER R WITH DOT ABOVE |
| ṙ | .r | LATIN SMALL LETTER R WITH DOT ABOVE |
| Ṛ | !R | LATIN CAPITAL LETTER R WITH DOT BELOW |
| ṛ | !r | LATIN SMALL LETTER R WITH DOT BELOW |
| Ṝ | \_!R | LATIN CAPITAL LETTER R WITH DOT BELOW AND MACRON |
| ṝ | \_!r | LATIN SMALL LETTER R WITH DOT BELOW AND MACRON |
| Ṡ | .S | LATIN CAPITAL LETTER S WITH DOT ABOVE |
| Ṡ | S. | LATIN CAPITAL LETTER S WITH DOT ABOVE |
| ṡ | .s | LATIN SMALL LETTER S WITH DOT ABOVE |
| ṡ | s. | LATIN SMALL LETTER S WITH DOT ABOVE |
| Ṣ | !S | LATIN CAPITAL LETTER S WITH DOT BELOW |
| ṣ | !s | LATIN SMALL LETTER S WITH DOT BELOW |
| Ṥ | .'S | LATIN CAPITAL LETTER S WITH ACUTE AND DOT ABOVE |
| ṥ | .'s | LATIN SMALL LETTER S WITH ACUTE AND DOT ABOVE |
| Ṩ | .!S | LATIN CAPITAL LETTER S WITH DOT BELOW AND DOT ABOVE |
| ṩ | .!s | LATIN SMALL LETTER S WITH DOT BELOW AND DOT ABOVE |
| Ṫ | .T | LATIN CAPITAL LETTER T WITH DOT ABOVE |
| Ṫ | T. | LATIN CAPITAL LETTER T WITH DOT ABOVE |
| ṫ | .t | LATIN SMALL LETTER T WITH DOT ABOVE |
| ṫ | t. | LATIN SMALL LETTER T WITH DOT ABOVE |
| Ṭ | !T | LATIN CAPITAL LETTER T WITH DOT BELOW |
| ṭ | !t | LATIN SMALL LETTER T WITH DOT BELOW |
| Ṹ | '~U | LATIN CAPITAL LETTER U WITH TILDE AND ACUTE |
| ṹ | '~u | LATIN SMALL LETTER U WITH TILDE AND ACUTE |
| Ṻ | "\_U | LATIN CAPITAL LETTER U WITH MACRON AND DIAERESIS |
| ṻ | "\_u | LATIN SMALL LETTER U WITH MACRON AND DIAERESIS |
| Ṿ | !V | LATIN CAPITAL LETTER V WITH DOT BELOW |
| ṿ | !v | LATIN SMALL LETTER V WITH DOT BELOW |
| Ẇ | .W | LATIN CAPITAL LETTER W WITH DOT ABOVE |
| ẇ | .w | LATIN SMALL LETTER W WITH DOT ABOVE |
| Ẉ | !W | LATIN CAPITAL LETTER W WITH DOT BELOW |
| ẉ | !w | LATIN SMALL LETTER W WITH DOT BELOW |
| Ẋ | .X | LATIN CAPITAL LETTER X WITH DOT ABOVE |
| ẋ | .x | LATIN SMALL LETTER X WITH DOT ABOVE |
| Ẏ | .Y | LATIN CAPITAL LETTER Y WITH DOT ABOVE |
| ẏ | .y | LATIN SMALL LETTER Y WITH DOT ABOVE |
| Ẓ | !Z | LATIN CAPITAL LETTER Z WITH DOT BELOW |
| ẓ | !z | LATIN SMALL LETTER Z WITH DOT BELOW |
| Ạ | !A | LATIN CAPITAL LETTER A WITH DOT BELOW |
| ạ | !a | LATIN SMALL LETTER A WITH DOT BELOW |
| Ả | ?A | LATIN CAPITAL LETTER A WITH HOOK ABOVE |
| ả | ?a | LATIN SMALL LETTER A WITH HOOK ABOVE |
| Ấ | '^A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX AND ACUTE |
| ấ | '^a | LATIN SMALL LETTER A WITH CIRCUMFLEX AND ACUTE |
| Ầ | &#96;^A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX AND GRAVE |
| ầ | &#96;^a | LATIN SMALL LETTER A WITH CIRCUMFLEX AND GRAVE |
| Ẩ | ?^A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX AND HOOK ABOVE |
| ẩ | ?^a | LATIN SMALL LETTER A WITH CIRCUMFLEX AND HOOK ABOVE |
| Ẫ | ~^A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX AND TILDE |
| ẫ | ~^a | LATIN SMALL LETTER A WITH CIRCUMFLEX AND TILDE |
| Ậ | ^!A | LATIN CAPITAL LETTER A WITH CIRCUMFLEX AND DOT BELOW |
| ậ | ^!a | LATIN SMALL LETTER A WITH CIRCUMFLEX AND DOT BELOW |
| Ắ | 'bA | LATIN CAPITAL LETTER A WITH BREVE AND ACUTE |
| ắ | 'ba | LATIN SMALL LETTER A WITH BREVE AND ACUTE |
| Ằ | &#96;bA | LATIN CAPITAL LETTER A WITH BREVE AND GRAVE |
| ằ | &#96;ba | LATIN SMALL LETTER A WITH BREVE AND GRAVE |
| Ẳ | ?bA | LATIN CAPITAL LETTER A WITH BREVE AND HOOK ABOVE |
| ẳ | ?ba | LATIN SMALL LETTER A WITH BREVE AND HOOK ABOVE |
| Ẵ | ~bA | LATIN CAPITAL LETTER A WITH BREVE AND TILDE |
| ẵ | ~ba | LATIN SMALL LETTER A WITH BREVE AND TILDE |
| Ặ | U!A | LATIN CAPITAL LETTER A WITH BREVE AND DOT BELOW |
| Ặ | b!A | LATIN CAPITAL LETTER A WITH BREVE AND DOT BELOW |
| ặ | U!a | LATIN SMALL LETTER A WITH BREVE AND DOT BELOW |
| ặ | b!a | LATIN SMALL LETTER A WITH BREVE AND DOT BELOW |
| Ẹ | !E | LATIN CAPITAL LETTER E WITH DOT BELOW |
| ẹ | !e | LATIN SMALL LETTER E WITH DOT BELOW |
| Ẻ | ?E | LATIN CAPITAL LETTER E WITH HOOK ABOVE |
| ẻ | ?e | LATIN SMALL LETTER E WITH HOOK ABOVE |
| Ế | '^E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX AND ACUTE |
| ế | '^e | LATIN SMALL LETTER E WITH CIRCUMFLEX AND ACUTE |
| Ề | &#96;^E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX AND GRAVE |
| ề | &#96;^e | LATIN SMALL LETTER E WITH CIRCUMFLEX AND GRAVE |
| Ể | ?^E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX AND HOOK ABOVE |
| ể | ?^e | LATIN SMALL LETTER E WITH CIRCUMFLEX AND HOOK ABOVE |
| Ễ | ~^E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX AND TILDE |
| ễ | ~^e | LATIN SMALL LETTER E WITH CIRCUMFLEX AND TILDE |
| Ệ | ^!E | LATIN CAPITAL LETTER E WITH CIRCUMFLEX AND DOT BELOW |
| ệ | ^!e | LATIN SMALL LETTER E WITH CIRCUMFLEX AND DOT BELOW |
| Ỉ | ?I | LATIN CAPITAL LETTER I WITH HOOK ABOVE |
| ỉ | ?i | LATIN SMALL LETTER I WITH HOOK ABOVE |
| Ị | !I | LATIN CAPITAL LETTER I WITH DOT BELOW |
| ị | !i | LATIN SMALL LETTER I WITH DOT BELOW |
| Ọ | !O | LATIN CAPITAL LETTER O WITH DOT BELOW |
| ọ | !o | LATIN SMALL LETTER O WITH DOT BELOW |
| Ỏ | ?O | LATIN CAPITAL LETTER O WITH HOOK ABOVE |
| ỏ | ?o | LATIN SMALL LETTER O WITH HOOK ABOVE |
| Ố | '^O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX AND ACUTE |
| ố | '^o | LATIN SMALL LETTER O WITH CIRCUMFLEX AND ACUTE |
| Ồ | &#96;^O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX AND GRAVE |
| ồ | &#96;^o | LATIN SMALL LETTER O WITH CIRCUMFLEX AND GRAVE |
| Ổ | ?^O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX AND HOOK ABOVE |
| ổ | ?^o | LATIN SMALL LETTER O WITH CIRCUMFLEX AND HOOK ABOVE |
| Ỗ | ~^O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX AND TILDE |
| ỗ | ~^o | LATIN SMALL LETTER O WITH CIRCUMFLEX AND TILDE |
| Ộ | ^!O | LATIN CAPITAL LETTER O WITH CIRCUMFLEX AND DOT BELOW |
| ộ | ^!o | LATIN SMALL LETTER O WITH CIRCUMFLEX AND DOT BELOW |
| Ớ | '+O | LATIN CAPITAL LETTER O WITH HORN AND ACUTE |
| ớ | '+o | LATIN SMALL LETTER O WITH HORN AND ACUTE |
| Ờ | &#96;+O | LATIN CAPITAL LETTER O WITH HORN AND GRAVE |
| ờ | &#96;+o | LATIN SMALL LETTER O WITH HORN AND GRAVE |
| Ở | ?+O | LATIN CAPITAL LETTER O WITH HORN AND HOOK ABOVE |
| ở | ?+o | LATIN SMALL LETTER O WITH HORN AND HOOK ABOVE |
| Ỡ | ~+O | LATIN CAPITAL LETTER O WITH HORN AND TILDE |
| ỡ | ~+o | LATIN SMALL LETTER O WITH HORN AND TILDE |
| Ợ | !+O | LATIN CAPITAL LETTER O WITH HORN AND DOT BELOW |
| ợ | !+o | LATIN SMALL LETTER O WITH HORN AND DOT BELOW |
| Ụ | !U | LATIN CAPITAL LETTER U WITH DOT BELOW |
| ụ | !u | LATIN SMALL LETTER U WITH DOT BELOW |
| Ủ | ?U | LATIN CAPITAL LETTER U WITH HOOK ABOVE |
| ủ | ?u | LATIN SMALL LETTER U WITH HOOK ABOVE |
| Ứ | '+U | LATIN CAPITAL LETTER U WITH HORN AND ACUTE |
| ứ | '+u | LATIN SMALL LETTER U WITH HORN AND ACUTE |
| Ừ | &#96;+U | LATIN CAPITAL LETTER U WITH HORN AND GRAVE |
| ừ | &#96;+u | LATIN SMALL LETTER U WITH HORN AND GRAVE |
| Ử | ?+U | LATIN CAPITAL LETTER U WITH HORN AND HOOK ABOVE |
| ử | ?+u | LATIN SMALL LETTER U WITH HORN AND HOOK ABOVE |
| Ữ | ~+U | LATIN CAPITAL LETTER U WITH HORN AND TILDE |
| ữ | ~+u | LATIN SMALL LETTER U WITH HORN AND TILDE |
| Ự | !+U | LATIN CAPITAL LETTER U WITH HORN AND DOT BELOW |
| ự | !+u | LATIN SMALL LETTER U WITH HORN AND DOT BELOW |
| Ỵ | !Y | LATIN CAPITAL LETTER Y WITH DOT BELOW |
| ỵ | !y | LATIN SMALL LETTER Y WITH DOT BELOW |
| Ỷ | ?Y | LATIN CAPITAL LETTER Y WITH HOOK ABOVE |
| ỷ | ?y | LATIN SMALL LETTER Y WITH HOOK ABOVE |
| ⁻ | ^- | SUPERSCRIPT MINUS |
| ₋ | \_- | SUBSCRIPT MINUS |
| ℂ | CC | DOUBLE-STRUCK CAPITAL C |
| ℕ | NN | DOUBLE-STRUCK CAPITAL N |
| ℚ | QQ | DOUBLE-STRUCK CAPITAL Q |
| ℝ | RR | DOUBLE-STRUCK CAPITAL R |
| ℤ | ZZ | DOUBLE-STRUCK CAPITAL Z |
| ⅐ | 17 | VULGAR FRACTION ONE SEVENTH |
| ⅑ | 19 | VULGAR FRACTION ONE NINTH |
| ⅒ | 110 | VULGAR FRACTION ONE TENTH |
| ⅓ | 13 | VULGAR FRACTION ONE THIRD |
| ⅔ | 23 | VULGAR FRACTION TWO THIRDS |
| ⅕ | 15 | VULGAR FRACTION ONE FIFTH |
| ⅖ | 25 | VULGAR FRACTION TWO FIFTHS |
| ⅗ | 35 | VULGAR FRACTION THREE FIFTHS |
| ⅘ | 45 | VULGAR FRACTION FOUR FIFTHS |
| ⅙ | 16 | VULGAR FRACTION ONE SIXTH |
| ⅚ | 56 | VULGAR FRACTION FIVE SIXTHS |
| ⅛ | 18 | VULGAR FRACTION ONE EIGHTH |
| ⅜ | 38 | VULGAR FRACTION THREE EIGHTHS |
| ⅝ | 58 | VULGAR FRACTION FIVE EIGHTHS |
| ⅞ | 78 | VULGAR FRACTION SEVEN EIGHTHS |
| ↉ | 03 | VULGAR FRACTION ZERO THIRDS |
| ↑ | &#124;^ | UPWARDS ARROW |
| ↑ | ^&#124; | UPWARDS ARROW |
| ↓ | &#124;v | DOWNWARDS ARROW |
| ↓ | v&#124; | DOWNWARDS ARROW |
| ⇑ | =^ | UPWARDS DOUBLE ARROW |
| ⇓ | =v | DOWNWARDS DOUBLE ARROW |
| ∅ | {} | EMPTY SET |
| − | -\_ | MINUS SIGN |
| ≮ | &lt;/ | NOT LESS-THAN |
| ≯ | &gt;/ | NOT GREATER-THAN |
| ① | (1) | CIRCLED DIGIT ONE |
| ② | (2) | CIRCLED DIGIT TWO |
| ③ | (3) | CIRCLED DIGIT THREE |
| ④ | (4) | CIRCLED DIGIT FOUR |
| ⑤ | (5) | CIRCLED DIGIT FIVE |
| ⑥ | (6) | CIRCLED DIGIT SIX |
| ⑦ | (7) | CIRCLED DIGIT SEVEN |
| ⑧ | (8) | CIRCLED DIGIT EIGHT |
| ⑨ | (9) | CIRCLED DIGIT NINE |
| ⑩ | (10) | CIRCLED NUMBER TEN |
| ⑪ | (11) | CIRCLED NUMBER ELEVEN |
| ⑫ | (12) | CIRCLED NUMBER TWELVE |
| ⑬ | (13) | CIRCLED NUMBER THIRTEEN |
| ⑭ | (14) | CIRCLED NUMBER FOURTEEN |
| ⑮ | (15) | CIRCLED NUMBER FIFTEEN |
| ⑯ | (16) | CIRCLED NUMBER SIXTEEN |
| ⑰ | (17) | CIRCLED NUMBER SEVENTEEN |
| ⑱ | (18) | CIRCLED NUMBER EIGHTEEN |
| ⑲ | (19) | CIRCLED NUMBER NINETEEN |
| ⑳ | (20) | CIRCLED NUMBER TWENTY |
| Ⓐ | (A) | CIRCLED LATIN CAPITAL LETTER A |
| Ⓑ | (B) | CIRCLED LATIN CAPITAL LETTER B |
| Ⓒ | (C) | CIRCLED LATIN CAPITAL LETTER C |
| Ⓓ | (D) | CIRCLED LATIN CAPITAL LETTER D |
| Ⓔ | (E) | CIRCLED LATIN CAPITAL LETTER E |
| Ⓕ | (F) | CIRCLED LATIN CAPITAL LETTER F |
| Ⓖ | (G) | CIRCLED LATIN CAPITAL LETTER G |
| Ⓗ | (H) | CIRCLED LATIN CAPITAL LETTER H |
| Ⓘ | (I) | CIRCLED LATIN CAPITAL LETTER I |
| Ⓙ | (J) | CIRCLED LATIN CAPITAL LETTER J |
| Ⓚ | (K) | CIRCLED LATIN CAPITAL LETTER K |
| Ⓛ | (L) | CIRCLED LATIN CAPITAL LETTER L |
| Ⓜ | (M) | CIRCLED LATIN CAPITAL LETTER M |
| Ⓝ | (N) | CIRCLED LATIN CAPITAL LETTER N |
| Ⓞ | (O) | CIRCLED LATIN CAPITAL LETTER O |
| Ⓟ | (P) | CIRCLED LATIN CAPITAL LETTER P |
| Ⓠ | (Q) | CIRCLED LATIN CAPITAL LETTER Q |
| Ⓡ | (R) | CIRCLED LATIN CAPITAL LETTER R |
| Ⓢ | (S) | CIRCLED LATIN CAPITAL LETTER S |
| Ⓣ | (T) | CIRCLED LATIN CAPITAL LETTER T |
| Ⓤ | (U) | CIRCLED LATIN CAPITAL LETTER U |
| Ⓥ | (V) | CIRCLED LATIN CAPITAL LETTER V |
| Ⓦ | (W) | CIRCLED LATIN CAPITAL LETTER W |
| Ⓧ | (X) | CIRCLED LATIN CAPITAL LETTER X |
| Ⓨ | (Y) | CIRCLED LATIN CAPITAL LETTER Y |
| Ⓩ | (Z) | CIRCLED LATIN CAPITAL LETTER Z |
| ⓐ | (a) | CIRCLED LATIN SMALL LETTER A |
| ⓑ | (b) | CIRCLED LATIN SMALL LETTER B |
| ⓒ | (c) | CIRCLED LATIN SMALL LETTER C |
| ⓓ | (d) | CIRCLED LATIN SMALL LETTER D |
| ⓔ | (e) | CIRCLED LATIN SMALL LETTER E |
| ⓕ | (f) | CIRCLED LATIN SMALL LETTER F |
| ⓖ | (g) | CIRCLED LATIN SMALL LETTER G |
| ⓗ | (h) | CIRCLED LATIN SMALL LETTER H |
| ⓘ | (i) | CIRCLED LATIN SMALL LETTER I |
| ⓙ | (j) | CIRCLED LATIN SMALL LETTER J |
| ⓚ | (k) | CIRCLED LATIN SMALL LETTER K |
| ⓛ | (l) | CIRCLED LATIN SMALL LETTER L |
| ⓜ | (m) | CIRCLED LATIN SMALL LETTER M |
| ⓝ | (n) | CIRCLED LATIN SMALL LETTER N |
| ⓞ | (o) | CIRCLED LATIN SMALL LETTER O |
| ⓟ | (p) | CIRCLED LATIN SMALL LETTER P |
| ⓠ | (q) | CIRCLED LATIN SMALL LETTER Q |
| ⓡ | (r) | CIRCLED LATIN SMALL LETTER R |
| ⓢ | (s) | CIRCLED LATIN SMALL LETTER S |
| ⓣ | (t) | CIRCLED LATIN SMALL LETTER T |
| ⓤ | (u) | CIRCLED LATIN SMALL LETTER U |
| ⓥ | (v) | CIRCLED LATIN SMALL LETTER V |
| ⓦ | (w) | CIRCLED LATIN SMALL LETTER W |
| ⓧ | (x) | CIRCLED LATIN SMALL LETTER X |
| ⓨ | (y) | CIRCLED LATIN SMALL LETTER Y |
| ⓩ | (z) | CIRCLED LATIN SMALL LETTER Z |
| ⓪ | (0) | CIRCLED DIGIT ZERO |
| ㉑ | (21) | CIRCLED NUMBER TWENTY ONE |
| ㉒ | (22) | CIRCLED NUMBER TWENTY TWO |
| ㉓ | (23) | CIRCLED NUMBER TWENTY THREE |
| ㉔ | (24) | CIRCLED NUMBER TWENTY FOUR |
| ㉕ | (25) | CIRCLED NUMBER TWENTY FIVE |
| ㉖ | (26) | CIRCLED NUMBER TWENTY SIX |
| ㉗ | (27) | CIRCLED NUMBER TWENTY SEVEN |
| ㉘ | (28) | CIRCLED NUMBER TWENTY EIGHT |
| ㉙ | (29) | CIRCLED NUMBER TWENTY NINE |
| ㉚ | (30) | CIRCLED NUMBER THIRTY |
| ㉛ | (31) | CIRCLED NUMBER THIRTY ONE |
| ㉜ | (32) | CIRCLED NUMBER THIRTY TWO |
| ㉝ | (33) | CIRCLED NUMBER THIRTY THREE |
| ㉞ | (34) | CIRCLED NUMBER THIRTY FOUR |
| ㉟ | (35) | CIRCLED NUMBER THIRTY FIVE |
| ㊱ | (36) | CIRCLED NUMBER THIRTY SIX |
| ㊲ | (37) | CIRCLED NUMBER THIRTY SEVEN |
| ㊳ | (38) | CIRCLED NUMBER THIRTY EIGHT |
| ㊴ | (39) | CIRCLED NUMBER THIRTY NINE |
| ㊵ | (40) | CIRCLED NUMBER FORTY |
| ㊶ | (41) | CIRCLED NUMBER FORTY ONE |
| ㊷ | (42) | CIRCLED NUMBER FORTY TWO |
| ㊸ | (43) | CIRCLED NUMBER FORTY THREE |
| ㊹ | (44) | CIRCLED NUMBER FORTY FOUR |
| ㊺ | (45) | CIRCLED NUMBER FORTY FIVE |
| ㊻ | (46) | CIRCLED NUMBER FORTY SIX |
| ㊼ | (47) | CIRCLED NUMBER FORTY SEVEN |
| ㊽ | (48) | CIRCLED NUMBER FORTY EIGHT |
| ㊾ | (49) | CIRCLED NUMBER FORTY NINE |
| ㊿ | (50) | CIRCLED NUMBER FIFTY |
| √ | v/ | v / SQUARE ROOT |
| √ | /v | / v SQUARE ROOT |
| ∞ | 88 | 8 8 INFINITY |
| ∴ | :. | : . THEREFORE |
| ∵ | .: | . : BECAUSE |
| ≈ | ~~ | ~ ~ ALMOST EQUAL TO |
| ≡ | =\_ | = \_ IDENTICAL TO |
| ≤ | &lt;\_ | &lt; \_ LESS-THAN OR EQUAL TO |
| ≤ | \_&lt; | \_ &lt; LESS-THAN OR EQUAL TO |
| ≥ | &gt;\_ | &gt; \_ GREATER-THAN OR EQUAL TO |
| ≥ | \_&gt; | \_ &gt; GREATER-THAN OR EQUAL TO |
| ⋄ | &lt;&gt; | &lt; &gt; DIAMOND OPERATOR |
| ⋄ | &gt;&lt; | &gt; &lt; DIAMOND OPERATOR |
| ⌷ | [] | [ ] APL FUNCTIONAL SYMBOL SQUISH QUAD |
| ⌷ | ][ | ] [ APL FUNCTIONAL SYMBOL SQUISH QUAD |
| ⌿ | /- | / - APL FUNCTIONAL SYMBOL SLASH BAR |
| ⌿ | -/ | - / APL FUNCTIONAL SYMBOL SLASH BAR |
| ⍀ | &#92;- | &#92; - APL FUNCTIONAL SYMBOL BACKSLASH BAR |
| ⍀ | -&#92; | - &#92; APL FUNCTIONAL SYMBOL BACKSLASH BAR |
| ⍘ | \_' | \_ ' APL FUNCTIONAL SYMBOL QUOTE UNDERBAR |
| ⍬ | 0~ | 0 ~ APL FUNCTIONAL SYMBOL ZILDE |
| ⍬ | ~0 | ~ 0 APL FUNCTIONAL SYMBOL ZILDE |
| ⍭ | &#124;~ | &#124; ~ APL FUNCTIONAL SYMBOL STILE TILDE |
| ⍭ | ~&#124; | ~ &#124; APL FUNCTIONAL SYMBOL STILE TILDE |
| ⍮ | ;\_ | ; \_ APL FUNCTIONAL SYMBOL SEMICOLON UNDERBAR |

### Additions: emoticons and arrows

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| 🙂 | :-) | SLIGHTLY SMILING FACE |
| 🙁 | :-( | SLIGHTLY FROWNING FACE |
| 😃 | :-D | SMILING FACE WITH OPEN MOUTH |
| 😃 | :D | SMILING FACE WITH OPEN MOUTH |
| 😛 | :-P | FACE WITH STUCK-OUT TONGUE |
| 😛 | :P | FACE WITH STUCK-OUT TONGUE |
| 😛 | :-p | FACE WITH STUCK-OUT TONGUE |
| 😮 | :-O | FACE WITH OPEN MOUTH |
| 😮 | :-o | FACE WITH OPEN MOUTH |
| 😐 | :-&#124; | NEUTRAL FACE |
| 😕 | :-/ | CONFUSED FACE |
| 😘 | :-\* | FACE THROWING A KISS |
| 😢 | :'( | CRYING FACE |
| 😢 | :'-( | CRYING FACE |
| 😉 | ;-) | WINKING FACE |
| 😉 | ;) | WINKING FACE |
| 😎 | B-) | SMILING FACE WITH SUNGLASSES |
| 😎 | 8-) | SMILING FACE WITH SUNGLASSES |
| 😠 | &gt;:( | ANGRY FACE |
| 😠 | &gt;:-( | ANGRY FACE |
| 😊 | ^\_^ | SMILING FACE WITH SMILING EYES |
| 😑 | -\_- | EXPRESSIONLESS FACE |
| 😭 | T\_T | LOUDLY CRYING FACE |
| 😣 | &gt;\_&lt; | PERSEVERING FACE |
| 😳 | o\_O | FLUSHED FACE |
| 😳 | O\_o | FLUSHED FACE |
| 😆 | xD | SMILING FACE WITH OPEN MOUTH AND TIGHTLY-CLOSED EYES |
| 😆 | XD | SMILING FACE WITH OPEN MOUTH AND TIGHTLY-CLOSED EYES |
| 💔 | &lt;/3 | BROKEN HEART |
| ⟶ | --&gt; | LONG RIGHTWARDS ARROW |
| ⟵ | &lt;-- | LONG LEFTWARDS ARROW |
| ↔ | &lt;-&gt; | LEFT RIGHT ARROW |
| ⟹ | ==&gt; | LONG RIGHTWARDS DOUBLE ARROW |
| ⟸ | &lt;== | LONG LEFTWARDS DOUBLE ARROW |
| ⇔ | &lt;=&gt; | LEFT RIGHT DOUBLE ARROW |
| ≠ | != | NOT EQUAL TO |
| α | Compose alpha | GREEK SMALL LETTER ALPHA |
| Α | Compose Alpha | GREEK CAPITAL LETTER ALPHA |
| ∀ | Compose forall | FOR ALL |
| ∃ | Compose exists | THERE EXISTS |
| 💙 | Compose blueheart | BLUE HEART |
| 💚 | Compose greenheart | GREEN HEART |
| 💛 | Compose yellowheart | YELLOW HEART |
| 💜 | Compose purpleheart | PURPLE HEART |
| 🖤 | Compose blackheart | BLACK HEART |
| 🤍 | Compose whiteheart | WHITE HEART |
| 🧡 | Compose orangeheart | ORANGE HEART |
| 😭 | Compose sobbing | LOUDLY CRYING FACE |

### From pointless-xcompose

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| ↚ | &#124;&lt;- | LEFTWARDS ARROW WITH STROKE |
| ↛ | &#124;-&gt; | RIGHTWARDS ARROW WITH STROKE |
| ↮ | &#124;&lt;&gt; | LEFT RIGHT ARROW WITH STROKE |
| ↵ | &lt;v | DOWNWARDS ARROW WITH CORNER LEFTWARDS |
| ← | -&lt; | LEFTWARDS ARROW |
| ↓ | -v | DOWNWARDS ARROW |
| ↕ | ^v | UP DOWN ARROW (kragen's) |
| ⇵ | ^&amp;v | DOWNWARDS ARROW LEFTWARDS OF UPWARDS ARROW |
| ↻ | &gt;c | CLOCKWISE OPEN CIRCLE ARROW |
| ⇜ | &lt;~ | LEFTWARDS SQUIGGLE ARROW |
| ⇝ | &gt;~ | RIGHTWARDS SQUIGGLE ARROW |
| ⇤ | &lt;&#124; | LEFTWARDS ARROW TO BAR |
| ⇥ | &gt;&#124; | RIGHTWARDS ARROW TO BAR |
| ⇔ | iff | LEFT RIGHT DOUBLE ARROW |
| ⇑ | =^^ | UPWARDS DOUBLE ARROW |
| ⇓ | =vv | DOWNWARDS DOUBLE ARROW |
| ⇕ | =^v | UP DOWN DOUBLE ARROW |
| ⏎ | =v&lt; | RETURN SYMBOL |
| • | \*\* | BULLET |
| ◦ | \*o | WHITE BULLET |
| ‣ | \*&gt; | TRIANGULAR BULLET |
| ⁃ | \*- | HYPHEN BULLET |
| ⁌ | \*( | LEFTWARDS BULLET |
| ⁍ | \*) | RIGHTWARDS BULLET |
| ◘ | !\* | INVERSE BULLET |
| ◉ | \*@ | FISHEYE |
| 〰 | ~- | WAVY DASH (~~ is ≈) |
| ‼ | 2! | DOUBLE EXCLAMATION MARK |
| ⁇ | 2? | DOUBLE QUESTION MARK |
| ‐ | -. | hyhpen |
| ‒ | -# | figure dash |
| ― | --\_ | horizontal bar |
| ‖ | &#124;&#124; | DOUBLE VERTICAL LINE |
| ⁓ | -~ | SWUNG DASH |
| ✓ | VV | CHECK MARK |
| ✗ | XX | BALLOT X — &lt;x&gt; &lt;x&gt; taken by Xorg for multiply |
| ✔ | V\_ | HEAVY CHECK MARK |
| ✘ | X\_ | HEAVY BALLOT X |
| ⑴ | [1] | PARENTHESIZED DIGIT ONE |
| ⑵ | [2] | PARENTHESIZED DIGIT TWO |
| ⑶ | [3] | PARENTHESIZED DIGIT THREE |
| ⑷ | [4] | ⋮ |
| ⑸ | [5] |  |
| ⑹ | [6] |  |
| ⑺ | [7] |  |
| ⑻ | [8] |  |
| ⑼ | [9] |  |
| ⑽ | [10] |  |
| ⑾ | [11] |  |
| ⑿ | [12] |  |
| ⒀ | [13] |  |
| ⒁ | [14] |  |
| ⒂ | [15] |  |
| ⒃ | [16] |  |
| ⒄ | [17] |  |
| ⒅ | [18] |  |
| ⒆ | [19] |  |
| ⒇ | [20] |  |
| ⒜ | [a] | PARENTHESIZED LATIN SMALL LETTER A |
| ⒝ | [b] | PARENTHESIZED LATIN SMALL LETTER B |
| ⒞ | [c] | ⋮ |
| ⒟ | [d] |  |
| ⒠ | [e] |  |
| ⒡ | [f] |  |
| ⒢ | [g] |  |
| ⒣ | [h] |  |
| ⒤ | [i] |  |
| ⒥ | [j] |  |
| ⒦ | [k] |  |
| ⒧ | [l] |  |
| ⒨ | [m] |  |
| ⒩ | [n] |  |
| ⒪ | [o] |  |
| ⒫ | [p] |  |
| ⒬ | [q] |  |
| ⒭ | [r] |  |
| ⒮ | [s] |  |
| ⒯ | [t] |  |
| ⒰ | [u] |  |
| ⒱ | [v] |  |
| ⒲ | [w] |  |
| ⒳ | [x] |  |
| ⒴ | [y] |  |
| ⒵ | [z] |  |
| ⒈ | 1. | DIGIT ONE FULL STOP |
| ⒉ | 2. | DIGIT TWO FULL STOP |
| ⒊ | 3. | ⋮ |
| ⒋ | 4. |  |
| ⒌ | 5. |  |
| ⒍ | 6. |  |
| ⒎ | 7. |  |
| ⒏ | 8. |  |
| ⒐ | 9. |  |
| ⒑ | 10. |  |
| ⓿ | !(0) | NEGATIVE CIRCLED DIGIT ZERO |
| ❶ | !(1) | DINGBAT NEGATIVE CIRCLED DIGIT ONE |
| ❷ | !(2) | DINGBAT NEGATIVE CIRCLED DIGIT TWO |
| ❸ | !(3) | ⋮ |
| ❹ | !(4) |  |
| ❺ | !(5) |  |
| ❻ | !(6) |  |
| ❼ | !(7) |  |
| ❽ | !(8) |  |
| ❾ | !(9) |  |
| ❿ | !(10) | DINGBAT NEGATIVE CIRCLED NUMBER TEN |
| ⓫ | !(11) | NEGATIVE CIRCLED NUMBER ELEVEN |
| ⓬ | !(12) | ⋮ |
| ⓭ | !(13) |  |
| ⓮ | !(14) |  |
| ⓯ | !(15) |  |
| ⓰ | !(16) |  |
| ⓱ | !(17) |  |
| ⓲ | !(18) |  |
| ⓳ | !(19) |  |
| ⓴ | !(20) |  |
| ¼ | 1/4 | VULGAR FRACTION ONE QUARTER |
| ½ | 1/2 | VULGAR FRACTION ONE HALF |
| ¾ | 3/4 | VULGAR FRACTION THREE QUARTERS |
| ⅓ | 1/3 | VULGAR FRACTION ONE THIRD |
| ⅔ | 2/3 | VULGAR FRACTION TWO THIRDS |
| ⅕ | 1/5 | VULGAR FRACTION ONE FIFTH |
| ⅖ | 2/5 | VULGAR FRACTION TWO FIFTHS |
| ⅗ | 3/5 | VULGAR FRACTION THREE FIFTHS |
| ⅘ | 4/5 | VULGAR FRACTION FOUR FIFTHS |
| ⅙ | 1/6 | VULGAR FRACTION ONE SIXTH |
| ⅚ | 5/6 | VULGAR FRACTION FIVE SIXTHS |
| ⅛ | 1/8 | VULGAR FRACTION ONE EIGHTH |
| ⅜ | 3/8 | VULGAR FRACTION THREE EIGHTHS |
| ⅝ | 5/8 | VULGAR FRACTION FIVE EIGHTHS |
| ⅞ | 7/8 | VULGAR FRACTION SEVEN EIGHTHS |
| Ȳ | -Y | LATIN CAPITAL LETTER Y WITH MACRON (INTENTIONAL CONFLICT) |
| ȳ | -y | LATIN SMALL LETTER Y WITH MACRON (INTENTIONAL CONFLICT) |
| Ḡ | -G | LATIN CAPITAL LETTER G WITH MACRON |
| ḡ | -g | LATIN SMALL LETTER G WITH MACRON |
| &nbsp; | " n" | EN SPACE |
| &nbsp; | " m" | EM SPACE |
| &nbsp; | " 3" | THREE-PER-EM SPACE |
| &nbsp; | " 4" | FOUR-PER-EM SPACE |
| &nbsp; | " 6" | SIX-PER-EM SPACE |
| &nbsp; | " #" | FIGURE SPACE |
| &nbsp; | " t" | THIN SPACE |
| &nbsp; | " h" | HAIR SPACE |
| &nbsp; | " &#124;" | HAIR SPACE |
| ​ | " 0" | ZERO WIDTH SPACE |
| ‌ | " NJ" | ZERO WIDTH NON-JOINER |
| ⁄ | /. | FRACTION SLASH |
| ≯ | /&gt; | NOT GREATER THAN |
| ∉ | /EE | NOT AN ELEMENT OF |
| ⊂ | {( | SUBSET OF |
| ⊃ | {) | SUPERSET OF |
| ⊄ | !{( | NOT A SUBSET OF |
| ⊆ | {=( | SUBSET OF OR EQUAL TO |
| ⊇ | {=) | SUPERSET OF OR EQUAL TO |
| ∩ | {^ | INTERSECTION |
| ∪ | {U | UNION |
| ‱ | %O | PER MYRIAD SIGN |
| ⋮ | v.. | VERTICAL ELLIPSIS |
| ⋰ | ./. | UP RIGHT DIAGONAL ELLIPSIS |
| ⋱ | .&#92;. | DOWN RIGHT DIAGONAL ELLIPSIS |
| ␣ | "&#92; " | OPEN BOX |
| ⸪ | :: | TWO DOTS OVER ONE DOT |
| ⸭ | :+ | FIVE DOTS MARK |
| ⸭ | +: | FIVE DOTS MARK |
| † | +&#124; | DAGGER |
| ⁂ | \*3 | ASTERISM |
| ‟ | "( | DOUBLE HIGH-REVERSED-9 |
| ‟ | (" | DOUBLE HIGH-REVERSED-9 |
| › | &gt;. | SINGLE RIGHT-POINTING ANGLE QUOTATION MARK |
| ‹ | &lt;. | SINGLE LEFT-POINTING ANGLE QUOTATION MARK |
| ⸎ | =.= | EDITORIAL CORONIS |
| ′ | min |  |
| ″ | sec |  |
| ∞ | inf |  |
| ⸙ | palm | PALM BRANCH |
| ☚ | F&lt; | BLACK LEFT POINTING INDEX |
| ☛ | F&gt; | BLACK RIGHT POINTING INDEX |
| ☜ | f&lt; | WHITE LEFT POINTING INDEX |
| ☝ | f^ | WHITE UP POINTING INDEX |
| ☞ | f&gt; | WHITE RIGHT POINTING INDEX |
| ✎ | fpv | LOWER RIGHT PENCIL |
| ✏ | fp&gt; | PENCIL |
| ✐ | fp^ | UPPER RIGHT PENCIL |
| ꝏ | o&amp;o | LATIN SMALL LETTER OO |
| Ꝏ | O&amp;O | LATIN CAPITAL LETTER OO |
| Ꝫ | E&amp;T | LATIN CAPITAL LETTER ET |
| ꝫ | e&amp;t | LATIN SMALL LETTER ET |
| ꟼ | P&lt; | LATIN EPIGRAPHIC LETTER REVERSED P |
| ꟽ | MW | LATIN EPIGRAPHIC LETTER INVERTED M |
| ꟾ | I&#124; | LATIN EPIGRAPHIC LETTER I LONGA |
| ꟿ | M/ | LATIN EPIGRAPHIC LETTER ARCHAIC M |
| ≸ | &lt;!&gt; | NEITHER LESS-THAN NOR GREATER-THAN |
| ≪ | +&lt; | MUCH LESS-THAN |
| ≫ | +&gt; | MUCH GREATER-THAN |
| ⋙ | 3&gt; | VERY MUCH GREATER-THAN |
| ⋘ | 3&lt; | VERY MUCH LESS-THAN |
| ∌ | /ni | DOES NOT CONTAIN AS MEMBER |
| ≟ | =? | QUESTIONED EQUAL TO |
| ≡ | == | IDENTICAL TO |
| ≔ | := | COLON EQUALS |
| ≕ | =: | EQUALS COLON |
| ≢ | =&#124;= | NOT IDENTICAL TO |
| ∛ | 3sq | CUBE ROOT |
| ∜ | 4sq | FOURTH ROOT |
| ∧ | /&#92; | LOGICAL AND |
| ∨ | &#92;/ | LOGICAL OR |
| ⊻ | &#92;\_/ | XOR |
| ⋅ | \*. | DOT OPERATOR (dot product) |
| ∅ | 0/ | EMPTY SET |
| ∅ | /0 | EMPTY SET |
| ∄ | !&lt;EE | THERE DOES NOT EXIST |
| ∎ | QED | END OF PROOF |
| ℵ | alef | ALEF SYMBOL |
| ⊕ | (+) | CIRCLED PLUS |
| ⊗ | (xx) | CIRCLED TIMES |
| ⊘ | (/) | CIRCLED DIVISION SLASH |
| ⟌ | )\_ | LONG DIVISION |
| ∴ | ." | THEREFORE |
| ∵ | ". | BECAUSE |
| ∑ | sum | N-ARY SUMMATION |
| ∫ | int | INTEGRAL |
| ⨛ | uint | UPPER INTEGRAL |
| ⨜ | lint | LOWER INTEGRAL |
| ∬ | iint | DOUBLE INTEGRAL |
| ∭ | iiint | TRIPLE INTEGRAL |
| ∮ | oint | CONTOUR INTEGRAL |
| ⨓ | cPint | INTEGRAL AROUND POINT |
| ∯ | oiint | SURFACE INTEGRAL |
| ⨘ | gint | GEOMETRIC INTEGRAL |
| ⨋ | sint | SUM/INTEGRAL |
| ∇ | del | NABLA |
| ∂ | part | PARTIAL DIFFERENTIAL |
| ℕ | &#124;N | DOUBLE-STRUCK CAPITAL N (natural number) |
| ℙ | &#124;P | DOUBLE-STRUCK CAPITAL P |
| ℚ | &#124;Q | DOUBLE-STRUCK CAPITAL Q (set of rational numbers) |
| ℝ | &#124;R | DOUBLE-STRUCK CAPITAL R (set of real numbers) |
| ℤ | &#124;Z | DOUBLE-STRUCK CAPITAL Z (set of integers) |
| ℍ | &#124;H | DOUBLE-STRUCK CAPITAL H |
| ⅇ | &#124;e | DOUBLE-STRUCK ITALIC SMALL E |
| ⅈ | &#124;i | DOUBLE-STRUCK ITALIC SMALL I |
| ⅉ | &#124;j | DOUBLE-STRUCK ITALIC SMALL J |
| ℼ | &#124;\*p | DOUBLE-STRUCK SMALL PI |
| ℿ | &#124;\*P | DOUBLE-STRUCK CAPITAL PI |
| ⅀ | &#124;\*S | DOUBLE-STRUCK N-ARY SUMMATION |
| ⦃ | &#124;{ | LEFT WHITE CURLY BRACKET |
| ⦄ | &#124;} | RIGHT WHITE CURLY BRACKET |
| ⟅ | S( | LEFT S-SHAPED BAG DELIMITER |
| ⟆ | S) | RIGHT S-SHAPED BAG DELIMITER |
| 〈 | &lt;( | LEFT-POINTING ANGLE BRACKET |
| 〉 | &gt;) | RIGHT-POINTING ANGLE BRACKET |
| ⸨ | (&amp;( | LEFT DOUBLE PARENTHESIS |
| ⸩ | )&amp;) | RIGHT DOUBLE PARENTHESIS |
| ⸨ | 2( | LEFT DOUBLE PARENTHESIS |
| ⸩ | 2) | RIGHT DOUBLE PARENTHESIS |
| ༼ | Z( | TIBETAN MARK ANG KHANG GYON |
| ༽ | Z) | TIBETAN MARK ANG KHANG GYAS |
| ⌊ | L[ | LEFT FLOOR |
| ⌋ | L] | RIGHT FLOOR |
| ⌈ | 7[ | LEFT CEILING |
| ⌉ | 7] | RIGHT CEILING |
| ⸢ | 7^[ | TOP LEFT HALF BRACKET |
| ⸣ | 7^] | TOP RIGHT HALF BRACKET |
| ⸤ | L\_[ | BOTTOM LEFT HALF BRACKET |
| ⸥ | L\_] | BOTTOM RIGHT HALF BRACKET |
| ⊏ | [[ | SQUARE IMAGE OF |
| ⊑ | [= | SQUARE IMAGE OF OR EQUAL TO |
| ⊑ | [\_ | SQUARE IMAGE OF OR EQUAL TO |
| ⊐ | ]] | SQUARE ORIGINAL OF |
| ⊒ | ]= | SQUARE ORIGINAL OF OR EQUAL TO |
| ⊒ | ]\_ | SQUARE ORIGINAL OF OR EQUAL TO |
| ⊥ | \_&#124;\_ | UP TACK (bottom) or should we use U27C2 PERPENDICULAR? |
| ₓ | \_x | LATIN SUBSCRIPT SMALL LETTER X |
| ⱼ | \_j | LATIN SUBSCRIPT SMALL LETTER J |
| ₖ | \_k | LATIN SUBSCRIPT SMALL LETTER K |
| ₘ | \_m | LATIN SUBSCRIPT SMALL LETTER M |
| ₙ | \_n | LATIN SUBSCRIPT SMALL LETTER N |
| ⅰ | %1 | SMALL ROMAN NUMERAL ONE |
| ⅱ | %2 | SMALL ROMAN NUMERAL TWO |
| ⅲ | %3 | SMALL ROMAN NUMERAL THREE |
| ⅳ | %4 | SMALL ROMAN NUMERAL FOUR |
| ⅴ | %5 | SMALL ROMAN NUMERAL FIVE |
| ⅵ | %6 | SMALL ROMAN NUMERAL SIX |
| ⅶ | %7 | SMALL ROMAN NUMERAL SEVEN |
| ⅷ | %8 | SMALL ROMAN NUMERAL EIGHT |
| ⅸ | %9 | SMALL ROMAN NUMERAL NINE |
| ⅹ | %x | SMALL ROMAN NUMERAL TEN |
| ⅺ | %\_1 | SMALL ROMAN NUMERAL ELEVEN |
| ⅻ | %\_2 | SMALL ROMAN NUMERAL TWELVE |
| ⅼ | %l | SMALL ROMAN NUMERAL FIFTY |
| ⅽ | %c | SMALL ROMAN NUMERAL ONE HUNDRED |
| ⅾ | %d | SMALL ROMAN NUMERAL FIVE HUNDRED |
| ⅿ | %m | SMALL ROMAN NUMERAL ONE THOUSAND |
| Ⅰ | %01 | ROMAN NUMERAL ONE |
| Ⅱ | %02 | ROMAN NUMERAL TWO |
| Ⅲ | %03 | ROMAN NUMERAL THREE |
| Ⅳ | %04 | ROMAN NUMERAL FOUR |
| Ⅴ | %05 | ROMAN NUMERAL FIVE |
| Ⅵ | %06 | ROMAN NUMERAL SIX |
| Ⅶ | %07 | ROMAN NUMERAL SEVEN |
| Ⅷ | %08 | ROMAN NUMERAL EIGHT |
| Ⅸ | %09 | ROMAN NUMERAL NINE |
| Ⅹ | %0x | ROMAN NUMERAL TEN |
| Ⅺ | %\_01 | ROMAN NUMERAL ELEVEL |
| Ⅻ | %\_02 | ROMAN NUMERAL TWELVE |
| Ⅼ | %0l | ROMAN NUMERAL FIFTY |
| Ⅽ | %0c | ROMAN NUMERAL ONE HUNDRED |
| Ⅾ | %0d | ROMAN NUMERAL FIVE HUNDRED |
| Ⅿ | %0m | ROMAN NUMERAL ONE THOUSAND |
| Ⅹ | %X | ROMAN NUMERAL TEN |
| Ⅼ | %L | ROMAN NUMERAL FIFTY |
| Ⅽ | %C | ROMAN NUMERAL ONE HUNDRED |
| Ⅾ | %D | ROMAN NUMERAL FIVE HUNDRED |
| Ⅿ | %M | ROMAN NUMERAL ONE THOUSAND |
| ☻ | (: | BLACK SMILING FACE |
| ⍨ | :~ | APL FUNCTIONAL SYMBOL TILDE DIAERESIS |
| ⸚ | :&#124; | HYPHEN WITH DIAERESIS |
| Ꙭ | O.O | CYRILLIC CAPITAL LETTER DOUBLE MONOCULAR O \* used in the dual of words based on the root for 'eye' |
| ꙭ | o.o | CYRILLIC SMALL LETTER DOUBLE MONOCULAR O |
| ߷ | o3 | NKO SYMBOL GBAKURUNEN |
| ⸮ | ?&lt; | REVERSED QUESTION MARK |
| ⁈ | ?&amp;! | QUESTION EXCLAMATION MARK |
| ⁉ | !&amp;? | EXCLAMATION QUESTION MARK |
| ∷ | 2: | PROPORTION -- not strictly 2 times COLON |
| ⁏ | ;&lt; | REVERSED SEMICOLON |
| ♣ | 33 | BLACK CLUB SUIT |
| ♢ | D&gt; | WHITE DIAMOND SUIT (&lt;&gt; is ↔) |
| ♠ | 3- | BLACK SPADE SUIT |
| ❣ | !&lt;3 | HEAVY HEART EXCLAMATION MARK ORNAMENT |
| ❦ | &lt;f3 | FLORAL HEART |
| ❧ | &lt;f&lt;3 | ROTATED FLORAL HEART BULLET |
| ☙ | &gt;f&lt;3 | REVERSED ROTATED FLORAL HEART BULLET |
| ☎ | tel | BLACK TELEPHONE |
| ☕ | tea | HOT BEVERAGE |
| ☐ | "[ ]" | BALLOT BOX |
| ⚜ | fdl | FLEUR-DE-LIS |
| ⚛ | atom | ATOM SYMBOL |
| ⚠ | /!&#92; | WARNING SIGN |
| ⚡ | zap | HIGH VOLTAGE SIGN |
| ☢ | rad | RADIOACTIVE SIGN |
| ✈ | plane | AIRPLANE |
| ✉ | mail | ENVELOPE |
| ♿ | whlch | WHEELCHAIR SYMBOL |
| ☤ | med | CADEUCEUS |
| ⚕ | 1med | STAFF OF AESCULAPIUS |
| ⌨ | kbd | KEYBOARD |
| ☞ | =- | WHITE RIGHT POINTING INDEX |
| ☜ | -= | WHITE LEFT POINTING INDEX |
| ⁑ | 2\* | TWO ASTERISKS ALIGNED VERTICALLY |
| ✢ | \*4 | FOUR TEARDROP-SPOKED ASTERISK |
| ✡ | \*6 | STAR OF DAVID |
| ✯ | \*# | PINWHEEL STAR |
| ✱ | \*! | HEAVY ASTERISK |
| ⌘ | @# | PLACE OF INTEREST SIGN |
| ⚞ | &#96;-' | THREE LINES CONVERGING RIGHT |
| ⚟ | '-&#96; | THREE LINES CONVERGING LEFT |
| ⌛ | wait | HOURGLASS |
| ⌚ | time | WATCH |
| ◌ | () | DOTTED CIRCLE |
| ⁱ | ^^i | SUPERSCRIPT I |
| ⁿ | ^^n | SUPERSCRIPT N |
| ˀ | ^?. | MODIFIER LETTER GLOTTAL STOP |
| ˁ | ^?( | MODIFIER LETTER REVERSED GLOTTAL STOP |
| ɮ | l3 | LATIN SMALL LETTER LEZH |
| ʔ | ?. | LATIN LETTER GLOTTAL STOP |
| ʕ | ?( | LATIN LETTER PHARYNGEAL VOICED FRICATIVE |
| ʖ | ?v | LATIN LETTER INVERTED GLOTTAL STOP |
| ʡ | ?- | LATIN LETTER GLOTTAL STOP WITH STROKE |
| ʢ | ?{ | LATIN LETTER REVERSED GLOTTAL STOP WITH STROKE |
| ɔ | o) | LATIN SMALL LETTER OPEN O |
| Ɔ | O) | LATIN CAPITAL LETTER OPEN O |
| ˈ | &#124;' | MODIFIER LETTER VERTICAL LINE |
| ˌ | &#124;, | MODIFIER LETTER LOW VERTICAL LINE |
| ᴥ | ain | LATIN LETTER AIN |
| ʐ | z, | LATIN SMALL LETTER Z WITH RETROFLEX HOOK |
| ƒ | f, | LATIN SMALL LETTER F WITH HOOK |
| ɓ | b' | LATIN SMALL LETTER B WITH HOOK |
| ɗ | d' | LATIN SMALL LETTER D WITH HOOK |
| ɦ | h' | LATIN SMALL LETTER H WITH HOOK |
| ℞ | Rx | PRESCRIPTION TAKE |
| ℥ | oz. | OUNCE SIGN |
| 𝄞 | #G | MUSICAL SYMBOL G CLEF |
| 𝄢 | #F | MUSICAL SYMBOL F CLEF |
| 𝄡 | #C | MUSICAL SYMBOL C CLEF |
| 🂡 | [AS] | PLAYING CARD ACE OF SPADES |
| 🂢 | [2S] | PLAYING CARD TWO OF SPADES |
| 🂣 | [3S] | PLAYING CARD THREE OF SPADES |
| 🂤 | [4S] | PLAYING CARD FOUR OF SPADES |
| 🂥 | [5S] | PLAYING CARD FIVE OF SPADES |
| 🂦 | [6S] | PLAYING CARD SIX OF SPADES |
| 🂧 | [7S] | PLAYING CARD SEVEN OF SPADES |
| 🂨 | [8S] | PLAYING CARD EIGHT OF SPADES |
| 🂩 | [9S] | PLAYING CARD NINE OF SPADES |
| 🂪 | [TS] | PLAYING CARD TEN OF SPADES |
| 🂫 | [JS] | PLAYING CARD JACK OF SPADES |
| 🂬 | [NS] | PLAYING CARD KNIGHT OF SPADES |
| 🂭 | [QS] | PLAYING CARD QUEEN OF SPADES |
| 🂮 | [KS] | PLAYING CARD KING OF SPADES |
| 🂱 | [AH] | PLAYING CARD ACE OF HEARTS |
| 🂲 | [2H] | PLAYING CARD TWO OF HEARTS |
| 🂳 | [3H] | PLAYING CARD THREE OF HEARTS |
| 🂴 | [4H] | PLAYING CARD FOUR OF HEARTS |
| 🂵 | [5H] | PLAYING CARD FIVE OF HEARTS |
| 🂶 | [6H] | PLAYING CARD SIX OF HEARTS |
| 🂷 | [7H] | PLAYING CARD SEVEN OF HEARTS |
| 🂸 | [8H] | PLAYING CARD EIGHT OF HEARTS |
| 🂹 | [9H] | PLAYING CARD NINE OF HEARTS |
| 🂺 | [TH] | PLAYING CARD TEN OF HEARTS |
| 🂻 | [JH] | PLAYING CARD JACK OF HEARTS |
| 🂼 | [NH] | PLAYING CARD KNIGHT OF HEARTS |
| 🂽 | [QH] | PLAYING CARD QUEEN OF HEARTS |
| 🂾 | [KH] | PLAYING CARD KING OF HEARTS |
| 🃁 | [AD] | PLAYING CARD ACE OF DIAMONDS |
| 🃂 | [2D] | PLAYING CARD TWO OF DIAMONDS |
| 🃃 | [3D] | PLAYING CARD THREE OF DIAMONDS |
| 🃄 | [4D] | PLAYING CARD FOUR OF DIAMONDS |
| 🃅 | [5D] | PLAYING CARD FIVE OF DIAMONDS |
| 🃆 | [6D] | PLAYING CARD SIX OF DIAMONDS |
| 🃇 | [7D] | PLAYING CARD SEVEN OF DIAMONDS |
| 🃈 | [8D] | PLAYING CARD EIGHT OF DIAMONDS |
| 🃉 | [9D] | PLAYING CARD NINE OF DIAMONDS |
| 🃊 | [TD] | PLAYING CARD TEN OF DIAMONDS |
| 🃋 | [JD] | PLAYING CARD JACK OF DIAMONDS |
| 🃌 | [ND] | PLAYING CARD KNIGHT OF DIAMONDS |
| 🃍 | [QD] | PLAYING CARD QUEEN OF DIAMONDS |
| 🃎 | [KD] | PLAYING CARD KING OF DIAMONDS |
| 🃑 | [AC] | PLAYING CARD ACE OF CLUBS |
| 🃒 | [2C] | PLAYING CARD TWO OF CLUBS |
| 🃓 | [3C] | PLAYING CARD THREE OF CLUBS |
| 🃔 | [4C] | PLAYING CARD FOUR OF CLUBS |
| 🃕 | [5C] | PLAYING CARD FIVE OF CLUBS |
| 🃖 | [6C] | PLAYING CARD SIX OF CLUBS |
| 🃗 | [7C] | PLAYING CARD SEVEN OF CLUBS |
| 🃘 | [8C] | PLAYING CARD EIGHT OF CLUBS |
| 🃙 | [9C] | PLAYING CARD NINE OF CLUBS |
| 🃚 | [TC] | PLAYING CARD TEN OF CLUBS |
| 🃛 | [JC] | PLAYING CARD JACK OF CLUBS |
| 🃜 | [NC] | PLAYING CARD KNIGHT OF CLUBS |
| 🃝 | [QC] | PLAYING CARD QUEEN OF CLUBS |
| 🃞 | [KC] | PLAYING CARD KING OF CLUBS |
| 🂠 | [CB] | PLAYING CARD BACK |
| 🃏 | [BJ] | PLAYING CARD BLACK JOKER |
| 🃟 | [WJ] | PLAYING CARD WHITE JOKER |
| ♔ | &#124;WK | WHITE CHESS KING |
| ♕ | &#124;WQ | WHITE CHESS QUEEN |
| ♖ | &#124;WR | WHITE CHESS ROOK |
| ♗ | &#124;WB | WHITE CHESS BISHOP |
| ♘ | &#124;WN | WHITE CHESS KNIGHT |
| ♙ | &#124;WP | WHITE CHESS PAWN |
| ♚ | &#124;BK | BLACK CHESS KING |
| ♛ | &#124;BQ | BLACK CHESS QUEEN |
| ♜ | &#124;BR | BLACK CHESS ROOK |
| ♝ | &#124;BB | BLACK CHESS BISHOP |
| ♞ | &#124;BN | BLACK CHESS KNIGHT |
| ♟ | &#124;BP | BLACK CHESS PAWN |
| ⛀ | &#124;WDM | WHITE DRAUGHTS MAN |
| ⛁ | &#124;WDK | WHITE DRAUGHTS KING |
| ⛂ | &#124;BDM | BLACK DRAUGHTS MAN |
| ⛃ | &#124;BDK | BLACK DRAUGHTS KING |
| ☖ | &#124;WS | WHITE SHOGI PIECE |
| ☗ | &#124;BS | BLACK SHOGI PIECE |
| ⛉ | &#124;&lt;WS | TURNED WHITE SHOGI PIECE |
| ⛊ | &#124;&lt;BS | TURNED BLACK SHOGI PIECE |
| ℃ | degC | DEGREE CELSIUS |
| ℉ | degF | DEGREE FAHRENHEIT |
| 💡 | idea | ELECTRIC LIGHT BULB |
| 💢 | anger | ANGER SYMBOL |
| 💤 | zzz | SLEEPING SYMBOL |
| 💥 | pow | COLLISION SYMBOL |
| 💧 | drop | DROPLET |
| 💨 | zip | DASH SYMBOL |
| 💰 | $bag | MONEY BAG |
| 🎂 | bday | BIRTHDAY CAKE |
| 👌 | AOK | OK HAND SIGN |
| 💋 | kiss | KISS MARK |

### Picked from kragen/xcompose

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| — | -M | EM DASH |
| – | -N | EN DASH |
| ‘ | 6' | LEFT SINGLE QUOTATION MARK (high 6) |
| “ | 6" | LEFT DOUBLE QUOTATION MARK (66) |
| ’ | 9' | RIGHT SINGLE QUOTATION MARK (high 9) |
| ” | 9" | RIGHT DOUBLE QUOTATION MARK (99) |
| ∉ | !in | NOT AN ELEMENT OF |
| ∛ | cbrt | CUBE ROOT |
| ∘ | Compose \*o | RING OPERATOR (function composition) |
| ⋅ | Compose \*. | DOT OPERATOR (dot product) |
| ℵ | Compose aleph | ALEF SYMBOL |
| ℏ | Compose hbar | PLANCK CONSTANT OVER TWO PI |
| β | \*b | GREEK SMALL LETTER BETA |
| ψ | \*c | GREEK SMALL LETTER PSI |
| δ | \*d | GREEK SMALL LETTER DELTA |
| ε | \*e | GREEK SMALL LETTER EPSILON |
| φ | \*f | GREEK SMALL LETTER PHI |
| γ | \*g | GREEK SMALL LETTER GAMMA |
| η | \*h | GREEK SMALL LETTER ΕΤΑ |
| ι | \*i | GREEK SMALL LETTER ΙΟΤΑ |
| ξ | \*j | GREEK SMALL LETTER XI |
| κ | \*k | GREEK SMALL LETTER KAPPA |
| λ | \*l | GREEK SMALL LETTER LAMBDA |
| μ | \*m | GREEK SMALL LETTER MU |
| ν | \*n | GREEK SMALL LETTER NU |
| π | \*p | GREEK SMALL LETTER PI |
| ρ | \*r | GREEK SMALL LETTER RHO |
| σ | \*s | GREEK SMALL LETTER SIGMA |
| τ | \*t | GREEK SMALL LETTER TAU |
| ω | \*v | GREEK SMALL LETTER OMEGA |
| υ | \*y | GREEK SMALL LETTER UPSILON |
| ζ | \*z | GREEK SMALL LETTER ZETA |
| Β | \*B | GREEK CAPITAL LETTER BETA |
| Ψ | \*C | GREEK CAPITAL LETTER PSI |
| Δ | \*D | GREEK CAPITAL LETTER DELTA |
| Ε | \*E | GREEK CAPITAL LETTER EPSILON |
| Φ | \*F | GREEK CAPITAL LETTER PHI |
| Γ | \*G | GREEK CAPITAL LETTER GAMMA |
| Η | \*H | GREEK CAPITAL LETTER ΕΤΑ |
| Ι | \*I | GREEK CAPITAL LETTER ΙΟΤΑ |
| Ξ | \*J | GREEK CAPITAL LETTER XI |
| Κ | \*K | GREEK CAPITAL LETTER KAPPA |
| Λ | \*L | GREEK CAPITAL LETTER LAMBDA |
| Μ | \*M | GREEK CAPITAL LETTER MU |
| Ν | \*N | GREEK CAPITAL LETTER NU |
| Ο | \*O | GREEK CAPITAL LETTER OMICRON |
| Π | \*P | GREEK CAPITAL LETTER PI |
| Ρ | \*R | GREEK CAPITAL LETTER RHO |
| Σ | \*S | GREEK CAPITAL LETTER SIGMA |
| Τ | \*T | GREEK CAPITAL LETTER TAU |
| Ω | \*V | GREEK CAPITAL LETTER OMEGA |
| Χ | \*X | GREEK CAPITAL LETTER CHI |
| Υ | \*Y | GREEK CAPITAL LETTER UPSILON |
| Ζ | \*Z | GREEK CAPITAL LETTER ZETA |
| ☮ | Compose peace | PEACE SYMBOL |
| ☯ | Compose yy | YIN YANG |
| ☎ | Compose tel | BLACK TELEPHONE |
| ☕ | Compose tea | HOT BEVERAGE |
| ☑ | Compose chk | BALLOT BOX WITH CHECK |
| ✓ | @/ | CHECK MARK |
| ✔ | @@/ | HEAVY CHECK MARK |
| ✗ | @X | BALLOT X |
| ✘ | @@X | HEAVY BALLOT X |

### Emoji by name (Compose Compose name)

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| 😄 | Compose smile | GRINNING FACE WITH SMILING EYES |
| 😁 | Compose grin | BEAMING FACE WITH SMILING EYES |
| 😂 | Compose joy | FACE WITH TEARS OF JOY |
| 🤣 | Compose rofl | ROLLING ON THE FLOOR LAUGHING |
| 😉 | Compose wink | WINKING FACE |
| 😊 | Compose blush | SMILING FACE WITH SMILING EYES |
| 😍 | Compose hearteyes | SMILING FACE WITH HEART-SHAPED EYES |
| 😘 | Compose kiss | FACE THROWING A KISS |
| 😋 | Compose yum | FACE SAVOURING DELICIOUS FOOD |
| 😎 | Compose cool | SMILING FACE WITH SUNGLASSES |
| 🤔 | Compose think | THINKING FACE |
| 🤔 | Compose thinking | THINKING FACE |
| 😐 | Compose neutral | NEUTRAL FACE |
| 🙄 | Compose rolleyes | FACE WITH ROLLING EYES |
| 😏 | Compose smirk | SMIRKING FACE |
| 😞 | Compose sad | DISAPPOINTED FACE |
| 😢 | Compose cry | CRYING FACE |
| 😭 | Compose sob | LOUDLY CRYING FACE |
| 😠 | Compose angry | ANGRY FACE |
| 😡 | Compose rage | POUTING FACE |
| 😱 | Compose scream | FACE SCREAMING IN FEAR |
| 😅 | Compose sweat | SMILING FACE WITH OPEN MOUTH AND COLD SWEAT |
| 😌 | Compose relieved | RELIEVED FACE |
| 😪 | Compose sleepy | SLEEPY FACE |
| 😴 | Compose sleeping | SLEEPING FACE |
| 🤒 | Compose sick | FACE WITH THERMOMETER |
| 🤓 | Compose nerd | NERD FACE |
| 🥳 | Compose party | FACE WITH PARTY HORN AND PARTY HAT |
| 🤫 | Compose shush | FACE WITH FINGER COVERING CLOSED LIPS |
| 🤗 | Compose hug | HUGGING FACE |
| 😇 | Compose halo | SMILING FACE WITH HALO |
| 😈 | Compose devil | SMILING FACE WITH HORNS |
| 🙃 | Compose upsidedown | UPSIDE-DOWN FACE |
| 🤪 | Compose zany | GRINNING FACE WITH ONE LARGE AND ONE SMALL EYE |
| 🧐 | Compose monocle | FACE WITH MONOCLE |
| 🤦 | Compose facepalm | FACE PALM |
| 🤷 | Compose shrug | SHRUG |
| 💀 | Compose skull | SKULL |
| 💩 | Compose poop | PILE OF POO |
| 🤡 | Compose clown | CLOWN FACE |
| 👻 | Compose ghost | GHOST |
| 👽 | Compose alien | EXTRATERRESTRIAL ALIEN |
| 🤖 | Compose robot | ROBOT FACE |
| 🙈 | Compose seenoevil | SEE-NO-EVIL MONKEY |
| 👍 | Compose thumbsup | THUMBS UP SIGN |
| 👎 | Compose thumbsdown | THUMBS DOWN SIGN |
| 👌 | Compose ok | OK HAND SIGN |
| 👏 | Compose clap | CLAPPING HANDS SIGN |
| 🙏 | Compose pray | PERSON WITH FOLDED HANDS |
| 👋 | Compose wave | WAVING HAND SIGN |
| 💪 | Compose muscle | FLEXED BICEPS |
| 👊 | Compose fist | FISTED HAND SIGN |
| ✌️ | Compose victory | VICTORY HAND |
| 🤞 | Compose fingerscrossed | HAND WITH INDEX AND MIDDLE FINGERS CROSSED |
| 👉 | Compose point | WHITE RIGHT POINTING BACKHAND INDEX |
| 🤝 | Compose handshake | HANDSHAKE |
| 🙌 | Compose raisedhands | PERSON RAISING BOTH HANDS IN CELEBRATION |
| ❤️ | Compose heart | HEAVY BLACK HEART (emoji presentation) |
| 💕 | Compose hearts | TWO HEARTS |
| 💔 | Compose brokenheart | BROKEN HEART |
| 🔥 | Compose fire | FIRE |
| ⭐ | Compose star | WHITE MEDIUM STAR |
| ✨ | Compose sparkles | SPARKLES |
| 💯 | Compose 100 | HUNDRED POINTS SYMBOL |
| ✅ | Compose check | WHITE HEAVY CHECK MARK |
| ❌ | Compose cross | CROSS MARK |
| ⚠️ | Compose warning | WARNING SIGN (emoji presentation) |
| ❓ | Compose question | BLACK QUESTION MARK ORNAMENT |
| ❗ | Compose exclamation | HEAVY EXCLAMATION MARK SYMBOL |
| 💤 | Compose zzz | SLEEPING SYMBOL |
| 💥 | Compose boom | COLLISION SYMBOL |
| 🎉 | Compose tada | PARTY POPPER |
| 🎁 | Compose gift | WRAPPED PRESENT |
| 🎂 | Compose cake | BIRTHDAY CAKE |
| 🎈 | Compose balloon | BALLOON |
| 🏆 | Compose trophy | TROPHY |
| 🏅 | Compose medal | SPORTS MEDAL |
| 👀 | Compose eyes | EYES |
| 🚀 | Compose rocket | ROCKET |
| 💡 | Compose bulb | ELECTRIC LIGHT BULB |
| 🔔 | Compose bell | BELL |
| 🔒 | Compose lock | LOCK |
| 🔑 | Compose key | KEY |
| 💰 | Compose money | MONEY BAG |
| 📈 | Compose chart | CHART WITH UPWARDS TREND |
| 📅 | Compose calendar | CALENDAR |
| 📌 | Compose pin | PUSHPIN |
| 🔗 | Compose link | LINK SYMBOL |
| 📧 | Compose mail | E-MAIL SYMBOL |
| 📱 | Compose phone | MOBILE PHONE |
| 💻 | Compose laptop | PERSONAL COMPUTER |
| 🎵 | Compose music | MUSICAL NOTE |
| 🎮 | Compose game | VIDEO GAME |
| 📖 | Compose book | OPEN BOOK |
| 📷 | Compose camera | CAMERA |
| ⏳ | Compose hourglass | HOURGLASS WITH FLOWING SAND |
| ⏰ | Compose alarm | ALARM CLOCK |
| ☕ | Compose coffee | HOT BEVERAGE |
| 🍺 | Compose beer | BEER MUG |
| 🍷 | Compose wine | WINE GLASS |
| 🥂 | Compose cheers | CLINKING GLASSES |
| 🍕 | Compose pizza | SLICE OF PIZZA |
| 🌮 | Compose taco | TACO |
| 🍔 | Compose burger | HAMBURGER |
| 🍎 | Compose apple | RED APPLE |
| 🍌 | Compose banana | BANANA |
| 🥑 | Compose avocado | AVOCADO |
| ☀️ | Compose sun | BLACK SUN WITH RAYS (emoji presentation) |
| 🌙 | Compose moon | CRESCENT MOON |
| ☁️ | Compose cloud | CLOUD (emoji presentation) |
| 🌧️ | Compose rain | CLOUD WITH RAIN |
| ❄️ | Compose snow | SNOWFLAKE (emoji presentation) |
| 🌈 | Compose rainbow | RAINBOW |
| ☂️ | Compose umbrella | UMBRELLA (emoji presentation) |
| 🌍 | Compose earth | EARTH GLOBE EUROPE-AFRICA |
| 🌸 | Compose flower | CHERRY BLOSSOM |
| 🌹 | Compose rose | ROSE |
| 🌳 | Compose tree | DECIDUOUS TREE |
| 🐱 | Compose cat | CAT FACE |
| 🐶 | Compose dog | DOG FACE |
| 🦄 | Compose unicorn | UNICORN FACE |
| 🐼 | Compose panda | PANDA FACE |
| 🐧 | Compose penguin | PENGUIN |
| 🐒 | Compose monkey | MONKEY |
| 🐛 | Compose bug | BUG |
| 🐝 | Compose bee | HONEYBEE |
| 🐍 | Compose snake | SNAKE |
| 🐟 | Compose fish | FISH |
| 🐙 | Compose octopus | OCTOPUS |
| 🚗 | Compose car | AUTOMOBILE |
| 🚲 | Compose bike | BICYCLE |
| ✈️ | Compose plane | AIRPLANE (emoji presentation) |
| 🏠 | Compose house | HOUSE BUILDING |

### From X11 (libX11 en_US.UTF-8)

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| &lt; |  | LESS-THAN |
| &gt; |  | GREATER-THAN |
| ﬀ |  | LATIN SMALL LIGATURE FF |
| ﬁ |  | LATIN SMALL LIGATURE FI |
| ﬂ |  | LATIN SMALL LIGATURE FL |
| ﬃ |  | LATIN SMALL LIGATURE FFI |
| ﬄ |  | LATIN SMALL LIGATURE FFL |
| ̈́ |  | COMBINING GREEK DIALYTIKA TONOS |
| ⌀ | name: diameter | DIAMETER SIGN |

### From pointless-xcompose

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| Ƿ | name: wynn | Wynn |
| ƿ |  | wynn |
| Ȝ | name: yogh | Yogh |
| ȝ |  | yogh |
| ❯ |  | HEAVY RIGHT-POINTING ANGLE QUOTATION MARK ORNAMENT |
| ☟ |  | WHITE DOWN POINTING INDEX |
| ✍ | name: signature | WRITING HAND |
| ﬆ |  | LATIN SMALL LIGATURE ST |
| ﬅ |  | LATIN SMALL LIGATURE LONG S T |
| ∋ |  | CONTAINS AS MEMBER  (I hope this doesn't conflict) |
| ⨕ |  | SEMICIRCULAR POLE INTEGRAL |
| ⃗ |  | COMBINING RIGHT ARROW ABOVE (vector) |
| ℓ | name: ell | SCRIPT SMALL L |
| ☣ | name: biohazard | BIOHAZARD SIGN |
| ʘ |  | LATIN LETTER BILABIAL CLICK (kiss sound) |
| ʃ | name: esh | LATIN SMALL LETTER ESH |
| ɬ |  | LATIN SMALL LETTER L WITH BELT |
| ɸ |  | LATIN SMALL LETTER PHI |
| ɪ |  | LATIN LETTER SMALL CAPITAL I |
| ʊ |  | LATIN SMALL LETTER UPSILON |
| ɑ |  | LATIN SMALL LETTER ALPHA |
| ɚ |  | LATIN SMALL LETTER SCHWA WITH HOOK |
| ɛ |  | LATIN SMALL LETTER OPEN E |
| ̩ |  | COMBINING VERTICAL LINE BELOW |
| ɹ |  | LATIN SMALL LETTER TURNED R: voiced alveolar approximant (American English (at least) R) |
| ɾ |  | LATIN SMALL LETTER R WITH FISHHOOK: voiced alveolar flap or tap (American English intervocalic allophone of d, or Spanish r) |
| ɣ |  | LATIN SMALL LETTER GAMMA |
| ɡ |  | LATIN SMALL LETTER SCRIPT G |
| 💦 |  | SPLASHING SWEAT SYMBOL |

### Picked from kragen/xcompose

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| ∈ | name: member | ELEMENT OF |

### Original built-in sequences

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| Ȩ |  |  |
| ȩ |  |  |

### From pointless-xcompose

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| ⟲ |  |  |
| ⟳ |  |  |
| ∕ |  |  |
| ⁣ |  |  |
| ❮ |  |  |
| 〃 |  |  |
| Ǝ |  |  |
| ɘ |  |  |
| ∓ |  |  |
| ⨯ |  |  |
| Ꙫ |  |  |
| ꙫ |  |  |
| ꙮ |  |  |
| ♡ |  |  |
| ☠ |  |  |
| ☆ |  |  |
| ɐ |  |  |
| ɖ |  |  |
| ɭ |  |  |
| ɳ |  |  |
| ʂ |  |  |
| ʈ |  |  |
| ɠ |  |  |
| ʛ |  |  |
| ◊ | name: lozenge |  |

### Picked from kragen/xcompose

| Output | Sequence | Comment |
| ------ | -------- | ------- |
| ς |  |  |
<!-- END GENERATED -->
