// /animations/ shows the drawings in assets/animations/ by topic. It exists only under `eleventy --serve`.
module.exports = {
  eleventyExcludeFromCollections: true,
  animationGroups: [
  {"title": "Series", "items": [{"label": "Air quality basics", "name": "series-air-quality-basics"}, {"label": "Bringing images to life with ai", "name": "series-bringing-images-to-life-with-ai"}, {"label": "Building this blog", "name": "series-building-this-blog"}, {"label": "Custom domain email", "name": "series-custom-domain-email"}, {"label": "Free satellite and climate data", "name": "series-free-satellite-and-climate-data"}, {"label": "Getting started with machine learning", "name": "series-getting-started-with-machine-learning"}, {"label": "Google antigravity", "name": "series-google-antigravity"}, {"label": "Publishing research", "name": "series-publishing-research"}, {"label": "Quick tech fixes", "name": "series-quick-tech-fixes"}, {"label": "Raspberry pi setup", "name": "series-raspberry-pi-setup"}, {"label": "Security alerts", "name": "series-security-alerts"}, {"label": "Self driving explained", "name": "series-self-driving-explained"}, {"label": "Sending money across borders", "name": "series-sending-money-across-borders"}, {"label": "Spacex and starlink", "name": "series-spacex-and-starlink"}, {"label": "The cost of ai compute", "name": "series-the-cost-of-ai-compute"}]},
  {
    "title": "Categories",
    "items": [
      {
        "label": "AI",
        "name": "ai"
      },
      {
        "label": "Career & Growth",
        "name": "career-growth"
      },
      {
        "label": "Climate & Environment",
        "name": "climate-environment"
      },
      {
        "label": "Computer Vision",
        "name": "computer-vision"
      },
      {
        "label": "Faith",
        "name": "faith"
      },
      {
        "label": "How-to Guides",
        "name": "how-to-guides"
      },
      {
        "label": "Internet Culture",
        "name": "internet-culture"
      },
      {
        "label": "IoT & Hardware",
        "name": "iot-hardware"
      },
      {
        "label": "Money & Fintech",
        "name": "money-fintech"
      },
      {
        "label": "Music, Film & Books",
        "name": "music-film-books"
      },
      {
        "label": "Research & Learning",
        "name": "research-learning"
      },
      {
        "label": "Science & Technology",
        "name": "science-technology"
      },
      {
        "label": "Security",
        "name": "security"
      },
      {
        "label": "Space & Satellites",
        "name": "space-satellites"
      },
      {
        "label": "Sport",
        "name": "sport"
      },
      {
        "label": "Travel & Places",
        "name": "travel-places"
      },
      {
        "label": "Web & Software",
        "name": "web-software"
      }
    ]
  },
  {
    "title": "Top tags",
    "items": [
      { "label": "Kigali", "name": "kigali" },
      { "label": "Rwanda", "name": "rwanda" },
      { "label": "Research", "name": "research-learning" },
      { "label": "Hugging face", "name": "models" },
      { "label": "Elon Musk", "name": "person" },
      { "label": "Andrew Ng", "name": "teacher" },
      {
        "label": "AI",
        "name": "ai"
      },
      {
        "label": "Machine Learning",
        "name": "machine-learning"
      },
      {
        "label": "Google",
        "name": "search"
      },
      {
        "label": "Computer Vision",
        "name": "computer-vision"
      },
      {
        "label": "Artificial Intelligence",
        "name": "ai"
      },
      {
        "label": "SpaceX",
        "name": "rocket"
      },
      {
        "label": "Python",
        "name": "python"
      },
      {
        "label": "Software engineering",
        "name": "software-engineering"
      },
      {
        "label": "Air Quality",
        "name": "air-quality"
      },
      {
        "label": "Nvidia",
        "name": "gpu"
      },
      {
        "label": "open-source",
        "name": "open-source"
      },
      {
        "label": "Generative AI",
        "name": "generative-ai"
      },
      {
        "label": "Security",
        "name": "security"
      },
      {
        "label": "Satellite",
        "name": "satellite"
      },
      {
        "label": "Innovation",
        "name": "innovation"
      },
      {
        "label": "Fintech",
        "name": "money-fintech"
      },
      {
        "label": "Automation",
        "name": "automation"
      }
    ]
  },
  {
    "title": "Gallery",
    "items": [
      {
        "label": "Artemis II",
        "name": "artemis-ii"
      },
      {
        "label": "Artemis II Astronauts",
        "name": "astronaut"
      },
      {
        "label": "Artemis II Launch",
        "name": "launch"
      },
      {
        "label": "Splashdown and Return",
        "name": "splashdown"
      },
      {
        "label": "Journey to the Moon",
        "name": "moon-journey"
      },
      {
        "label": "Lunar Flyby",
        "name": "lunar-flyby"
      },
      {
        "label": "Videos",
        "name": "videos"
      },
      {
        "label": "Memes",
        "name": "memes"
      },
      {
        "label": "NASA APOD",
        "name": "apod"
      },
      {
        "label": "Screenshots",
        "name": "screenshots"
      },
      {
        "label": "Rwanda",
        "name": "rwanda"
      },
      {
        "label": "Ghana",
        "name": "ghana"
      },
      {
        "label": "AI Generations",
        "name": "generative-ai"
      },
      {
        "label": "Iconic Images",
        "name": "iconic-images"
      },
      {
        "label": "From Movies and Animation",
        "name": "movies"
      },
      {
        "label": "Cover Images",
        "name": "cover-images"
      }
    ]
  },
  {
    "title": "Weather and street",
    "items": [
      {
        "label": "Rain",
        "name": "rain"
      },
      {
        "label": "Sun",
        "name": "sun"
      },
      {
        "label": "Wind",
        "name": "wind"
      },
      {
        "label": "Bus",
        "name": "bus"
      },
      {
        "label": "Motorbike",
        "name": "moto"
      },
      {
        "label": "Stove",
        "name": "stove"
      }
    ]
  }
],
  eleventyComputed: {
    permalink: (data) => (data.devReview ? "/animations/" : false),
  },
};
