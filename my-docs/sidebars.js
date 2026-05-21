// @ts-check

/**
 * PragmaTeach Documentation Sidebar Configuration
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
        description:
          'Guide to the PragmaTeach Teacher Dashboard: courses, lessons, exercises, Eli Assistant, corrector, and more.',
      },
      items: [
        'dashboard/overview',
        'dashboard/creating-courses',
        'dashboard/course-management',
        'dashboard/creating-lessons',
        'dashboard/creating-exercises',
        'dashboard/exercise-types',
        'dashboard/activating-lessons',
        'dashboard/autopilot',
        'dashboard/eli-assistant',
        'dashboard/pages',
        'dashboard/calendar',
        'dashboard/corrector-ai',
        'dashboard/chat',
        'dashboard/live-classes',
        'dashboard/users-and-groups',
        'dashboard/metrics',
        'dashboard/communications',
        'dashboard/school-settings',
      ],
    },
    {
      type: 'category',
      label: 'Student App',
      link: {
        type: 'generated-index',
        description:
          'Guide for students and families using the PragmaTeach student app.',
      },
      items: [
        'students/overview',
        'students/courses',
        'students/completing-lessons',
        'students/progress-tracking',
        'students/live-classes',
        'students/ai-assistant',
        'students/chat',
        'students/notifications',
        'students/family-guide',
      ],
    },
  ],
};

export default sidebars;
