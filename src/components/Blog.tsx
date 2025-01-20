import React, { useState } from 'react';
import { BookOpen, Clock, Tag, User, ArrowLeft } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  keywords: string[];
  date: string;
  author: string;
  content: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Ultimate Guide to Bulletproof Work Excuses',
    excerpt: 'Learn how to craft believable and professional excuses for work situations while maintaining your credibility.',
    category: 'Work',
    readTime: '5 min',
    keywords: ['bulletproof excuses to get out of work', 'good excuses to get out of work'],
    date: 'Mar 1, 2024',
    author: 'Alex Thompson',
    content: [
      'Introduction: In today\'s fast-paced professional environment, the need for effective communication during unexpected absences has become increasingly important. This comprehensive guide explores the art of crafting professional and credible explanations for workplace situations, ensuring both your integrity and professional relationships remain intact.',

      'Understanding the Basics: The foundation of any professional communication lies in understanding the delicate balance between transparency and discretion. When circumstances require you to be absent from work, it\'s crucial to maintain this balance while being honest and respectful of your workplace\'s policies and culture. This section explores the fundamental principles that should guide your communication strategy.',

      'The Psychology of Professional Communication: Research in workplace psychology has shown that the way we communicate about absences can significantly impact our professional relationships and career trajectory. Studies indicate that employees who maintain transparent yet professional communication during unexpected absences are more likely to retain their colleagues\' trust and their supervisors\' respect. Understanding these psychological dynamics is crucial for maintaining workplace harmony.',

      'Key Elements of Credible Communication: Every professional explanation should incorporate several critical elements to maintain credibility:\n\n1. Timing: Provide notice as early as possible to allow for workflow adjustments\n2. Clarity: Be clear and concise in your explanation without oversharing\n3. Responsibility: Acknowledge any impact on ongoing projects or team responsibilities\n4. Solutions: Offer practical solutions or alternatives when possible\n5. Follow-up: Commit to specific follow-up actions upon your return',

      'Common Pitfalls to Avoid: Many professionals inadvertently damage their credibility by falling into common communication traps. These include:\n\n1. Over-explanation: Providing too many details can make your explanation seem contrived\n2. Inconsistency: Ensuring your explanation remains consistent if follow-up questions arise\n3. Poor timing: Waiting too long to communicate about an absence\n4. Lack of preparation: Not having a plan for handling responsibilities during your absence\n5. Insufficient follow-up: Failing to address pending matters upon return',

      'Building a Professional Communication Strategy: Developing a systematic approach to handling unexpected absences can significantly improve your professional image. This involves:\n\n1. Understanding your company\'s policies and procedures\n2. Maintaining open lines of communication with supervisors and colleagues\n3. Developing contingency plans for various scenarios\n4. Building a network of colleagues who can provide backup support\n5. Regularly updating your contact information and availability status',

      'Digital Communication Best Practices: In today\'s digital workplace, choosing the right communication channel is crucial. Consider these factors:\n\n1. Urgency of the situation\n2. Company communication policies\n3. Nature of your role and responsibilities\n4. Accessibility of team members\n5. Need for documentation',

      'Documentation and Follow-up: Proper documentation of your communication can protect both you and your employer. Keep records of:\n\n1. Initial notification timing and method\n2. Any relevant supporting documentation\n3. Correspondence with team members about ongoing projects\n4. Return-to-work arrangements\n5. Follow-up actions taken',

      'Long-term Professional Impact: How you handle workplace absences can have lasting effects on your career. Consider:\n\n1. Building a reputation for reliability despite occasional absences\n2. Maintaining professional relationships through transparent communication\n3. Demonstrating commitment to team success even during absences\n4. Creating positive precedents for handling future situations\n5. Contributing to a culture of trust and understanding',

      'Conclusion: Mastering the art of professional communication during absences is a crucial career skill. By following these guidelines and maintaining a balance between transparency and discretion, you can handle unexpected situations while preserving your professional relationships and reputation. Remember that consistency, honesty, and professionalism are your best allies in navigating workplace communications.'
    ]
  },
  {
    id: '2',
    title: 'Emergency Work Situations: How to Handle Short Notice',
    excerpt: 'Dealing with unexpected situations? Here\'s how to communicate effectively with your employer on short notice.',
    category: 'Work',
    readTime: '4 min',
    keywords: ['good excuses to miss work on short notice', 'excuses to call out of work'],
    date: 'Mar 2, 2024',
    author: 'Sarah Chen',
    content: [
      'Introduction: In the unpredictable landscape of modern work life, emergency situations requiring immediate attention can arise at any moment. This comprehensive guide explores effective strategies for handling and communicating about urgent situations that affect your work schedule, ensuring professional relationships remain strong even in challenging circumstances.',

      'The Psychology of Urgency: Understanding the psychological impact of emergency situations is crucial for both employees and employers. Research shows that how we handle unexpected situations can significantly influence workplace dynamics and professional relationships. This section delves into the psychological principles that should guide your approach to emergency communications.',

      'Immediate Response Protocol: When faced with an emergency situation, your initial response is crucial. Consider these essential steps:\n\n1. Assess the situation\'s urgency and impact\n2. Identify the appropriate communication channels\n3. Gather necessary information and documentation\n4. Prepare a clear and concise explanation\n5. Consider the timing of your communication',

      'Communication Channels and Timing: Choosing the right communication method is critical in emergency situations. This section explores:\n\n1. Direct phone calls vs. text messages vs. emails\n2. Chain of command considerations\n3. After-hours communication protocols\n4. Documentation requirements\n5. Follow-up communication strategies',

      'Documentation Best Practices: Proper documentation protects both you and your employer. Essential elements include:\n\n1. Time and date of the emergency notification\n2. Nature of the emergency (within appropriate privacy boundaries)\n3. Expected duration of absence\n4. Impact on current projects or responsibilities\n5. Proposed solutions or alternatives',

      'Managing Work Responsibilities: Even in emergencies, professional obligations require attention. Consider these strategies:\n\n1. Identifying critical tasks that need immediate attention\n2. Delegating responsibilities when possible\n3. Setting up automatic responses or notifications\n4. Maintaining minimal communication channels\n5. Planning for your return to work',

      'Building a Support Network: Developing a professional support system can help manage emergency situations more effectively:\n\n1. Identifying backup colleagues for critical tasks\n2. Maintaining updated contact lists\n3. Understanding team members\' roles and capabilities\n4. Establishing emergency protocols with supervisors\n5. Creating contingency plans for various scenarios',

      'Recovery and Return Strategy: Planning your return to work is as important as managing the initial emergency:\n\n1. Communicating your return timeline\n2. Prioritizing accumulated tasks\n3. Updating relevant team members\n4. Addressing any pending issues\n5. Implementing preventive measures for future situations',

      'Long-term Professional Considerations: How you handle emergencies can impact your career trajectory:\n\n1. Building a reputation for responsible crisis management\n2. Maintaining professional relationships during difficult times\n3. Contributing to workplace emergency protocols\n4. Developing personal emergency response strategies\n5. Learning from each experience',

      'Conclusion: Successfully managing emergency work situations requires a balanced approach combining prompt action, clear communication, and professional responsibility. By following these guidelines and maintaining composure during urgent situations, you can handle unexpected challenges while preserving your professional relationships and reputation. Remember that preparation, communication, and follow-through are key elements in effectively managing any workplace emergency.'
    ]
  },
  {
    id: '3',
    title: 'The Art of Work-Life Balance: Setting Boundaries and Managing Time',
    excerpt: 'Master the delicate balance between professional success and personal well-being with practical strategies and expert insights.',
    category: 'Lifestyle',
    readTime: '5 min',
    keywords: ['work-life balance', 'time management', 'professional boundaries'],
    date: 'Mar 3, 2024',
    author: 'Dr. Maya Patel',
    content: [
      'Introduction: In today\'s hyperconnected world, the line between work and personal life has become increasingly blurred. This comprehensive guide explores effective strategies for maintaining a healthy work-life balance, setting professional boundaries, and managing your time efficiently while preserving your well-being and career success.',

      'Understanding Work-Life Integration: The traditional concept of work-life balance has evolved into work-life integration. Modern professionals need to understand that perfect balance is rarely achievable, but healthy integration is possible. This section explores how to create a sustainable approach to managing professional and personal commitments while maintaining your mental and physical health.',

      'The Science of Stress and Recovery: Research in occupational psychology reveals that chronic work-related stress can significantly impact both professional performance and personal well-being. Understanding the biological and psychological mechanisms of stress and recovery is crucial for developing effective coping strategies:\n\n1. Recognizing stress triggers and warning signs\n2. Understanding your personal stress response patterns\n3. Implementing effective recovery techniques\n4. Developing sustainable stress management practices\n5. Building resilience through proper self-care',

      'Setting Professional Boundaries: Establishing and maintaining healthy boundaries is essential for long-term success. Key strategies include:\n\n1. Defining clear working hours and stick to them\n2. Creating dedicated workspaces\n3. Establishing communication protocols\n4. Learning to say no effectively\n5. Managing digital accessibility',

      'Time Management Techniques: Effective time management is the foundation of work-life balance. Consider these proven methods:\n\n1. Time blocking for focused work periods\n2. Implementing the Pomodoro Technique\n3. Prioritizing tasks using the Eisenhower Matrix\n4. Batching similar tasks for efficiency\n5. Building in buffer time for unexpected situations',

      'Digital Wellness Strategies: Technology can be both a help and hindrance to work-life balance. Master these digital wellness practices:\n\n1. Setting up notification boundaries\n2. Using automation tools effectively\n3. Implementing digital detox periods\n4. Managing email and communication tools\n5. Utilizing productivity apps mindfully',

      'Physical and Mental Well-being: Maintaining your health is crucial for sustainable success. Focus on:\n\n1. Regular exercise and movement\n2. Proper sleep hygiene\n3. Mindfulness and meditation practices\n4. Healthy eating habits\n5. Regular breaks and recovery periods',

      'Building Support Systems: Creating and maintaining support networks is essential:\n\n1. Communicating needs with family and friends\n2. Building professional support networks\n3. Seeking mentorship and guidance\n4. Participating in community activities\n5. Engaging in meaningful social connections',

      'Career Development Within Boundaries: Advancing your career while maintaining boundaries requires strategic thinking:\n\n1. Setting realistic professional goals\n2. Communicating expectations with supervisors\n3. Developing efficient work practices\n4. Investing in relevant skills development\n5. Building professional relationships sustainably',

      'Conclusion: Achieving a sustainable work-life balance is an ongoing process that requires attention, adjustment, and commitment. By implementing these strategies and regularly assessing your needs and boundaries, you can create a fulfilling professional life while maintaining personal well-being. Remember that balance looks different for everyone, and it\'s essential to find an approach that works for your unique situation and goals.'
    ]
  }
];

interface ArticleContentProps {
  post: BlogPost;
  onBack: () => void;
}

const ArticleContent: React.FC<ArticleContentProps> = ({ post, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center text-purple-600 hover:text-purple-700 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Articles
      </button>
      
      <article className="prose prose-purple max-w-none">
        <h1 className="text-4xl font-bold text-purple-800 mb-6">{post.title}</h1>
        <div className="flex items-center gap-4 text-gray-600 mb-8">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{post.readTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            <span>{post.category}</span>
          </div>
        </div>
        
        <p className="text-lg text-gray-600 mb-8 font-medium">{post.excerpt}</p>
        
        <div className="space-y-6">
          {post.content.map((paragraph, index) => {
            if (paragraph.includes(':')) {
              const [heading, ...content] = paragraph.split(':');
              return (
                <div key={index} className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{heading}</h2>
                  <div className="text-gray-700 leading-relaxed">
                    {content.join(':').split('\n').map((line, lineIndex) => (
                      <p key={lineIndex} className="mb-4">{line}</p>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <p key={index} className="text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>
      </article>
    </div>
  );
};

export function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <div className="bg-white rounded-xl shadow-xl p-8 mt-8">
        <ArticleContent 
          post={selectedPost} 
          onBack={() => setSelectedPost(null)} 
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-xl p-8 mt-8">
      <h2 className="text-2xl font-bold text-purple-800 mb-6">Excuse-o-Matic Blog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article 
            key={post.id} 
            className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedPost(post)}
          >
            <div className="flex items-center gap-2 text-sm text-purple-600 mb-2">
              <Tag className="w-4 h-4" />
              <span>{post.category}</span>
              <span className="mx-2">•</span>
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-purple-600 text-sm">
                <BookOpen className="w-4 h-4 mr-2" />
                <span>Read more</span>
              </div>
              <span className="text-sm text-gray-500">{post.date}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}