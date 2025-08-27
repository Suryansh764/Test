// Task:
// Write a function analyzeVideos(users) that returns a single object:
    // Total storage used across all users in MB.
    // A flat array of unique tags used in all videos.
    // A mapping of each user → total size of their videos.


const users = [
  {
    id: 1,
    name: "Alice",
    videos: [
      { title: "Intro", size: 80, tags: ["tutorial", "beginner"] },
      { title: "Advanced Tips", size: 120, tags: ["tutorial", "advanced"] }
    ]
  },
  {
    id: 2,
    name: "Bob",
    videos: [
      { title: "Travel Vlog", size: 200, tags: ["travel", "vlog"] },
      { title: "Food Tour", size: 150, tags: ["food", "travel"] }
    ]
  }
];


const analyzeVideos = (users) => {
    const allVideos = users.map(user => user.videos || []).reduce((acc, vids) => 
    acc.concat(vids), []);


const totalSize = allVideos.reduce((sum, v) => sum + (v.size || 0), 0)


const allTags = allVideos.map(v => v.tags || []).reduce((acc, tags) => acc.concat(tags), []);

const uniqueTags =  allTags.filter((tag, i, arr) => arr.indexOf(tag) === i);


const userStorage = users.reduce((acc, user) => {
    const userTotal = (user.videos || []).reduce((sum, vid) => sum + (vid.size || 0), 0);
    acc[user.name] = userTotal;
    return acc;

}, {});


return {totalSize, uniqueTags, userStorage}
}

console.log(analyzeVideos(users));
