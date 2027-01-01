import page1 from "../assets/news2.jpeg";
import page2 from "../assets/news1.jpeg";

// Quotes must match the article word for word.

// The main story, shown as an open magazine. Pages are in reading order.
export const feature = {
  outlet: "Fashion Zone Man",
  detail: "People, page 105",
  headline: "From Creator to Curator",
  quote: "Stay authentic, work with steady discipline, and build on your own terms.",
  summary: "How I went from pastry artist to fashion creator, and then to launching my own handpicked saree label.",
  pages: [
    { src: page1, alt: "Magazine page: From Creator to Curator, the opening page of a feature on Roshni Vineeth" },
    { src: page2, alt: "Magazine page: second page of the feature, on Roshni's style, work and family" },
  ],
};

// Other articles, shown as smaller cards below.
export const articles = [
  {
    outlet: "SheSight Magazine",
    headline: "Influencers of the Month",
    date: "27 March 2025",
    quote: "When Roshni Vineeth steps into a room, she brings with her a vibrant blend of elegance and authenticity",
    url: "https://shesightmag.com/influencers-of-the-month/",
  },
];
