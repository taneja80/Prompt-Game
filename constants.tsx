import React from 'react';
import { type Module } from './types';
import { 
    BookOpenIcon, 
    BarChartIcon, 
    CodeBracketIcon,
    BrainCircuitIcon,
    ClipboardListIcon,
    SparklesIcon,
    AdjustmentsHorizontalIcon,
    CubeTransparentIcon
} from './components/icons';

export const MODULES: Module[] = [
  {
    id: 'fundamentals',
    title: 'Prompting Fundamentals',
    icon: <BookOpenIcon />,
    lessons: [
       {
        id: 'f1',
        title: 'Zero-Shot Prompting',
        explanation: (
          <p>This is the most direct form of prompting where you ask the model to perform a task without any prior examples. It relies entirely on the LLM's vast pre-existing knowledge to understand and respond to the request. It's best for simple, common tasks like answering a factual question, summarizing a short text, or translating a word.</p>
        ),
        tips: [
            "Be direct and clear. Avoid ambiguity.",
            "Works best when the task is straightforward and doesn't require a specific, nuanced format."
        ],
        badExample: {
          prompt: 'France -> Paris, Japan ->',
          description: 'This is too cryptic and relies on the LLM guessing the pattern. It\'s not a clear instruction.'
        },
        goodExample: {
          prompt: 'The capital of France is Paris. What is the capital of Japan?',
          description: 'This is a clear, direct question. It states the task plainly, which is the essence of zero-shot prompting.'
        },
        challenge: {
          task: 'You want the LLM to translate the English word "love" into Spanish.',
          starterPrompt: 'love in spanish',
          evaluationCriteria: 'The prompt should be a clear, zero-shot question asking for the Spanish translation of the word "love".'
        },
        points: 5,
      },
      {
        id: 'f2',
        title: 'Clarity and Specificity',
        explanation: (
          <p>The single most important rule of prompting. Vague prompts lead to vague, generic, and often unhelpful answers. To get a high-quality response, you must be as specific and detailed as possible. Think about what you want, and describe it precisely, including context, desired format, length, constraints, and tone.</p>
        ),
        tips: [
            "Pretend you're giving instructions to a brilliant intern who has no context about your project. Leave no room for interpretation.",
            "Use bullet points or numbered lists to break down complex instructions."
        ],
        badExample: {
          prompt: 'Tell me about dogs.',
          description: 'This is far too broad. The LLM doesn\'t know what aspect of dogs to focus on (breeds, history, care, etc.).'
        },
        goodExample: {
          prompt: 'Write a 300-word blog post comparing the temperament of a Golden Retriever to that of a German Shepherd, focusing on their suitability as family pets for a home with small children.',
          description: 'This prompt specifies the topic, subjects, context, desired format, and length, leaving little room for ambiguity.'
        },
        challenge: {
          task: 'You want a summary of the movie "Inception". Your goal is to get a concise summary that explains the main plot without major spoilers.',
          starterPrompt: 'Summarize Inception.',
          evaluationCriteria: 'The prompt should ask for a concise, spoiler-free summary of the movie Inception, specifying that the core plot about dream-sharing should be explained and that the desired length is about two paragraphs.'
        },
        points: 10,
      },
      {
        id: 'f3',
        title: 'Persona Pattern',
        explanation: (
            <p>Instruct the LLM to adopt a specific persona, role, or character (e.g., "Act as a NASA astrophysicist," "You are a world-class chef"). This is a powerful technique that primes the model to adopt the right tone, style, vocabulary, and knowledge base for the response, leading to much higher quality and more contextually appropriate results.</p>
        ),
        tips: [
            "Be specific about the persona's expertise and the audience they are addressing.",
            "Combine with other patterns for even better results (e.g., a Persona who needs to produce JSON output)."
        ],
        badExample: {
            prompt: 'Explain black holes.',
            description: 'This will give a generic, encyclopedia-like answer.'
        },
        goodExample: {
            prompt: 'You are an astrophysicist teaching a class of curious high school students. Explain the concept of a black hole in a simple, engaging, and easy-to-understand way using an analogy.',
            description: 'By assigning a persona (astrophysicist) and an audience, the response becomes targeted and more effective.'
        },
        challenge: {
            task: 'You need a short, motivating speech for your sales team who just missed their quarterly target.',
            starterPrompt: 'Write a speech for my sales team.',
            evaluationCriteria: 'The prompt should assign the persona of an experienced, empathetic but firm sales manager. It should specify the context (missed quarterly target) and the desired tone (motivational, not demoralizing).'
        },
        points: 15,
      },
      {
        id: 'f4',
        title: 'Audience Persona Pattern',
        explanation: (
            <p>Similar to the Persona Pattern, but here you explicitly define the intended audience for the response. This helps the LLM tailor the complexity, language, examples, and overall tone to be most effective for that specific group. For example, explaining a concept to a child is very different from explaining it to a PhD student.</p>
        ),
        tips: [
            "Specify the audience's age, expertise level, or role.",
            "This is crucial for educational content, marketing copy, or any communication that needs to resonate with a particular group."
        ],
        badExample: {
            prompt: 'Explain how photosynthesis works.',
            description: 'The explanation could be too simple for a biologist or too complex for a child.'
        },
        goodExample: {
            prompt: 'Explain the process of photosynthesis to a group of 8-year-old children. Use simple terms and a fun analogy to help them understand.',
            description: 'By defining the audience as "8-year-old children," the LLM knows to avoid jargon and use age-appropriate language.'
        },
        challenge: {
            task: 'You need to explain the concept of "inflation" in economics.',
            starterPrompt: 'What is inflation?',
            evaluationCriteria: 'The prompt must clearly define the target audience as "someone with no prior knowledge of economics" and ask for the explanation to be simple and relatable.'
        },
        points: 15,
      },
      {
        id: 'f5',
        title: 'Using Delimiters',
        explanation: (
            <p>Delimiters are characters or strings used to clearly separate different parts of your prompt. This helps the LLM understand the structure of your input, especially when you are providing context, examples, or data that needs to be processed. Common delimiters include triple backticks (```), XML tags (<example></example>), or even just a clear heading.</p>
        ),
        tips: [
            "Delimiters are essential for preventing prompt injection, where user input might be misinterpreted as an instruction.",
            "Use delimiters to separate instructions from the text you want the model to process."
        ],
        badExample: {
            prompt: 'Summarize this text for me: The quick brown fox jumps over the lazy dog. and then translate it to French.',
            description: 'The model might get confused about where the text to be summarized ends and the new instruction begins.'
        },
        goodExample: {
            prompt: `Summarize the following text, which is enclosed in triple backticks.

\`\`\`
The quick brown fox jumps over the lazy dog.
\`\`\`

After the summary, translate the original text into French.`,
            description: 'The backticks create a clear boundary, making the instructions unambiguous and easy for the model to follow.'
        },
        challenge: {
            task: 'You want the LLM to analyze a customer review for sentiment and also extract the product name.',
            starterPrompt: 'Review: "The new headphones are amazing!" What is the sentiment and product?',
            evaluationCriteria: 'The prompt must use a clear delimiter (like ### or ```) to separate the instruction from the customer review text that needs to be analyzed.'
        },
        points: 10,
      }
    ]
  },
  {
    id: 'incontext',
    title: 'In-Context Learning',
    icon: <ClipboardListIcon />,
    lessons: [
      {
        id: 'ic1',
        title: 'One-Shot Prompting',
        explanation: (
          <p>Provide the LLM with a single, high-quality example of the task you want it to perform. This helps it understand the desired output format, style, and structure much better than a zero-shot prompt alone. You're showing the model what "good" looks like for your specific task.</p>
        ),
        tips: [
            "The quality of your single example is crucial. Make sure it's a perfect representation of your desired output.",
            "Use this when the task is slightly more nuanced than a simple zero-shot request."
        ],
        badExample: {
          prompt: 'Turn "very happy" into one word.',
          description: 'This might work, but it doesn\'t give the model a clear example of the transformation you want.'
        },
        goodExample: {
          prompt: `Turn a phrase into a single word.
Example: "very angry" -> "furious"
Now, do this for: "very happy" ->`,
          description: 'The single example ("shot") makes the task and expected output format perfectly clear.'
        },
        challenge: {
          task: 'You want to extract the year from a movie title string.',
          starterPrompt: 'Get the year from "Blade Runner (1982)".',
          evaluationCriteria: 'The prompt must use the one-shot pattern, providing one clear example of extracting a year from a formatted string before asking the LLM to perform the task on a new string.'
        },
        points: 15,
      },
      {
        id: 'ic2',
        title: 'Few-Shot Prompting',
        explanation: (
            <p>Provide the LLM with several examples (shots) of what you want it to do. This "in-context learning" is one of the most powerful techniques for getting reliable, structured output, as it helps the model understand more complex patterns and apply them to your new query. It's like a mini-training session within the prompt itself.</p>
        ),
        tips: [
            "Provide examples covering different edge cases or variations to make the model more robust.",
            "The order and consistency of your examples matter. Keep the format identical across all shots."
        ],
        badExample: {
            prompt: 'Extract the name from the sentence: "The CEO is Jane Doe."',
            description: 'This might work for a simple case, but it doesn\'t establish a pattern for more complex inputs.'
        },
        goodExample: {
            prompt: `Extract the main product from each sentence.

Sentence: "We are excited to launch the new QuantumLeap X1 processor."
Product: QuantumLeap X1

Sentence: "The latest smartphone, the Titan 5G, has an amazing camera."
Product: Titan 5G

Sentence: "Customers love the speed of our Jetstream router."
Product:`,
            description: 'By providing two complete examples (shots), the LLM learns the exact format and task. It will correctly extract "Jetstream router" for the third sentence.'
        },
        challenge: {
            task: 'You want to classify customer feedback into "Positive", "Negative", or "Neutral". Create a prompt that can classify a new piece of feedback.',
            starterPrompt: 'Classify this feedback: "The app is okay, but it crashes sometimes."',
            evaluationCriteria: 'The prompt must be a few-shot prompt, providing at least one clear example for each category (Positive, Negative, Neutral) before presenting the new feedback to be classified.'
        },
        points: 20,
      },
      {
        id: 'ic3',
        title: 'Template Pattern',
        explanation: (
            <p>Provide a template with placeholders for the LLM to fill in. This is extremely useful for generating consistently structured text, like emails, reports, configuration files, or code. You provide the structure, and the model provides the content, ensuring consistency and reliability.</p>
        ),
        tips: [
            "Clearly label your placeholders (e.g., [CUSTOMER_NAME], {{PRODUCT_ID}}) to make it easy for the model to understand.",
            "This pattern is excellent for automating repetitive writing tasks."
        ],
        badExample: {
            prompt: 'Write an email to a customer about their order.',
            description: 'The LLM has to guess the customer\'s name, order number, and status.'
        },
        goodExample: {
            prompt: `Please fill in the following email template.

Subject: Update on your order #[ORDER_NUMBER]

Hi [CUSTOMER_NAME],

This is a quick update on your recent order. The current status is: [ORDER_STATUS].

We expect it to be delivered by [DELIVERY_DATE].

Thanks,
The Team

Fill this template with:
CUSTOMER_NAME: "Alice"
ORDER_NUMBER: "12345"
ORDER_STATUS: "Shipped"
DELIVERY_DATE: "Friday, Oct 28th"`,
            description: 'By providing a clear template and the data to fill it with, you get a perfectly formatted and accurate email every time.'
        },
        challenge: {
            task: 'You want to generate a short project summary.',
            starterPrompt: 'Make a summary for my project called "AI Assistant".',
            evaluationCriteria: 'The prompt must provide a clear template with placeholders like [ProjectName], [MainGoal], and [KeyFeature], and then provide the data for the LLM to fill into the template.'
        },
        points: 20,
      },
      {
        id: 'ic4',
        title: 'Chain of Density (CoD)',
        explanation: (
          <p>Chain of Density is a technique for creating detailed, entity-rich summaries. Instead of asking for a summary in one go, you ask the LLM to iteratively improve a summary by adding more key entities and information without increasing the length. It forces the summary to become more "dense" with useful facts.</p>
        ),
        tips: [
          "This is great for academic writing, research summaries, or any task where information density is key.",
          "Use a multi-step prompt, asking the model to first summarize, then to identify missing entities, and finally to rewrite by incorporating them."
        ],
        badExample: {
          prompt: 'Summarize the story of the moon landing.',
          description: 'This gives a standard, possibly sparse summary.'
        },
        goodExample: {
          prompt: `1. Write a short, 3-sentence summary of the Apollo 11 moon landing.
2. Identify 5 key entities (people, places, things) that are missing from your summary.
3. Now, rewrite the summary to be the same length (3 sentences) but include as many of the missing entities as possible.`,
          description: 'This iterative process produces a much more informative summary packed with key details like "Neil Armstrong," "Buzz Aldrin," "Eagle," and "Sea of Tranquility."'
        },
        challenge: {
          task: 'You want a very dense summary of the plot of "The Lord of the Rings: The Fellowship of the Ring".',
          starterPrompt: 'Summarize the first Lord of the Rings book.',
          evaluationCriteria: 'The prompt must use the Chain of Density pattern, asking the model to iteratively add more key characters, locations, and plot points into a short summary without making it longer.'
        },
        points: 25,
      },
      {
        id: 'ic5',
        title: 'Step-Back Prompting',
        explanation: (
          <p>This technique helps with complex, specific questions by first asking the LLM to "step back" and think about the general principles or concepts that underpin the question. By first establishing a high-level understanding, the model is better equipped to answer the specific, detailed question accurately.</p>
        ),
        tips: [
          "Use this for niche or technical questions where context is critical.",
          "It's a two-step process: first ask for the general principles, then use those principles to answer the specific query."
        ],
        badExample: {
          prompt: 'Did the use of Gell-Mann\'s quark model violate the Pauli exclusion principle for the Delta++ baryon?',
          description: 'This is a highly technical question. The LLM might answer directly but may miss the subtle reasoning.'
        },
        goodExample: {
          prompt: `I am going to ask you a question about particle physics.
First, step back and explain the general concepts of the Pauli exclusion principle and how quark color charge resolves its apparent violation in baryons.

Once you have explained these principles, apply them to answer this specific question: Did the use of Gell-Mann's quark model violate the Pauli exclusion principle for the Delta++ baryon?`,
          description: 'By first establishing the foundational knowledge, the model is primed to provide a more accurate and well-reasoned answer to the specific question.'
        },
        challenge: {
          task: 'You want to know why a specific piece of Python code using `asyncio` is not running in parallel. Use Step-Back prompting to get a good explanation.',
          starterPrompt: 'Why is my asyncio code slow?',
          evaluationCriteria: 'The prompt must first ask the LLM to explain the general principles of cooperative multitasking and the event loop in Python\'s asyncio, before asking it to diagnose a specific (hypothetical) code snippet.'
        },
        points: 25,
      },
    ]
  },
  {
    id: 'reasoning',
    title: 'Advanced Reasoning',
    icon: <BrainCircuitIcon />,
    lessons: [
       {
        id: 'r1',
        title: 'Chain-of-Thought (CoT) Prompting',
        explanation: (
            <p>For complex reasoning tasks, you can dramatically improve accuracy by instructing the LLM to "think step-by-step". By explicitly asking it to break down the problem, show its work, and explain its reasoning process, you guide it towards a more logical and correct conclusion. It's especially effective for math, logic puzzles, and multi-step problems.</p>
        ),
        tips: [
            "Simply adding the phrase \"Let's think step-by-step\" is often enough to trigger this more careful reasoning process.",
            "Review the model's chain of thought to identify where it might have made a mistake in its reasoning."
        ],
        badExample: {
            prompt: 'If a group of 5 friends wants to share a pizza that costs $25 and they also want to tip 20%, how much does each person pay?',
            description: 'The model might just give the final answer, and it could be wrong. You have no way to check its work.'
        },
        goodExample: {
            prompt: `A group of 5 friends wants to share a pizza that costs $25 and they also want to tip 20%. How much does each person pay? Let's think step-by-step.`,
            description: 'This encourages the model to first calculate the tip, then the total cost, and finally divide by the number of friends, showing its work and increasing the chance of a correct answer.'
        },
        challenge: {
            task: 'You have 30 items to pack into boxes. Each box can hold 7 items. How many boxes will you need, and how many items will be in the last box? ',
            starterPrompt: 'I have 30 items and boxes hold 7. How many boxes?',
            evaluationCriteria: 'The prompt must explicitly ask the model to work through the problem step-by-step to determine the number of full boxes, the remaining items, and the total number of boxes required.'
        },
        points: 20,
      },
      {
        id: 'r2',
        title: 'Tree of Thought (ToT) Prompting',
        explanation: (
          <p>For very complex problems that involve exploration and foresight, Tree of Thought prompting is a powerful technique. You ask the LLM to generate multiple lines of reasoning (branches), evaluate their viability, and then synthesize the best parts into a final answer. It mimics human problem-solving by exploring and pruning different possibilities, rather than following a single chain of thought.</p>
        ),
        tips: [
            "Use this for strategic questions, planning, or problems with no single right answer.",
            "Structure your prompt to explicitly ask for multiple viewpoints, their evaluation, and a final synthesis."
        ],
        badExample: {
          prompt: 'Is it a good idea to start a coffee shop in my town?',
          description: 'This is a complex decision. A simple prompt will give a generic pro/con list without deep, contextual exploration.'
        },
        goodExample: {
          prompt: `I'm considering opening a new coffee shop in Springfield. Act as a business consultant and use a Tree of Thoughts approach to help me decide.

1.  **Generate 3 potential viewpoints**: Brainstorm three distinct expert viewpoints (e.g., cautious financial analyst, optimistic marketing guru, pragmatic operations manager).
2.  **Explore each viewpoint**: For each, generate key arguments, potential risks, and opportunities.
3.  **Synthesize**: Based on the exploration, synthesize a final recommendation with actionable next steps.`,
          description: 'This guides the LLM to explore multiple reasoning paths (viewpoints) and combine them, simulating a "tree" of thoughts.'
        },
        challenge: {
          task: 'You are a city planner trying to solve traffic congestion. Use the Tree of Thought pattern to explore solutions.',
          starterPrompt: 'How to solve traffic in my city?',
          evaluationCriteria: 'The prompt must ask the model to generate at least two different high-level strategies (e.g., improving public transport, implementing smart traffic management), explore the pros and cons of each, and then synthesize a multi-faceted recommendation.'
        },
        points: 30,
      },
      {
        id: 'r3',
        title: 'Cognitive Verifier Pattern',
        explanation: (
          <p>This pattern makes the LLM its own fact-checker, reducing the likelihood of making up incorrect information. You instruct it to first answer a question, and then, in a separate, second step, to come up with clarifying questions it would need to ask to verify its own answer. It forces a slower, more deliberate reasoning process, which can reduce errors and hallucinations.</p>
        ),
        tips: [
            "This is a great technique to improve the factual accuracy and reliability of the model's responses.",
            "The goal is not to answer the sub-questions, but to make the model aware of what it *doesn't* know, forcing it to be more cautious."
        ],
        badExample: {
          prompt: 'What are the main benefits of switching to a vegan diet?',
          description: 'The model will answer directly, but may generate plausible-sounding but inaccurate claims.'
        },
        goodExample: {
          prompt: `Initial Question: What are the main benefits of switching to a vegan diet?
Generate a comprehensive answer to the question.

Then, act as a fact-checker. Generate a list of sub-questions you would need to research to verify the claims made in your initial answer. For example: "What do peer-reviewed studies say about the cardiovascular impact of a vegan diet?"`,
          description: 'This prompt forces the model to not only answer but also to reflect on what it would take to verify its own answer, improving reliability.'
        },
        challenge: {
          task: 'You want to write a paragraph about the historical significance of the printing press.',
          starterPrompt: 'What is the history of the printing press?',
          evaluationCriteria: 'The prompt must first ask for an explanation of the printing press\'s significance, and then instruct the model to generate a list of questions that could be used to fact-check its own initial explanation.'
        },
        points: 30,
      },
      {
        id: 'r4',
        title: 'Fact Check List Pattern',
        explanation: (
          <p>To combat hallucinations (when an LLM makes up facts), you can explicitly ask it to provide a list of sources or verifiable facts it used to construct its answer. This is a more direct approach than the Cognitive Verifier. It makes it easier for you to verify the information independently by checking the provided facts or sources.</p>
        ),
        tips: [
            "Ask for specific types of facts, like names, dates, and statistics.",
            "Be aware that the LLM can still hallucinate the facts in its list, but it makes them easier to spot and verify."
        ],
        badExample: {
          prompt: 'Who was the 13th president of the United States?',
          description: 'The model will just give a name, but provides no way for you to easily check its work or sources.'
        },
        goodExample: {
          prompt: 'Who was the 13th president of the United States? After providing the answer, list the key verifiable facts you used to determine your answer (e.g., name, term dates, political party).',
          description: 'This prompt requires the model to support its answer with a list of facts, making the information more transparent and easier to verify.'
        },
        challenge: {
          task: 'You want to know the distance from the Earth to the Moon.',
          starterPrompt: 'How far is the moon?',
          evaluationCriteria: 'The prompt must ask for the distance and also instruct the model to provide a list of key facts that support its answer, such as the unit of measurement and whether the distance is an average or exact figure.'
        },
        points: 20,
      },
      {
        id: 'r5',
        title: 'Self-Correction / Critique',
        explanation: (
          <p>This is a multi-step prompting technique where you first get a response from the LLM, and then in a follow-up prompt, you ask it to critique its own response and improve it. By asking it to find flaws in its own work, you can often guide it to a higher-quality final answer. It's like having the model act as its own editor.</p>
        ),
        tips: [
            "Provide a specific rubric or criteria for the critique. For example, 'Critique this for clarity, conciseness, and tone.'",
            "This can be done in a single prompt: 'Write an email, then critique it and provide a revised, better version.'"
        ],
        badExample: {
          prompt: 'Write an email to my boss asking for a raise.',
          description: 'This will produce a first draft, but it might not be the most persuasive or professional version.'
        },
        goodExample: {
          prompt: `Draft an email to my boss asking for a raise based on my recent performance.

After you have drafted the email, take on the persona of a critical career coach. Critique the draft. Is it too aggressive? Too passive? Is the evidence strong enough?

Finally, provide a revised version of the email that incorporates your own critique.`,
          description: 'This process forces the model to refine its own output, leading to a much more polished and effective final product.'
        },
        challenge: {
          task: 'You want a good, short poem about the ocean. Use self-correction to refine it.',
          starterPrompt: 'Write a poem about the ocean.',
          evaluationCriteria: 'The prompt must ask the LLM to first write a poem, then critique its own poem based on imagery and flow, and finally provide a revised, improved version.'
        },
        points: 25,
      },
    ]
  },
   {
    id: 'interactive',
    title: 'Interactive & Creative',
    icon: <SparklesIcon />,
    lessons: [
       {
        id: 'i1',
        title: 'Question Refinement Pattern',
        explanation: (
          <p>When you have a complex goal but aren't sure how to phrase the perfect prompt, you can ask the LLM to help you. You provide a vague initial prompt, and the model analyzes it and generates better, more specific questions you could ask to get the desired result. It essentially turns the LLM into a prompt engineering assistant.</p>
        ),
        tips: [
            "This is excellent for exploring a new topic or brainstorming ideas.",
            "Explicitly instruct the model to generate 'actionable' or 'specific' questions."
        ],
        badExample: {
          prompt: 'I want to be more productive.',
          description: 'This is a vague goal. The LLM will give generic advice.'
        },
        goodExample: {
          prompt: `I want to be more productive. I need you to help me refine this goal into a better prompt.
Analyze my request and generate 3 more specific, actionable questions I could ask you. For example, one could be "What are some time management techniques for a software developer working from home?"`,
          description: 'This turns the LLM into a prompt-writing assistant, helping you clarify your own thoughts.'
        },
        challenge: {
          task: 'Your goal is to learn a new skill: "getting better at cooking". Use the Question Refinement pattern to get better prompts.',
          starterPrompt: 'How do I get better at cooking?',
          evaluationCriteria: 'The prompt must explicitly ask the LLM to take the user\'s vague goal ("getting better at cooking") and generate a list of 3-5 more specific and effective prompts to achieve it.'
        },
        points: 25,
      },
      {
        id: 'i2',
        title: 'Flipped Interaction Pattern',
        explanation: (
          <p>Instead of you asking the LLM all the questions, you instruct the LLM to ask you questions. You define a goal and instruct the model to interview you to gather the necessary information to achieve that goal. This is great for tasks that require personalization, like creating a custom plan, document, or recommendation.</p>
        ),
        tips: [
            "Set clear boundaries. Tell the model *what* it needs to find out and to not proceed until it has the information.",
            "Use this to create powerful, personalized assistants for complex tasks."
        ],
        badExample: {
          prompt: 'Write a workout plan for me.',
          description: 'The LLM has no information about your fitness level, goals, or available equipment.'
        },
        goodExample: {
          prompt: `I want you to create a personalized 3-day/week workout plan for me.
Your role is to act as a personal trainer. Start by asking me questions to understand my goals (e.g., muscle gain, weight loss), current fitness level (beginner, intermediate), available equipment, and time constraints.
Do not create the plan until you have asked me at least 5 clarifying questions.`,
          description: 'This flips the interaction, putting the LLM in the role of information-gatherer to create a much more tailored output.'
        },
        challenge: {
          task: 'You want the LLM to help you plan a week-long vacation. Use the Flipped Interaction pattern.',
          starterPrompt: 'Plan a vacation for me.',
          evaluationCriteria: 'The prompt must instruct the LLM to act as a travel agent and ask the user questions about their budget, travel dates, interests, and preferred travel style before creating a plan.'
        },
        points: 25,
      },
      {
        id: 'i3',
        title: 'Outline Expansion Pattern',
        explanation: (
          <p>Generating long, well-structured content like an essay or report can be difficult in one go. This pattern breaks the process into two manageable steps: first, you ask the LLM to generate an outline for a topic. After you approve or edit the outline, you ask the model to expand on each point, giving you more control over the structure and flow of the final output.</p>
        ),
        tips: [
            "You can edit the outline before asking the model to expand it, giving you fine-grained control over the final document.",
            "Ask the model to expand one section at a time for very long pieces of content."
        ],
        badExample: {
          prompt: 'Write a long essay about the history of artificial intelligence.',
          description: 'The result might be unstructured or miss key points you wanted to include.'
        },
        goodExample: {
          prompt: `Part 1: Generate a detailed outline for an essay on the history of artificial intelligence, from early concepts to modern day LLMs. Include at least 5 main sections.

Part 2 (in a follow-up prompt): Using the following outline, please write a detailed paragraph for section 1: "[Paste Section 1 from outline here]"`,
          description: 'This two-step process ensures the structure is correct before generating the detailed content, leading to a higher quality result.'
        },
        challenge: {
          task: 'You want to create a short guide on "How to make great coffee at home".',
          starterPrompt: 'Write a guide on making coffee.',
          evaluationCriteria: 'The prompt must first ask the LLM to generate an outline with at least three main topics (e.g., choosing beans, brewing methods, tips and tricks).'
        },
        points: 20,
      },
       {
        id: 'i4',
        title: 'Game Play Pattern',
        explanation: (
          <p>You can instruct the LLM to act as a character or game master in a scenario you define. This allows you to create interactive text-based games, simulations, or role-playing exercises for learning or entertainment. You set the scene, and the LLM manages the world and responds to your actions.</p>
        ),
        tips: [
            "Be clear about the rules of the game and your role versus the LLM's role.",
            "This is a fun way to explore creative writing or simulate decision-making scenarios."
        ],
        badExample: {
          prompt: 'Tell me a story about a castle.',
          description: 'This is passive. The user is just a reader.'
        },
        goodExample: {
          prompt: `Let's play a text adventure game. You are the game master. I am a knight standing at a fork in a dark forest. A path leads left towards a swamp, and another leads right towards a mountain.
Describe the scene and ask me what I want to do next.`,
          description: 'This sets up an interactive scenario where the LLM facilitates a game, responding to the user\'s choices.'
        },
        challenge: {
          task: 'Create a game where you are a detective trying to solve a mystery.',
          starterPrompt: 'Let\'s play a game.',
          evaluationCriteria: 'The prompt must establish the game\'s premise (detective mystery), define the user\'s role (detective), and instruct the LLM to act as the game master, presenting the initial scene and asking for the user\'s first action.'
        },
        points: 15,
      },
      {
        id: 'i5',
        title: 'Recipe Pattern',
        explanation: (
          <p>The Recipe pattern involves providing a clear, step-by-step process for the LLM to follow to complete a task. You list the "ingredients" (information, context) and the "method" (the sequence of actions to perform). This is useful for complex workflows that need to be executed in a specific order.</p>
        ),
        tips: [
          "Use numbered lists or clear headings for each step in the recipe.",
          "This pattern brings predictability and structure to complex, multi-step tasks."
        ],
        badExample: {
          prompt: 'Translate, summarize, and identify keywords in this article.',
          description: 'The model might perform these actions in a suboptimal order or merge the outputs confusingly.'
        },
        goodExample: {
          prompt: `Please process the following article using this recipe:
Article: "[Insert article text here]"

Recipe:
1.  **Translate**: Translate the entire article to Spanish.
2.  **Summarize**: Write a 3-bullet point summary of the original English article.
3.  **Keywords**: Extract the 5 most important keywords from the article.

Present the output with clear headings for each step.`,
          description: 'The recipe provides an unambiguous workflow, ensuring the model performs each task in the correct order and presents the results clearly.'
        },
        challenge: {
          task: 'You want to get a social media post from a blog article. Create a recipe for the LLM to follow.',
          starterPrompt: 'Make a tweet from this article: [...]',
          evaluationCriteria: 'The prompt must define a clear "recipe" with at least two steps, such as "Step 1: Extract the main takeaway" and "Step 2: Draft a tweet under 280 characters including that takeaway and a relevant hashtag".'
        },
        points: 20,
      },
    ]
  },
  {
    id: 'control',
    title: 'Structuring & Control',
    icon: <AdjustmentsHorizontalIcon />,
    lessons: [
       {
        id: 's1',
        title: 'Requesting Structured Output (JSON)',
        explanation: (
            <p>You can instruct the LLM to format its output as a specific data structure, like JSON or XML. This is incredibly useful for integrating its responses into applications and downstream processes. To do this reliably, you must be very clear about the desired schema, including keys, value types, and nesting.</p>
        ),
        tips: [
            "Provide an example of the JSON structure you want, including keys and the types of values (string, integer, boolean, array).",
            "For some advanced models, you can provide a formal JSON Schema for even more reliable output."
        ],
        badExample: {
            prompt: 'Give me information about the first three Star Wars movies.',
            description: 'This will return unstructured text that is hard to parse programmatically.'
        },
        goodExample: {
            prompt: `Extract information about the first three original Star Wars movies. Return the data as a JSON array where each object has the following keys: "title" (string), "release_year" (integer), and "director" (string).`,
            description: 'This prompt clearly defines the desired structure, making the output predictable and immediately usable in code.'
        },
        challenge: {
            task: 'You have a block of text describing a user. Extract the user\'s name, email, and age into a structured format.',
            starterPrompt: `Here is the user info: "John Doe is 34 years old and his email is john.d@email.com." Get his info.`,
            evaluationCriteria: 'The prompt must ask the model to return a single JSON object with the keys "name", "age", and "email", and specify the expected data type for each value.'
        },
        points: 25,
      },
      {
        id: 's2',
        title: 'Meta Language Creation Pattern',
        explanation: (
          <p>For highly specific formatting needs that go beyond standard JSON, you can invent your own simple markup language or tags and teach them to the LLM within the prompt. The model can then use these custom tags in its response, which you can easily parse in your application code to trigger actions or apply special formatting.</p>
        ),
        tips: [
            "Keep your custom tags simple and unique to avoid clashes with existing syntax.",
            "This gives you fine-grained control over the output for specialized applications."
        ],
        badExample: {
          prompt: 'Summarize the article and point out the most important sentence.',
          description: 'It might be hard to programmatically find the "most important sentence" in the returned text block.'
        },
        goodExample: {
          prompt: `Summarize the following article. When you identify the single most important sentence, wrap it in <important> tags.
[Article text here]`,
          description: 'By creating the <important> tag, you make it trivial to find and highlight that specific sentence in your application.'
        },
        challenge: {
          task: 'You are analyzing customer reviews. You want to extract the product name and the customer\'s sentiment (positive/negative).',
          starterPrompt: 'Analyze this review: "The new laptop is amazing!"',
          evaluationCriteria: 'The prompt must instruct the LLM to create its own meta language, outputting the result in a format like `product:[product name] sentiment:[positive/negative]`.'
        },
        points: 30,
      },
      {
        id: 's3',
        title: 'Menu Actions Pattern',
        explanation: (
          <p>Instead of allowing an open-ended conversational response, you can constrain the LLM's possible outputs to a list of specific actions or commands. You present a "menu" of options, and the LLM's job is to choose the most appropriate one. This is useful for building tool-like applications where you want the LLM to function more like a traditional, predictable program.</p>
        ),
        tips: [
            "Clearly label each option (e.g., with letters or numbers).",
            "Instruct the model to respond with *only* the label of its chosen action to make parsing easy."
        ],
        badExample: {
          prompt: 'What should I do with this email text?',
          description: 'This is too open-ended and could lead to unpredictable behavior.'
        },
        goodExample: {
          prompt: `You are an email processing assistant. Given the email below, choose one of the following actions:
[A] Summarize the email.
[B] Extract action items.
[C] Draft a polite "no thank you" response.

Please respond with only the letter of the action you choose.

Email: "[Email text here]"`,
          description: 'This forces the LLM to choose from a constrained set of actions, making its output predictable and easy to handle in code.'
        },
        challenge: {
          task: 'You want to build a text-based file manager. Give the LLM a file name and a menu of actions.',
          starterPrompt: 'File: report.txt. What now?',
          evaluationCriteria: 'The prompt must present a menu of at least three actions (e.g., [R]ead, [D]elete, [M]ove) and instruct the LLM to respond with only the letter corresponding to the most logical action for a given user request.'
        },
        points: 20,
      },
      {
        id: 's4',
        title: 'Semantic Filter Pattern',
        explanation: (
          <p>Use the LLM's deep understanding of meaning (semantics) to filter a list of items based on a conceptual query, rather than just literal keywords. This is powerful for search and data retrieval tasks where keywords alone are insufficient to capture the user's intent.</p>
        ),
        tips: [
            "Provide the list of items clearly, using delimiters or formatting.",
            "Your filter instruction should describe the *concept* you're looking for, not just words."
        ],
        badExample: {
          prompt: 'From this list of movies, find the ones with "space" in the title: [List of movies]',
          description: 'This is a simple keyword search that a traditional program could do. It doesn\'t leverage the LLM\'s semantic understanding.'
        },
        goodExample: {
          prompt: `Here is a list of movie descriptions:
1. A team of farmers must travel through a wormhole to save humanity.
2. A young farm boy joins a rebellion against an evil empire.
3. A jewel thief plans an elaborate heist.

Please identify which of these movies are science fiction films set in space.`,
          description: 'The LLM can understand the *meaning* of the descriptions to identify the relevant movies, even if the word "space" isn\'t explicitly used.'
        },
        challenge: {
          task: 'You have a list of customer feedback comments. You want to find all comments that express frustration or anger.',
          starterPrompt: 'Find angry comments in this list: [...]',
          evaluationCriteria: 'The prompt must ask the LLM to perform a semantic filter, identifying comments based on the *emotion* of frustration, not just keywords like "angry" or "mad".'
        },
        points: 25,
      },
      {
        id: 's5',
        title: 'Output Priming',
        explanation: (
          <p>Output Priming is a technique where you start the desired output for the LLM. By providing the first few words or the beginning of the structure you want, you strongly guide the model to continue in that exact format. It's a very direct way to control the form of the response.</p>
        ),
        tips: [
          "This works well for forcing a specific starting phrase, list format, or code structure.",
          "Combine with few-shot prompting for even more control over the output's structure and content."
        ],
        badExample: {
          prompt: 'List three benefits of exercise.',
          description: 'The model might respond with a paragraph or a numbered list. The format is not guaranteed.'
        },
        goodExample: {
          prompt: `Here are three key benefits of regular physical exercise:
1.`,
          description: 'By starting the numbered list, you are priming the model to complete it in that exact format, giving you a predictable, structured response.'
        },
        challenge: {
          task: 'You want to get a JSON object from the model. Use output priming to ensure it starts correctly.',
          starterPrompt: 'Extract user info from "Name: Bob, Age: 42" as JSON.',
          evaluationCriteria: 'The prompt must end with the beginning of the JSON structure, like `Output: { "name":`, to prime the model to complete the JSON object.'
        },
        points: 20,
      },
    ]
  },
  {
    id: 'coding',
    title: 'Coding Applications',
    icon: <CodeBracketIcon />,
    lessons: [
      {
        id: 'c1',
        title: 'Generating and Explaining Code',
        explanation: (
            <p>LLMs are powerful coding assistants. When asking for code, be extremely specific: specify the programming language, any libraries or frameworks, and the exact functionality required. You can also ask it to explain the code it wrote, either with inline comments or as a separate explanation, which is great for learning.</p>
        ),
        tips: [
          "Mention constraints, such as performance requirements or specific versions of libraries.",
          "Always review and test code generated by an LLM. Treat it as a skilled but fallible assistant."
        ],
        badExample: {
            prompt: 'Make a function that calls an API.',
            description: 'This is too vague. It doesn\'t specify the language, what the API does, or error handling.'
        },
        goodExample: {
            prompt: 'Write a Python function using the "requests" library that takes a URL as an argument. The function should perform a GET request to that URL. It must include error handling for network issues and non-200 status codes. Add comments to explain each part of the function.',
            description: 'This provides all the necessary details for the LLM to generate a useful, robust, and well-documented piece of code.'
        },
        challenge: {
            task: 'You need a simple React component that acts as a counter.',
            starterPrompt: 'Write code for a counter.',
            evaluationCriteria: 'The prompt must specify that it wants a React functional component using TypeScript and hooks (useState). It should describe the component\'s behavior: display a number and a button that increments the number on click.'
        },
        points: 25,
      },
      {
        id: 'c2',
        title: 'Debugging and Error Analysis',
        explanation: (
          <p>LLMs can be excellent debuggers. Provide the model with the code that is causing a problem and the full error message you are receiving. By giving it both the code and the context of the error, the model can often identify the root cause and suggest a specific fix.</p>
        ),
        tips: [
          "Provide as much context as possible, including the error traceback and the expected behavior.",
          "If the first suggestion doesn't work, provide the new error message in a follow-up prompt."
        ],
        badExample: {
          prompt: 'My python code is broken, fix it: `print(x)`',
          description: 'Without the error message (NameError: name \'x\' is not defined), the model has to guess what is wrong.'
        },
        goodExample: {
          prompt: `I have the following Python code that is causing an error:
\`\`\`python
def get_first_element(my_list):
  return my_list[1]
\`\`\`
When I call it with \`get_first_element([])\`, I get this error: \`IndexError: list index out of range\`.
Please explain why this error is happening and suggest a fix.`,
          description: 'By providing the code, the input that causes the error, and the exact error message, the model can quickly diagnose the off-by-one error and suggest adding a check for an empty list.'
        },
        challenge: {
          task: 'You have a JavaScript function that is supposed to add two numbers but is concatenating them as strings. Ask the LLM to debug it.',
          starterPrompt: 'function add(a, b) { return a + b; } add("2", "3") gives "23", why?',
          evaluationCriteria: 'The prompt must provide the buggy JavaScript function, an example of the incorrect output, and ask for both an explanation of the bug (string concatenation vs. addition) and the corrected code.'
        },
        points: 25,
      },
      {
        id: 'c3',
        title: 'Code Refactoring & Optimization',
        explanation: (
          <p>You can use an LLM to improve existing code. Provide a working piece of code and ask the model to refactor it based on specific goals, such as improving readability, increasing performance, or adhering to a particular style guide (e.g., PEP 8 in Python). This can help you learn best practices and clean up your codebase.</p>
        ),
        tips: [
          "Be specific about your refactoring goals. 'Make this faster' is less effective than 'Can you rewrite this loop using a more efficient list comprehension?'",
          "Ask the model to explain the changes it made and why they are an improvement."
        ],
        badExample: {
          prompt: 'Make my code better.',
          description: 'This is too subjective and vague. The model doesn\'t know what "better" means in this context.'
        },
        goodExample: {
          prompt: `Please refactor the following Python code to be more Pythonic and efficient. Specifically, can you replace the manual for-loop with a dictionary comprehension?
\`\`\`python
old_dict = {'a': 1, 'b': 2, 'c': 3}
new_dict = {}
for key, value in old_dict.items():
  if value > 1:
    new_dict[key] = value * 2
\`\`\``,
          description: 'This prompt provides the code and a very specific refactoring goal, guiding the model to produce the desired, improved version.'
        },
        challenge: {
          task: 'You have a repetitive block of JavaScript code. Ask the LLM to refactor it into a reusable function.',
          starterPrompt: `const name1 = "ALICE"; const lower1 = name1.toLowerCase();
const name2 = "BOB"; const lower2 = name2.toLowerCase();
How can I make this better?`,
          evaluationCriteria: 'The prompt must provide the repetitive code and ask the LLM to refactor it by creating a single, reusable function that takes a name as an argument and returns the lowercase version.'
        },
        points: 20,
      },
      {
        id: 'c4',
        title: 'Generating Unit Tests',
        explanation: (
          <p>Writing unit tests is crucial but can be tedious. LLMs are excellent at generating test cases. Provide the function you want to test and specify the testing framework (e.g., Jest for JavaScript, pytest for Python). The model can generate a suite of tests covering normal inputs, edge cases, and error conditions.</p>
        ),
        tips: [
          "Specify the framework and any libraries (like mocking libraries) you want to use.",
          "Ask for tests covering specific edge cases you can think of, like empty inputs, null values, or very large numbers."
        ],
        badExample: {
          prompt: 'Test my function.',
          description: 'The model doesn\'t know what the function is or what testing framework to use.'
        },
        goodExample: {
          prompt: `Please write a set of unit tests for the following Python function using the 'pytest' framework.
\`\`\`python
def calculate_average(numbers):
  if not numbers:
    return 0
  return sum(numbers) / len(numbers)
\`\`\`
Include tests for a normal list of positive numbers, a list with negative numbers, and an empty list.`,
          description: 'This prompt gives the code, specifies the framework, and even suggests the types of cases to test, leading to a comprehensive test suite.'
        },
        challenge: {
          task: 'You have a simple JavaScript function that checks if a string is a palindrome. Ask the LLM to write unit tests for it.',
          starterPrompt: 'Write tests for `isPalindrome(str)`.',
          evaluationCriteria: 'The prompt must provide the function to be tested and specify that the tests should be written using the "Jest" framework. It should ask for tests covering a simple palindrome, a non-palindrome, and a palindrome with mixed casing.'
        },
        points: 25,
      },
      {
        id: 'c5',
        title: 'Algorithm Design & Pseudocode',
        explanation: (
          <p>Before writing complex code, it's often helpful to outline the logic. You can describe a problem to an LLM and ask it to devise an algorithm to solve it, presenting the solution as pseudocode. This allows you to validate the logic and structure before getting into the details of a specific programming language.</p>
        ),
        tips: [
          "Describe the problem clearly, including the inputs and the desired output.",
          "Ask the model to also analyze the time and space complexity (Big O notation) of its proposed algorithm."
        ],
        badExample: {
          prompt: 'How do I sort a list?',
          description: 'This will likely just give code for a built-in sort function, not an explanation of an algorithm.'
        },
        goodExample: {
          prompt: `I have a list of unsorted numbers. I need to sort them in ascending order.
Please describe the "Bubble Sort" algorithm to solve this problem. Provide a step-by-step explanation and then write out the algorithm in language-agnostic pseudocode.`,
          description: 'This asks for a specific algorithm and requests pseudocode, focusing on the logic rather than a one-line code answer.'
        },
        challenge: {
          task: 'You need to find the most frequent character in a string. Ask the LLM to design an algorithm for this.',
          starterPrompt: 'Find the most common letter in a string.',
          evaluationCriteria: 'The prompt must ask the LLM to outline the steps of an algorithm in pseudocode. The logic should involve iterating through the string and using a hash map (or dictionary) to store character counts.'
        },
        points: 20,
      }
    ]
  },
  {
    id: 'data',
    title: 'Data Analysis',
    icon: <BarChartIcon />,
    lessons: [
      {
        id: 'da1',
        title: 'Data Cleaning and Formatting',
        explanation: (
          <p>Raw data is often messy. LLMs can be incredibly helpful for cleaning and reformatting data. You can provide a sample of messy data (e.g., inconsistent date formats, extra whitespace, mixed casing) and ask the model to clean it up based on a set of rules you provide. This is especially powerful for small to medium-sized datasets.</p>
        ),
        tips: [
          "Use few-shot prompting to show the model exactly how you want the data to be transformed.",
          "Be explicit about the cleaning rules (e.g., 'Convert all dates to YYYY-MM-DD format,' 'Remove all leading/trailing whitespace')."
        ],
        badExample: {
          prompt: 'Clean this data: "  John doe , 5/3/99 "',
          description: 'The model has to guess what "clean" means. Does it mean fixing the date format, the capitalization, or the whitespace?'
        },
        goodExample: {
          prompt: `Please clean the following data records. The goal is to have a consistent format: "LastName, FirstName | YYYY-MM-DD".

Example Input: "  jane smith, 12-01-2005"
Example Output: "Smith, Jane | 2005-12-01"

Now, clean this record: "  john doe , 5/3/99 "` ,
          description: 'By providing a clear before-and-after example, the model knows exactly how to handle capitalization, date formats, and spacing for the new record.'
        },
        challenge: {
          task: 'You have a list of phone numbers in inconsistent formats. You want them all in the format (XXX) XXX-XXXX.',
          starterPrompt: 'Clean up these numbers: 555-123-4567, 5551234567',
          evaluationCriteria: 'The prompt must use a few-shot example to show the desired transformation and provide a new, inconsistently formatted number for the model to clean.'
        },
        points: 20,
      },
      {
        id: 'da2',
        title: 'Generating Analysis Scripts',
        explanation: (
          <p>Instead of manually analyzing data, you can ask an LLM to write a script to do it for you. Describe your dataset (e.g., column names and data types) and your analysis goal, and ask for a script in a specific language like Python (with Pandas) or R. This can automate your entire workflow, from loading data to generating plots.</p>
        ),
        tips: [
          "Be very clear about the structure of your input data file (e.g., 'a CSV file named data.csv with columns: user_id, purchase_date, amount').",
          "Break down your analysis goal into smaller steps (e.g., '1. Load the data. 2. Calculate the total sales per month. 3. Plot the result as a bar chart.')."
        ],
        badExample: {
          prompt: 'Analyze my sales data.',
          description: 'The model knows nothing about your data format or what you want to find out.'
        },
        goodExample: {
          prompt: `Write a Python script using the Pandas and Matplotlib libraries.
The script should read a CSV file named 'sales.csv' which has two columns: 'Date' (YYYY-MM-DD) and 'Revenue' (numeric).
The script needs to calculate the total revenue for each month and then generate a bar chart showing monthly revenue over time. Save the chart to a file named 'monthly_revenue.png'.`,
          description: 'This provides a complete and unambiguous set of instructions, enabling the model to write a fully functional analysis script.'
        },
        challenge: {
          task: 'You have a CSV file `students.csv` with `student_name` and `grade` columns. You want to find the average grade.',
          starterPrompt: 'Get the average grade from my students.csv file.',
          evaluationCriteria: 'The prompt must ask for a Python script using the Pandas library. It must specify the file name and the relevant column, and state that the final output should be the calculated average grade printed to the console.'
        },
        points: 30,
      },
      {
        id: 'da3',
        title: 'Generating Insights from Data',
        explanation: (
          <p>You can paste raw data (e.g., a small CSV or a table) directly into a prompt and ask the LLM to act as a data analyst. Ask it to identify trends, find anomalies, or provide a high-level summary of the key insights from the data. This is a quick way to perform exploratory data analysis without writing any code.</p>
        ),
        tips: [
          "For larger datasets, provide a summary or a representative sample instead of the full data.",
          "Ask open-ended questions like 'What are the three most surprising insights from this data?' to get interesting results."
        ],
        badExample: {
          prompt: 'Here is my data. What do you think? [...]',
          description: 'This is too vague. The model doesn\'t know what kind of analysis to perform.'
        },
        goodExample: {
          prompt: `You are a business analyst. Please analyze the following sales data and provide three key bullet-point insights. Focus on product performance and trends over time.

Month, Product, Sales
Jan, A, 100
Jan, B, 150
Feb, A, 110
Feb, B, 120
Mar, A, 130
Mar, B, 90`,
          description: 'By providing the data, a persona, and a specific goal (find insights on performance and trends), you guide the model to perform a useful analysis.'
        },
        challenge: {
          task: 'You have a small table of website traffic data. You want to know which day had the highest traffic.',
          starterPrompt: 'Analyze this data: Mon: 100, Tue: 120, Wed: 115',
          evaluationCriteria: 'The prompt must provide the data in a clear format and ask the LLM to identify the day with the highest traffic and state its value.'
        },
        points: 20,
      },
      {
        id: 'da4',
        title: 'Creating Synthetic Datasets',
        explanation: (
          <p>Sometimes you need sample data for testing an application, creating a demo, or for training a smaller model. LLMs are excellent at generating realistic-looking synthetic data. You just need to describe the schema (columns, data types) and any patterns or constraints you want the data to follow.</p>
        ),
        tips: [
          "Specify the desired output format, such as CSV or a JSON array.",
          "Provide constraints like 'The age should be between 18 and 65' or 'The email address must be unique in each row'."
        ],
        badExample: {
          prompt: 'Make some user data for me.',
          description: 'The model has to guess what fields you want, how many records, and in what format.'
        },
        goodExample: {
          prompt: `Please generate a synthetic dataset of 5 users.
The output should be in CSV format.
The columns should be: user_id (a unique integer), name (a realistic first and last name), and registration_date (a random date in 2023 in YYYY-MM-DD format).`,
          description: 'This clearly specifies the number of records, the output format, and the schema for each column, resulting in perfectly formatted, usable data.'
        },
        challenge: {
          task: 'You need to generate a list of 3 sample products for an e-commerce site.',
          starterPrompt: 'Give me some product data.',
          evaluationCriteria: 'The prompt must ask for the data as a JSON array. Each object should have three keys: `productName` (string), `price` (a number between 10 and 100), and `inStock` (boolean).'
        },
        points: 15,
      },
       {
        id: 'da5',
        title: 'Exploratory Data Analysis (EDA)',
        explanation: (
          <p>Before diving deep into analysis, data scientists perform EDA to understand a dataset. You can use an LLM as a brainstorming partner for this phase. Describe your dataset's structure and context, and ask the model to generate a list of questions that a data analyst should try to answer. This can help you think of new angles for your analysis.</p>
        ),
        tips: [
          "Provide the LLM with the column names and data types of your dataset.",
          "Assign a persona: 'Act as a senior data scientist and give me 5 interesting questions I could investigate with this data.'"
        ],
        badExample: {
          prompt: 'I have customer data. What should I do?',
          description: 'This is too vague and doesn\'t give the model enough context to provide useful suggestions.'
        },
        goodExample: {
          prompt: `I am about to analyze a dataset of customer transactions for an online store. The dataset includes the following columns: 'customer_id', 'purchase_date', 'product_category', 'price', and 'customer_location'.

Act as a senior data analyst. Please generate a list of 5 insightful questions that I could explore with this data to find business value.`,
          description: 'By describing the dataset and the goal, you enable the LLM to generate relevant and insightful analytical questions, such as "What is the correlation between customer location and product category preference?"'
        },
        challenge: {
          task: 'You have a dataset about apartments for rent with columns `rent_price`, `num_bedrooms`, and `square_footage`. You want to explore it.',
          starterPrompt: 'What should I look for in my apartment data?',
          evaluationCriteria: 'The prompt must describe the dataset columns and ask the LLM to generate at least 3 specific questions that would be relevant for an exploratory data analysis, such as investigating the relationship between price and size.'
        },
        points: 20,
      }
    ]
  },
  {
    id: 'advanced',
    title: 'Advanced Strategies',
    icon: <CubeTransparentIcon />,
    lessons: [
      {
        id: 'ad1',
        title: 'Combining Patterns',
        explanation: (
            <p>The true power of prompt engineering comes from combining multiple patterns into a single, powerful prompt. For a complex task, you might assign a persona, ask for a step-by-step plan using Chain-of-Thought, and request the final output in a specific JSON format, all within a single request. This layering of instructions gives you maximum control and yields the highest quality results.</p>
        ),
        tips: [
          "Structure your prompt with clear headings for each pattern you're using (e.g., 'Persona:', 'Instructions:', 'Output Format:').",
          "Start simple and progressively add more patterns to your prompt as you refine it."
        ],
        badExample: {
            prompt: 'Give me some marketing ideas for my coffee shop.',
            description: 'This uses only a single, simple pattern (zero-shot question).'
        },
        goodExample: {
            prompt: `Act as an expert marketing consultant for small businesses (Persona Pattern).
I am opening a new coffee shop in a busy downtown area.
Provide a list of 5 unique marketing ideas to attract customers during the first month.
For each idea, provide a brief description and an estimated budget.
Please format your response as a JSON array of objects (Structured Output Pattern).`,
            description: 'This powerful prompt combines the Persona pattern and the Structured Output pattern to get a high-quality, perfectly formatted response.'
        },
        challenge: {
            task: 'You need to create a weekly meal plan for a busy person who wants to eat healthy.',
            starterPrompt: 'Make a meal plan.',
            evaluationCriteria: 'The prompt must combine at least two patterns. For example, it could use the Flipped Interaction Pattern to ask about dietary needs, and then the Template Pattern to present the final plan in a structured table.'
        },
        points: 35,
      },
      {
        id: 'ad2',
        title: 'Ask for Input Pattern',
        explanation: (
          <p>You can instruct the LLM to pause its process and wait for more user input before proceeding. This creates a multi-turn, interactive workflow where the user can provide information incrementally. It's a way to build a conversational application where the LLM guides the user through a process step-by-step.</p>
        ),
        tips: [
          "Be explicit that the model must stop and wait for your input.",
          "This is the foundation for building chatbot-like experiences or guided wizards."
        ],
        badExample: {
          prompt: 'Write a story about a dragon.',
          description: 'The LLM will write the whole story without any input from the user.'
        },
        goodExample: {
          prompt: `Let's write a story together. I will start, and you will continue, but you must ask me for a key piece of information at each step.

Here is the beginning: "In a land of towering mountains, there lived a young dragon."

Now, continue the story, but first, ask me for the dragon's name.`,
          description: 'This prompt sets up an interactive process where the LLM must pause and ask for user input to continue.'
        },
        challenge: {
          task: 'You are creating a custom character for a story. You want the LLM to guide you through the creation process.',
          starterPrompt: 'Help me create a character.',
          evaluationCriteria: 'The prompt must instruct the LLM to ask the user for the character\'s name first, and then wait for a response before asking about the next attribute (e.g., their job or goal).'
        },
        points: 25,
      },
      {
        id: 'ad3',
        title: 'Tail Generation Pattern',
        explanation: (
          <p>This pattern is used to complete a piece of text or code. You provide the beginning of the text (the "head"), and the LLM generates the rest (the "tail"). This is the fundamental mechanism behind features like code autocompletion, finishing a story, or completing a sentence. It's about continuing a given context.</p>
        ),
        tips: [
          "The more context you provide in the 'head', the more relevant the 'tail' will be.",
          "You can use this to ensure a response starts in a very specific way."
        ],
        badExample: {
          prompt: 'Write a python for loop.',
          description: 'This is a request to generate from scratch, not to complete an existing piece of code.'
        },
        goodExample: {
          prompt: `Complete the following Python code snippet:

\`\`\`python
def find_even_numbers(numbers):
    even_numbers = []
    for number in numbers:
\`\`\``,
          description: 'By providing the start of the code, you are asking the LLM to generate the "tail" that logically follows, which is the body of the for loop.'
        },
        challenge: {
          task: 'You want to complete a famous opening line from a novel.',
          starterPrompt: 'Finish this sentence: "It was a dark and stormy..."',
          evaluationCriteria: 'The prompt must provide the first part of a sentence ("It was a dark and stormy night") and explicitly ask the LLM to complete it.'
        },
        points: 10,
      },
      {
        id: 'ad4',
        title: 'Fill-in-the-Middle Pattern',
        explanation: (
          <p>Some models support a "Fill-in-the-Middle" (FIM) capability. Instead of just providing the beginning of a text, you provide both the beginning and the end, with a gap in the middle. The model's task is to generate the text that logically connects the start and end points. This is useful for code completion, creative writing, and transition generation.</p>
        ),
        tips: [
          "This requires a model that specifically supports FIM, often using special tokens like <FIM_PREFIX>, <FIM_SUFFIX>, and <FIM_MIDDLE>.",
          "It's a powerful way to bridge two related but separate ideas or code blocks."
        ],
        badExample: {
          prompt: 'Write a function that opens a file and then closes it.',
          description: 'This asks the model to generate the whole sequence from scratch.'
        },
        goodExample: {
          prompt: `Complete the middle of this Python code:
<FIM_PREFIX>
def process_file(filename):
    try:
        f = open(filename, 'r')
<FIM_SUFFIX>
    finally:
        f.close()
<FIM_MIDDLE>`,
          description: 'The model is constrained to generate only the code that fits between opening and closing the file, such as `data = f.read()`.'
        },
        challenge: {
          task: 'You want to write a sentence where the beginning and end are fixed.',
          starterPrompt: 'The journey began... and ended in triumph.',
          evaluationCriteria: 'The prompt must clearly delineate a starting phrase ("The journey began") and an ending phrase ("and ended in triumph"), and ask the model to fill in the middle part of the story.'
        },
        points: 20,
      },
      {
        id: 'ad5',
        title: 'Meta-Prompting',
        explanation: (
          <p>Meta-prompting is the technique of asking an LLM to generate a prompt for another task. Essentially, you are using the LLM's knowledge of prompt engineering to create a high-quality prompt for you. This is useful when you know what you want to achieve but are unsure of the best way to ask for it.</p>
        ),
        tips: [
          "Be specific about the task the generated prompt should accomplish.",
          "Assign a persona: 'You are a prompt engineering expert. Write a prompt that...' This often yields better results."
        ],
        badExample: {
          prompt: 'Give me a prompt about marketing.',
          description: 'This is too vague. The model doesn\'t know the goal of the prompt it is supposed to create.'
        },
        goodExample: {
          prompt: `You are a prompt engineering expert. I need a prompt that will make an LLM act as a professional copywriter.
The goal is to generate 5 catchy headlines for a new brand of coffee.
The prompt you create should be detailed, assign a persona, and ask for varied and creative output.
Please generate the prompt for me.`,
          description: 'This meta-prompt clearly defines the goal of the desired prompt, leading the LLM to generate a powerful, well-structured prompt that you can then use for the actual task.'
        },
        challenge: {
          task: 'You want a good prompt to help you learn a new language. Use meta-prompting to create it.',
          starterPrompt: 'I need a prompt for learning Spanish.',
          evaluationCriteria: 'The prompt must ask the LLM to act as a "prompt engineering expert" and create a new prompt. The generated prompt should be designed to make an LLM act as a helpful language tutor.'
        },
        points: 30,
      }
    ]
  }
];