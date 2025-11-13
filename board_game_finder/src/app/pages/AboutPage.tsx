"use client"
import Header from "../components/Header";
import Map from "../components/MapSection";
import Footer from "../components/Footer";
import { Input, Textarea, Button } from "../components/ui";
import type React from "react";
import { useState } from "react";

export default function AboutPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Form submitted:", formData)
        // Add your form submission logic here
    }

    return (
        <div className="min-h-screen bg-[#ecded0] text-[#1a1612]">
            <Header />
            <main className="px-6 py-12 lg:px-12">
                {/* About Section */}
                <div className="mb-16 grid gap-8 lg:grid-cols-[1fr,auto] lg:gap-12 items-start">
                    <div>
                        <h2 className="mb-4 text-5xl font-bold">À propos</h2>
                        <div className="space-y-4 text-base leading-relaxed">
                            <p>
                                Nous sommes des étudiant·e·s ingénieur·e·s du département Informatique de l'INSA de Rennes qui
                                développent cette application dans le cadre de notre module d'interface Human-Machine.
                            </p>
                            <p>Et on adore jouer. Genre vraiment. Jouer c'est cool, c'est quand même plus sympa que bosser.</p>
                            <p>
                                Mais c'est pas toujours simple de savoir où la possibilité de jouer se trouve, d'où l'idée d'une aide à
                                la localisation de zone de jeu. D'ailleurs, le FDG c'est le weekend qui vient, allez y c'est cool.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start justify-center lg:justify-end">
                        <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Kh2zKuKTlh65l5LjyTivXWKmmTS4hh.png"
                            alt="Wooden building blocks stacked vertically"
                            className="rounded-lg shadow-lg w-full max-w-sm lg:max-w-xs object-cover"
                        />
                    </div>
                </div>

                {/* Contact Form */}
                <section className="max-w-md">
                    <h2 className="mb-6 text-2xl font-bold">Pour nous contacter</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="firstName" className="mb-2 block text-sm">
                                    Votre prénom
                                </label>
                                <Input
                                    id="firstName"
                                    placeholder="Jane"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                    className="bg-white border-[#8a7a6a]"
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="mb-2 block text-sm">
                                    Votre nom
                                </label>
                                <Input
                                    id="lastName"
                                    placeholder="Smith@ton"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                    className="bg-white border-[#8a7a6a]"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm">
                                Votre adresse mail
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="email@janesfakdomain.net"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="bg-white border-[#8a7a6a]"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="mb-2 block text-sm">
                                Votre message
                            </label>
                            <Textarea
                                id="message"
                                placeholder="Entrez votre message ici"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="min-h-32 bg-white border-[#8a7a6a]"
                            />
                        </div>
                        <Button type="submit" className="w-full bg-black text-white hover:bg-[#2a2622]">
                            Envoyer
                        </Button>
                    </form>
                </section>
            </main>
            <Footer />
        </div>
    )
}
