const machinesData = [
  {
    id: "1",
    name: "Chest Press",
    image: {
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
      id: "seed-chest-press",
    },
    muscle: ["chest", "triceps", "shoulders"],
    bodyType: "upper body",
    state: "working",
    categories: "fit",
    description:
      "A strength machine designed to target the chest muscles while also engaging the triceps and front shoulders.",
    howToUse:
      "1. Adjust the seat so the handles are aligned with your mid-chest.\n2. Sit with your back firmly against the pad.\n3. Grip the handles with both hands.\n4. Push forward until your arms are almost fully extended.\n5. Slowly return to the starting position.",
    safetyTips:
      "1. Avoid locking your elbows.\n2. Keep your back against the pad.\n3. Start with a manageable weight.",
    difficulty: "beginner",
  },
  {
    id: "2",
    name: "Pec Deck Fly",
    image: {
      url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
      id: "seed-pec-deck",
    },
    muscle: ["chest"],
    bodyType: "upper body",
    state: "working",
    categories: "fit",
    description:
      "An isolation machine that targets the chest muscles through a controlled fly movement.",
    howToUse:
      "1. Adjust the seat so the handles are at chest level.\n2. Sit with your back against the pad.\n3. Place your forearms or hands on the pads.\n4. Bring your arms together in front of your chest.\n5. Slowly return to the starting position.",
    safetyTips:
      "1. Avoid stretching your arms too far backward.\n2. Use controlled movements.\n3. Do not use excessive weight.",
    difficulty: "beginner",
  },
  {
    id: "3",
    name: "Lat Pulldown",
    image: {
      url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600",
      id: "seed-lat-pulldown",
    },
    muscle: ["back", "biceps"],
    bodyType: "upper body",
    state: "working",
    categories: "fit",
    description:
      "A pulling machine that primarily targets the latissimus dorsi while engaging the biceps and upper back.",
    howToUse:
      "1. Adjust the thigh pad to secure your legs.\n2. Sit facing the machine.\n3. Grip the bar slightly wider than shoulder-width.\n4. Pull the bar down toward your upper chest.\n5. Slowly extend your arms to return the bar.",
    safetyTips:
      "1. Pull the bar toward your chest, not behind your neck.\n2. Avoid swinging your body.\n3. Keep your movements controlled.",
    difficulty: "beginner",
  },
  {
    id: "4",
    name: "Biceps Curl Machine",
    image: {
      url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600",
      id: "seed-biceps-curl",
    },
    muscle: ["biceps"],
    bodyType: "upper body",
    state: "working",
    categories: "fit",
    description:
      "An isolation machine designed to strengthen the biceps through controlled elbow flexion.",
    howToUse:
      "1. Adjust the seat so your elbows align with the machine's pivot point.\n2. Rest your upper arms on the pad.\n3. Grip the handles firmly.\n4. Curl the handles upward.\n5. Slowly lower the handles to the starting position.",
    safetyTips:
      "1. Keep your upper arms against the pad.\n2. Avoid using momentum.\n3. Do not fully lock your elbows.",
    difficulty: "beginner",
  },
  {
    id: "5",
    name: "Triceps Pushdown",
    image: {
      url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
      id: "seed-triceps-pushdown",
    },
    muscle: ["triceps"],
    bodyType: "upper body",
    state: "working",
    categories: "fit",
    description:
      "A cable-based exercise station that targets the triceps by extending the elbows against resistance.",
    howToUse:
      "1. Attach a straight bar or rope to the cable.\n2. Stand facing the machine.\n3. Grip the attachment with both hands.\n4. Keep your elbows close to your sides.\n5. Push the attachment downward.\n6. Slowly return to the starting position.",
    safetyTips:
      "1. Keep your elbows stationary.\n2. Avoid leaning your body weight onto the cable.\n3. Use a controlled range of motion.",
    difficulty: "beginner",
  },
  {
    id: "6",
    name: "Leg Press",
    image: {
      url: "https://images.unsplash.com/photo-1534368270820-9de3d8053204?w=600",
      id: "seed-leg-press",
    },
    muscle: ["quadriceps", "glutes", "hamstrings"],
    bodyType: "lower body",
    state: "working",
    categories: "fit",
    description:
      "A compound lower-body machine that develops the quadriceps, glutes, and hamstrings.",
    howToUse:
      "1. Sit with your back and hips against the seat.\n2. Place your feet shoulder-width apart on the platform.\n3. Release the safety handles.\n4. Lower the platform by bending your knees.\n5. Push through your feet to return to the starting position.",
    safetyTips:
      "1. Never lock your knees at the top.\n2. Keep your lower back against the seat.\n3. Do not lower the platform beyond your comfortable range.",
    difficulty: "intermediate",
  },
  {
    id: "7",
    name: "Leg Extension",
    image: {
      url: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=600",
      id: "seed-leg-extension",
    },
    muscle: ["quadriceps"],
    bodyType: "lower body",
    state: "under maintenance",
    categories: "fit",
    description:
      "An isolation machine that targets the quadriceps through knee extension.",
    howToUse:
      "1. Adjust the seat and backrest.\n2. Position the padded roller above your ankles.\n3. Grip the handles beside the seat.\n4. Extend your legs until they are nearly straight.\n5. Slowly lower the weight to the starting position.",
    safetyTips:
      "1. Avoid locking your knees.\n2. Do not use excessive weight.\n3. Perform the movement slowly.",
    difficulty: "beginner",
  },
  {
    id: "8",
    name: "Treadmill",
    image: {
      url: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600",
      id: "seed-treadmill",
    },
    muscle: ["quadriceps", "hamstrings", "glutes", "calves"],
    bodyType: "lower body",
    state: "working",
    categories: "cardio",
    description:
      "A cardiovascular machine used for walking, jogging, and running to improve endurance and cardiovascular fitness.",
    howToUse:
      "1. Stand on the side rails before starting.\n2. Attach the safety clip to your clothing.\n3. Select a comfortable walking speed.\n4. Step onto the moving belt carefully.\n5. Gradually increase speed or incline if needed.\n6. Slow down before stopping the machine.",
    safetyTips:
      "1. Always use the safety clip.\n2. Avoid stepping onto a moving belt from behind.\n3. Do not exceed your fitness level.",
    difficulty: "beginner",
  },
];

module.exports = machinesData;
