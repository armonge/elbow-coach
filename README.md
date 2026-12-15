# Elbow Coach

Daily rehab coach for elbow pain from overuse (lateral or medial epicondylitis, from climbing, lifting, desk work or racket sports), de Quervain's tenosynovitis (`?plan=thumb`), shoulder instability / laxity (`?plan=shoulder`), and non-surgical knee meniscus / ligament irritation (`?plan=knee`). Static web app, no build step, no dependencies.

- **Elbow plan**: pick outer (lateral, tennis elbow) or inner (medial, golfer's elbow) side; the stretch and strength exercises switch to match.
- **Thumb plan** (`?plan=thumb` or the Thumb button at the top): daily rehab routine for de Quervain's tenosynovitis (thumb-side wrist tendons), progressing from gentle thumb glides and isometrics to eccentric loading, pinch/grip strength, and daily task proofing.
- **Shoulder plan** (`?plan=shoulder` or the Shoulder button at the top): 4-stage rehab routine for glenohumeral instability / laxity, progressing from scapular setting and low-range isometrics to mid-range rotator cuff strength, closed-chain stability, and overhead proofing (avoiding passive capsule stretching).
- **Knee plan** (`?plan=knee` or the Knee button at the top): 4-stage non-surgical rehab routine for meniscus / ligament irritation and post-injury recovery, progressing from gentle heel slides and quad activation to shallow closed-chain support, single-leg knee-over-foot control, and stair/daily proofing.
- **Traffic-light load**: morning stiffness/soreness sets green (full session), amber (one set less) or red (gentle first exercise only). A flare-up yesterday caps today at amber.
- **Stages & good days**: 6 good days (green, nothing above 3/10) move you up a stage; a flare-up takes one away.
- **Weights, notes, charts & reports**: track optional weight/resistance on loaded exercises and session notes, view stiffness/grip sparklines, browse peer-reviewed PubMed sources per plan, and open a printable physio report directly in your browser.
- **Optional timer & breaks**: built-in audio metronome for holds and tempos, `/#stretch` for a standalone break (counted per day), and `reminder.ics` for daily elbow calendar reminders.
- **Weekly grip check** (elbow plan): tracks pain-free grip strength alongside your session history.
- **Local storage**: progress stays in your browser (`localStorage`).

Pictures in `img/` are either by BruceBlaus ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons) or AI-generated with Google Gemini, credited under each exercise.

Run: open `index.html`, or `python3 -m http.server` and visit it from your phone.
Test the rules: `node test.js`.

Not medical advice.

License: MIT, see `LICENSE`.
