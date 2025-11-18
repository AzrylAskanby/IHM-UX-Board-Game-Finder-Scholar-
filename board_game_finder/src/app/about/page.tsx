"use client";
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
    });

    const [errors, setErrors] = useState<{
        firstName?: string;
        lastName?: string;
        email?: string;
        message?: string;
    }>({});

    const [successMessage, setSuccessMessage] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        let newErrors: typeof errors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "Veuillez entrer votre prénom.";
        }
        if (!formData.lastName.trim()) {
            newErrors.lastName = "Veuillez entrer votre nom.";
        }
        if (!formData.email.trim()) {
            newErrors.email = "Veuillez entrer une adresse email.";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Veuillez entrer un email valide.";
        }
        if (!formData.message.trim()) {
            newErrors.message = "Veuillez entrer un message.";
        }

        // Si erreurs → on les affiche et on arrête
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setSuccessMessage("");
            return;
        }

        // Sinon → succès
        setErrors({});
        setSuccessMessage("Votre message a été envoyé avec succès 🎉");

        console.log("Form submitted:", formData);

        // Optionnel : reset form
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            message: "",
        });
    };

    return (
        <div className="min-h-screen bg-[#ecded0] text-[#1a1612]">
            <Header />

            <main className="px-6 py-12 lg:px-12">
                {/* Section À propos */}
                <div className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-0 items-start">
                    <div className="max-w-3xl">
                        <h2 className="mb-4 text-5xl font-bold">À propos</h2>
                        <div className="space-y-4 text-base leading-relaxed">
                            <p>
                                Nous sommes des étudiant·e·s ingénieur·e·s du département Informatique de l'INSA de Rennes qui
                                développent cette application dans le cadre de notre module d'interface Human-Machine.
                            </p>
                            <p>
                                Et on adore jouer. Genre vraiment. Jouer c'est cool, c'est quand même plus sympa que bosser.
                            </p>
                            <p>
                                Mais c'est pas toujours simple de savoir où la possibilité de jouer se trouve, d'où l'idée d'une aide à
                                la localisation de zone de jeu. D'ailleurs, le FDG c'est le weekend qui vient, allez y c'est cool.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start justify-center">
                        <img
                            src="/Jenga.jpg"
                            alt="Wooden building blocks stacked vertically"
                            className="rounded-lg shadow-lg w-full max-w-sm lg:max-w-xs object-cover"
                        />
                    </div>
                </div>

                {/* Section Contact */}
                <section className="max-w-md">
                    <h2 className="mb-6 text-2xl font-bold">Pour nous contacter</h2>

                    {successMessage && (
                        <p className="mb-4 text-green-700 font-semibold">{successMessage}</p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Prénom + Nom */}
                        <div className="grid gap-2 lg:gap-15 grid-cols-1 lg:grid-cols-2">

                            <div>
                                <label htmlFor="firstName" className="mb-2 block text-sm">
                                    Votre prénom
                                </label>
                                <Input
                                    id="firstName"
                                    placeholder="Jane"
                                    value={formData.firstName}
                                    onChange={(e) =>
                                        setFormData({ ...formData, firstName: e.target.value })
                                    }
                                    className="bg-white w-full border-[#8a7a6a]"
                                />
                                {errors.firstName && (
                                    <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="lastName" className="mb-2 block text-sm">
                                    Votre nom
                                </label>
                                <Input
                                    id="lastName"
                                    placeholder="Smith"
                                    value={formData.lastName}
                                    onChange={(e) =>
                                        setFormData({ ...formData, lastName: e.target.value })
                                    }
                                    className="bg-white w-full border-[#8a7a6a]"
                                />
                                {errors.lastName && (
                                    <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>
                                )}
                            </div>

                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm">
                                Votre adresse mail
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="email@janefakedomain.net"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                className="bg-white w-full border-[#8a7a6a]"
                            />
                            {errors.email && (
                                <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <label htmlFor="message" className="mb-2 block text-sm">
                                Votre message
                            </label>
                            <Textarea
                                id="message"
                                placeholder="Entrez votre message ici"
                                value={formData.message}
                                onChange={(e) =>
                                    setFormData({ ...formData, message: e.target.value })
                                }
                                className="min-h-32 w-full bg-white border-[#8a7a6a]"
                            />
                            {errors.message && (
                                <p className="text-red-600 text-sm mt-1">{errors.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            className="w-full bg-black text-white hover:bg-[#2a2622]"
                        >
                            Envoyer
                        </Button>

                    </form>
                </section>
            </main>
            <Footer />
        </div>
    );
}
