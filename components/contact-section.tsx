"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { heroData } from "@/data/heroData";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  MessageCircle,
  Send,
} from "lucide-react";
import { useState } from "react";
import { contactData } from "@/data/contactData";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check if component should render based on isRequired and data availability
  if (!contactData.isRequired || !contactData.contact) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare email content
      const subject = encodeURIComponent("Project Inquiry from Portfolio");
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );

      // Get recipient email from contact data or leave empty
      const recipientEmail = contactData.contact.email || "";

      // Create mailto URL
      const mailtoUrl = recipientEmail
        ? `mailto:${recipientEmail}?subject=${subject}&body=${body}`
        : `mailto:?subject=${subject}&body=${body}`;

      // Open email client
      window.open(mailtoUrl);

      // Show success message briefly
      setIsSubmitted(true);

      // Reset form
      setFormData({
        name: "",
        email: "",
        message: "",
      });

      // Hide success message after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Function to get social icon based on platform name
  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "linkedin":
        return <Linkedin className="w-5 h-5" />;
      case "twitter":
        return <Twitter className="w-5 h-5" />;
      case "github":
        return <Github className="w-5 h-5" />;
      case "instagram":
        return (
          <div className="w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg" />
        );
      default:
        return <div className="w-5 h-5 bg-gray-500 rounded-full" />;
    }
  };

  // Get social links that have URLs
  const socialLinks = Object.entries(contactData.social || {}).filter(
    ([_, url]) => url && url.trim() !== ""
  );

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Repeated Heading for Visual Impact */}
        <div className="text-center mb-16 overflow-hidden">
          <div className="space-y-4">
            {contactData.title && (
              <>
                <h2 className="text-6xl md:text-8xl font-bold text-foreground/10 leading-none">
                  {contactData.title}
                </h2>
                <h2 className="text-6xl md:text-8xl font-bold text-foreground/20 leading-none -mt-4">
                  {contactData.title}
                </h2>
                <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-none -mt-4">
                  {contactData.title}
                </h2>
              </>
            )}
            {contactData.subtitle && (
              <p className="text-xl text-muted-foreground mt-8 max-w-2xl mx-auto">
                {contactData.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Contact Information */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">
                Get in Touch
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you have a project in mind, want to discuss design
                opportunities, or just want to say hello, I&apos;d love to hear
                from you. Let&apos;s create something amazing together.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {contactData.contact.email && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Email</p>
                    <p className="text-muted-foreground">
                      {contactData.contact.email}
                    </p>
                  </div>
                </div>
              )}

              {contactData.contact.phone && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Phone</p>
                    <p className="text-muted-foreground">
                      {contactData.contact.phone}
                    </p>
                  </div>
                </div>
              )}

              {contactData.contact.location && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Location</p>
                    <p className="text-muted-foreground">
                      {contactData.contact.location}
                    </p>
                  </div>
                </div>
              )}

              {contactData.contact.availability && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Availability</p>
                    <p className="text-muted-foreground">
                      {contactData.contact.availability}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-foreground">
                  Follow Me
                </h4>
                <div className="flex gap-4">
                  {socialLinks.map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {getSocialIcon(platform)}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Contact Form */}
          {contactData.showForm && (
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                {isSubmitted ? (
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground">
                      Thank you for your message! I'll get back to you within 24
                      hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-card-foreground"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        disabled={isSubmitting}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-card-foreground"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        required
                        disabled={isSubmitting}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-card-foreground"
                      >
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project or inquiry..."
                        rows={5}
                        required
                        disabled={isSubmitting}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                          Sending...
                        </div>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            © 2025 {heroData.name}. All rights reserved. Built with passion and
            attention to detail.
          </p>
        </div>
      </div>
    </section>
  );
}
