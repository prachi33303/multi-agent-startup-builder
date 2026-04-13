export async function callAgent(apiKey, systemPrompt, userMessage) {
  // Simulate API delay
  await new Promise(r => setTimeout(r, 1500))

  if (systemPrompt.includes('market research')) {
    return JSON.stringify({
      market_size: "$4.2 billion by 2027",
      competitors: ["MyFitnessPal", "Nike Training Club", "Fitbit"],
      opportunities: ["Vernacular language support", "Offline mode for low connectivity"],
      target_audience: "College students aged 18-24 in urban India",
      trends: ["AI-personalized workouts", "Gamification of fitness"]
    })
  }

  if (systemPrompt.includes('product strategy')) {
    return JSON.stringify({
      mvp_features: ["Workout tracker", "Diet planner", "Progress dashboard", "Social challenges"],
      user_flow: ["Sign up with college email", "Set fitness goals", "Get daily personalized plan"],
      roadmap: ["Phase 1: Core tracking features", "Phase 2: Social & gamification", "Phase 3: AI coach"]
    })
  }

  if (systemPrompt.includes('finance')) {
    return JSON.stringify({
      estimated_cost: "₹8-12 lakhs for MVP development",
      pricing_model: "Freemium with premium subscription",
      pricing_tiers: [
        { name: "Free", price: "₹0/month", features: "Basic tracking, 5 workouts" },
        { name: "Pro", price: "₹199/month", features: "Unlimited workouts, AI coach, diet plans" }
      ],
      revenue_projection: "₹50 lakhs in Year 1 with 5000 paid users",
      break_even: "Month 14 at current growth rate"
    })
  }

  if (systemPrompt.includes('marketing')) {
    return JSON.stringify({
      target_segment: "Tech-savvy college students in Tier 1 & 2 cities",
      social_media_plan: ["Instagram reels showing 30-day transformations", "YouTube study+workout routines", "WhatsApp college group campaigns"],
      campaigns: ["'Fit Semester' challenge with prizes", "College ambassador program"],
      branding_ideas: ["Fun mascot that students relate to", "Meme-based marketing content"],
      growth_hack: "Partner with college canteens to offer app discounts on healthy meals"
    })
  }

  return JSON.stringify({ result: "Done" })
}

export function parseJSON(text) {
  try {
    return JSON.parse(text.replace(/```json|```/g, '').trim())
  } catch {
    return null
  }
}