import { chatAI } from "./aiService";

export const reviewCode = async (code) => {
    const prompt = `
  You are an expert Senior Software Engineer and Security Analyst.
  Please review the following code and provide a detailed report in the following format:
  
  ### 🛡️ Security Issues
  - [List any security vulnerabilities or "None detected"]
  
  ### 🚀 Performance Warnings
  - [List any performance bottlenecks or "Optimized"]
  
  ### ✨ Best Practices
  - [List suggestions for cleaner, more maintainable code]
  
  ### 📊 Complexity Score
  - [Give a score from 1-10 and explain why]
  
  ---
  **Code to Review:**
  
  \`\`\`
  ${code}
  \`\`\`
  `;

    return await chatAI(prompt);
};
