// lib/constants.ts

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  //   link?: string; // Optional link to event page
}

// export const events: Event[] = [
//   {
//     id: "1",
//     title: "React Conf 2024",
//     date: "May 15-16, 2024",
//     location: "Las Vegas, NV",
//     description:
//       "The official React conference featuring talks from the React team and community leaders on the latest in React development.",
//     image: "/images/react-conf.jpg",
//     link: "https://conf.reactjs.org/",
//   },
//   {
//     id: "2",
//     title: "Google I/O 2024",
//     date: "May 14-16, 2024",
//     location: "Mountain View, CA",
//     description:
//       "Google's annual developer conference showcasing new technologies, tools, and innovations in AI, Android, and web development.",
//     image: "/images/google-io.jpg",
//     link: "https://io.google/",
//   },
//   {
//     id: "3",
//     title: "WWDC 2024",
//     date: "June 10-14, 2024",
//     location: "Cupertino, CA",
//     description:
//       "Apple's Worldwide Developers Conference with keynotes on iOS, macOS, watchOS, and tvOS updates, plus developer sessions.",
//     image: "/images/wwdc.jpg",
//     link: "https://developer.apple.com/wwdc24/",
//   },
//   {
//     id: "4",
//     title: "JSConf EU 2024",
//     date: "June 20-21, 2024",
//     location: "Berlin, Germany",
//     description:
//       "A community-driven JavaScript conference with workshops, talks, and networking for developers worldwide.",
//     image: "/images/jsconf-eu.jpg",
//     link: "https://jsconf.eu/",
//   },
//   {
//     id: "5",
//     title: "Hack the North 2024",
//     date: "September 13-15, 2024",
//     location: "Waterloo, ON, Canada",
//     description:
//       "Canada's biggest hackathon, bringing together students for 36 hours of coding, innovation, and fun challenges.",
//     image: "/images/hack-the-north.jpg",
//     link: "https://hackthenorth.com/",
//   },
//   {
//     id: "6",
//     title: "DevFest 2024",
//     date: "October 5, 2024",
//     location: "Various Locations Worldwide",
//     description:
//       "A global series of community-led events focused on Google technologies, featuring talks, workshops, and codelabs.",
//     image: "/images/devfest.jpg",
//     link: "https://devfest.withgoogle.com/",
//   },
//   {
//     id: "7",
//     title: "PyCon US 2024",
//     date: "May 22-30, 2024",
//     location: "Pittsburgh, PA",
//     description:
//       "The largest annual gathering for the Python community, with tutorials, talks, and sprints on Python development.",
//     image: "/images/pycon-us.jpg",
//     link: "https://us.pycon.org/",
//   },
//   {
//     id: "8",
//     title: "TechCrunch Disrupt 2024",
//     date: "October 28-30, 2024",
//     location: "San Francisco, CA",
//     description:
//       "A premier startup and tech conference featuring pitch competitions, panels, and networking for entrepreneurs and developers.",
//     image: "/images/techcrunch-disrupt.jpg",
//     link: "https://disrupt.techcrunch.com/",
//   },
// ];

export const events = [
  {
    slug: "react-conf-2024",
    image: "/images/event1.png",
    title: "React Conf 2024",
    location: "San Francisco, CA",
    date: "March 15, 2024",
    time: "9:00 AM - 6:00 PM",
  },
  {
    slug: "nextjs-summit",
    image: "/images/event2.png",
    title: "Next.js Summit",
    location: "Austin, TX",
    date: "April 22, 2024",
    time: "10:00 AM - 5:00 PM",
  },
  {
    slug: "javascript-world",
    image: "/images/event3.png",
    title: "JavaScript World Conference",
    location: "New York, NY",
    date: "May 8, 2024",
    time: "8:30 AM - 7:00 PM",
  },
  {
    slug: "ai-hackathon-2024",
    image: "/images/event4.png",
    title: "AI Innovation Hackathon",
    location: "Seattle, WA",
    date: "June 14-16, 2024",
    time: "48 Hours",
  },
  {
    slug: "web3-developer-meetup",
    image: "/images/event5.png",
    title: "Web3 Developer Meetup",
    location: "Miami, FL",
    date: "July 20, 2024",
    time: "6:00 PM - 9:00 PM",
  },
  {
    slug: "fullstack-conference",
    image: "/images/event6.png",
    title: "Full Stack Conference",
    location: "Denver, CO",
    date: "August 12, 2024",
    time: "9:00 AM - 6:00 PM",
  },
  {
    slug: "devops-unleashed",
    image: "/images/event1.png",
    title: "DevOps Unleashed",
    location: "Chicago, IL",
    date: "September 5, 2024",
    time: "8:00 AM - 5:30 PM",
  },
  {
    slug: "mobile-dev-summit",
    image: "/images/event2.png",
    title: "Mobile Development Summit",
    location: "Los Angeles, CA",
    date: "October 18, 2024",
    time: "9:30 AM - 6:00 PM",
  },
  {
    slug: "cybersecurity-conference",
    image: "/images/event3.png",
    title: "Cybersecurity Conference",
    location: "Boston, MA",
    date: "November 2, 2024",
    time: "8:00 AM - 7:00 PM",
  },
  {
    slug: "data-science-hackathon",
    image: "/images/event4.png",
    title: "Data Science Hackathon",
    location: "San Diego, CA",
    date: "December 7-9, 2024",
    time: "72 Hours",
  },
  {
    slug: "cloud-native-meetup",
    image: "/images/event5.png",
    title: "Cloud Native Meetup",
    location: "Portland, OR",
    date: "January 15, 2025",
    time: "6:30 PM - 9:00 PM",
  },
  {
    slug: "frontend-masters",
    image: "/images/event6.png",
    title: "Frontend Masters Conference",
    location: "Nashville, TN",
    date: "February 28, 2025",
    time: "9:00 AM - 5:00 PM",
  },
];
