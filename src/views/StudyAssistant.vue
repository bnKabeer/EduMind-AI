<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 h-[calc(100vh-12rem)] flex flex-col">
      <!-- Header -->
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <ChatBubbleLeftRightIcon class="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h1 class="text-xl font-semibold text-gray-900">AI Study Assistant</h1>
            <p class="text-sm text-gray-600">Ask questions, get explanations, or request study help</p>
          </div>
        </div>
      </div>

      <!-- Chat Messages -->
      <div class="flex-1 overflow-y-auto p-6 space-y-4" ref="chatContainer">
        <!-- Welcome Message -->
        <div v-if="messages.length === 0" class="text-center py-12">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AcademicCapIcon class="w-8 h-8 text-primary-600" />
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Welcome to your AI Study Assistant!</h3>
          <p class="text-gray-600 mb-6">I'm here to help you learn. You can ask me to:</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button 
              @click="sendSampleQuestion('Explain photosynthesis in simple terms')"
              class="p-4 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="font-medium text-gray-900">Explain concepts</div>
              <div class="text-sm text-gray-600">Get clear explanations of topics</div>
            </button>
            <button 
              @click="sendSampleQuestion('Help me solve this math problem: 2x + 5 = 13')"
              class="p-4 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="font-medium text-gray-900">Solve problems</div>
              <div class="text-sm text-gray-600">Step-by-step problem solving</div>
            </button>
            <button 
              @click="sendSampleQuestion('Create a study plan for calculus')"
              class="p-4 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="font-medium text-gray-900">Study planning</div>
              <div class="text-sm text-gray-600">Organize your learning</div>
            </button>
            <button 
              @click="sendSampleQuestion('Quiz me on physics concepts')"
              class="p-4 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="font-medium text-gray-900">Practice questions</div>
              <div class="text-sm text-gray-600">Test your knowledge</div>
            </button>
          </div>
        </div>

        <!-- Chat Messages -->
        <div v-for="message in messages" :key="message.id" class="flex" :class="message.isUser ? 'justify-end' : 'justify-start'">
          <div class="max-w-3xl">
            <div 
              class="rounded-lg px-4 py-3"
              :class="message.isUser ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-900'"
            >
              <div class="whitespace-pre-wrap">{{ message.content }}</div>
              <div class="text-xs mt-2 opacity-70">{{ formatTime(message.timestamp) }}</div>
            </div>
          </div>
        </div>

        <!-- Typing Indicator -->
        <div v-if="isTyping" class="flex justify-start">
          <div class="bg-gray-100 rounded-lg px-4 py-3">
            <div class="flex space-x-1">
              <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
              <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Input Area -->
      <div class="p-6 border-t border-gray-200">
        <form @submit.prevent="sendMessage" class="flex space-x-3">
          <input
            v-model="newMessage"
            type="text"
            placeholder="Ask me anything about your studies..."
            class="flex-1 input-field"
            :disabled="isTyping"
          />
          <button
            type="submit"
            :disabled="!newMessage.trim() || isTyping"
            class="btn-primary disabled:opacity-50"
          >
            <PaperAirplaneIcon class="w-5 h-5" />
          </button>
        </form>
        <p class="text-xs text-gray-500 mt-2">
          AI responses are generated and may not always be accurate. Always verify important information.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { nextTick } from 'vue'
import { 
  ChatBubbleLeftRightIcon, 
  AcademicCapIcon, 
  PaperAirplaneIcon 
} from '@heroicons/vue/24/outline'
import openaiService from '@/services/openai'

export default {
  name: 'StudyAssistant',
  components: {
    ChatBubbleLeftRightIcon,
    AcademicCapIcon,
    PaperAirplaneIcon
  },
  data() {
    return {
      messages: [],
      newMessage: '',
      isTyping: false
    }
  },
  mounted() {
    // Load previous chat history if available
  },
  methods: {

    async sendMessage() {
      if (!this.newMessage.trim()) return

      const userMessage = {
        id: Date.now(),
        content: this.newMessage,
        isUser: true,
        timestamp: new Date()
      }

      this.messages.push(userMessage)
      const question = this.newMessage
      this.newMessage = ''

      // Scroll to bottom
      await nextTick()
      this.scrollToBottom()

      // Get AI response
      this.isTyping = true
      
      try {
        // Get conversation history (last 10 messages for context)
        const conversationHistory = this.messages.slice(-10, -1)
        
        let aiResponseContent
        
        // Try to get real AI response first
        try {
          aiResponseContent = await openaiService.sendMessage(question, conversationHistory)
        } catch (error) {
          console.warn('OpenAI API not available, using fallback:', error.message)
          aiResponseContent = openaiService.getFallbackResponse(question)
        }
        
        const aiResponse = {
          id: Date.now() + 1,
          content: aiResponseContent,
          isUser: false,
          timestamp: new Date()
        }

        this.messages.push(aiResponse)
        
      } catch (error) {
        console.error('Error getting AI response:', error)
        
        const errorResponse = {
          id: Date.now() + 1,
          content: 'I apologize, but I\'m having trouble responding right now. Please try again in a moment, or check if your OpenAI API key is properly configured.',
          isUser: false,
          timestamp: new Date()
        }
        
        this.messages.push(errorResponse)
      } finally {
        this.isTyping = false
        await nextTick()
        this.scrollToBottom()
      }
    },

    sendSampleQuestion(question) {
      this.newMessage = question
      this.sendMessage()
    },

    formatTime(timestamp) {
      return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },

    scrollToBottom() {
      const chatContainer = this.$refs.chatContainer
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight
      }
    }
  }
}
</script>