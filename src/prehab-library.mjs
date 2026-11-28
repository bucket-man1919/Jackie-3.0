// Exercise timing and routine order migrated from Jackie 2.0 v4.1.
export const exercises={
  "catcow": {
    "name": "Cat–Cow",
    "dose": "8 slow reps · move the whole spine",
    "pos": "floor",
    "type": "reps",
    "reps": 8,
    "up": 3,
    "hold": 0,
    "down": 3,
    "snack": true,
    "tag": "Mobility"
  },
  "hipflexor": {
    "name": "Half-Kneeling Hip-Flexor Stretch (active)",
    "dose": "5 reps each side · tuck the pelvis + squeeze the glute, hold ~8s, relax — fire the glute as you stretch",
    "pos": "floor",
    "type": "reps",
    "reps": 5,
    "up": 2,
    "hold": 8,
    "down": 2,
    "eachSide": true,
    "snack": true,
    "tag": "APT"
  },
  "glutebridge": {
    "name": "Glute Bridge",
    "dose": "12 reps · 2s up, 2s squeeze, 2s down",
    "pos": "floor",
    "type": "reps",
    "reps": 12,
    "up": 2,
    "hold": 2,
    "down": 2,
    "snack": true,
    "tag": "Glute"
  },
  "clamshell": {
    "name": "Clamshell",
    "dose": "12 reps each side · slow, hips still",
    "pos": "floor",
    "type": "reps",
    "reps": 12,
    "up": 2,
    "hold": 1,
    "down": 2,
    "eachSide": true,
    "snack": true,
    "tag": "Glute"
  },
  "deadbug": {
    "name": "Dead Bug",
    "dose": "8 reps · low back stays down",
    "pos": "floor",
    "type": "reps",
    "reps": 8,
    "up": 2,
    "hold": 0,
    "down": 2,
    "snack": true,
    "tag": "Core"
  },
  "pelvictilt": {
    "name": "Supine Pelvic Tilt",
    "dose": "10 reps · gently flatten the low back into the floor, 2s hold — learn neutral",
    "pos": "floor",
    "type": "reps",
    "reps": 10,
    "up": 2,
    "hold": 2,
    "down": 2,
    "snack": true,
    "tag": "APT"
  },
  "activehipflexor": {
    "name": "Active Half-Kneeling Hip-Flexor Stretch",
    "dose": "6 reps each side · tuck the tailbone + squeeze that glute, hold ~10s, ease forward, relax — fire the glute as you stretch",
    "pos": "floor",
    "type": "reps",
    "reps": 6,
    "up": 2,
    "hold": 10,
    "down": 2,
    "eachSide": true,
    "snack": true,
    "tag": "APT"
  },
  "slbridge": {
    "name": "Single-Leg Glute Bridge",
    "dose": "8 reps each side · hips level, 2s squeeze",
    "pos": "floor",
    "type": "reps",
    "reps": 8,
    "up": 2,
    "hold": 2,
    "down": 2,
    "eachSide": true,
    "snack": true,
    "tag": "Glute"
  },
  "bandedbridge": {
    "name": "Banded Glute Bridge",
    "dose": "15 reps · band above knees, push knees out, 5s squeeze at top — build toward 20 reps / 10s. Glute strength (evening, once back is calm)",
    "pos": "floor",
    "type": "reps",
    "reps": 15,
    "up": 2,
    "hold": 5,
    "down": 2,
    "snack": true,
    "tag": "Glute"
  },
  "birddog": {
    "name": "Bird Dog (McGill)",
    "dose": "6 → 4 → 2 · alternate opposite arm/leg each rep · 10s holds, rest between reps",
    "pos": "floor",
    "type": "reps",
    "sets": [
      6,
      4,
      2
    ],
    "up": 2,
    "hold": 10,
    "down": 1,
    "repRest": 4,
    "rest": 25,
    "snack": false,
    "tag": "Core"
  },
  "curlup": {
    "name": "Curl-Up (McGill)",
    "dose": "6 → 4 → 2 · 10s holds · relax all the way down between reps · switch knee each set",
    "pos": "floor",
    "type": "reps",
    "sets": [
      6,
      4,
      2
    ],
    "up": 1,
    "hold": 10,
    "down": 1,
    "repRest": 4,
    "rest": 25,
    "snack": false,
    "tag": "Core"
  },
  "sideplank": {
    "name": "Side Plank (McGill)",
    "dose": "6 → 4 → 2 · alternate sides each set · 10s holds, “squat hips up”, come down between reps",
    "pos": "floor",
    "type": "reps",
    "sets": [
      6,
      4,
      2
    ],
    "up": 1,
    "hold": 10,
    "down": 1,
    "eachSide": true,
    "altSides": true,
    "repRest": 3,
    "rest": 12,
    "snack": false,
    "tag": "Core"
  },
  "figure4": {
    "name": "Supine figure-4 stretch",
    "dose": "30s each side · SI-friendly",
    "pos": "floor",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Hip"
  },
  "squat": {
    "name": "Bodyweight Squat",
    "dose": "10 reps · 2s down, pause, 2s up",
    "pos": "standing",
    "type": "reps",
    "reps": 10,
    "up": 2,
    "hold": 1,
    "down": 2,
    "descend": true,
    "snack": true,
    "tag": "Legs"
  },
  "calfraise": {
    "name": "Standing Calf Raise",
    "dose": "15 reps · 1s up, 1s squeeze, 2s down",
    "pos": "standing",
    "type": "reps",
    "reps": 15,
    "up": 1,
    "hold": 1,
    "down": 2,
    "snack": true,
    "tag": "Calf"
  },
  "hiphinge": {
    "name": "Hip Hinge",
    "dose": "8 reps · butt back, flat back",
    "pos": "standing",
    "type": "reps",
    "reps": 8,
    "up": 2,
    "hold": 0,
    "down": 2,
    "snack": true,
    "tag": "Hinge"
  },
  "balance": {
    "name": "Single-Leg Balance",
    "dose": "30s each side · soft knee",
    "pos": "standing",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Balance"
  },
  "wallsit": {
    "name": "Wall Sit",
    "dose": "30s hold · thighs toward parallel",
    "pos": "standing",
    "type": "hold",
    "seconds": 30,
    "snack": true,
    "tag": "Legs"
  },
  "standham": {
    "name": "Standing Hamstring Stretch",
    "dose": "30s each side · hinge, flat back",
    "pos": "standing",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Hamstring"
  },
  "quadstr": {
    "name": "Standing Quad Stretch",
    "dose": "30s each side · knees together",
    "pos": "standing",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Quad"
  },
  "calfstr": {
    "name": "Calf Stretch on Wall",
    "dose": "30s each side · heel down",
    "pos": "standing",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Calf"
  },
  "anklewall": {
    "name": "Ankle Rock (Knee-to-Wall)",
    "dose": "10 reps each side · heel down",
    "pos": "standing",
    "type": "reps",
    "reps": 10,
    "up": 2,
    "hold": 1,
    "down": 1,
    "eachSide": true,
    "snack": true,
    "tag": "Dorsiflexion"
  },
  "glutesqz": {
    "name": "Standing Glute Squeeze",
    "dose": "10 reps · 3s hard squeeze — tucks the pelvis, fights the arch",
    "pos": "standing",
    "type": "reps",
    "reps": 10,
    "up": 1,
    "hold": 3,
    "down": 1,
    "snack": true,
    "tag": "APT"
  },
  "standtilt": {
    "name": "Standing Pelvic Tilt (Wall)",
    "dose": "10 reps · back to a wall, gently flatten the low back toward it — neutral while standing",
    "pos": "standing",
    "type": "reps",
    "reps": 10,
    "up": 2,
    "hold": 2,
    "down": 2,
    "snack": true,
    "tag": "APT"
  },
  "footprop": {
    "name": "Foot-Prop Reset",
    "dose": "30s each foot · prop a foot up in front, let the low back soften",
    "pos": "standing",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "APT"
  },
  "seatfig4": {
    "name": "Seated Figure-4 Stretch",
    "dose": "30s each side · ankle on knee, lean",
    "pos": "sitting",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Hip"
  },
  "seatham": {
    "name": "Seated Hamstring Stretch",
    "dose": "30s each side · extend leg, reach",
    "pos": "sitting",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Hamstring"
  },
  "seattwist": {
    "name": "Seated Thoracic Rotation",
    "dose": "6 reps each side · open the chest",
    "pos": "sitting",
    "type": "reps",
    "reps": 6,
    "up": 1,
    "hold": 2,
    "down": 1,
    "eachSide": true,
    "snack": true,
    "tag": "T-Spine"
  },
  "neckstr": {
    "name": "Neck Side Stretch",
    "dose": "30s each side · ear to shoulder",
    "pos": "sitting",
    "type": "hold",
    "seconds": 30,
    "eachSide": true,
    "snack": true,
    "tag": "Neck"
  },
  "seatglute": {
    "name": "Seated Glute Squeeze",
    "dose": "10 reps · 3s squeeze, sit tall",
    "pos": "sitting",
    "type": "reps",
    "reps": 10,
    "up": 1,
    "hold": 3,
    "down": 1,
    "snack": true,
    "tag": "Glute"
  },
  "ankcircle": {
    "name": "Ankle Circles",
    "dose": "20s each side · slow, full circles",
    "pos": "sitting",
    "type": "hold",
    "seconds": 20,
    "eachSide": true,
    "snack": true,
    "tag": "Ankle"
  },
  "tspine": {
    "name": "T-Spine Rotation (Quadruped)",
    "dose": "6 each side · reach one hand under, rotate, brief hold — mid-back mobility (foundation first)",
    "pos": "floor",
    "type": "reps",
    "reps": 6,
    "up": 2,
    "hold": 2,
    "down": 1,
    "eachSide": true,
    "snack": false,
    "tag": "T-Spine"
  },
  "bandedw": {
    "name": "Banded W",
    "dose": "15 reps · elbows tucked at ribs, rotate hands out against the band, 1–2s hold — cuff + lower trap",
    "pos": "standing",
    "type": "reps",
    "reps": 15,
    "up": 1,
    "hold": 2,
    "down": 1,
    "snack": false,
    "tag": "Shoulder"
  },
  "erpress": {
    "name": "External Rotation Press",
    "dose": "8 reps · band: row → rotate out → press overhead, pause each — overhead-position stability",
    "pos": "standing",
    "type": "reps",
    "reps": 8,
    "up": 2,
    "hold": 3,
    "down": 2,
    "snack": false,
    "tag": "Shoulder"
  },
  "scappush": {
    "name": "Scap Push-Ups",
    "dose": "10 reps · arms straight, push the floor away then let the blades come together — serratus (incline if needed)",
    "pos": "floor",
    "type": "reps",
    "reps": 10,
    "up": 2,
    "hold": 1,
    "down": 2,
    "snack": false,
    "tag": "Shoulder"
  },
  "inclineplank": {
    "name": "Incline Plank Hold",
    "dose": "hands elevated, clean hold ~20s — repeat for 2–3 sets, stop before the shake",
    "pos": "floor",
    "type": "hold",
    "seconds": 20,
    "snack": false,
    "tag": "Shoulder"
  }
};
export const routines={
  "morning": [
    "catcow",
    "hipflexor",
    "glutebridge",
    "clamshell",
    "deadbug"
  ],
  "midday": [
    "tspine",
    "bandedw",
    "erpress",
    "scappush",
    "inclineplank"
  ],
  "eveprep": [
    "pelvictilt",
    "activehipflexor",
    "glutebridge",
    "clamshell"
  ],
  "evening": [
    "curlup",
    "sideplank",
    "birddog"
  ]
};
export const pyramids={short:[3,2,1],medium:[5,3,1],full:[6,4,2]};
