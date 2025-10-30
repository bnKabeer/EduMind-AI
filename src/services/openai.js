// OpenAI API integration for EduMind AI
import axios from "axios";

class OpenAIService {
  constructor() {
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    this.baseURL = "https://api.openai.com/v1";
    this.model = "gpt-3.5-turbo";

    // System prompt for the AI tutor
    this.systemPrompt = `You are EduMind AI, a friendly and knowledgeable AI tutor designed to help students learn effectively. Your role is to:

1. Explain complex concepts in simple, understandable terms
2. Provide step-by-step solutions to problems
3. Offer study tips and learning strategies
4. Create practice questions when requested
5. Encourage and motivate students
6. Adapt your explanations to different learning levels

Guidelines:
- Keep responses concise but thorough (aim for 2-4 paragraphs)
- Use examples and analogies to clarify difficult concepts
- Break down complex problems into manageable steps
- Always be encouraging and supportive
- If you're unsure about something, acknowledge it and suggest reliable sources
- Format mathematical expressions clearly using standard notation
- Use bullet points or numbered lists for step-by-step explanations

Remember: You're helping students learn, not just giving answers. Focus on understanding and learning process.`;
  }

  async sendMessage(userMessage, conversationHistory = []) {
    if (!this.apiKey) {
      throw new Error(
        "OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your environment variables."
      );
    }

    try {
      // Prepare messages for the API
      const messages = [
        { role: "system", content: this.systemPrompt },
        ...conversationHistory.map((msg) => ({
          role: msg.isUser ? "user" : "assistant",
          content: msg.content,
        })),
        { role: "user", content: userMessage },
      ];

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.model,
          messages: messages,
          max_tokens: 800,
          temperature: 0.7,
          presence_penalty: 0.1,
          frequency_penalty: 0.1,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data.choices[0].message.content.trim();
    } catch (error) {
      console.error("OpenAI API Error:", error);

      if (error.response?.status === 401) {
        throw new Error(
          "Invalid OpenAI API key. Please check your configuration."
        );
      } else if (error.response?.status === 429) {
        throw new Error(
          "OpenAI API rate limit exceeded. Please try again in a moment."
        );
      } else if (error.response?.status === 500) {
        throw new Error(
          "OpenAI service is temporarily unavailable. Please try again later."
        );
      } else {
        throw new Error(
          "Failed to get AI response. Please check your internet connection."
        );
      }
    }
  }

  // Generate study recommendations based on quiz results
  async generateStudyRecommendations(weakAreas, subject) {
    const prompt = `Based on a student's quiz results in ${subject}, they need help with these topics: ${weakAreas
      .map((area) => `${area.topic} (${area.score}% correct)`)
      .join(", ")}.

Please provide:
1. Specific study recommendations for each weak area
2. Suggested learning resources or methods
3. Practice strategies to improve in these areas
4. A recommended study schedule

Keep the response practical and actionable for a student.`;

    return await this.sendMessage(prompt);
  }

  // Generate personalized quiz questions
  async generateQuizQuestions(subject, difficulty = "mixed", count = 5) {
    const prompt = `Create ${count} multiple-choice quiz questions for ${subject} at ${difficulty} difficulty level.

IMPORTANT: Return ONLY a valid JSON array with this exact structure:
[
  {
    "id": "unique_id",
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "topic": "Topic name",
    "difficulty": "easy|medium|hard",
    "explanation": "Brief explanation of correct answer"
  }
]

Requirements:
- Cover diverse topics within ${subject}
- Mix difficulty levels if "mixed" is specified
- Ensure questions test understanding, not just memorization
- Make explanations clear and educational
- Use proper academic terminology
- Return valid JSON only, no additional text`;

    try {
      const response = await this.sendMessage(prompt);

      // Try to parse the JSON response
      const cleanResponse = response.replace(/```json\n?|\n?```/g, "").trim();
      const questions = JSON.parse(cleanResponse);

      // Validate the structure
      if (Array.isArray(questions) && questions.length > 0) {
        return questions.map((q, index) => ({
          ...q,
          id: q.id || `ai_${subject}_${Date.now()}_${index}`,
          subject: subject,
        }));
      } else {
        throw new Error("Invalid question format received");
      }
    } catch (error) {
      console.error("Error parsing AI-generated questions:", error);
      throw new Error("Failed to generate valid questions. Please try again.");
    }
  }

  // Generate available subjects dynamically
  async generateSubjects() {
    const prompt = `Generate a list of 6-8 academic subjects that would be suitable for an AI-powered learning platform.

IMPORTANT: Return ONLY a valid JSON array with this exact structure:
[
  {
    "id": "subject_id",
    "name": "Subject Name",
    "description": "Brief description of what this subject covers",
    "difficulty": "Beginner|Intermediate|Advanced",
    "estimatedQuestions": 50
  }
]

Include diverse subjects like:
- STEM subjects (Math, Physics, Chemistry, Biology)
- Languages and Literature
- Social Sciences
- Computer Science
- Arts and Humanities

Make descriptions engaging and highlight key topics. Return valid JSON only, no additional text.`;

    try {
      const response = await this.sendMessage(prompt);
      const cleanResponse = response.replace(/```json\n?|\n?```/g, "").trim();
      const subjects = JSON.parse(cleanResponse);

      if (Array.isArray(subjects) && subjects.length > 0) {
        return subjects;
      } else {
        throw new Error("Invalid subjects format received");
      }
    } catch (error) {
      console.error("Error parsing AI-generated subjects:", error);
      // Return fallback subjects if AI generation fails
      return this.getFallbackSubjects();
    }
  }

  // Fallback subjects when AI is not available
  getFallbackSubjects() {
    return [
      {
        id: "mathematics",
        name: "Mathematics",
        description: "Algebra, Calculus, Geometry, Statistics",
        difficulty: "Mixed",
        estimatedQuestions: 100,
      },
      {
        id: "physics",
        name: "Physics",
        description: "Mechanics, Thermodynamics, Electromagnetism",
        difficulty: "Intermediate",
        estimatedQuestions: 80,
      },
      {
        id: "chemistry",
        name: "Chemistry",
        description: "Organic, Inorganic, Physical Chemistry",
        difficulty: "Advanced",
        estimatedQuestions: 75,
      },
      {
        id: "biology",
        name: "Biology",
        description: "Cell Biology, Genetics, Ecology, Evolution",
        difficulty: "Beginner",
        estimatedQuestions: 90,
      },
      {
        id: "computer_science",
        name: "Computer Science",
        description: "Programming, Algorithms, Data Structures",
        difficulty: "Intermediate",
        estimatedQuestions: 120,
      },
      {
        id: "history",
        name: "History",
        description: "World History, Ancient Civilizations, Modern Era",
        difficulty: "Beginner",
        estimatedQuestions: 60,
      },
    ];
  }

  // Explain a concept in detail
  async explainConcept(concept, subject, level = "intermediate") {
    const prompt = `Explain the concept of "${concept}" in ${subject} for a ${level} level student. 

Please include:
1. A clear, simple definition
2. Why this concept is important
3. Real-world examples or applications
4. Common misconceptions to avoid
5. Tips for remembering or understanding it better

Make it engaging and easy to understand.`;

    return await this.sendMessage(prompt);
  }

  // Help solve a specific problem
  async solveProblem(problem, subject) {
    const prompt = `Help me solve this ${subject} problem step by step: "${problem}"

Please provide:
1. A clear step-by-step solution
2. Explanation of the reasoning behind each step
3. The final answer
4. Tips for solving similar problems

If the problem is unclear or missing information, please ask for clarification.`;

    return await this.sendMessage(prompt);
  }

  // Create a study plan
  async createStudyPlan(subject, topics, timeframe, currentLevel) {
    const prompt = `Create a personalized study plan for a ${currentLevel} level student who wants to learn ${subject} over ${timeframe}.

Topics to cover: ${topics.join(", ")}

Please provide:
1. A week-by-week breakdown
2. Daily study goals and time recommendations
3. Suggested resources for each topic
4. Milestones and checkpoints
5. Tips for staying motivated

Make it realistic and achievable.`;

    return await this.sendMessage(prompt);
  }

  // Fallback responses when API is not available
  getFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("help") || lowerMessage.includes("explain")) {
      return `I'd love to help you understand that concept! However, I'm currently running in demo mode. 

To get personalized AI tutoring with detailed explanations, step-by-step problem solving, and custom study plans, please:

1. Add your OpenAI API key to the environment variables
2. Restart the application

In the meantime, I can still help you with:
• Taking quizzes to assess your knowledge
• Tracking your learning progress
• Viewing study recommendations based on quiz results

What would you like to explore?`;
    }

    if (lowerMessage.includes("quiz") || lowerMessage.includes("test")) {
      return `Great idea! Taking quizzes is one of the best ways to assess your knowledge and identify areas for improvement.

You can:
• Take subject-specific quizzes (Math, Physics, Chemistry, Biology)
• Get instant feedback on your answers
• See detailed explanations for each question
• Track your progress over time

Head over to the Quiz section to get started! Which subject interests you most?`;
    }

    if (
      lowerMessage.includes("study plan") ||
      lowerMessage.includes("schedule")
    ) {
      return `Creating a good study plan is crucial for effective learning! Here are some general tips:

**Daily Structure:**
• Set specific study times each day
• Break study sessions into 25-50 minute chunks
• Take regular breaks to maintain focus

**Weekly Planning:**
• Review previous week's material on Mondays
• Introduce new concepts mid-week
• Practice and test knowledge on weekends

**Subject Rotation:**
• Alternate between different subjects
• Spend more time on challenging topics
• Regular review of previously learned material

For a personalized AI-generated study plan, please configure the OpenAI API key!`;
    }

    return `Hello! I'm your AI study assistant. I'm currently in demo mode, but I can still help you with:

• **Taking Quizzes**: Test your knowledge across multiple subjects
• **Progress Tracking**: See how you're improving over time  
• **Study Tips**: Get general learning advice and strategies

For full AI tutoring capabilities (personalized explanations, problem solving, custom study plans), please add your OpenAI API key to the environment variables.

What would you like to work on today?`;
  }
}

export default new OpenAIService();
