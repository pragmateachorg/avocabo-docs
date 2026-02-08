// @ts-check

/**
 * PragmaTeach Documentation Sidebar Configuration
 * Based on official PragmaTeach Notion documentation.
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Teacher Dashboard',
      link: {
        type: 'generated-index',
        description: 'Guide to the PragmaTeach Teacher Dashboard: courses, exercises, lessons, AI corrector, and personalization.',
      },
      items: [
        'dashboard/overview',
        'dashboard/creating-courses',
        'dashboard/creating-exercises',
        'dashboard/exercise-types',
        'dashboard/activating-lessons',
        'dashboard/corrector-ai',
        'dashboard/personalization',
      ],
    },
  ],
};

export default sidebars;
