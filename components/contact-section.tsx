"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
  const [showContactDialog, setShowContactDialog] = useState(false);

  // Check if component should render based on isRequired and data availability
  if (!contactData.isRequired || !contactData.contact) {
    return null;
  }

  // Check if at least one contact method is available
  const hasContactMethods =
    contactData.contact.email ||
    contactData.contact.phone ||
    contactData.contact.location;

  // Check if form should be shown (showForm is true AND at least one contact method exists)
  const shouldShowForm = contactData.showForm && hasContactMethods;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleContactMethodSelect = (method: string) => {
    setShowContactDialog(false);

    // Handle different contact methods
    switch (method) {
      case "email":
        if (contactData.contact.email) {
          const subject = encodeURIComponent("Project Inquiry");
          const body = encodeURIComponent(
            `Hi,\n\nI'm interested in discussing a project with you.\n\nBest regards,\n${formData.name}`
          );
          window.open(
            `mailto:${contactData.contact.email}?subject=${subject}&body=${body}`
          );
        }
        break;
      case "whatsapp":
        if (contactData.contact.phone) {
          const message = encodeURIComponent(
            `Hi, I'm interested in discussing a project with you.`
          );
          window.open(
            `https://wa.me/${contactData.contact.phone.replace(
              /\D/g,
              ""
            )}?text=${message}`
          );
        }
        break;
      case "telegram":
        // Assuming telegram username is stored in contact data
        const telegramUsername = contactData.contact.phone; // This should be updated in data structure
        if (telegramUsername) {
          const message = encodeURIComponent(
            `Hi, I'm interested in discussing a project with you.`
          );
          window.open(
            `https://t.me/${telegramUsername.replace("@", "")}?text=${message}`
          );
        }
        break;
    }
  };

  const getContactMethods = () => {
    const methods: Array<{
      type: string;
      label: string;
      icon: string;
    }> = [];
    if (contactData.contact.email)
      methods.push({ type: "email", label: "Email", icon: "mail" });
    if (contactData.contact.phone)
      methods.push({
        type: "whatsapp",
        label: "WhatsApp",
        icon: "message-circle",
      });
    if (contactData.contact.phone)
      methods.push({ type: "telegram", label: "Telegram", icon: "send" });
    return methods;
  };

  const contactMethods = getContactMethods();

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
            {contactData.social && contactData.social.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-foreground">
                  Follow Me
                </h4>
                <div className="flex gap-4">
                  {contactData.social.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {social.icon === "linkedin" && (
                        <Linkedin className="w-5 h-5" />
                      )}
                      {social.icon === "twitter" && (
                        <Twitter className="w-5 h-5" />
                      )}
                      {social.icon === "github" && (
                        <Github className="w-5 h-5" />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Contact Form or Contact Method Selection */}
          {shouldShowForm ? (
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {contactData.form.fields.name && (
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-card-foreground"
                      >
                        {contactData.form.fields.name.label}{" "}
                        {contactData.form.fields.name.required && "*"}
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={contactData.form.fields.name.placeholder}
                        required={contactData.form.fields.name.required}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  )}

                  {contactData.form.fields.email && (
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-card-foreground"
                      >
                        {contactData.form.fields.email.label}{" "}
                        {contactData.form.fields.email.required && "*"}
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={contactData.form.fields.email.placeholder}
                        required={contactData.form.fields.email.required}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  )}



                  {contactData.form.fields.message && (
                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-card-foreground"
                      >
                        {contactData.form.fields.message.label}{" "}
                        {contactData.form.fields.message.required && "*"}
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={
                          contactData.form.fields.message.placeholder
                        }
                        rows={5}
                        required={contactData.form.fields.message.required}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                      />
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
                  >
                    {contactData.form.submitText}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : contactMethods.length > 1 ? (
            // Show contact method selection dialog when multiple methods are available
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <h3 className="text-2xl font-semibold text-card-foreground">
                    Choose Contact Method
                  </h3>
                  <p className="text-muted-foreground">
                    I&apos;m available through multiple channels. Choose your
                    preferred way to get in touch.
                  </p>

                  <Dialog
                    open={showContactDialog}
                    onOpenChange={setShowContactDialog}
                  >
                    <DialogTrigger asChild>
                      <Button
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
                      >
                        Get in Touch
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Select Contact Method</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        {contactMethods.map((method) => (
                          <Button
                            key={method.type}
                            variant="outline"
                            className="w-full justify-start"
                            onClick={() =>
                              handleContactMethodSelect(method.type)
                            }
                          >
                            {method.icon === "mail" && (
                              <Mail className="w-5 h-5 mr-3" />
                            )}
                            {method.icon === "message-circle" && (
                              <MessageCircle className="w-5 h-5 mr-3" />
                            )}
                            {method.icon === "send" && (
                              <Send className="w-5 h-5 mr-3" />
                            )}
                            {method.label}
                          </Button>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ) : contactMethods.length === 1 ? (
            // Show single contact method button
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <h3 className="text-2xl font-semibold text-card-foreground">
                    Get in Touch
                  </h3>
                  <p className="text-muted-foreground">
                    Ready to start a conversation? Click below to reach out.
                  </p>

                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
                    onClick={() =>
                      handleContactMethodSelect(contactMethods[0].type)
                    }
                  >
                    {contactMethods[0].icon === "mail" && (
                      <Mail className="w-5 h-5 mr-3" />
                    )}
                    {contactMethods[0].icon === "message-circle" && (
                      <MessageCircle className="w-5 h-5 mr-3" />
                    )}
                    {contactMethods[0].icon === "send" && (
                      <Send className="w-5 h-5 mr-3" />
                    )}
                    Contact via {contactMethods[0].label}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            © 2024 Alex Johnson. All rights reserved. Built with passion and
            attention to detail.
          </p>
        </div>
      </div>
    </section>
  );
}
