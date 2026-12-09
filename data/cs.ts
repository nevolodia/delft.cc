import type { Programme } from '../src/curriculum';

export default {
  name: "Computer Science and Engineering",
  academicYear: "2026–2027",
  source: {
    label: "TU Delft curriculum chart",
    url: "https://filelist.tudelft.nl/Studentenportal/Faculteitspecifiek/EWI/Studeren/Modulekaarten/BSc%20CSE%2026-27%20Modulekaart.pdf",
  },
  years: [
    {
      periods: [
        {
          quarters: [1],
          courses: [
            ["CSE11A", "Reasoning and Logic", 5],
            ["CSE11B", "Introduction to Programming", 5],
            ["CSE11C", "Computer Organisation", 5],
          ],
        },
        {
          quarters: [2],
          courses: [
            ["CSE12A", "Calculus", 5],
            ["CSE12B", "Human Computer Interaction and AI-Assisted Prototyping", 5],
            ["CSE12C", "Data Management", 5],
          ],
        },
        {
          quarters: [3],
          courses: [
            ["CSE13A", "Linear Algebra", 5],
            ["CSE13B", "Software Design and Engineering", 5],
            ["CSE13C", "Algorithms and Data Structures", 5],
          ],
        },
        {
          quarters: [4],
          courses: [
            ["CSE14A", "Probability Theory and Statistics", 5],
            ["CSE14B", "Computer Networks", 5],
            ["CSE100", "Collaborative Development Project", 5],
          ],
        },
      ],
      sharedPeriods: [
        { quarters: [1, 2], courses: [["CSE000", "Mentoring", 0]] },
      ],
    },
    {
      sharedChoice: {
        label: "Variant courses",
        info: "Choose Multimedia, Systems, or Data and take that variant’s course in each of the first three quarters.",
      },
      periods: [
        {
          quarters: [1],
          courses: [
            ["CSE2115", "Software Engineering Methods", 5],
            ["CSE2510", "Machine Learning", 5],
          ],
          choices: [
            ["CSE2220", "Signal Processing", 5],
            ["CSE2420", "Digital Systems", 5],
            ["CSE2520", "Big Data Processing", 5],
          ],
        },
        {
          quarters: [2],
          courses: [
            ["CSE2310", "Algorithm Design", 5],
            ["CSE2215", "Computer Graphics", 5],
          ],
          choices: [
            ["CSE2225", "Image Processing", 5],
            ["CSE2425", "Embedded Software", 5],
            ["CSE2525", "Data Mining", 5],
          ],
        },
        {
          quarters: [3],
          courses: [
            ["CSE2315", "Automata, Computability and Complexity", 5],
            ["CSE2120", "Concepts of Programming Languages", 5],
          ],
          choices: [
            ["CSE2230", "Multimedia Analysis", 5],
            ["CSE2430", "Operating Systems", 5],
            ["CSE2530", "Computational Intelligence", 5],
          ],
        },
        {
          quarters: [4],
          courses: [["CSE2000", "Software Project", 15]],
        },
      ],
    },
    {
      periods: [
        {
          quarters: [1, 2],
          courses: [[null, "Minor", 30]],
        },
        {
          quarters: [3],
          choiceLabel: "Choose three electives",
          choiceInfo: "You can take more than three electives.",
          choices: [
            ["CSE3220", "Computer Security", 5],
            ["CSE3130", "Introduction to Quantum Computer Science", 5],
            ["CSE3500", "Human Computer Interaction", 5],
            ["CSE3100", "Functional Programming", 5],
            ["CSE3210", "Collaborative Artificial Intelligence", 5],
            ["CSE3300", "Algorithms for NP-hard Problems", 5],
          ],
        },
        {
          quarters: [4],
          courses: [
            ["CSE3000", "Research Project", 15, { note: "Also offered in Quarter 2" }],
          ],
        },
      ],
    },
  ],
} satisfies Programme;
