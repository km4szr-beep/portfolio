// All site copy lives here. Edit this file to update the site.
// Public shop address. While this is empty, the site shows no email link.
export const email = 'buddhamonkey@msn.com'

// Footer profile links. A link with an empty address is not shown.
export const profiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/jason-loveday-151a4a76/'],
  ['GitHub', 'https://github.com/km4szr-beep'],
]

export const figures = [
  ['24 years', 'Army aircraft mechanic, retired 2018'],
  ['3.2 kWh', 'Solar battery bank built from salvaged bus cells'],
  ['24 tests', 'Run to break my own trading ideas. Most broke.'],
  ['2 mounts', 'Star-tracking telescope mounts, built and running'],
]

export const jill = [
  ['Working', 'Voice, face recognition and long-term memory'],
  ['Working', 'Waist lean and twist, tested on hardware'],
  ['Working', '12 of 16 face channels: eyes, brows, cheeks, lips, jaw'],
  ['In progress', 'Eyelids, shoulders and arms'],
]

export const drawings = [
  {
    img: 'home-robot.webp', w: 2000, h: 400, wide: true,
    title: 'Household helper robot',
    text: 'A 1.2 m robot designed from the ground up: wheels first, legs second, on a common waist. Here it lifts a box off the floor in a MuJoCo physics simulation, long before I buy a motor.',
  },
  {
    img: 'actuator.webp', w: 880, h: 600,
    title: 'One actuator, two machines',
    text: 'A brushless motor drives a cycloidal gearbox through a belt. It’s the knee on a walking robot and the steering on my autonomous mower, and I can print it in my own shop.',
  },
  {
    img: 'mold.webp', w: 676, h: 500,
    title: 'Injection mold',
    text: 'One half of a two-part mold for a collar security plate I currently 3D print. The 25 is reversed so it reads correctly on the finished part.',
  },
]

export const builds = [
  ['Astrophotography mounts', 'Built', 'Two star-tracking telescope mounts, OpenAstroTracker and OpenAstroMount, run by an onboard Linux computer with its own hotspot.'],
  ['Printer watchman', 'Built', 'Watches my 3D printers by camera, saves a photo of each first layer and messages me when a print goes wrong.'],
  ['Local AI server No. 1', 'Built', 'A desktop with two older graphics cards, running language models entirely in my shop. It does the thinking for Jill.'],
  ['Solar generator', 'In progress', '24 V, 120 Ah battery built from salvaged A123 hybrid-bus modules. Both cell banks are done; joining and commissioning come next.'],
  ['1974 VW Bus', 'In progress', 'Rebuilding it with my son. The engine is a Type 4 taken out to 1.8 L. Short block is together, heads are next.'],
  ['Electric kayak', 'In progress', 'Twin 3D-printed thrusters on a 12-foot fishing kayak, steered like a tank through a Pixhawk autopilot.'],
  ['Local AI server No. 2', 'In progress', 'The bigger one. A used 18-core Xeon and four Tesla P40 cards planned for 96 GB of video memory, to run large models at home.'],
  ['Autonomous mower', 'In progress', 'Converting a zero-turn to remote control, then supervised autonomy. It steers with the same actuator I designed for a robot’s knee. The safety rules came first. Firmware is drafted and has to survive fault testing before it touches a blade.'],
  ['Full-size K-9', 'Planning', 'The robot dog from Doctor Who, driving and talking. A 12 lb combat bot is giving up its drive motors for the cause. Personal build, not for sale.'],
]

export const web = [
  ['HTML and CSS', 'Finished', 'Page structure, layout and styling.'],
  ['JavaScript', 'Finished', 'The logic that makes a page respond.'],
  ['React', 'In progress', 'Interfaces built from reusable parts. On the bench now.'],
  ['MySQL', 'Up next', 'Databases, so a site can store and recall what it’s told.'],
]

// Web projects. An address without https:// is a page inside this site's public folder.
export const sites = [
  {
    img: 'beans-place.webp', w: 1280, h: 853,
    title: 'The Beans Place',
    text: 'A coffee shop site built in React as class practice, with a cart, a coffee-finder quiz and a store map. The shop isn’t real, so nothing can be ordered.',
    url: 'beans/index.html', code: 'https://github.com/km4szr-beep/beansPlace',
  },
  {
    img: 'build-tracker.webp', w: 896, h: 597,
    title: 'Duender Build Tracker',
    text: 'A React to-do list with a real job: 101 tasks in 13 phases for turning two Ender 3 printers into one CoreXY machine. It saves progress in your browser.',
    url: 'https://lovedayduender.netlify.app', code: 'https://github.com/km4szr-beep/todoList',
  },
]

export const services = [
  ['3D design', 'Bring a sketch, a broken part or a rough measurement. You get a model that can actually be made, drawn in Fusion 360.'],
  ['3D printing', 'Prototypes, working parts and small production runs in PETG and other engineering plastics.'],
  ['Robotics', 'Mechanisms, wiring, motor control and firmware. Backed by combat robots in the 1 lb and 3 lb classes.'],
]
