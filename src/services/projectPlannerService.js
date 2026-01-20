import { chatAI } from "./aiService";

export const generateProjectPlan = async (idea) => {
    const prompt = `
  You are an expert Project Manager and System Architect.
  Please create a comprehensive project plan for the following idea:
  
  "${idea}"
  
  Provide a detailed report in the following format:
  
  ### 🛠️ Recommended Tech Stack
  - Frontend: [Frameworks, libraries]
  - Backend: [Languages, databases]
  - Tools: [DevOps, etc.]
  
  ### 📂 Folder Structure
  \`\`\`
  [Tree structure of the project]
  \`\`\`
  
  ### 📅 Timeline Estimation
  - [Phase 1]: [Duration] - [Description]
  - [Phase 2]: [Duration] - [Description]
  - Total Estimated Time: [Duration]
  
  ### 💰 Cost Estimation (MVP)
  - Infrastructure: [$X/month]
  - Third-party APIs: [$X/month]
  - Approximate Development Effort: [Hours/Days]
  
  note: keep it professional yet encouraging.
  `;

    return await chatAI(prompt);
};
