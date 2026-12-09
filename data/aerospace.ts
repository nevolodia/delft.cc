import type { Programme } from '../src/curriculum';

export default {
  name: 'Aerospace Engineering',
  academicYear: '2026–2027',
  source: {
    label: 'TU Delft BSc Aerospace Engineering programme overview',
    url: 'https://www.tudelft.nl/en/student/ae-student-portal/education/bachelor/bsc-programme-overview',
  },
  years: [
    {
      periods: [
        {
          quarters: [1],
          courses: [
            ['AE1111-I', 'Exploring Aerospace Engineering', 3, { quarters: [1, 2] }],
            ['AE1111-II', 'Engineering Drawing', 2, { quarters: [1, 2] }],
            ['AE1110-I', 'Introduction to Aerospace Engineering I', 5],
            ['AE1130-I', 'Statics', 4],
            ['WI1421LR', 'Calculus I', 6, { quarters: [1, 2] }],
          ],
        },
        {
          quarters: [2],
          courses: [
            ['AE1110-II', 'Introduction to Aerospace Engineering II', 4],
            ['AE1108-I', 'Aerospace Materials', 3],
            ['AE1130-II', 'Dynamics', 3],
          ],
        },
        {
          quarters: [3],
          courses: [
            ['AE1222-I', 'Design and Construction', 5, { quarters: [3, 4] }],
            ['AE1222-II', 'Aerospace Design and Systems Engineering Elements I', 4, { quarters: [3, 4] }],
            ['AE1241', 'Physics', 6, { quarters: [3, 4] }],
            ['AE1108-II', 'Aerospace Mechanics of Materials', 3],
            ['WI1402LR', 'Calculus II', 5],
          ],
        },
        {
          quarters: [4],
          courses: [
            ['AE1205', 'Programming and Scientific Computing in Python', 2],
            ['WI1403LR', 'Linear Algebra', 5],
          ],
        },
      ],
    },
    {
      periods: [
        {
          quarters: [1],
          courses: [
            ['AE2111-I', 'Systems Design', 5, { quarters: [1, 2] }],
            ['AE2111-II', 'Aerospace Design and Systems Engineering Elements II', 3],
            ['AE2130-I', 'Aerodynamics I', 3],
            ['WI2180LR-I', 'Differential Equations', 4],
            ['WI2180LR-II', 'Probability and Statistics', 4],
          ],
        },
        {
          quarters: [2],
          courses: [
            ['AE2130-II', 'Low-Speed Wind Tunnel Test', 1],
            ['AE2130-III', 'Aerodynamics II', 3],
            ['AE2135-I', 'Structural Analysis and Design', 5],
            ['AE2135-II', 'Vibrations', 3],
          ],
        },
        {
          quarters: [3],
          courses: [
            ['AE2224-I', 'Test, Analysis and Simulation', 5, { quarters: [3, 4] }],
            ['AE2230-I', 'Flight and Orbital Mechanics', 4],
            ['AE2230-II', 'Propulsion and Power', 4],
            ['AE2224-II', 'Artificial Intelligence for Aerospace Engineering', 3],
            ['AE2220-I', 'Applied Numerical Analysis', 3],
          ],
        },
        {
          quarters: [4],
          courses: [
            ['AE2235-I', 'Aerospace Systems and Control Theory', 4],
            ['AE2235-II', 'Signal Analysis and Telecommunication Principles', 3],
            ['AE2220-II', 'Computational Modelling', 3],
          ],
        },
      ],
    },
    {
      periods: [
        {
          quarters: [1, 2],
          courses: [[null, 'Minor Programme', 30]],
          fullHeight: true,
        },
        {
          quarters: [3],
          courses: [
            ['AE3212-II', 'Simulation, Verification and Validation', 4],
            ['AE3211-II', 'Production of Aerospace Systems', 3],
            ['AE3211-I', 'Systems Engineering and Aerospace Design', 3],
            ['AE3212-I', 'Aerospace Flight Dynamics and Simulation', 5],
          ],
        },
        {
          quarters: [4],
          courses: [['AE3200', 'Design Synthesis Exercise', 15]],
        },
      ],
    },
  ],
} satisfies Programme;
