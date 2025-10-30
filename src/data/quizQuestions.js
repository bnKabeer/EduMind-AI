// Comprehensive quiz question database
export const quizDatabase = {
  math: {
    subject: 'Mathematics',
    questions: [
      // Algebra
      {
        id: 'math_1',
        question: 'Solve for x: 2x + 5 = 13',
        options: ['x = 4', 'x = 6', 'x = 8', 'x = 9'],
        correct: 0,
        topic: 'Algebra',
        difficulty: 'easy',
        explanation: 'Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4'
      },
      {
        id: 'math_2',
        question: 'What is the slope of the line y = 3x - 7?',
        options: ['3', '-7', '7', '-3'],
        correct: 0,
        topic: 'Algebra',
        difficulty: 'easy',
        explanation: 'In the form y = mx + b, the coefficient of x (m) is the slope'
      },
      {
        id: 'math_3',
        question: 'Factor: x² - 9',
        options: ['(x - 3)(x + 3)', '(x - 9)(x + 1)', 'x(x - 9)', 'Cannot be factored'],
        correct: 0,
        topic: 'Algebra',
        difficulty: 'medium',
        explanation: 'This is a difference of squares: a² - b² = (a-b)(a+b)'
      },
      
      // Calculus
      {
        id: 'math_4',
        question: 'What is the derivative of x²?',
        options: ['2x', 'x', '2', 'x²'],
        correct: 0,
        topic: 'Calculus',
        difficulty: 'easy',
        explanation: 'Using the power rule: d/dx(xⁿ) = nxⁿ⁻¹, so d/dx(x²) = 2x¹ = 2x'
      },
      {
        id: 'math_5',
        question: 'What is ∫ 2x dx?',
        options: ['x² + C', '2x² + C', 'x²', '2x'],
        correct: 0,
        topic: 'Calculus',
        difficulty: 'medium',
        explanation: 'The antiderivative of 2x is x² + C (constant of integration)'
      },
      {
        id: 'math_6',
        question: 'Find the limit: lim(x→0) (sin x)/x',
        options: ['1', '0', '∞', 'Does not exist'],
        correct: 0,
        topic: 'Calculus',
        difficulty: 'hard',
        explanation: 'This is a fundamental limit in calculus that equals 1'
      },
      
      // Geometry
      {
        id: 'math_7',
        question: 'What is the area of a circle with radius 3?',
        options: ['6π', '9π', '12π', '18π'],
        correct: 1,
        topic: 'Geometry',
        difficulty: 'easy',
        explanation: 'Area = πr² = π(3)² = 9π'
      },
      {
        id: 'math_8',
        question: 'In a right triangle, if one angle is 30°, what is the other acute angle?',
        options: ['30°', '45°', '60°', '90°'],
        correct: 2,
        topic: 'Geometry',
        difficulty: 'easy',
        explanation: 'Sum of angles in triangle = 180°. With 90° and 30°, the third is 60°'
      }
    ]
  },

  physics: {
    subject: 'Physics',
    questions: [
      // Mechanics
      {
        id: 'phys_1',
        question: 'What is Newton\'s first law of motion?',
        options: [
          'F = ma',
          'An object at rest stays at rest unless acted upon by a force',
          'For every action, there is an equal and opposite reaction',
          'Energy cannot be created or destroyed'
        ],
        correct: 1,
        topic: 'Mechanics',
        difficulty: 'easy',
        explanation: 'Newton\'s first law states that objects maintain their state of motion unless acted upon by an external force'
      },
      {
        id: 'phys_2',
        question: 'If a car accelerates from 0 to 60 mph in 6 seconds, what is its acceleration?',
        options: ['10 mph/s', '6 mph/s', '60 mph/s', '360 mph/s'],
        correct: 0,
        topic: 'Mechanics',
        difficulty: 'medium',
        explanation: 'Acceleration = change in velocity / time = (60 - 0) / 6 = 10 mph/s'
      },
      {
        id: 'phys_3',
        question: 'What is the formula for kinetic energy?',
        options: ['mgh', '½mv²', 'mv', 'F = ma'],
        correct: 1,
        topic: 'Mechanics',
        difficulty: 'medium',
        explanation: 'Kinetic energy is the energy of motion: KE = ½mv²'
      },
      
      // Thermodynamics
      {
        id: 'phys_4',
        question: 'What is the first law of thermodynamics?',
        options: [
          'Energy cannot be created or destroyed',
          'Entropy always increases',
          'Heat flows from hot to cold',
          'PV = nRT'
        ],
        correct: 0,
        topic: 'Thermodynamics',
        difficulty: 'medium',
        explanation: 'The first law states that energy is conserved - it can only be transferred or converted'
      },
      {
        id: 'phys_5',
        question: 'What happens to gas pressure when temperature increases (constant volume)?',
        options: ['Decreases', 'Stays the same', 'Increases', 'Becomes zero'],
        correct: 2,
        topic: 'Thermodynamics',
        difficulty: 'easy',
        explanation: 'Gay-Lussac\'s law: pressure is directly proportional to temperature at constant volume'
      },
      
      // Waves and Optics
      {
        id: 'phys_6',
        question: 'What is the relationship between frequency (f) and wavelength (λ)?',
        options: ['f = λ/c', 'f = cλ', 'c = fλ', 'f = c + λ'],
        correct: 2,
        topic: 'Waves',
        difficulty: 'medium',
        explanation: 'Wave equation: speed = frequency × wavelength, so c = fλ'
      },
      {
        id: 'phys_7',
        question: 'What causes a rainbow?',
        options: ['Reflection only', 'Refraction only', 'Dispersion of light', 'Interference'],
        correct: 2,
        topic: 'Optics',
        difficulty: 'easy',
        explanation: 'Rainbows form when white light is dispersed into its component colors by water droplets'
      }
    ]
  },

  chemistry: {
    subject: 'Chemistry',
    questions: [
      // Basic Chemistry
      {
        id: 'chem_1',
        question: 'What is the chemical formula for water?',
        options: ['H2O', 'CO2', 'NaCl', 'CH4'],
        correct: 0,
        topic: 'Basic Chemistry',
        difficulty: 'easy',
        explanation: 'Water consists of 2 hydrogen atoms and 1 oxygen atom: H₂O'
      },
      {
        id: 'chem_2',
        question: 'How many electrons can the first electron shell hold?',
        options: ['2', '8', '18', '32'],
        correct: 0,
        topic: 'Atomic Structure',
        difficulty: 'easy',
        explanation: 'The first shell (K shell) can hold a maximum of 2 electrons'
      },
      {
        id: 'chem_3',
        question: 'What type of bond forms between sodium and chlorine in NaCl?',
        options: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'],
        correct: 1,
        topic: 'Chemical Bonding',
        difficulty: 'medium',
        explanation: 'Sodium loses an electron to chlorine, forming charged ions that attract each other'
      },
      
      // Organic Chemistry
      {
        id: 'chem_4',
        question: 'What is the simplest alkane?',
        options: ['Ethane', 'Methane', 'Propane', 'Butane'],
        correct: 1,
        topic: 'Organic Chemistry',
        difficulty: 'easy',
        explanation: 'Methane (CH₄) is the simplest hydrocarbon with one carbon atom'
      },
      {
        id: 'chem_5',
        question: 'What functional group characterizes alcohols?',
        options: ['-COOH', '-NH2', '-OH', '-CHO'],
        correct: 2,
        topic: 'Organic Chemistry',
        difficulty: 'medium',
        explanation: 'Alcohols contain the hydroxyl group (-OH) attached to a carbon atom'
      },
      
      // Physical Chemistry
      {
        id: 'chem_6',
        question: 'What does pH measure?',
        options: ['Temperature', 'Pressure', 'Acidity/Basicity', 'Density'],
        correct: 2,
        topic: 'Physical Chemistry',
        difficulty: 'easy',
        explanation: 'pH measures the concentration of hydrogen ions, indicating acidity or basicity'
      },
      {
        id: 'chem_7',
        question: 'What is Avogadro\'s number approximately?',
        options: ['6.02 × 10²³', '3.14 × 10⁸', '9.81 × 10²', '1.38 × 10²³'],
        correct: 0,
        topic: 'Physical Chemistry',
        difficulty: 'medium',
        explanation: 'Avogadro\'s number (6.022 × 10²³) is the number of particles in one mole'
      }
    ]
  },

  biology: {
    subject: 'Biology',
    questions: [
      {
        id: 'bio_1',
        question: 'What is the powerhouse of the cell?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'],
        correct: 1,
        topic: 'Cell Biology',
        difficulty: 'easy',
        explanation: 'Mitochondria produce ATP, the energy currency of cells'
      },
      {
        id: 'bio_2',
        question: 'What process do plants use to make food?',
        options: ['Respiration', 'Photosynthesis', 'Digestion', 'Fermentation'],
        correct: 1,
        topic: 'Plant Biology',
        difficulty: 'easy',
        explanation: 'Photosynthesis converts sunlight, CO₂, and water into glucose and oxygen'
      },
      {
        id: 'bio_3',
        question: 'How many chromosomes do humans have?',
        options: ['23', '46', '48', '44'],
        correct: 1,
        topic: 'Genetics',
        difficulty: 'medium',
        explanation: 'Humans have 46 chromosomes (23 pairs) in each somatic cell'
      },
      {
        id: 'bio_4',
        question: 'What is DNA made of?',
        options: ['Amino acids', 'Nucleotides', 'Fatty acids', 'Sugars'],
        correct: 1,
        topic: 'Genetics',
        difficulty: 'medium',
        explanation: 'DNA is composed of nucleotides containing a base, sugar, and phosphate'
      }
    ]
  }
}

// Function to get random questions for a subject
export function getRandomQuestions(subject, count = 10, difficulty = 'mixed') {
  const subjectData = quizDatabase[subject]
  if (!subjectData) return []
  
  let questions = [...subjectData.questions]
  
  // Filter by difficulty if specified
  if (difficulty !== 'mixed') {
    questions = questions.filter(q => q.difficulty === difficulty)
  }
  
  // Shuffle and return requested count
  const shuffled = questions.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

// Function to get questions by topic
export function getQuestionsByTopic(subject, topic) {
  const subjectData = quizDatabase[subject]
  if (!subjectData) return []
  
  return subjectData.questions.filter(q => q.topic === topic)
}

// Function to analyze weak areas
export function analyzeWeakAreas(results) {
  const topicScores = {}
  
  results.forEach(result => {
    const topic = result.question.topic
    if (!topicScores[topic]) {
      topicScores[topic] = { correct: 0, total: 0 }
    }
    
    topicScores[topic].total++
    if (result.isCorrect) {
      topicScores[topic].correct++
    }
  })
  
  // Find topics with < 70% accuracy
  const weakAreas = []
  Object.entries(topicScores).forEach(([topic, scores]) => {
    const percentage = (scores.correct / scores.total) * 100
    if (percentage < 70) {
      weakAreas.push({
        topic,
        score: Math.round(percentage),
        questionsAnswered: scores.total
      })
    }
  })
  
  return weakAreas.sort((a, b) => a.score - b.score)
}