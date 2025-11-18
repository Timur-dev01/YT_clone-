const videoData = [
  {
    id: 1,
    title: "How to Build a Website with HTML and CSS in 2023",
    channel: "Tech Tutorials",
    views: "1.2M views",
    timestamp: "2 weeks ago",
    duration: "15:42",
    thumbnail: "https://img.youtube.com/vi/4NrvgUFWKVA/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/PSgzGVE0MctcL266s-ytySGW_UjmAiHTpYRvp9srKoicI_eXCEp9c_mwdjGC4ZxQQplD8xlY=s68-c-k-c0x00ffffff-no-rj",
    category: "Computer Science",
  },
  {
    id: 2,
    title: "Learn JavaScript in 1 Hour - Full Beginner's Tutorial",
    channel: "Coding Mastery",
    views: "3.4M views",
    timestamp: "1 month ago",
    duration: "1:02:15",
    thumbnail: "https://img.youtube.com/vi/iACMW42MUII/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/207r8CuD7S06RUx0PVvD90t7juANX5zFehP-4y-yzvHqdtih2z-GkBvJaE2umkU1dRiM1ucfNQ=s68-c-k-c0x00ffffff-no-rj",
    category: "Computer Science",
  },
  {
    id: 3,
    title: "Top 10 Gaming Moments of 2023",
    channel: "Game Central",
    views: "5.7M views",
    timestamp: "3 days ago",
    duration: "18:24",
    thumbnail: "https://img.youtube.com/vi/1Q-VQHByZOA/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/9N2EPodmdYBXmL9v4X1-PQjBKlcHnL-w4J_lMNaZNNR4TLz30FgMWrnzqHPelY0K9RP3DsjA=s68-c-k-c0x00ffffff-no-rj",
    category: "Gaming",
  },
  {
    id: 4,
    title: "Summer Mix 2023 - Best Pop Hits Playlist",
    channel: "Music Wave",
    views: "8.9M views",
    timestamp: "1 week ago",
    duration: "1:45:32",
    thumbnail: "https://img.youtube.com/vi/nKY00hHtIxg/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_l0j0qTJ-jlYsWl0VmZBM09PAdYnzc-_pIaVgH024P1lgk=s68-c-k-c0x00ffffff-no-rj",
    category: "Music",
  },
  {
    id: 5,
    title: "Easy 15-Minute Pasta Recipe for Beginners",
    channel: "Cooking Delight",
    views: "2.3M views",
    timestamp: "5 days ago",
    duration: "12:48",
    thumbnail: "https://img.youtube.com/vi/x2i25PvImCk/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/wP-KwUFEXXo9Q3xTpJcIeCplRgQmuaaJM_tmQfKV2L0EMz-nRtRrvJ_e3c-VuUbH-HKFYuC0ahE=s68-c-k-c0x00ffffff-no-rj",
    category: "Cooking",
  },
  {
    id: 6,
    title: "React JS Crash Course for Beginners",
    channel: "Web Dev Simplified",
    views: "1.8M views",
    timestamp: "2 months ago",
    duration: "42:17",
    thumbnail: "https://img.youtube.com/vi/XYhrKk55O4Q/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/fMLAPAxPPftIxbdofR53QsppcLIHScd3TWZlrpQD4OafMpUy9KWvNouf_dRNBqSQG8MtgKpHzgY=s68-c-k-c0x00ffffff-no-rj",
    category: "Computer Science",
  },
  {
    id: 7,
    title: "LIVE: International Tech Conference 2023",
    channel: "Tech Today",
    views: "456K watching",
    timestamp: "Streaming now",
    duration: "LIVE",
    thumbnail: "https://img.youtube.com/vi/chT3O9hIFvM/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/TvKe2BVs6QVPooPw76qxQwO4PWlR25RJXEcP_hQpHpHsuZh2sNWFVnzAQeRxkp_kzTw48UvNUQ=s68-c-k-c0x00ffffff-no-rj",
    category: "Live",
  },
  {
    id: 8,
    title: "The History of Video Games - Documentary",
    channel: "Documentary Hub",
    views: "4.2M views",
    timestamp: "3 months ago",
    duration: "1:28:54",
    thumbnail: "https://img.youtube.com/vi/V4KI0W8WZys/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/MGWFX8X79ftMAjvQSebUfsdFNMeCsgKoWLFWCOTa1KPvbcETGJR763D8NftiOhq5ciFRb0Wxamo=s68-c-k-c0x00ffffff-no-rj",
    category: "Gaming",
  },
  {
    id: 9,
    title: "Piano Tutorial: Learn to Play 'Moonlight Sonata'",
    channel: "Classical Music Tutorials",
    views: "1.5M views",
    timestamp: "4 weeks ago",
    duration: "28:36",
    thumbnail: "https://img.youtube.com/vi/3CpUunpV2K0/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/kOThGoMRgpKDF3K-Bi3dy2KIoiIjKpnzrdQscMEXYSKnYByYD9Jx7RK5qzP2bF4meccoJFkQqg=s68-c-k-c0x00ffffff-no-rj",
    category: "Music",
  },
  {
    id: 10,
    title: "10 Travel Destinations You Must Visit in 2023",
    channel: "Travel Explore",
    views: "3.7M views",
    timestamp: "2 weeks ago",
    duration: "22:15",
    thumbnail: "https://img.youtube.com/vi/_LmfTX6FQs4/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_knFp36uCy6ISJ8de77PZCayiWgMue71SSNEMnAU5Yzsus=s68-c-k-c0x00ffffff-no-rj",
    category: "Travel",
  },
  {
    id: 11,
    title: "Python for Data Science - Complete Course",
    channel: "Data Science Pro",
    views: "2.1M views",
    timestamp: "1 month ago",
    duration: "3:15:42",
    thumbnail: "https://img.youtube.com/vi/oQMWQYCXlrw/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/xxhCBk49zGzm_akrdSaLgp8PkOiC6ajoA_sgbTt1d288eM0GGAcv1bQ8kRSaiFhm5i7uRrC3VX8=s68-c-k-c0x00ffffff-no-rj",
    category: "Computer Science",
  },
  {
    id: 12,
    title: "The Weekly Gaming Podcast - Episode 45",
    channel: "Game Talk",
    views: "890K views",
    timestamp: "3 days ago",
    duration: "58:23",
    thumbnail: "https://img.youtube.com/vi/EzBnOgkarms/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/bVhDVJPEBrx8noGdAOyR07QSKdlrkKI-2z0CyaBN9lIfMGEA64IrReZD9j_O2yRKS8MEkVAlmDU=s68-c-k-c0x00ffffff-no-rj",
    category: "Podcasts",
  },
  {
    id: 13,
    title: "Top 50 Pop Songs of 2023 (So Far)",
    channel: "Music Charts",
    views: "5.5M views",
    timestamp: "2 weeks ago",
    duration: "1:35:10",
    thumbnail: "https://img.youtube.com/vi/-M3PKd0eNV4/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/cFZN7G6wNtJLGU4ccho-qsQp7RwfphyYneJOkAv9cqakG5jWeKynetsdP89g_jvFvt-10h128zQ=s68-c-k-c0x00ffffff-no-rj",
    category: "Music",
  },
  {
    id: 14,
    title: "Advanced Python Programming Tips",
    channel: "Code Academy",
    views: "1.9M views",
    timestamp: "1 month ago",
    duration: "45:02",
    thumbnail: "https://img.youtube.com/vi/PC6L2YnSOP0/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/Rkkpi9Ei4OUE1z0IXi9VoqX0ehhbHM7QM3LqiClsU3cJsKLpdRndBzxx2YAFuy2_BrLk3NJ_zA=s68-c-k-c0x00ffffff-no-rj",
    category: "Computer Science",
  },
  {
    id: 15,
    title: "Yoga for Beginners - Morning Routine",
    channel: "Healthy Life",
    views: "3.1M views",
    timestamp: "2 weeks ago",
    duration: "20:15",
    thumbnail: "https://img.youtube.com/vi/mguiIT1j-MA/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/bGfFBP0MWzlT0XpRjeBrzmynSRLMO_ggI0Nk4ZeNs0dHko3Vp2z8sPoTHlX3ThneEnL6jNRuD_0=s68-c-k-c0x00ffffff-no-rj",
    category: "Health",
  },
  {
    id: 16,
    title: "Building a Mobile App with Flutter",
    channel: "Dev Tutorials",
    views: "1.7M views",
    timestamp: "3 months ago",
    duration: "1:12:34",
    thumbnail: "https://img.youtube.com/vi/iZQQvj7yt_o/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ds7kTBxGXkD2sTCUhR-N2dvDCkS7zp0pvxy8fnKCtGsNmdkDg08Nr-uUPq7wmUtKhABHuqaws_s=s68-c-k-c0x00ffffff-no-rj",
    category: "Computer Science",
  },
  {
    id: 17,
    title: "Top 5 Football Goals of the Week",
    channel: "Sports Hub",
    views: "2.4M views",
    timestamp: "1 day ago",
    duration: "8:54",
    thumbnail: "https://img.youtube.com/vi/mX_jE18Zuyg/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/NFxoursdYeIii-rdgJi7siLgH413hUE5igeCMPuc2XJcNpnNlgy-IpPXAmfqth8C0iFK9FiU=s68-c-k-c0x00ffffff-no-rj",
    category: "Sports",
  },
  {
    id: 18,
    title: "Meditation Music for Relaxation",
    channel: "Calm Sounds",
    views: "1.1M views",
    timestamp: "2 weeks ago",
    duration: "2:00:00",
    thumbnail: "https://img.youtube.com/vi/BegpQ-M9U4U/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/lfFcIAuoCsKALWp5WC_Qc3IhgkEXWM3QIE2VYBzD7m63mMJ-pMwXX4awMADs6CaS6LHuqboz8Vc=s68-c-k-c0x00ffffff-no-rj",
    category: "Music",
  },
  {
    id: 19,
    title: "How to Edit Photos Like a Pro",
    channel: "Photo Studio",
    views: "1.7M views",
    timestamp: "1 month ago",
    duration: "9:20",
    thumbnail: "https://img.youtube.com/vi/u64urd_0Jj0/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/Y__B5LdSRXEwe8Ck57BWlqA1ks-ZgjUQDl1ljnPc2EbnZsXWCjgx-2HehSMwTr2o5OjU_Xd4=s68-c-k-c0x00ffffff-no-rj",
    category: "Photography",
  },
  {
    id: 20,
    title: "Beginner's Guide to Guitar Chords",
    channel: "Music Lessons",
    views: "2.9M views",
    timestamp: "3 weeks ago",
    duration: "15:48",
    thumbnail: "https://img.youtube.com/vi/3VoVJBd3gZI/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_mGtgeDOindWtAFYWbjIYN3zSZ3mK2ZpCGPyTx_0Rctlts=s68-c-k-c0x00ffffff-no-rj",
    category: "Music",
  },
  {
    id: 21,
    title: "Space Exploration - The Next Frontier",
    channel: "Science Today",
    views: "4.5M views",
    timestamp: "1 month ago",
    duration: "1:20:10",
    thumbnail: "https://img.youtube.com/vi/zsT7NISxMUY/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/em74kkDTTTz3pnYZbO6NSYFXoiMr_Kuaot9leeclVJIoSYBuq7FMTFiGf2UjLAEleO6yh2dqzzY=s68-c-k-c0x00ffffff-no-rj",
    category: "Science",
  },
  {
    id: 22,
    title: "Best Hiking Trails in Europe",
    channel: "Outdoor Adventures",
    views: "3.2M views",
    timestamp: "2 weeks ago",
    duration: "12:50",
    thumbnail: "https://img.youtube.com/vi/0lepZXTEHbc/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_mMbS5BCWR8V-n4S2Lj_8sYJC3Wi1mEeezAWWYUyjEdhss=s68-c-k-c0x00ffffff-no-rj",
    category: "Travel",
  },
  {
    id: 23,
    title: "DIY Home Decor Ideas",
    channel: "Creative Living",
    views: "1.9M views",
    timestamp: "3 weeks ago",
    duration: "22:40",
    thumbnail: "https://img.youtube.com/vi/np_jKrF_mjQ/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/i9l-b_0tw3qTuD8cXm7-lvczUC7FnhTFcgz12bQhY9DWZdzJGD0_4NTSmTzDTCyyuuE9g_UL=s68-c-k-c0x00ffffff-no-rj",
    category: "Lifestyle",
  },
  {
    id: 24,
    title: "How to Grow Your Own Vegetables",
    channel: "Green Thumb",
    views: "1.5M views",
    timestamp: "4 weeks ago",
    duration: "13:15",
    thumbnail: "https://img.youtube.com/vi/TgoepoduCGE/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/bfiwV_LVhYIZLWT-ZgVwIa35i8lmD67PUUVW9JZWe0oq8jPmLfr9yxMKzHm2rlne0ChGXBbA=s68-c-k-c0x00ffffff-no-rj",
    category: "Lifestyle",
  },
  {
    id: 25,
    title: "Latest Tech Reviews - June 2023",
    channel: "Tech Reviews",
    views: "2.7M views",
    timestamp: "1 week ago",
    duration: "27:50",
    thumbnail: "https://img.youtube.com/vi/nqwJDi-z738/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_lAn1_U54h7MFi6y_zBbPAYdB2NF8qpX_c-FSYAZA90yEs=s88-c-k-c0x00ffffff-no-rj",
    category: "Technology",
  },
  {
    id: 26,
    title: "Learn French in 30 Days",
    channel: "Language School",
    views: "3.9M views",
    timestamp: "2 months ago",
    duration: "3:40:00",
    thumbnail: "https://img.youtube.com/vi/53h-6DmEkuU/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/30xscxcMO_k5PRHZC0WcjsKb4cV2KbJHIjIaxvg2BQKeQec_njCCn96464XLkGBYmtuLwOcO=s68-c-k-c0x00ffffff-no-rj",
    category: "Education",
  },
  {
    id: 27,
    title: "How to Build a Gaming PC - Step by Step",
    channel: "Tech Build",
    views: "2.5M views",
    timestamp: "1 month ago",
    duration: "50:12",
    thumbnail: "https://img.youtube.com/vi/JJx0Akfy4Ag/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_mSy0pps5vkcvl9mGJtNIRGfOJGZUIsSxZHIChD8je0=s68-c-k-c0x00ffffff-no-rj",
    category: "Technology",
  },
  {
    id: 28,
    title: "Mastering Chess Strategies",
    channel: "Chess Academy",
    views: "1.8M views",
    timestamp: "2 weeks ago",
    duration: "1:10:45",
    thumbnail: "https://img.youtube.com/vi/yExxtC0tj7w/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/kSGG9GJl2tSpU8w0sZS5VR7DCtE76nzI1-EU8XFoSkwmNOImkJe1XTUFDqeDRNUX2AIGl75SBug=s88-c-k-c0x00ffffff-no-rj",
    category: "Gaming",
  },
  {
    id: 29,
    title: "Daily Workout Routine for Weight Loss",
    channel: "Fitness Pro",
    views: "2.2M views",
    timestamp: "5 days ago",
    duration: "30:20",
    thumbnail: "https://img.youtube.com/vi/j-RpvIuazmc/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/I22Lcyj79n6JCBNhm9i0SIEflqJzfM0wEDfBB7U7QrrlP6kHN6V8NS5_jTbdiMNYiLkP0Om_=s68-c-k-c0x00ffffff-no-rj",
    category: "Health",
  },
  {
    id: 30,
    title: "Understanding Quantum Computing",
    channel: "Science Explained",
    views: "1.3M views",
    timestamp: "1 month ago",
    duration: "25:50",
    thumbnail: "https://img.youtube.com/vi/-gSfDUwO1gM/maxresdefault.jpg",
    channelAvatar:
      "https://yt3.ggpht.com/ytc/AIdro_lYl0spz_nwXfnmy_E3e8cPreLOAUwgTCxmkm5hH_wXYg=s68-c-k-c0x00ffffff-no-rj",
    category: "Science",
  },
];

// const videosContainer = document.querySelector(".videos-container");

// function render(videos) {
//   for (let video of videos) {
//     const videoCard = document.createElement("div");
//     const thumbnailBlock = document.createElement("div");
//     const thumbnail = document.createElement("img");
//     const videDuration = document.createElement("div");
//     const videoInfo = document.createElement("div");
//     const channelAvatarBlock = document.createElement("div");
//     const channelAvatar = document.createElement("img");
//     const videDetailsBlock = document.createElement("div");
//     const videoTitle = document.createElement("h3");
//     const channelName = document.createElement("p");

//     videoCard.classList.add("video-card");
//     thumbnailBlock.classList.add("thumbnail");
//     videDuration.classList.add("video-duration");
//     videoInfo.classList.add("video-info");
//     channelAvatarBlock.classList.add("channel-avatar");
//     videDetailsBlock.classList.add("video-details");
//     videoTitle.classList.add("video-title");
//     channelName.classList.add("channel-name");

//     thumbnail.setAttribute("src", video.thumbnail);
//     channelAvatar.setAttribute("src", video.channelAvatar);

//     videDuration.textContent = video.duration;
//     videoTitle.textContent = video.title;
//     channelName.textContent = video.channel;

//     thumbnailBlock.append(thumbnail, videDuration);
//     channelAvatarBlock.append(channelAvatar);
//     videDetailsBlock.append(videoTitle, channelName);
//     videoInfo.append(channelAvatar, videDetailsBlock);
//     videoCard.append(thumbnailBlock, videoInfo);

//     videosContainer.append(videoCard);
//   }
// }

// render(videoData);

// const searchString = document.querySelector("#search-input");
// const searchButton = document.querySelector(".search-button");

// function searchVideo() {
//   const searchData = String(searchString.textContent);
//   for (const video of videoData) {
//     if (video.title === searchData) {
//       return render(videoData)
//     }
//   }

  
// }

// searchVideo()



const videosContainer = document.querySelector(".videos-container");

function clearContainer() {
  videosContainer.innerHTML = "";
}

function render(videos) {
  for (let video of videos) {
    const videoCard = document.createElement("div");
    const thumbnailBlock = document.createElement("div");
    const thumbnail = document.createElement("img");
    const videDuration = document.createElement("div");
    const videoInfo = document.createElement("div");
    const channelAvatarBlock = document.createElement("div");
    const channelAvatar = document.createElement("img");
    const videDetailsBlock = document.createElement("div");
    const videoTitle = document.createElement("h3");
    const channelName = document.createElement("p");

    videoCard.classList.add("video-card");
    thumbnailBlock.classList.add("thumbnail");
    videDuration.classList.add("video-duration");
    videoInfo.classList.add("video-info");
    channelAvatarBlock.classList.add("channel-avatar");
    videDetailsBlock.classList.add("video-details");
    videoTitle.classList.add("video-title");
    channelName.classList.add("channel-name");

    thumbnail.setAttribute("src", video.thumbnail);
    channelAvatar.setAttribute("src", video.channelAvatar);

    videDuration.textContent = video.duration;
    videoTitle.textContent = video.title;
    channelName.textContent = video.channel;

    thumbnailBlock.append(thumbnail, videDuration);
    channelAvatarBlock.append(channelAvatar);
    videDetailsBlock.append(videoTitle, channelName);
    videoInfo.append(channelAvatarBlock, videDetailsBlock);
    videoCard.append(thumbnailBlock, videoInfo);

    videosContainer.append(videoCard);
  }
}

const searchString = document.querySelector("#search-input");
const searchButton = document.querySelector(".search-button");

function searchVideo() {
  const searchData = searchString.value.toLowerCase();

  const filterVideos = videoData.filter(video =>
    video.title.toLowerCase().includes(searchData)
  );

  clearContainer();
  render(filterVideos);
}

searchButton.addEventListener("click", function (e) {
  e.preventDefault();
  searchVideo();
});

render(videoData);
