"use client"

import { useLanguage } from "@/contexts/LanguageContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Heart, Users, Globe, Award } from "lucide-react"

export default function AboutPage() {
  const { t } = useLanguage()

  const team = [
    {
      name: "Soumia EL YAKNI",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=200&width=200",
      quote: "Gifts should tell a story and create connections.",
    },
    {
      name: "Michael Chen",
      role: "Lead Developer",
      image: "/placeholder.svg?height=200&width=200",
      quote: "Technology should bring people closer together.",
    },
    {
      name: "Emma Rodriguez",
      role: "UX Designer",
      image: "/placeholder.svg?height=200&width=200",
      quote: "Great design makes complex things simple.",
    },
  ]

  const values = [
    {
      icon: Heart,
      title: "Meaningful Connections",
      description: "We believe every gift should strengthen relationships and create lasting memories.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Our platform is built around bringing people together through thoughtful giving.",
    },
    {
      icon: Globe,
      title: "Global Accessibility",
      description: "Gift-giving is universal, and our platform welcomes users from all cultures.",
    },
    {
      icon: Award,
      title: "Quality Experience",
      description: "We strive for excellence in every interaction and feature we build.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-secondary-cream to-primary-light py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-playfair font-bold text-primary-dark mb-6">{t("nav.about")}</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Norophilia was born from a simple belief: the best gifts come from truly knowing what someone loves and
              desires.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-playfair font-bold text-primary-dark mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Founded in 2024, Norophilia emerged from the frustration of giving generic gifts that didn't truly
                    reflect the recipient's personality or desires. Our founder, Soumia EL YAKNI, experienced this
                    firsthand when trying to find the perfect gift for her best friend's birthday.
                  </p>
                  <p>
                    "I realized that the best gifts I'd ever received were from people who really knew me - my
                    preferences, my dreams, my little obsessions," Soumia recalls. "But how could I know these things
                    about everyone I cared about?"
                  </p>
                  <p>
                    This question led to the creation of Norophilia - a platform where people can share their authentic
                    selves, their wishes, and their preferences with the people who matter most.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/placeholder.svg?height=400&width=500"
                  alt="Our team working together"
                  className="rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary-cream">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-playfair font-bold text-primary-dark mb-4">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These principles guide everything we do at Norophilia
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary-dark rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary-dark mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-playfair font-bold text-primary-dark mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">The passionate people behind Norophilia</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto mb-6 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-primary-dark mb-2">{member.name}</h3>
                  <p className="text-primary-brown font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 italic">"{member.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-20 bg-primary-dark text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-playfair font-bold mb-6">Our Vision</h2>
            <p className="text-xl mb-8 opacity-90">
              We envision a world where every gift is meaningful, where giving becomes an expression of genuine care and
              understanding, and where technology helps us connect more deeply with the people we love.
            </p>
            <div className="bg-primary-light bg-opacity-20 rounded-xl p-8">
              <p className="text-lg font-medium">
                "To make every gift a perfect reflection of love, understanding, and connection."
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
