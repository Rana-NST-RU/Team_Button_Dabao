import { Course } from '../App';

export const courses: Course[] = [
  {
    id: 1,
    title: 'Data Science Fundamentals',
    instructor: 'Dr. Emily Chen',
    rating: 4.8,
    students: 125430,
    duration: '8 weeks',
    level: 'Beginner',
    category: 'Data Science',
    description: 'Master the fundamentals of data science including Python, statistics, and machine learning basics. Perfect for beginners looking to break into the field.',
    image: 'data-science',
    progress: 52,
    modules: [
      {
        id: 1,
        title: 'Introduction to Data Science',
        duration: '2 hours',
        completed: true,
        lessons: [
          {
            id: 1,
            title: 'What is Data Science?',
            type: 'interactive',
            duration: '15 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'concept',
                  title: 'The Data Science Universe',
                  content: "Data Science isn't just about code. It's the art of uncovering the hidden secrets within data. Imagine you're a detective, but instead of fingerprints, you're looking for patterns in numbers and text."
                },
                {
                  id: 2,
                  type: 'slider',
                  title: 'Data Volume Explosion',
                  content: "The amount of data created globally is growing exponentially. Move the slider to see how data volume (in Zettabytes) has changed over the years.",
                  sliderMin: 2010,
                  sliderMax: 2025,
                  sliderDefault: 2010,
                  sliderLabel: "Year"
                },
                {
                  id: 3,
                  type: 'question',
                  title: 'Core Components',
                  content: "To be a Data Scientist, you need a mix of skills. Which of the following is NOT typically considered a core pillar of Data Science?",
                  question: "Select the outlier:",
                  options: [
                    "Computer Science",
                    "Math & Statistics",
                    "Graphic Design",
                    "Domain Expertise"
                  ],
                  correctAnswer: 2
                }
              ]
            }
          },
          {
            id: 2,
            title: 'Setting Up Your Environment',
            type: 'interactive',
            duration: '20 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'concept',
                  title: 'The Ecosystem',
                  content: 'A robust data science environment is your laboratory. We typically use Anaconda, which bundles Python with essential libraries like NumPy, Pandas, and Matplotlib.'
                },
                {
                  id: 2,
                  type: 'question',
                  title: 'Package Managers',
                  content: 'Package managers simplify the process of installing and managing libraries.',
                  question: 'Which command satisfies dependencies automatically?',
                  options: ['pip install', 'conda install', 'installpkg', 'get-apt'],
                  correctAnswer: 1
                }
              ]
            }
          },
          {
            id: 3,
            title: 'Python Basics',
            type: 'interactive',
            duration: '30 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'concept',
                  title: 'Variables & Types',
                  content: 'Python is dynamically typed, meaning you don’t need to declare variable types explicitly. It infers them at runtime.'
                },
                {
                  id: 2,
                  type: 'slider',
                  title: 'Loop Iterations',
                  content: 'Loops allow you to repeat actions. Visualize how many times a loop runs.',
                  sliderMin: 1,
                  sliderMax: 10,
                  sliderDefault: 5,
                  sliderLabel: "Iterations"
                },
                {
                  id: 3,
                  type: 'question',
                  title: 'Mutable vs Immutable',
                  question: 'Which of these data structures is immutable?',
                  options: ['List', 'Dictionary', 'Tuple', 'Set'],
                  correctAnswer: 2
                }
              ]
            }
          },
          {
            id: 4,
            title: 'Quiz: Introduction',
            type: 'interactive',
            duration: '10 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'question',
                  title: 'Review: Data Science',
                  question: 'What is the primary goal of Data Science?',
                  options: ['To write complex code', 'To clean data only', 'To extract insights from data', 'To build websites'],
                  correctAnswer: 2
                },
                {
                  id: 2,
                  type: 'question',
                  title: 'Review: Python',
                  question: 'What is the output of print(2 ** 3)?',
                  options: ['6', '5', '9', '8'],
                  correctAnswer: 3
                }
              ]
            }
          }
        ]
      },
      {
        id: 2,
        title: 'Python for Data Analysis',
        duration: '3 hours',
        completed: true,
        lessons: [
          {
            id: 1,
            title: 'NumPy Fundamentals',
            type: 'interactive',
            duration: '25 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'concept',
                  title: 'The Power of NumPy',
                  content: 'NumPy provides support for large, multi-dimensional arrays and matrices, along with a collection of mathematical functions to operate on these arrays.'
                },
                {
                  id: 2,
                  type: 'slider',
                  title: 'Array Dimensions',
                  content: 'Arrays can have multiple dimensions. Move the slider to visualize 1D, 2D, and 3D arrays.',
                  sliderMin: 1,
                  sliderMax: 3,
                  sliderDefault: 1,
                  sliderLabel: "Dimensions"
                }
              ]
            }
          },
          {
            id: 2,
            title: 'Pandas DataFrames',
            type: 'interactive',
            duration: '30 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'concept',
                  title: 'Tabular Data',
                  content: 'Think of a DataFrame like a programmable spreadsheet. It has rows and columns, and you can perform complex operations with single lines of code.'
                },
                {
                  id: 2,
                  type: 'question',
                  title: 'Selecting Data',
                  question: 'Which method is used to select rows by their label?',
                  options: ['.iloc[]', '.loc[]', '.select()', '.get()'],
                  correctAnswer: 1
                }
              ]
            }
          },
          {
            id: 3,
            title: 'Data Cleaning Techniques',
            type: 'interactive',
            duration: '20 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'concept',
                  title: 'Handling Missing Data',
                  content: 'Real-world data is messy. You naturally encounter missing values (NaN). You can either drop them or fill them with a strategy like mean or median imputation.'
                },
                {
                  id: 2,
                  type: 'question',
                  title: 'Identify Formatting Issues',
                  question: 'Which of the following is common "dirty" data?',
                  options: ['Inconsistent dates', 'Duplicate rows', 'Typos in categories', 'All of the above'],
                  correctAnswer: 3
                }
              ]
            }
          },
          {
            id: 4,
            title: 'Practice Exercise',
            type: 'interactive',
            duration: '15 min',
            completed: true,
            interactionData: {
              slides: [
                {
                  id: 1,
                  type: 'question',
                  title: 'Scenario: Sales Data',
                  content: 'You have a dataset with a "Price" column containing "$100", "$200".',
                  question: 'What is the first step to analyze the average price?',
                  options: ['Calculate mean directly', 'Remove the "$" sign and convert to numeric', 'Drop the column', 'Sort the values'],
                  correctAnswer: 1
                }
              ]
            }
          }
        ]
      },
      {
        id: 3,
        title: 'Statistics & Probability',
        duration: '4 hours',
        completed: true,
        lessons: [
          {
            id: 1,
            title: 'Descriptive Statistics',
            type: 'interactive',
            duration: '30 min',
            completed: true,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'Central Tendency', content: 'Mean, Median, and Mode are the three main ways to describe the center of a dataset.' },
                { id: 2, type: 'slider', title: 'Standard Deviation', content: 'See how spread out data is from the mean.', sliderMin: 0, sliderMax: 100, sliderDefault: 15, sliderLabel: "Spread" }
              ]
            }
          },
          {
            id: 2,
            title: 'Probability Basics',
            type: 'interactive',
            duration: '25 min',
            completed: true,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'Chance & Uncertainty', content: 'Probability quantifies the likelihood of an event occurring, ranging from 0 (impossible) to 1 (certain).' }
              ]
            }
          },
          {
            id: 3,
            title: 'Distributions',
            type: 'interactive',
            duration: '35 min',
            completed: true,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'The Bell Curve', content: 'The Normal Distribution is symmetric. Most data points cluster around the mean.' }
              ]
            }
          },
          {
            id: 4,
            title: 'Statistics Quiz',
            type: 'interactive',
            duration: '20 min',
            completed: true,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Assessment', question: 'What is the median of [1, 3, 3, 6, 7, 8, 9]?', options: ['3', '6', '7', '5'], correctAnswer: 1 }]
            }
          }
        ]
      },
      {
        id: 4,
        title: 'Data Visualization',
        duration: '3 hours',
        completed: false,
        lessons: [
          {
            id: 1,
            title: 'Introduction to Matplotlib',
            type: 'interactive',
            duration: '20 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Plotting Basics', content: 'Matplotlib is the grandfather of Python visualization libraries.' }]
            }
          },
          {
            id: 2,
            title: 'Advanced Plotting with Seaborn',
            type: 'interactive',
            duration: '25 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Statistical Plots', content: 'Seaborn makes attractive statistical plots easy.' }]
            }
          },
          {
            id: 3,
            title: 'Interactive Visualizations',
            type: 'interactive',
            duration: '30 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'User Engagement', content: 'Interactive plots allow users to zoom and filter data.' }]
            }
          },
          {
            id: 4,
            title: 'Visualization Project',
            type: 'interactive',
            duration: '15 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Project Check', question: 'Best plot for correlation?', options: ['Bar', 'Scatter', 'Pie', 'Line'], correctAnswer: 1 }]
            }
          }
        ]
      },
      {
        id: 5,
        title: 'Machine Learning Basics',
        duration: '5 hours',
        completed: false,
        lessons: [
          {
            id: 1,
            title: 'What is Machine Learning?',
            type: 'interactive',
            duration: '20 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Teaching Computers', content: 'ML is about algorithms that learn from data without being explicitly programmed.' }]
            }
          },
          {
            id: 2,
            title: 'Supervised vs Unsupervised',
            type: 'interactive',
            duration: '25 min',
            completed: false,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'Labels Matter', content: 'Supervised learning uses labeled data (input-output pairs).' },
                { id: 2, type: 'question', title: 'Check', question: 'Clustering is usually:', options: ['Supervised', 'Unsupervised', 'Reinforcement', 'None'], correctAnswer: 1 }
              ]
            }
          },
          {
            id: 3,
            title: 'Linear Regression',
            type: 'interactive',
            duration: '40 min',
            completed: false,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'Fitting a Line', content: 'Find the line that minimizes the distance to all data points.' },
                { id: 2, type: 'slider', title: 'Slope', content: 'Adjust the slope (m) of the line y = mx + c', sliderMin: -5, sliderMax: 5, sliderDefault: 1, sliderLabel: "Slope" }
              ]
            }
          },
          {
            id: 4,
            title: 'ML Quiz',
            type: 'interactive',
            duration: '15 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Final Check', question: 'Which is a classification task?', options: ['Predicting house price', 'Spam detection', 'Customer segmentation', 'Forecasting sales'], correctAnswer: 1 }]
            }
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Web Development Bootcamp',
    instructor: 'Mark Thompson',
    rating: 4.9,
    students: 215890,
    duration: '12 weeks',
    level: 'Beginner',
    category: 'Web Development',
    description: 'Learn full-stack web development from scratch. Build real-world projects with HTML, CSS, JavaScript, React, Node.js, and databases.',
    image: 'web-dev',
    modules: [
      {
        id: 1,
        title: 'HTML & CSS Fundamentals',
        duration: '4 hours',
        completed: false,
        lessons: [
          {
            id: 1,
            title: 'HTML Basics',
            type: 'interactive',
            duration: '30 min',
            completed: false,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'Structure of the Web', content: 'HTML (HyperText Markup Language) provides the skeleton of every website.' },
                { id: 2, type: 'question', title: 'Tags', question: 'Which tag is used for the largest heading?', options: ['<head>', '<h6>', '<h1>', '<header>'], correctAnswer: 2 }
              ]
            }
          },
          {
            id: 2,
            title: 'CSS Styling',
            type: 'interactive',
            duration: '35 min',
            completed: false,
            interactionData: {
              slides: [
                { id: 1, type: 'concept', title: 'Making it Beautiful', content: 'CSS (Cascading Style Sheets) controls the look and feel: colors, fonts, layout.' },
                { id: 2, type: 'slider', title: 'Border Radius', content: 'Increase the radius to round the corners.', sliderMin: 0, sliderMax: 50, sliderDefault: 0, sliderLabel: "px" }
              ]
            }
          },
          {
            id: 3,
            title: 'Responsive Design',
            type: 'interactive',
            duration: '25 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Mobile First', content: 'Websites must look good on phones, tablets, and desktops.' }]
            }
          },
          {
            id: 4,
            title: 'Build Your First Page',
            type: 'interactive',
            duration: '20 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Structure Check', question: 'Which tag contains the visible page content?', options: ['<html>', '<body>', '<head>', '<meta>'], correctAnswer: 1 }]
            }
          }
        ]
      },
      {
        id: 2,
        title: 'JavaScript Essentials',
        duration: '5 hours',
        completed: false,
        lessons: [
          {
            id: 1,
            title: 'JavaScript Basics',
            type: 'interactive',
            duration: '40 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Interactivity', content: 'JS makes pages come alive. It responds to clicks, fetches data, and updates the UI.' }]
            }
          },
          {
            id: 2,
            title: 'DOM Manipulation',
            type: 'interactive',
            duration: '35 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'The Document Object Model', content: 'JS sees the HTML page as a tree structure called the DOM.' }]
            }
          },
          {
            id: 3,
            title: 'Events & Handlers',
            type: 'interactive',
            duration: '30 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'User Actions', question: 'Which event fires when a user clicks an element?', options: ['onhover', 'onclick', 'onchange', 'onpress'], correctAnswer: 1 }]
            }
          },
          {
            id: 4,
            title: 'Interactive Quiz',
            type: 'interactive',
            duration: '15 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'JS Check', question: 'How do you declare a constant variable in ES6?', options: ['var', 'let', 'const', 'fixed'], correctAnswer: 2 }]
            }
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Digital Marketing Mastery',
    instructor: 'Sarah Williams',
    rating: 4.7,
    students: 98750,
    duration: '6 weeks',
    level: 'Intermediate',
    category: 'Marketing',
    description: 'Master digital marketing strategies including SEO, social media marketing, content marketing, and analytics to grow your business.',
    image: 'marketing',
    progress: 15,
    modules: [
      {
        id: 1,
        title: 'Digital Marketing Foundations',
        duration: '2 hours',
        completed: true,
        lessons: [
          {
            id: 1,
            title: 'Marketing Overview',
            type: 'interactive',
            duration: '20 min',
            completed: true,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'The Funnel', content: 'Awareness -> Interest -> Desire -> Action.' }]
            }
          },
          {
            id: 2,
            title: 'Consumer Psychology',
            type: 'interactive',
            duration: '25 min',
            completed: true,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Emotional Triggers', content: 'People buy based on emotion and justify with logic.' }]
            }
          },
          {
            id: 3,
            title: 'Market Research',
            type: 'interactive',
            duration: '30 min',
            completed: true,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Know Your Audience', question: 'What is a User Persona?', options: ['A fictional representation of your ideal customer', 'A real customer', 'A marketing employee', 'A brand logo'], correctAnswer: 0 }]
            }
          },
          {
            id: 4,
            title: 'Foundation Quiz',
            type: 'interactive',
            duration: '10 min',
            completed: true,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Quick Check', question: 'Which P is NOT part of the 4 Ps of Marketing?', options: ['Product', 'Price', 'Place', 'People'], correctAnswer: 3 }]
            }
          }
        ]
      },
      {
        id: 2,
        title: 'SEO & Content Marketing',
        duration: '3 hours',
        completed: false,
        lessons: [
          {
            id: 1,
            title: 'SEO Fundamentals',
            type: 'interactive',
            duration: '30 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Search Engines', content: 'Google uses crawlers to index the web.' }]
            }
          },
          {
            id: 2,
            title: 'Keyword Research',
            type: 'interactive',
            duration: '25 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'concept', title: 'Search Intent', content: 'Are users looking for information, or to buy something?' }]
            }
          },
          {
            id: 3,
            title: 'Content Strategy',
            type: 'interactive',
            duration: '35 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Value', question: 'Content should be:', options: ['Long only', 'Short only', 'Valuable and Relevant', 'Keyword stuffed'], correctAnswer: 2 }]
            }
          },
          {
            id: 4,
            title: 'SEO Quiz',
            type: 'interactive',
            duration: '15 min',
            completed: false,
            interactionData: {
              slides: [{ id: 1, type: 'question', title: 'Rankings', question: 'What is a Backlink?', options: ['A link from another site to yours', 'A link to the homepage', 'A broken link', 'A menu link'], correctAnswer: 0 }]
            }
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Machine Learning A-Z',
    instructor: 'Dr. James Parker',
    rating: 4.9,
    students: 187230,
    duration: '10 weeks',
    level: 'Advanced',
    category: 'Data Science',
    description: 'Comprehensive machine learning course covering algorithms, neural networks, deep learning, and real-world applications.',
    image: 'ml',
    modules: []
  },
  {
    id: 5,
    title: 'UX/UI Design Principles',
    instructor: 'Lisa Anderson',
    rating: 4.8,
    students: 142560,
    duration: '8 weeks',
    level: 'Beginner',
    category: 'Design',
    description: 'Learn user experience and interface design principles. Master Figma, prototyping, user research, and design thinking.',
    image: 'design',
    modules: []
  },
  {
    id: 6,
    title: 'Python Programming',
    instructor: 'Michael Brown',
    rating: 4.7,
    students: 203450,
    duration: '6 weeks',
    level: 'Beginner',
    category: 'Programming',
    description: 'Complete Python programming course from basics to advanced. Learn OOP, data structures, and build real projects.',
    image: 'python',
    modules: []
  },
  {
    id: 7,
    title: 'Cloud Computing with AWS',
    instructor: 'David Lee',
    rating: 4.8,
    students: 95320,
    duration: '10 weeks',
    level: 'Intermediate',
    category: 'Cloud Computing',
    description: 'Master Amazon Web Services including EC2, S3, Lambda, and more. Prepare for AWS certification.',
    image: 'aws',
    modules: []
  },
  {
    id: 8,
    title: 'Business Analytics',
    instructor: 'Jennifer Smith',
    rating: 4.6,
    students: 78940,
    duration: '7 weeks',
    level: 'Intermediate',
    category: 'Business',
    description: 'Learn data-driven decision making with Excel, SQL, Tableau, and statistical analysis for business applications.',
    image: 'analytics',
    modules: []
  }
];
