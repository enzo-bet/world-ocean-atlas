// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  sea: { n: "Oceans and seas", count: 133, min: 10, person: 0, f: ["Part of", "Basin countries"] },
  bay: { n: "Bays and gulfs", count: 352, min: 15, person: 0, f: ["Part of"] },
  strait: { n: "Straits and channels", count: 182, min: 15, person: 0, f: ["Connects"] },
  reef: { n: "Coral reefs", count: 15, min: 4, person: 0, f: ["Part of"] },
  island: { n: "Islands", count: 811, min: 30, person: 0, f: ["Archipelago", "In body of water"] },
  archipelago: { n: "Archipelagos", count: 215, min: 15, person: 0, f: ["In body of water"] },
  river: { n: "Rivers", count: 677, min: 35, person: 0, f: ["Flows into", "Source"] },
  lake: { n: "Lakes", count: 335, min: 25, person: 0, f: ["Outflow"] },
  waterfall: { n: "Waterfalls", count: 219, min: 12, person: 0, f: ["Located in", "Height"] }
};
