# Motion production roadmap

The order in which the story gets made, what may run side by side, and where to stop if time runs out.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). **Nothing in it has started.**

## The idea

**Finish the whole story in still pictures. Then add movement, one shot at a time, most important first.** After step 2 there is always something complete to launch. Movement that is late or fails its test is left out, and nobody sees a hole.

## Against the calendar

The [blueprint](EXPERIENCE_AND_UX_BLUEPRINT.md#checkpoints) launches on **23 December, three days away**. It also puts private messages before the story ([D2](PRODUCT_DECISIONS.md#scope)).

| Day               | Blueprint's checkpoint                    | What it means here                                  |
| ----------------- | ----------------------------------------- | --------------------------------------------------- |
| 20 December       | Design approved                           | Motion direction approved, real phones named        |
| 21 December       | Messages work. U1, U3, U4 and U5 answered | Star, 5.5 and 3.3 drawn as stills. First phone test |
| 22 December       | Story works from start to end             | Step 2 complete. Choose which movements can make it |
| 23 December       | Tested on real phones. Launch             | Stills, plus any Tier 1 shot that has passed        |
| 24 to 26 December | Fixes only                                | **No new movement**                                 |

**Plainly:** all seven Tier 1 shots by 23 December is **not** something this plan promises. No drawing is final, nothing has run on a phone, and the messages come first. A still-picture story is the realistic target, and even that depends on quick approvals. If it is not ready on 22 December, the blueprint's own rule applies: messages launch alone.

Movement finished later could be added after the holiday or kept for next Christmas. That is the owner's choice.

## Steps

### 0. Decisions

Approve the motion direction ([U24](PRODUCT_DECISIONS.md#unresolved)), the staging corrections (U26) and the launch shape (U29). Name the phones (U30).

**Finished when:** those four are answered. U25, U27 and U28 can follow.

### 1. Prove it on a phone

Draft pictures only, in a separate test page, not in the website.

| Test                      | Asks                                              | If it fails       |
| ------------------------- | ------------------------------------------------- | ----------------- |
| **3.3 into 3.4 into 4.1** | Do runs, dissolve, snow and camera work together? | Stills with fades |
| **6.4**                   | Does the phone's memory hold?                     | Three stills      |
| **5.3** as a still        | Can the words be read at 320 pixels?              | Larger writing    |

**Finished when:** results for one mid-range Android and one older iPhone are written in the [test table](MOTION_TECHNICAL_ARCHITECTURE.md#testing-on-real-devices).

This can run beside step 2. Step 2 does not depend on it.

### 2. The story in still pictures

**This is the version that must exist.**

| Part            | Contains                                                                          |
| --------------- | --------------------------------------------------------------------------------- |
| **Pictures**    | All rest pictures and key pictures, wide and phone, with the corrections from U26 |
| **Star**        | Three final drawings, approved inside their shots                                 |
| **Words**       | Captions, the star's words, the invitation, all as text                           |
| **Control**     | All 19 Continue presses, Back, Pause where needed, keyboard, saved place          |
| **Transitions** | Cuts, the two paper changes as 0.5 s fades, and 6.4 as three fading stills        |
| **Access**      | 19 descriptions, screen reader, reduced motion (the same version)                 |
| **Sound**       | Works without any. Voice is added only if a source exists                         |

**Order of drawing:** star, 5.5, 3.3, the two matching pairs (3.4 with 4.1, 4.3 with 5.1), 5.4, 5.2, then scenes 2, 4, 1 and 6.

**Finished when:** two people who do not know the story go from the first picture to the invitation on a phone, without help, and can say who hung the star and why the branch was empty.

### 3. Tier 1: movement the story needs

One shot at a time, each launched only when it passes.

| Order | Shot | Adds                     | Needs first             |
| ----- | ---- | ------------------------ | ----------------------- |
| 1     | 5.6  | The star's swing         | Star, V-04, B-01        |
| 2     | 3.4  | Colour drains to paper   | Matching pair           |
| 3     | 4.3  | Colour returns           | Matching pair           |
| 4     | 3.3  | Arthur remembers         | R-6, phone test         |
| 5     | 5.4  | The question and the nod | R-9, R-10               |
| 6     | 5.5  | The hanging              | R-11, R-12, B-02        |
| 7     | 6.4  | The long pull-back       | Wide files, memory test |

The first three are light to build, carry little risk and show at once whether the idea works. The last four hold more feeling and more risk.

**Finished when:** each passes the [checklist](MOTION_BIBLE.md#13-how-a-shot-is-judged), and the moving version is judged better than the still.

### 4. Tier 2: movement worth having

1.3 and 1.1, then 2.2, 2.1 and 2.4, then 4.2 and 4.1, then 5.2, 5.1 and 1.4.

### 5. Tier 3: decoration

Snow first, since it helps every outdoor shot. Then the pushes and breaths of 1.2, 2.3 and 6.3. Walking in 3.1 last, or never.

**Snow is the exception to the order.** It is one piece of code, with no drawings. If the phone test goes well it may join step 2.

### 6. Sound

| Order | What                | Needs                             |
| ----- | ------------------- | --------------------------------- |
| 1     | Narration           | A voice (U12)                     |
| 2     | Wind, paper, branch | Licensed recordings               |
| 3     | Piano               | A composer or licence (U10)       |
| 4     | Other sounds        |                                   |
| 5     | Dialogue            | Six right voices, or leave it out |

After recording: put true lengths into the timing list, then check the total again. It must stay under 120 seconds when played straight through.

### 7. Putting it together

Opening page, story, invitation, final environment, messages. The final environment uses the last picture unchanged (V-28).

### 8. Testing, then launch

Every row of the [interaction tables](INTERACTION_SPEC.md#what-one-press-does), all devices, both framings, sound on and off, reduced motion, slow connection.

**Do not launch a movement that has not run on a real iPhone and a real Android.** Launch its still.

## What depends on what

```text
Approval ─┬─ Star ───────────── 5.1 to 6.5
          ├─ Staging fixes ──── every final hold ── runs ── Tier 1 people
          ├─ Town export ────── views ── pairs ──── 3.4, 4.3
          ├─ Phone test ─────── permission for any movement
          └─ Story machine ──── Continue, captions ── still version ── launch
Voice source ── recording ── true timings ── final check of length
```

**The longest chain:** approval, star, 5.5 as a still, its runs, phone test. Draw 5.5 early.

## What can run side by side

| Work                              | Does not need                                |
| --------------------------------- | -------------------------------------------- |
| Story machine, captions, keyboard | Any final picture. Storyboard panels will do |
| Painting the town                 | The star or people                           |
| Finding a voice and music         | Anything                                     |
| Written descriptions              | Final pictures                               |
| Private messages                  | Any of this                                  |
| Phone test                        | Final pictures                               |

Not side by side: runs before holds are approved, and timing before the voice is recorded.

## Checking each scene

| Scene | Show someone and ask                  | Must also pass                                                         |
| ----- | ------------------------------------- | ---------------------------------------------------------------------- |
| 1     | "What is different about the tree?"   | First view under the loading limits. The bus arrives, the driver stays |
| 2     | "Did he ask for it?"                  | Pastry always in someone's hand. The fold is not a lesson              |
| 3     | "What happened to him just then?"     | 3.3 with no sound. The dissolve lines up                               |
| 4     | "Where are we, and when?"             | June's hand stays. Branch within 2 pixels                              |
| 5     | "Who hung the star? Did anyone help?" | Words read at 320 pixels. Swing crosses the cut                        |
| 6     | "Where is the star now?"              | No reload on a phone. Nobody takes the invitation for a button         |

For every scene: wide, phone, reduced motion, sound off, keyboard, ten quick presses, page hidden and shown again.

## Where to cut

Cut from the top. Each line leaves a whole story.

1. All Tier 3
2. Dialogue voices
3. Music
4. Tier 2
5. Play it through
6. Narration voice
7. 6.4, then 5.5, 5.4 and 3.3 as movement
8. 5.6, 4.3 and 3.4 as movement

**Never cut:** any of the six scenes, any of the words, a key picture, captions, the phone version, reduced motion, or testing on a real phone.
