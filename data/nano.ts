import type { Programme } from '../src/curriculum';

export default {
  name: 'Nanobiology',
  academicYear: '2026–2027',
  source: {
    label: 'TU Delft programme regulations',
    url: 'https://filelist.tudelft.nl/Studentenportal/Faculteitspecifiek/TNW/Onderwijs/Opleidingsreglementen/2026-2027/BSc%20NB%20Appendix%20TER%202026-2027.pdf',
  },
  years: [
    {
      note: 'The programme assigns one techniques course in each of Quarters 3 and 4, with one course in molecular biology and one in biophysics.',
      periods: [
        {
          quarters: [1],
          courses: [
            ['NB1410', 'Introduction to Nanobiology', 4],
            ['NB1310', 'Molecular Genetics', 5],
            ['NB1315', 'Math 1 for Nanobiologists', 6],
          ],
        },
        {
          quarters: [2],
          courses: [
            ['NB1320', 'Chemistry', 5],
            ['NB1325', 'Mechanics and Optics', 5],
            ['NB1420', 'Programming Foundations', 5],
          ],
        },
        {
          quarters: [3],
          courses: [
            ['NB1330', 'Biochemistry & Structural Biology', 6],
            ['NB1335', 'Math 2 for Nanobiologists', 5],
          ],
          choiceLabel: 'Assigned techniques course',
          choices: [
            ['NB1430', 'Molecular Biology Techniques A', 4],
            ['NB1435', 'Biophysics Techniques A', 4],
          ],
        },
        {
          quarters: [4],
          courses: [
            ['NB1340', 'Molecular Biophysics', 6],
            ['NB1345', 'Math 3 for Nanobiologists', 5],
          ],
          choiceLabel: 'Assigned techniques course',
          choices: [
            ['NB1440', 'Molecular Biology Techniques B', 4],
            ['NB1445', 'Biophysics Techniques B', 4],
          ],
        },
      ],
    },
    {
      periods: [
        {
          quarters: [1],
          courses: [
            ['NB2310', 'Electricity & Magnetism', 5],
            ['NB2315', 'Differential Equations & Fourier', 4],
            ['NB2410', 'Computational Sciences', 5],
            ['NB2510', 'Science, Technology & Society 1', 2, { quarters: [1, 2] }],
          ],
        },
        {
          quarters: [2],
          courses: [
            ['NB2320', 'Molecular Cellular Biology', 6],
            ['NB2325', 'Statistics', 4],
            ['NB2420', 'Electronic Instruments', 4],
          ],
        },
        {
          quarters: [3],
          courses: [
            ['NB2330', 'Imaging 1', 5],
            ['NB2335', 'Evolutionary & Developmental Biology', 6],
            ['NB2430', 'Nanotechnology', 3],
            ['NB2520', 'Science, Technology & Society 2', 2, { quarters: [3, 4] }],
          ],
        },
        {
          quarters: [4],
          courses: [
            ['NB2340', 'Bioinformatics', 6],
            ['NB2345', 'Introduction to Soft Matter', 4],
            ['NB2440', 'Imaging 2', 4],
          ],
        },
      ],
    },
    {
      periods: [
        {
          quarters: [1, 2],
          courses: [[null, 'Minor', 30]],
          fullHeight: true,
        },
        {
          quarters: [3, 4],
          courses: [['NB3000', 'Bachelor End Project', 20]],
          choiceLabel: 'Choose 10 EC of electives',
          choices: [
            ['NB3015', 'A Primer in Neuroscience', 2.5],
            ['NB3024', 'Advanced Math Topics', 2.5],
            ['NB3026', 'Biomolecular Ultrasound', 2.5],
            ['NB3014', 'Computational Neuroscience', 2.5],
            ['NB3022', 'Epigenetics', 2.5],
            ['SL3691', 'Exploring STEM Education', 5],
            ['NB3020', 'Genomics Technology in Breast Cancer Research', 2.5],
            ['NB3023', 'Human Complex Genetics', 2.5],
            ['NB3030', 'Nanobiology Independent Research Project', '1–6'],
            ['NB3021', 'Optics and its application in Nanobiology', 2.5],
            ['NB3017', 'Quantum Mechanics for Nanobiology 1', 2.5],
            ['NB3018', 'Quantum Mechanics for Nanobiology 2', 2.5],
            ['NB3027', 'Recent Advances in Biophysics', 2.5],
            ['NB3028', 'Science in Industry', 2.5],
            ['TBM301A', 'Writing a Bachelor Thesis in English', 2.5],
          ],
        },
      ],
    },
  ],
} satisfies Programme;
