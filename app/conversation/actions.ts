"use server"

export interface ConversationState {
  ok: boolean
  message: string
}

export async function submitConversation(prevState: ConversationState, formData: FormData): Promise<ConversationState> {
  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const company = formData.get("company") as string
    const acceptPrivacy = formData.get("acceptPrivacy")
    const acceptTerms = formData.get("acceptTerms")

    // Basic validation
    if (!name || !email || !phone) {
      return {
        ok: false,
        message: "Please fill in all required fields.",
      }
    }

    if (!acceptPrivacy || !acceptTerms) {
      return {
        ok: false,
        message: "Please accept the privacy policy and terms & conditions.",
      }
    }

    // Simulate form submission (replace with actual API call)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Form submission:", { name, email, phone, company })

    return {
      ok: true,
      message: "Thank you! We'll get back to you soon.",
    }
  } catch (error) {
    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    }
  }
}
