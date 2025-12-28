
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { SearchFilters, JobPosting, GroundingSource } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async searchJobs(
    filters: SearchFilters,
    coords?: { latitude: number; longitude: number }
  ): Promise<{ jobs: JobPosting[], sources: GroundingSource[] }> {
    const prompt = `
Find job postings based on the following criteria:

Job Role / Position:
${filters.position}

Preferred Location / Address:
${filters.location || 'Any location'}

Technologies / Skills (Critical for relevance):
${filters.technologies && filters.technologies.length > 0 ? filters.technologies.join(', ') : 'Any relevant technologies'}

Job Type (one or more):
${filters.jobTypes.join(', ')}

Post Time Filter:
${filters.postTime}

Company Preferences:
${filters.companyPreference}

Instructions:
1. Search SPECIFICALLY from these top hiring portals (in priority order):
   - LinkedIn Jobs (linkedin.com/jobs)
   - Indeed (indeed.com, indeed.co.in)
   - Naukri.com (naukri.com) - India's leading job portal
   - Cutshort (cutshort.io) - For tech and startup jobs
   - Internshala (internshala.com) - For internships and entry-level
   - Glassdoor (glassdoor.com, glassdoor.co.in)
   - AngelList / Wellfound (wellfound.com) - For startup jobs
   - Instahyre (instahyre.com) - For tech professionals
   - Foundit (foundit.in, formerly Monster India)
   - Company career pages (careers.company.com)

2. Use Google Search to find the LATEST job postings.
   IF technologies are specified (${filters.technologies?.length || 0} selected), construct queries to find jobs requiring ANY of these skills.
   Example queries:
   - "site:linkedin.com/jobs ${filters.position} ${filters.technologies?.join(' OR ')} ${filters.location}"
   - "site:naukri.com ${filters.position} ${filters.technologies?.join(' OR ')} ${filters.location}"
   - "site:cutshort.io ${filters.position} ${filters.technologies?.join(' OR ')} ${filters.location}"
   
   If no technologies specified, use standard queries:
   - "site:linkedin.com/jobs ${filters.position} ${filters.location}"
   - "site:naukri.com ${filters.position} ${filters.location}"

3. EXPAND the search: If the user searches for a broad role like "Backend Developer", look for specific tech stacks like PHP, Node.js, Python, Java, etc., if they are selected or implied.
4. Return only relevant and ACTIVE job postings that are currently accepting applications.
5. Prefer jobs that match the role, job type, location, and key technologies closely.
6. Rank jobs based on relevance and freshness (most recent and relevant first).
7. Remove duplicate job posts from multiple sources.
8. If contact email or phone number is not directly available, try to infer from the job description.
9. Convert post date into human-readable format like "1 day ago".
10. USE GOOGLE MAPS to find specific office locations and verify company addresses.
11. Determine if the company is product-based or service-based.
12. Identify if the company is an MNC.
13. Ensure the applyLink is a direct link.
14. Include the source portal name in the "source" field.

Return results in JSON format with the following fields only:

{
  "companyName": "string (official company name)",
  "companyType": "string (product-based / service-based)",
  "isMNC": "boolean (true if Multi-National Corporation, false otherwise)",
  "address": "string (complete office address)",
  "role": "string (job title/position)",
  "jobType": "string (Remote / Part-time / Full-time / Project-based)",
  "postTime": "string (human-readable format like '1 week ago')",
  "postedDate": "string (ISO format date like '2025-12-20T00:00:00Z')",
  "contactNumber": "string (if available, otherwise empty string)",
  "email": "string (if available, otherwise empty string)",
  "applyLink": "string (direct URL to apply for the job)",
  "postLink": "string (URL to the job posting page)",
  "shortDescription": "string (max 2 lines describing the role and requirements)",
  "source": "string (job portal name like 'LinkedIn', 'Indeed', 'Naukri', etc.)",
  "mapsUri": "string (Google Maps URL to company location if found, otherwise empty string)",
  "technologies": ["string", "string"] (list of key technologies/skills mentioned in the job)
}

Return ONLY a valid JSON array of job objects. If no suitable jobs are found, return an empty array [].
Do not include any additional text, explanations, or markdown formatting - just the raw JSON array.
    `;

    try {
      const config: any = {
        tools: [{ googleSearch: {} }, { googleMaps: {} }]
      };

      if (coords) {
        config.toolConfig = {
          retrievalConfig: {
            latLng: {
              latitude: coords.latitude,
              longitude: coords.longitude
            }
          }
        };
      }

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: config,
      });

      const text = response.text;
      if (!text) return { jobs: [], sources: [] };

       let jsonText = text.trim();
      const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (jsonMatch) {
        jsonText = jsonMatch[1].trim();
      }

      let jobs: JobPosting[] = [];
      try {
        jobs = JSON.parse(jsonText);
        if (!Array.isArray(jobs)) {
          console.warn("Response is not an array, wrapping in array");
          jobs = [jobs];
        }
      } catch (parseError) {
        console.error("Failed to parse JSON response:", parseError);
        console.log("Raw response:", text);
        return { jobs: [], sources: [] };
      }

      // Extract combined grounding sources (Search + Maps)
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const sources: GroundingSource[] = groundingChunks
        .map((chunk: any) => {
          if (chunk.web) {
            return { title: chunk.web.title || "Web Source", uri: chunk.web.uri };
          }
          if (chunk.maps) {
            return { title: chunk.maps.title || "Map Location", uri: chunk.maps.uri };
          }
          return null;
        })
        .filter(Boolean) as GroundingSource[];

      return { jobs, sources };
    } catch (error) {
      console.error("Gemini Multi-Grounding Search Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
