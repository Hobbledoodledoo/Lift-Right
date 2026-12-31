/* All the website's content. To add an exercise, copy one block in EXERCISES. */

const GROUPS = [
  { title: 'Upper body', ids: ['chest', 'shoulders', 'biceps', 'triceps', 'forearms'] },
  { title: 'Back', ids: ['lats', 'upperback', 'lowerback'] },
  { title: 'Core', ids: ['core', 'abs', 'obliques'] },
  { title: 'Lower body', ids: ['quads', 'hamstrings', 'glutes', 'adductors', 'abductors', 'calves'] }
];

const MUSCLES = {
  chest: ['Chest', 'Your chest has two main regions below the collarbone. The clavicular head sits closest to your collarbone and helps lift your arm forward and upward. The sternal head is the larger of the two and helps pull a raised arm down and back toward your ribs. Both bring your arm across your body.'],
  shoulders: ['Shoulders', 'Your front delts lift your arm forward and overhead. Your side delts raise your arm out to the side. The rear delts are also part of the shoulder, but you will find them in the Upper back section.'],
  biceps: ['Biceps', 'The biceps are at the front of your upper arm and make up about one third of it. They have a short head and a long head, and both help you bend your elbow. Underneath is the brachialis, a separate muscle that helps you curl with any hand position.'],
  triceps: ['Triceps', 'The triceps are at the back of your upper arm and make up about two thirds of it. They have three heads (medial, long and lateral). Their main job is to straighten your arm.'],
  forearms: ['Forearms', 'Your forearms contain many small muscles, including the wrist flexors, wrist extensors and brachioradialis. Together they move your wrist, rotate your forearm and give you grip strength.'],
  lats: ['Lats', 'The lats run from your lower back up to your upper arm. They are used in many pulling movements. Training them can make your back look wider and more defined.'],
  upperback: ['Upper back', 'This area includes the middle and lower traps, rhomboids, rear delts and teres major. They work as a team to control your shoulder blades and pull your upper arms backward.'],
  lowerback: ['Lower back (erectors)', 'The erectors are the large muscles that run along your spine. They help you straighten your back and keep your spine stable.'],
  core: ['Core', 'Your core is a group of muscles that includes the abs, obliques and lower back, along with deeper muscles under the abs. It helps keep you stable during many exercises.'],
  abs: ['Abs', 'The abs sit between your chest and your hips. Their main job is to bend your spine forward.'],
  obliques: ['Obliques', 'The internal and external obliques are on the sides of your torso. They help you bend to the side and twist.'],
  quads: ['Quadriceps', 'The quadriceps are four muscles at the front of your thigh: the rectus femoris, vastus intermedius, vastus lateralis and vastus medialis. They straighten your knee.'],
  hamstrings: ['Hamstrings', 'The hamstrings are three muscles at the back of your thigh: the biceps femoris, semitendinosus and semimembranosus. They bend your knee and help move your hips forward.'],
  glutes: ['Glutes', 'The glutes are three muscles: the gluteus maximus, medius and minimus. They drive your hips forward and keep your pelvis steady.'],
  adductors: ['Adductors', 'The adductors are your inner thigh muscles. They pull your legs in toward each other.'],
  abductors: ['Abductors', 'The abductors are on the outer side of your hips and include the gluteus medius and minimus. They move your legs out, away from your body.'],
  calves: ['Calves', 'Your calves include the gastrocnemius and the soleus, which sits underneath it. They let you rise onto your toes.']
};

/* One exercise:
   exercise(name, equipment, primary, secondary, how to do it, extra)
   primary and secondary decide where it shows up. Only primary is counted in the tracker.
   extra can hold: focus (which part of the muscle), also (other helpers), note (safety, shows a *). */
function exercise(name, equipment, primary, secondary, how, extra = {}) {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const list = (text) => (text ? text.split(' ') : []);
  return { id, name, equipment, primary: list(primary), secondary: list(secondary), how, ...extra };
}

const DEADLIFT_NOTE = 'Do every deadlift with good form and never ego lift. This lowers your risk of a serious injury.';
const LOCK_NOTE = 'Do not lock out your knees. Before adding weight, be sure you can lift it comfortably for several repetitions, and build up gradually.';

const EXERCISES = [
  /* Chest */
  exercise('Incline Dumbbell Press', 'Incline bench and dumbbells', 'chest', 'shoulders triceps', 'Set the bench at an incline and choose a suitable weight. Press up, keeping a slight bend in your elbows and your wrists in line with your forearms. Control the weight both up and down.', { focus: 'Clavicular (upper) chest' }),
  exercise('Flat Dumbbell Press', 'Flat bench and dumbbells', 'chest', 'shoulders triceps', 'Lie on a flat bench and press the dumbbells up, keeping a slight bend in your elbows and your wrists in line with your forearms. Lower them with control.', { focus: 'Sternal chest' }),
  exercise('Decline Dumbbell Press', 'Decline bench and dumbbells', 'chest', 'shoulders triceps', 'Secure your legs on a decline bench. Press the dumbbells up with control, keeping your elbows slightly bent.', { focus: 'Lower fibres of the sternal chest' }),
  exercise('Bench Press', 'Bench, barbell and weight plates', 'chest', 'triceps shoulders', 'Lie flat on the bench with your eyes under the bar and your feet planted firmly. Lift the bar off the rack, lower it to your chest with control, then press it back up.', { focus: 'Sternal chest', note: 'Use a spotter, and choose a weight you can control with good technique.' }),
  exercise('Pec Deck', 'Pec deck machine', 'chest', '', 'Choose a weight you can control. Bring your hands together in front of you, as if you are hugging a large tree. Open your arms again slowly.', { focus: 'Sternal chest' }),
  exercise('Cable Flys', 'Two cables with D-handles', 'chest', '', 'Set both handles a little below shoulder height. Step forward into a staggered stance and brace your core. With your chest proud, bring the handles together.', { focus: 'Sternal chest' }),
  exercise('Low-to-High Cable Flys', 'Two cables with D-handles', 'chest', '', 'Set both handles low. Step forward into a staggered stance, brace your core, and bring the handles together at a higher point.', { focus: 'Clavicular (upper) chest' }),
  exercise('High-to-Low Cable Flys', 'Two cables with D-handles', 'chest', '', 'Set both handles high. Step forward into a staggered stance, brace your core, and bring the handles together at a lower point.', { focus: 'Lower fibres of the sternal chest' }),
  exercise('Chest Dips', 'Parallel bars, slightly wider than shoulder width', 'chest', 'triceps', 'Start with straight arms and your shoulders pushed down, away from your ears. Lean your chest forward, bend your knees, lower yourself with control, then press back up.', { focus: 'Sternal chest' }),
  exercise('Seated Chest Press', 'Seated chest press machine', 'chest', 'triceps', 'Set the weight, lift your chest and grip the handles. Press forward with your wrists in line with your forearms, then return slowly.', { focus: 'Sternal chest' }),
  exercise('Push-Ups', 'No equipment', 'chest', 'shoulders triceps core', 'Start in a plank position with your hands slightly wider than your shoulders. Brace your core, bend your elbows to lower your chest, then push back up with your body straight.', { focus: 'Clavicular and sternal chest' }),
  exercise('Incline Smith Machine Press', 'Incline bench, Smith machine and weights', 'chest', 'shoulders triceps', 'Place the bench so the bar lines up with your upper chest. Lift your chest and press up, stopping just short of fully straight arms.', { focus: 'Clavicular and sternal chest' }),

  /* Back */
  exercise('Lat Pulldown', 'Lat pulldown machine with a wide bar', 'lats', 'biceps upperback', 'Grab the bar outside shoulder width and secure your legs under the pad. Pull the bar down to your upper chest without leaning far back, then let it rise slowly.'),
  exercise('Cable Row', 'Cable row machine with a close grip handle', 'lats upperback', 'biceps', 'Plant your feet on the pads with your knees slightly bent. With a straight back, reach forward, then pull until your elbows are level with or behind your torso.'),
  exercise('Dumbbell Shrugs', 'Heavy dumbbells', 'upperback', 'forearms', 'Hold the dumbbells by your hips with straight arms and lean forward slightly. Shrug your shoulders up and pinch your shoulder blades together, then lower.', { focus: 'Upper and middle traps' }),
  exercise('Rear Delt Flies', 'Rear delt fly machine (usually a pec deck)', 'upperback', '', 'Start with the handles almost touching in front of you. With straight or slightly bent arms, open them until your arms are level with your shoulders.', { focus: 'Rear delts' }),
  exercise('Wide Grip Row', 'Cable row machine with a wide grip handle', 'upperback', 'lats', 'Grip outside shoulder width with your knees slightly bent. With a straight back, reach forward, then pull the handle to your stomach.', { focus: 'Rear delts, rhomboids and middle traps' }),
  exercise('Lat Pullover', 'Cable with a rope or V-bar', 'lats', 'upperback chest', 'Set the cable high and lean forward slightly. With your arms straight or slightly bent, pull the handle down to your hips, then return slowly. Do not bend your elbows further.'),
  exercise('Pull-Ups', 'Pull-up bar', 'lats', 'biceps upperback', 'Hang with your hands outside shoulder width. Pull until your chin is over the bar, then lower with control. Do not swing.'),
  exercise('Barbell Rows', 'Barbell and weight plates', 'lats upperback', 'biceps core lowerback', 'Grip just outside shoulder width. Hinge at your hips to about 45 degrees with a flat back, brace your core, and pull the bar to your lower ribs.'),
  exercise('Chest-Supported T-Bar Row', 'T-bar row machine and weight plates', 'lats upperback', 'biceps lowerback', 'Rest your chest on the pad, with its top edge below your collarbone. Use a wide grip, pull with your elbows out, and squeeze your shoulder blades together at the top.'),
  exercise('Kelso Shrugs', 'Incline bench and dumbbells', 'upperback', 'lowerback', 'Lie chest-down on an incline bench with your arms hanging straight. Pinch your shoulder blades together, pause for a second, then lower.', { focus: 'Middle and lower traps and rhomboids' }),
  exercise('Face Pulls', 'Cable machine and rope', 'upperback', 'biceps core', 'Set the rope above shoulder height and lean back with your core braced. Pull toward your face with your elbows out to the sides.', { focus: 'Rear delts, middle and lower traps' }),
  exercise('Single-Arm Lat Pulldown', 'Lat pulldown with two cables and D-handles', 'lats', 'biceps upperback', 'Secure your legs under the pad. With a straight back, pull one handle down toward your chest, return it slowly, and then switch arms.'),

  /* Shoulders */
  exercise('Shoulder Press', 'Machine, or dumbbells and an upright bench', 'shoulders', 'triceps chest', 'Sit upright with the weights just above your shoulders. Press up without locking your elbows, keeping your wrists in line with your forearms, then lower with control.', { focus: 'Front and side delts' }),
  exercise('Lateral Raises', 'Dumbbells or a cable', 'shoulders', '', 'Lean forward slightly and keep a small bend in your elbows. Raise your arms out to the sides until they are level with your shoulders, then lower slowly. With a cable, hold a support with your other hand.', { focus: 'Side delts' }),
  exercise('Front Raises', 'Dumbbells or a cable', 'shoulders', 'chest', 'Stand tall with your core braced. Raise the weight with a straight arm to eye level, then lower it with control.', { focus: 'Front delts' }),
  exercise('Barbell Overhead Press', 'Squat rack, barbell and weight plates', 'shoulders', 'triceps chest', 'Set the rack to your height. Start with the bar at your collarbone, brace, and press it straight overhead. Lower it with control.', { focus: 'Front and side delts', note: 'Set the safety arms correctly and never ego lift.' }),
  exercise('Seated Arnold Press', 'Upright bench and dumbbells', 'shoulders', 'triceps', 'Kick the dumbbells up with your legs and press with your elbows out. Turn your wrists as you move, so your palms face the other way, and reverse the turn on the next part of the repetition.', { focus: 'Front and side delts' }),
  exercise('Incline Dumbbell Front Raises', 'Bench set to about 75 degrees and dumbbells', 'shoulders', 'chest', 'Lean back on the bench with your arms hanging. Raise the dumbbells to shoulder height with straight arms, then lower slowly.', { focus: 'Front delts' }),
  exercise('Seated Dumbbell Lateral Raises', 'Bench and dumbbells', 'shoulders', '', 'Sit with the dumbbells at your sides. With straight or slightly bent arms, raise them to shoulder height without using momentum.', { focus: 'Side delts' }),
  exercise('Upright Rows', 'Barbell, EZ bar or dumbbells', 'shoulders', 'upperback', 'Stand tall and pull the weight up close to your body, leading with your elbows until they reach shoulder height. Lower slowly.', { focus: 'Side delts' }),
  exercise('Smith Machine Overhead Press', 'Smith machine, upright bench and weights', 'shoulders', 'triceps chest', 'Place the bench so the bar travels just in front of your face. Press up, stopping just short of fully straight arms, then lower smoothly.', { focus: 'Front and side delts' }),
  exercise('Plate Front Raises', 'Weight plate', 'shoulders', 'chest', 'Stand with your feet shoulder width apart and hold a plate with both arms straight. Raise it to eye level without swinging, then lower.', { focus: 'Front delts' }),

  /* Biceps */
  exercise('Incline Curl', 'Incline bench and dumbbells', 'biceps', 'forearms', 'Sit back on an incline bench and let your arms hang with your palms facing forward. Curl up without swinging, then lower slowly.', { focus: 'Biceps' }),
  exercise('Hammer Curl', 'Dumbbells', 'biceps forearms', '', 'Hold the dumbbells with your thumbs pointing up. Curl toward your shoulders without jerking, then lower with control.', { focus: 'Brachialis and brachioradialis' }),
  exercise('EZ Bar Curl', 'EZ bar (add plates if needed)', 'biceps', 'forearms', 'Hold the bar at your hips with your palms facing forward. Curl it up without swinging, then lower slowly.', { focus: 'Biceps' }),
  exercise('Cable Curl', 'Cable with a straight or EZ bar', 'biceps', 'forearms', 'Set the cable low. Grip with your palms up, step back and lean back slightly. Curl without momentum, then lower to your hips.', { focus: 'Biceps' }),
  exercise('Bayesian Bicep Curl', 'Cable with a single D-handle', 'biceps', 'forearms', 'Set the cable at its lowest point. Face away, step forward so your arm is behind you, and curl without moving your elbow.', { focus: 'Biceps' }),
  exercise('Cable Hammer Curl', 'Cable with a rope or V-bar', 'biceps forearms', '', 'Set the cable low and grip with your thumbs up. Lean back slightly, curl toward your shoulders, then lower slowly.', { focus: 'Brachialis and brachioradialis' }),
  exercise('Preacher Curl', 'Preacher bench, or a bench and dumbbell', 'biceps', 'forearms', 'Rest the back of your upper arm on the pad with your feet planted. Curl with your palm up. Lower with control and stop just short of fully straight.', { focus: 'Biceps' }),
  exercise('Reverse Curls', 'Cable with a bar, or dumbbells', 'forearms biceps', '', 'Grip with your palms facing down and your wrists in line with your forearms. Curl up and down without swinging.', { focus: 'Brachioradialis and brachialis' }),

  /* Triceps */
  exercise('Tricep Pushdowns', 'Cable machine and any attachment', 'triceps', '', 'Set the cable high. Keep your elbows at your sides, press down until your arms are straight, then let the handle rise slowly. Avoid leaning your body weight on it.', { focus: 'Lateral and medial heads' }),
  exercise('Overhead Extension', 'Cable machine and attachment', 'triceps', '', 'Face away from the cable with the handle overhead. Bend your elbows to lower it toward your neck, then straighten your arms. Keep your elbows close to your head.', { focus: 'Long head' }),
  exercise('Tricep Push-Ups', 'No equipment', 'triceps', 'chest', 'Start in a plank with your hands by your ribs. Lower your chest slowly, then push up until your elbows are straight. Keep your body in a straight line.', { focus: 'All three heads' }),
  exercise('JM Press', 'Smith machine and flat bench', 'triceps', 'shoulders chest', 'Lie so the top of your chest is under the bar and grip at shoulder width. Lower it with your elbows close to your torso and rolling slightly forward, until your forearms meet your biceps, then press.', { focus: 'All three heads', note: 'This is an advanced movement. Set the safety stops and start very light.' }),
  exercise('Tricep Dips', 'Parallel bars at shoulder width', 'triceps', 'shoulders chest', 'Start with straight arms and your shoulders down. Keep your torso upright and your legs bent. Lower until your upper arms are level with the floor, then press up.', { focus: 'All three heads' }),
  exercise('Skull Crushers', 'Flat bench and an EZ bar or barbell', 'triceps', '', 'Lie on the bench holding the bar over your chest with a narrow grip. Keep your upper arms still and bend your elbows to lower the bar toward your forehead, then straighten them.', { focus: 'Long head', note: 'The bar passes over your face, so use a light weight and a spotter while you learn.' }),
  exercise('Close-Grip Bench Press', 'Bench press or Smith machine with weights', 'triceps chest', 'shoulders', 'Grip at shoulder width. Lower the bar to your chest with your elbows close to your torso, then press until your arms are straight.', { focus: 'All three heads', note: 'Use a spotter on a bench press. On a Smith machine, set the safety stops.' }),

  /* Forearms */
  exercise('Barbell Wrist Curls', 'Flat bench and barbell', 'forearms', '', 'Sit and rest your forearms on the bench with your wrists just past the edge and palms up. Let the bar roll down to your fingertips, then curl it back up with your hands and wrists.', { focus: 'Wrist flexors' }),
  exercise('Reverse Barbell Wrist Curls', 'Flat bench and barbell', 'forearms', '', 'Rest your forearms on the bench with your palms facing down. Lower the bar, then raise your knuckles as high as you comfortably can.', { focus: 'Wrist extensors' }),
  exercise('Farmers Carry', 'Heavy dumbbells or plates', 'forearms upperback core', '', 'Hold a weight at each side, stand upright and walk. Keep going for a set time or until your grip gives out.', { focus: 'Grip and upper traps' }),
  exercise('Static Hold', 'Heavy dumbbells or plates', 'forearms upperback', 'core', 'Stand tall with your feet shoulder width apart and hold the weights until a set time or until your grip gives out.', { focus: 'Grip and wrist flexors' }),
  exercise('Reverse Cable Wrist Curls', 'Cable, straight bar and bench', 'forearms', '', 'Sit facing the cable with your forearms resting on the bench or your thighs, palms down. Raise your knuckles slowly, then lower slowly.', { focus: 'Wrist extensors' }),

  /* Core */
  exercise('Cable Crunches', 'Cable, rope or D-handles, and a mat', 'abs', 'obliques core', 'Kneel and hold the handles near your head. Keep your hips still and curl your upper body down, then return slowly.', { focus: 'Upper abs' }),
  exercise('Plank', 'No equipment', 'core', 'abs obliques glutes', 'Support yourself on your forearms and toes with your body in a straight line. Hold for your chosen time, and stop if you cannot keep good form.'),
  exercise('Russian Twists', 'A weight plate, dumbbell or kettlebell', 'obliques', 'core abs', 'Sit with your back straight and your feet lifted. Turn your torso to move the weight from side to side.'),
  exercise('Leg Raises', 'Roman chair, or no equipment', 'abs', 'obliques core', 'Lie down or support yourself on a roman chair. Slowly raise your legs to hip height or a little above, then lower with control.', { focus: 'Lower abs' }),
  exercise('Side Plank', 'No equipment', 'obliques core', 'glutes abs', 'Lie on your side with your elbow under your shoulder and your feet stacked. Lift your hips until your body is straight. Hold, then switch sides.'),
  exercise('Bicycle Crunches', 'No equipment', 'obliques abs', 'core', 'Lie on your back with your hands behind your head and your legs raised. Turn one elbow toward the opposite knee while you straighten the other leg, then switch.'),
  exercise('Ab Rollouts', 'Ab roller', 'core abs', 'obliques lats', 'Kneel with the roller under your shoulders. Roll out as far as you can without your lower back sagging, pause, then roll back.'),
  exercise('Crunches', 'No equipment', 'abs', 'obliques core', 'Lie on your back with your knees bent and your hands on your torso or behind your head. Curl your shoulders toward your knees without momentum, then lower slowly.', { focus: 'Upper abs' }),

  /* Quadriceps */
  exercise('Leg Extension', 'Leg extension machine', 'quads', '', 'Set the seat so the pad rests between your shin and foot. Straighten your legs, pause for a second, then lower while keeping tension on your thighs.'),
  exercise('Barbell Squats', 'Squat rack, barbell and weight plates', 'quads glutes', 'adductors lowerback calves', 'Rest the bar across your upper back and step out, with your feet slightly wider than your shoulders. Squat until your hips are level with or below your knees, then stand up. Keep your feet planted and the bar moving in a straight line.', { note: 'Set the safety arms just below your lowest bar position, and use a spotter if you are unsure about the weight.' }),
  exercise('Leg Press (Quad Focus)', 'Leg press machine and weights', 'quads', 'glutes adductors hamstrings', 'Set the seat and safety stops. Place your feet low and close together, fully on the plate. Lower until just before your tailbone lifts, then press up.', { note: LOCK_NOTE }),
  exercise('Bulgarian Split Squats', 'Bench, with dumbbells or a Smith machine', 'quads glutes', 'adductors abductors', 'Rest your back foot on a bench. Keeping your body upright, bend your front leg to squat down, then push back up.', { note: 'If you are new, start with body weight only. Place your front foot far enough forward that its heel stays down.' }),
  exercise('Hack Squat', 'Hack squat machine and weights', 'quads', 'glutes adductors calves', 'Stand with your back on the pad and your feet low at shoulder width. Release the safety handles and squat until your thighs are level with the platform or lower, then push up.', { note: 'Do not lock out your knees under heavy weight.' }),
  exercise('Sissy Squats', 'A stable support to hold', 'quads', 'core calves', 'Hold a support and rise onto the balls of your feet. Lean back in a straight line from knees to head as your knees travel forward, then drive back up.', { note: 'This places a lot of stress on your knees. Start with a small range and stop if you feel pain.' }),
  exercise('Zercher Squats', 'Squat rack, barbell and weights', 'quads glutes', 'core biceps forearms lowerback upperback', 'Hold the bar in the crooks of your elbows with your hands together. Step back, feet shoulder width apart, squat until your hips are about level with your knees, then drive up.', { note: 'Pad the bar if it hurts your arms, and set the safety arms correctly.' }),
  exercise('Walking Lunges', 'Dumbbells and space to walk', 'quads glutes', 'adductors hamstrings abductors', 'Holding dumbbells at your sides, step forward and lower your body until both knees are bent to about 90 degrees. Push through your front foot and step into the next lunge.'),
  exercise('Pendulum Squats', 'Pendulum squat machine and weights', 'quads', 'glutes adductors', 'Place your shoulders under the pads and your feet low on the plate. Release the safety lock, lower until your knees are fully bent, then drive up.', { note: 'Do not lock your knees, and never ego lift.' }),
  exercise('Wall Sit', 'A sturdy wall', 'quads', 'glutes calves', 'With your back flat on the wall, walk your feet forward and slide down until your knees are at 90 degrees, above your ankles. Hold for your chosen time.'),

  /* Hamstrings */
  exercise('Seated Leg Curl', 'Leg curl machine', 'hamstrings', 'calves', 'Rest the back of your ankles on the pad and hold the handles to stay seated. Curl your legs down and back, then return slowly without losing tension.'),
  exercise('Lying Leg Curl', 'Lying leg curl machine', 'hamstrings', 'calves', 'Lie face down with your knees just off the bench and the pad above your heels. Curl toward your glutes, squeeze briefly, then lower with control.'),
  exercise('Standing Single-Leg Cable Curl', 'Cable and ankle cuff', 'hamstrings', 'calves core', 'Set the cable low. Hold a support, keep your knees level, and curl one heel toward your glutes, then lower slowly.'),
  exercise('Stiff Leg Deadlift (SLDL)', 'Barbell and weight plates', 'hamstrings glutes', 'lowerback abductors calves core', 'Stand with the bar over the middle of your feet. Keep your knees straight or very slightly bent and your back flat. Push your hips back to lower the bar, only as far as your back stays flat, then drive your hips forward.', { note: DEADLIFT_NOTE }),
  exercise('Romanian Deadlift (RDL)', 'Barbell and weight plates', 'hamstrings glutes lowerback', 'adductors upperback forearms', 'Stand holding the bar with your knees slightly bent and your back flat. Push your hips back with the bar close to your legs. Lower only as far as your back stays flat, then drive your hips forward.', { note: DEADLIFT_NOTE }),
  exercise('Good Mornings', 'Barbell in a squat rack or Smith machine', 'hamstrings lowerback', 'glutes adductors core', 'Rest the bar on your upper back with your knees slightly bent. Brace and push your hips back until your torso is nearly level with the floor, keeping your back flat. Drive your hips forward to stand.', { note: 'Set the safety arms, and try the movement without weight first.' }),
  exercise('Trap Bar Deadlift', 'Trap bar and weights', 'glutes quads hamstrings', 'lowerback upperback forearms', 'Stand inside the bar with your feet about hip width apart. Grip the handles, flatten your back, brace, and stand up tall without leaning back. Lower with control.', { note: DEADLIFT_NOTE }),

  /* Glutes and lower back */
  exercise('Conventional Deadlift', 'Barbell and weight plates', 'glutes lowerback', 'hamstrings quads upperback forearms core', 'Stand with the bar over the middle of your feet. Grip it outside your legs, lift your chest and flatten your back. Brace and drive through your feet until you stand tall, then lower with control.', { note: DEADLIFT_NOTE }),
  exercise('Back Extensions', 'Back extension bench', 'lowerback glutes', 'hamstrings upperback core', 'Set the pad just below your hip bones. Keep your back straight and your core braced. Bend forward at the hips, then squeeze your glutes and lower back to return to a straight line. Hold a plate to make it harder.'),
  exercise('Hip Thrusts', 'Bench with a barbell, or a machine', 'glutes', 'hamstrings quads adductors core', 'Rest your upper back on a bench with the padded bar across your hips. Tuck your chin, push through your feet until your torso and thighs form a straight line, squeeze, then lower.'),
  exercise('Cable Glute Kickbacks', 'Cable and ankle cuff', 'glutes', 'hamstrings abductors core', 'Set the cable low and face it, holding the frame. Lean forward slightly and kick one leg back and up until your glute fully tightens, then lower.'),
  exercise('Leg Press (Glute Focus)', 'Leg press machine and weights', 'glutes', 'quads adductors', 'Place your feet high on the plate, wider than your shoulders. Lower until just before your tailbone lifts, then press up.', { note: LOCK_NOTE }),
  exercise('Sumo Deadlift', 'Barbell and weight plates', 'glutes adductors', 'quads lowerback upperback forearms core', 'Stand wide with your toes turned out and the bar over the middle of your feet. Grip inside your legs, push your knees out, flatten your back and stand tall. Lower slowly.', { note: DEADLIFT_NOTE }),

  /* Calves */
  exercise('Standing Calf Raise', 'Smith machine and a step', 'calves', '', 'Stand with the front of your feet on the step and your legs straight. Let your heels drop for a stretch, rise as high as you can, and pause.', { focus: 'Gastrocnemius', note: 'Set the safety stops correctly and choose a weight you can control.' }),
  exercise('Sitting Calf Raise', 'Calf raise machine, or a bench, step and plates', 'calves', '', 'Sit with the weight resting on your knees and the front of your feet raised. Lower your heels, push up, and pause.', { focus: 'Soleus' }),
  exercise('Leg Press Calf Raises', 'Leg press machine and weights', 'calves', '', 'Place the front of your feet on the plate with your heels off it and your knees slightly bent. Push through your toes, then lower your heels and pause.', { focus: 'Gastrocnemius', note: 'Keep the safety stops engaged the whole time.' }),

  /* Adductors and abductors */
  exercise('Adductor Machine', 'Adductor machine', 'adductors', '', 'Adjust the seat to fit you. Press your knees together, then let them move apart slowly without losing tension.'),
  exercise('Abductor Machine', 'Abductor machine', 'abductors', '', 'Adjust the seat to fit you. Push your knees apart, then bring them back together slowly without losing tension.'),
  exercise('Cable Hip Adductions', 'Cable and ankle cuff', 'adductors', '', 'Stand side-on with the cuff on the leg nearest the cable. Pull that leg across the front of your standing leg, keeping your torso upright, then return slowly.'),
  exercise('Cable Hip Abductions', 'Cable and ankle cuff', 'abductors', '', 'Stand side-on with the cuff on the leg farthest from the cable. Sweep that leg out to the side, keeping your torso upright, then return slowly.')
];

/* Each section: [heading, grey intro, [[title, text], ...]]. Blank lines in text make new paragraphs. */
const RECOMMENDATIONS = [
  ['Training fundamentals', 'The key words you will see across Lift Right.', [
    ['Repetitions (reps)', 'A repetition is one complete movement of an exercise. For example, 3 sets of 10 repetitions means 10 in a row, a rest, and then two more rounds, for 30 repetitions in total.'],
    ['Sets', 'A set is a group of repetitions done one after another without resting.'],
    ['Training volume', 'Training volume is the amount of work you do in a workout or a week. One way to measure it is sets × repetitions × weight. Gradually adding volume over time helps you build muscle and strength.'],
    ['Progressive overload', 'Progressive overload means making your training a little harder over time, so your muscles keep adapting. You can add weight, do more repetitions, or improve your technique and control.'],
    ['Failure', 'Failure is the point where you cannot complete another repetition with proper form.'],
    ['Repetitions in reserve (RIR)', 'This is the number of extra repetitions you could have done before reaching failure. For many sets, stopping with 1 to 3 in reserve works well.'],
    ['Mechanical tension', 'This is the pulling and stretching force on your muscle fibres during a set. It is considered the main driver of muscle growth.'],
    ['Range of motion (ROM)', 'This is how far a joint moves during an exercise. Training through a full, comfortable range of motion helps stimulate muscle growth.'],
    ['Rest periods', 'This is the break between sets. Heavy exercises that use several joints often need 2 to 5 minutes. Lighter exercises that use one joint often need 60 to 90 seconds.'],
    ['Muscle recovery', 'Your muscles repair and grow stronger while you rest and sleep. This often takes about 24 to 72 hours, depending on the workout and the person.'],
    ['Compound exercises', 'These work several muscle groups at once and usually let you lift the most weight. Examples include squats, deadlifts, bench presses and overhead presses.'],
    ['Isolation exercises', 'These target one muscle group. They help with weaker muscles and extra volume. Examples include bicep curls, tricep pushdowns, lateral raises and leg extensions.'],
    ['Hypertrophy training', 'Training aimed at making muscles bigger. It usually uses moderate to higher repetitions, with sets taken close to failure. It also builds strength.'],
    ['Strength training', 'Training aimed at lifting more weight, as powerlifters do. It usually uses heavier weights and fewer repetitions. It also builds muscle.'],
    ['Warm-up sets', 'Lighter sets done before your working sets to practise the movement and prepare your muscles and joints for heavier weight.'],
    ['Working sets', 'The main, challenging sets of an exercise. They use enough weight and effort to drive muscle and strength gains.'],
    ['Training intensity', 'This is how heavy a weight is compared with the most you could lift once, or how close you take a set to failure. It should be hard enough to make progress but not so hard that you cannot recover.'],
    ['Superset', 'Two exercises done back to back with little or no rest, often for opposite muscles such as chest and back. It saves time.'],
    ['Deloading', 'A planned period, usually about a week, with less volume, less intensity or both. It helps you recover from built-up fatigue.'],
    ['Proper technique', 'Good technique lowers your risk of injury and helps the target muscles do the work.'],
    ['Exercise selection', 'Choose exercises that fit your goals and equipment, work the muscle you want, and feel comfortable without pain.'],
    ['Training consistency', 'The most important factor for long-term progress, because your body needs repeated training over time to adapt.']
  ]],
  ['Workout splits', 'Popular ways to divide your training across a week. None is the best for everyone.', [
    ['PPL (Push, Pull, Legs)', 'This split groups muscles by movement. Push days train your chest, shoulders and triceps. Pull days train your back, biceps and rear delts. Leg days train your quadriceps, hamstrings, glutes and calves.\n\nYou can run it 3 days a week, or twice through for 6 days.'],
    ['PPLUL (Push, Pull, Legs, Upper, Lower)', 'This is a 5 day split. You do push, pull and legs early in the week, take a rest day, then finish with an upper body day and a lower body day.\n\nIt suits lifters who want to train each muscle twice a week without going 6 days.'],
    ['Arnold Split', 'This split has three workouts: chest and back, shoulders and arms, and legs. You do them twice, for 6 training days and 1 rest day. It was made popular by Arnold Schwarzenegger.\n\nIt suits lifters who want to focus on their shoulders and arms.'],
    ['FBEOD (Full Body Every Other Day)', 'You train your whole body, then rest the next day, which averages about 3.5 sessions a week. Each workout usually has 1 or 2 exercises for each muscle group.\n\nIt suits lifters who can manage longer sessions.'],
    ['Upper/Lower', 'You alternate between upper and lower body days, for example: upper, lower, rest, upper, lower, rest, rest. Upper days cover your chest, back, shoulders and arms. Lower days cover your legs, glutes, calves and abs.\n\nIt is a balanced choice for many lifters.']
  ]],
  ['General training advice', 'Common questions from new lifters.', [
    ['How do I choose my workout split?', 'Think about how many days you can train, how long each session can be, and how you like to organise your workouts. Your recovery, equipment and goals matter too. Always leave enough rest days.'],
    ['How do I choose exercises?', 'Lift Right suggests the following each time you train these muscles.\n\nUpper body: 2 to 3 chest exercises (cover both heads), 2 for triceps, 2 for biceps (include one for the brachialis), 2 for shoulders (front and side delts), 2 for abs and obliques, 3 to 5 for your back (lats, traps and rear delts, and lower back), and optionally 1 to 2 for forearms.\n\nLower body: 1 calf exercise, 1 hamstring curl, 2 or more quadriceps exercises (such as a press or squat and a leg extension), 1 hip hinge such as an RDL, and 2 for the inner and outer hips.\n\nBeginners can start with fewer and build up.'],
    ['How many sets do I perform?', '10 to 20 hard sets per muscle group each week is a common guideline. Around 10 is a solid target to start with. For most people, 2 to 3 sets per exercise works well.'],
    ['How do I choose repetitions?', 'Match them to your goal. For strength on heavy compound lifts, about 3 to 6 repetitions. For muscle growth, about 6 to 12 works well for most exercises. For muscular endurance, about 12 to 20. In each case, the last few repetitions should feel challenging while your form stays good.'],
    ['What weight do I select?', 'Choose a weight you can lift safely with good form. A useful start is 8 to 12 clean repetitions for isolation exercises and 6 to 8 for compound exercises. Spend your first few weeks learning the movements.\n\nIf you get tired across your sets, lower the weight a little so you can keep a full range of motion.'],
    ['How do I progress over time?', 'Ask your body to do slightly more than it is used to.\n\nAdd repetitions: work from the bottom of a range to the top, such as 8 up to 12.\n\nAdd load: once you reach the top with good technique, increase the weight by the smallest step.\n\nImprove control: use the same weight and repetitions with a slower lowering phase and no momentum.'],
    ['Why does consistency matter?', 'Lifting provides the spark for muscle growth, but real change comes from repeating it over months and years. Regular practice also helps you master each movement, which makes you stronger.'],
    ['Why does recovery matter?', 'Lifting creates stress in your muscles. They repair and adapt while you sleep and rest. Take at least 1 rest day a week (many beginners do well with 2 or more) and aim for 7 to 9 hours of sleep a night.']
  ]]
];

const stretch = (name, how, muscles, amount, when, care) => [name, `${how}\n\nMuscles: ${muscles}\nHow much: ${amount}\nWhen: ${when}\nTake care: ${care}`];

const STRETCHES = [
  ['Dynamic stretches', 'Active, controlled movements to do before training.', [
    stretch('Leg Swings', 'Hold a wall for balance. Swing your outside leg forward and back, or swing it side to side across the front of your body.', 'hip flexors, hamstrings, glutes, calves, adductors and abductors', '10 to 15 swings per leg, 1 to 2 sets', 'before lower body workouts, running or sprinting', 'start small. Do not kick hard or arch your lower back to swing higher.'),
    stretch('Arm Circles', 'Hold one or both arms straight out and make slow, large circles, then reverse.', 'deltoids, rotator cuff, traps and chest', '10 to 15 circles each way, 1 to 2 sets', 'before any upper body session', 'keep your shoulders relaxed and the movement smooth, especially if you have had shoulder problems.'),
    stretch('Walking Lunges', 'Stand with your hands on your hips. Step forward and lower your body until both knees are bent to about 90 degrees. Push through your front foot and step into the next lunge.', 'quadriceps, glutes, hamstrings, hip flexors and calves', '8 to 12 steps per leg, 1 to 2 sets', 'before lower body sessions, running or field and court sports', 'keep your torso upright, your front knee from caving in and your front heel down.'),
    stretch('Torso Twists', 'Stand with your feet about shoulder width apart and knees slightly bent. With your hands near your chest and elbows at shoulder height, rotate smoothly from side to side, letting your back heel pivot.', 'obliques, core, lower back, chest and shoulders', '10 to 15 twists per side, or 20 to 30 seconds, 1 to 2 sets', 'before full body or upper body sessions, running or rotational sports', 'do not whip your spine at the end of a twist.'),
    stretch('High Knees', 'Stand tall with your elbows at 90 degrees and palms down. Jog on the spot, driving each knee up to touch your hand.', 'hips, calves, glutes and core', '20 to 30 seconds', 'at the end of a warm-up, before running or a lower body session', 'do not lean back or stomp.')
  ]],
  ['Static stretches', 'Held positions to do after training.', [
    stretch('Standing Quadriceps Stretch', 'Stand tall and bring one heel toward your glutes, holding your foot with the hand on the same side. Keep your knees together.', 'quadriceps and hip flexors', '15 to 30 seconds, 1 to 2 sets', 'after a leg workout, running or court sports', 'stand upright and do not force your heel.'),
    stretch('Standing Hamstring Stretch', 'Rest one heel slightly in front of you with your toes up and a small bend in that knee. Keep your back straight and hinge forward at your hips.', 'hamstrings and calves', '20 to 30 seconds per leg, 1 to 2 sets', 'after hamstring workouts, running or cycling', 'do not round your back to reach further or lock your knee.'),
    stretch('Chest Doorway Stretch', 'Place your forearms on a doorframe with your elbows at 90 degrees. Step one foot through and lean forward gently.', 'chest, front delts and biceps', '20 to 30 seconds, 1 to 2 sets', 'after upper body sessions or swimming', 'do not shrug, roll your shoulders forward or arch your back.'),
    stretch('Overhead Triceps Stretch', 'Raise one arm overhead and bend the elbow so your hand reaches down your upper back. Use your other hand to gently draw the elbow back and in.', 'triceps, lats and teres major', '15 to 30 seconds per arm, 1 to 2 sets', 'after upper body sessions or throwing sports', 'do not flare your ribs or arch your lower back.'),
    stretch('Standing Calf Stretch', 'Face a wall with your hands on it. Step one foot back, bend your front knee and lean in with your back heel down. Then bend your back knee a little to reach the deeper calf muscle.', 'gastrocnemius and soleus', '20 to 30 seconds per leg in each position, 1 to 2 sets', 'after lower body sessions, running, walking, jumping or cycling', 'point your feet forward and keep your heels down.')
  ]],
  ['Stretching basics', 'How and why to stretch.', [
    ['What is dynamic stretching?', 'Active, controlled movement done before your muscles work hard. It gets blood flowing so you are ready.'],
    ['What is static stretching?', 'Holding a position to stretch a muscle. It is usually done after exercise and can improve your flexibility.'],
    ['Why does warming up matter?', 'It increases blood flow, raises muscle temperature and prepares your joints for harder work.'],
    ['What is flexibility?', 'How far a muscle can lengthen. Static stretching is a common way to improve it.'],
    ['What is mobility?', 'How well you can actively control a joint through its range of motion. Dynamic stretching helps with it.'],
    ['How does stretching fit into a workout?', 'Before training, do 2 to 3 dynamic stretches for the muscles you will use. After training, do 2 to 3 static stretches.'],
    ['How should I stretch on rest days?', 'Keep it light and gentle, with easy holds or mobility work. Do not force a deep stretch.']
  ]],
  ['Recovery & Rest Days', 'Welcome to the recovery section! Here you will find all your recovery and rest day needs.', [
    ['What is a rest day?', 'A scheduled day off from the gym. Take at least 1 rest day a week. Many beginners do well with 2 or more, but everyone recovers differently.'],
    ['Why are rest days important?', 'They give your muscles, tendons and joints time to recover. Lifting sends the signal to build muscle, and the building happens as you rest, so your next session can be stronger.'],
    ['What happens if I do not recover enough?', 'Progress can stall. Tiredness stops you pushing as hard, your form can slip, and your risk of strains and joint or tendon pain goes up.'],
    ['What is active recovery?', 'Keeping a rest day lightly active. It should be far easier than a training day, and it can help reduce stiffness.'],
    ['What is complete rest?', 'A full break from exercise. It is useful after very heavy sessions, during stressful periods, or when a joint or tendon feels irritated.'],
    ['Examples of rest day activities', 'Walking (for example, about 7,000 steps), easy cycling or running, dynamic stretching, foam rolling or a light game of a sport.'],
    ['Why does sleep matter?', 'Much of your repair happens during sleep, including the release of growth hormone. Aim for 7 to 9 hours a night.'],
    ['Why does hydration matter?', 'Muscles are mostly water, and being noticeably dehydrated can reduce your performance. Many adults need about 2.7 to 3.7 litres of total water a day, including water from food and other drinks. Heat and exercise raise your needs.'],
    ['Signs you may not be recovering enough', 'Falling strength, soreness that will not go away, joint or tendon pain, a higher resting heart rate, or getting sick more often. If these continue, talk to a doctor.'],
    ['Why does recovery differ between people?', 'Training experience, the weights you lift, sleep, food, stress and age all play a part.'],
    ['How long between hard sessions?', 'Give a muscle group roughly 48 to 72 hours before training it hard again. The exact time depends on you and the workout.']
  ]]
];

const PLANNER_HELP = [
  ['How to add an exercise', 'Go to the Workout Builder, click a highlighted muscle and press + on an exercise. Choose the day, sets and repetitions.'],
  ['How to edit or remove', 'Press ✎ Edit to change the sets and repetitions. Press ✕ to remove an exercise. You will be asked to confirm.'],
  ['How to move an exercise', 'Drag it onto another day. On a phone, use the “Move to…” menu.'],
  ['How to save and load', 'Save plan stores your week under a name. Load plan shows your saved plans. Loading one replaces the plan on screen, and you will be asked first.'],
  ['How to export', 'Export shows your plan as text you can copy. It also offers a printable page or PDF where your browser allows it.'],
  ['What is weekly training volume?', 'The amount of hard work a muscle does over seven days, usually counted in working sets.'],
  ['How does the tracker count?', 'It adds your planned sets for each exercise’s primary muscles. Secondary muscles are not counted. Tap a muscle to see which exercises make up its total.'],
  ['Why is more not always better?', 'Your body can only recover from so much. Past that point, extra sets add fatigue without adding much growth.'],
  ['Where do rest days go?', 'Leave at least 1 day empty (many beginners do well with 2 or more). Rest fully, or do light activity such as walking, easy cycling or dynamic stretching.']
];
