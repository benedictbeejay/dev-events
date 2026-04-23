export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Advanced Conference 2025",
    image: "/images/event1.png",
    slug: "react-advanced-2025",
    location: "London, UK",
    date: "March 12-14, 2025",
    time: "9:00 AM - 6:00 PM",
  },
  {
    title: "PyCon US 2025",
    image: "/images/event2.png",
    slug: "pycon-us-2025",
    location: "Pittsburgh, PA, USA",
    date: "May 14-22, 2025",
    time: "8:00 AM - 5:00 PM",
  },
  {
    title: "ETHGlobal Hackathon Prague",
    image: "/images/event3.png",
    slug: "ethglobal-prague-2025",
    location: "Prague, Czech Republic",
    date: "February 28 - March 2, 2025",
    time: "10:00 AM - 8:00 PM",
  },
  {
    title: "Google I/O Extended",
    image: "/images/event4.png",
    slug: "google-io-extended-2025",
    location: "Online",
    date: "May 20-21, 2025",
    time: "1:00 PM - 9:00 PM",
  },
  {
    title: "Node.js Interactive 2025",
    image: "/images/event5.png",
    slug: "nodejs-interactive-2025",
    location: "Vancouver, Canada",
    date: "April 10-12, 2025",
    time: "9:30 AM - 5:30 PM",
  },
  {
    title: "DevFest Munich",
    image: "/images/event6.png",
    slug: "devfest-munich-2025",
    location: "Munich, Germany",
    date: "November 15-16, 2025",
    time: "10:00 AM - 7:00 PM",
  },
];
