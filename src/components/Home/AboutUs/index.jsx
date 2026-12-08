"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
  Clock,
  FileUp,
  Heart,
  MapPin,
  Phone,
  Target,
  Users,
} from "lucide-react";
import { Info } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

const sections = [
  {
    id: "entraineur",
    icon: <Users className="h-6 w-6 text-red-400" />,
    title: "Coachs engagés",
    text: "Un encadrement professionnel, attentif à votre progression.",
  },
  {
    id: "philosophie",
    icon: <Heart className="h-6 w-6 text-blue-600" />,
    title: "Esprit d’équipe",
    text: "Respect, entraide et convivialité au cœur de chaque séance.",
  },
  {
    id: "enfants",
    icon: <Users className="h-6 w-6 text-green-600" />,
    title: "Pour tous",
    text: "Enfants, débutants et compétiteurs : chacun a sa place.",
  },
  {
    id: "objectifs",
    icon: <Target className="h-6 w-6 text-purple-600" />,
    title: "À votre rythme",
    text: "Des cours pour apprendre, progresser et se dépasser.",
  },
];

const AboutUs = () => {
  const router = useRouter();

  return (
    <section
      id="aboutUs"
      className="relative flex min-h-screen flex-col justify-center bg-white"
      style={{
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-linear-to-r from-red-600 via-red-700 to-[#b0181c] text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative mx-auto px-5 py-20 xl:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-bold uppercase lg:text-5xl">
              À propos de <span className="text-red-200">nous</span>
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-red-100 lg:text-xl">
              Bienvenue chez <strong>Ground Elite Academy</strong>, votre
              destination pour la lutte et le grappling à Nice, située au 10
              Boulevard Comte de Falicon et au 63 Boulevard Gorbella.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                onClick={() => router.push("/contact-us")}
                size="xl"
                className="bg-white font-semibold text-red-700 hover:bg-red-50 lg:text-base"
              >
                <Phone className="mr-2 h-5 w-5 lg:h-8 lg:w-8" />
                Contactez-nous
              </Button>

              <Button
                size="xl"
                variant="outline"
                className="border-white bg-transparent text-white hover:bg-white hover:text-red-700 lg:text-base"
              >
                <a
                  className="flex items-center"
                  href="https://maps.app.goo.gl/Yix5K5dRhGv8wRuG7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-5 w-5 lg:h-8 lg:w-8" />
                  Comte de Falicon
                </a>
              </Button>

              <Button
                size="xl"
                variant="outline"
                className="border-white bg-transparent text-white hover:bg-white hover:text-red-700 lg:text-base"
              >
                <a
                  className="flex items-center"
                  href="https://maps.app.goo.gl/Q21B21L8QzXnrLVz9"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-5 w-5 lg:h-8 lg:w-8" />
                  Gorbella
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 left-0 h-16 bg-linear-to-t from-slate-50 to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 py-16 lg:px-6 lg:py-24 xl:px-8">
        <div className="space-y-8 lg:grid lg:grid-cols-4 lg:gap-8 lg:space-y-0">
          {/* Content Cards */}
          <div className="space-y-8 lg:col-span-4">
            <div className="flex flex-col gap-6 md:grid md:grid-cols-2 lg:flex lg:flex-row">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className="rounded-xl bg-linear-to-br shadow-lg"
                >
                  <CardContent className="p-8">
                    <div className="mb-4 flex items-center">
                      <div
                        className={`mr-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${section.id === "entraineur" ? "bg-red-100 group-hover:bg-red-200" : section.id === "philosophie" ? "bg-blue-100 group-hover:bg-blue-200" : section.id === "enfants" ? "bg-green-100 group-hover:bg-green-200" : section.id === "objectifs" ? "bg-purple-100 group-hover:bg-purple-200" : ""}`}
                      >
                        {section.icon}
                      </div>

                      <h3 className="text-xl font-bold text-slate-800">
                        {section.title}
                      </h3>
                    </div>
                    <p className="leading-relaxed text-slate-600">
                      {section.text}
                    </p>
                  </CardContent>
                </div>
              ))}
            </div>
          </div>

          {/* Info Sidebar */}
          <div className="space-y-6 lg:col-span-2">
            {/* Location Card */}
            <Card className="3xl:h-full border-0 bg-linear-to-br from-white to-slate-50 shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center">
                  <MapPin className="mr-3 h-6 w-6 text-red-600" />
                  <h3 className="text-lg font-bold text-slate-800">
                    Nos Localisations
                  </h3>
                </div>

                <h3 className="mb-4 text-3xl font-bold text-slate-800 sm:mb-6">
                  RETROUVEZ-NOUS SUR LE TATAMI.
                </h3>

                <hr />

                <div className="relative my-4">
                  <div className="group mb-4 flex items-center text-slate-600">
                    <MapPin className="mr-1 h-5 w-5 text-red-600" />

                    <a
                      href="https://maps.app.goo.gl/jKTLn4GMp7kkX1zPA"
                      target="_blank"
                      className="cursor-pointer transition-colors group-hover:text-red-600"
                    >
                      10 Boulevard Comte de Falicon 06100 Nice, France -{" "}
                      <strong>Centre AnimaNice Maioun dóu Rai</strong>
                    </a>

                    <ArrowUpRight className="ml-2 h-5 w-5 opacity-0 transition-all group-hover:text-red-600 group-hover:opacity-100" />
                  </div>

                  <div className="mb-6 flex items-center text-sm text-slate-500">
                    <Clock className="mr-2 h-4 w-4 text-red-600" />
                    <span>Lun & Jeu : 17h30 - 20h30</span>
                  </div>

                  <div className="mb-4 flex items-center text-sm text-slate-600 md:mb-0 md:w-[85%]">
                    <Info className="mr-2 h-4 w-4" />
                    <span>
                      En rentrant dans le centre, vous allez à gauche vers les
                      escaliers puis vous descendez. Vous aurez vestiaires et
                      salle.
                    </span>
                  </div>

                  <span className="right-0 bottom-0 rounded-3xl bg-[#fae7e8] px-4 py-2 text-xs font-bold text-[#9d171d] md:absolute">
                    Sans ascenseur
                  </span>
                </div>

                <hr />

                <div className="relative mt-4">
                  <div className="group mb-4 flex items-center text-slate-600">
                    <MapPin className="mr-1 h-5 w-5 text-red-600" />
                    <a
                      href="https://maps.app.goo.gl/m8SEKhYXduL6xirK7"
                      target="_blank"
                      className="cursor-pointer transition-colors group-hover:text-red-600"
                    >
                      63 Boulevard Gorbella 06100 Nice, France -{" "}
                      <strong>Centre Animanice Gorbella</strong>
                    </a>
                    <ArrowUpRight className="ml-2 h-5 w-5 opacity-0 transition-all group-hover:text-red-600 group-hover:opacity-100" />
                  </div>

                  <div className="mb-6 space-y-2 text-sm text-slate-500">
                    <div className="flex items-center">
                      <Clock className="mr-2 h-4 w-4 text-red-600" />
                      <span>Mercredi : 17h00 - 20h30</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-2 h-4 w-4 text-red-600" />
                      <span>Samedi : 14h00 - 16h00</span>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center text-sm text-slate-600 md:mb-0">
                    <Info className="mr-2 h-4 w-4" />
                    <span>
                      La salle est au 5ème étage et les vestiares sont aux 2ème
                      étages.
                    </span>
                  </div>

                  <span className="right-0 bottom-0 rounded-3xl bg-[#edf1f2] px-4 py-2 text-xs font-bold text-[#3c535f] md:absolute">
                    Ascenceur disponible
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <div className="flex flex-col gap-8 md:gap-10 lg:col-span-2 xl:flex-row">
            <div className="xl:flex-1">
              <h3 className="mb-4 text-center text-2xl font-medium">
                Comte de Falicon
              </h3>
              <Card className="border-0 bg-black p-0 shadow-lg">
                <iframe
                  className="aspect-square w-full rounded-xl md:aspect-video xl:aspect-square"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d720.7930058021581!2d7.255961548404546!3d43.72775315859408!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cdcb15e420b485%3A0xa6165b4703441340!2sGround%20Elite%20Academy!5e0!3m2!1sfr!2sfr!4v1752611474769!5m2!1sfr!2sfr"
                  loading="lazy"
                  title="Emplacement de Ground Elite Academy - GEA sur Google maps"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </Card>
            </div>

            <div className="xl:flex-1">
              <h3 className="mb-4 text-center text-2xl font-medium">
                Gorbella
              </h3>
              <Card className="border-0 bg-black p-0 shadow-lg">
                <iframe
                  className="aspect-square w-full rounded-xl md:aspect-video xl:aspect-square"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1353.651265951871!2d7.255130378124722!3d43.723255561679494!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cdcf4d4439ec21%3A0xbe1be296bd2df24!2sGround%20Elite%20Academy%20-%20Gorbella!5e0!3m2!1sfr!2sfr!4v1795774567040!5m2!1sfr!2sfr"
                  allowFullScreen=""
                  loading="lazy"
                  title="Emplacement de Ground Elite Academy Gorbella - GEA sur Google maps"
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              </Card>
            </div>
          </div>

          {/* Contact Section */}
          <Card className="border-0 bg-linear-to-r from-red-700 to-[#b0181c] text-white shadow-xl lg:col-span-4">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="mb-4 text-2xl font-bold">
                  Prêt à commencer votre parcours ?
                </h3>
                <p className="mb-6 text-lg text-red-100">
                  Rejoignez notre communauté et découvrez l'excellence de la
                  lutte et du grappling à Nice.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                  <Button
                    size="xl"
                    className="bg-white font-semibold text-red-700 hover:bg-red-50 lg:text-base"
                  >
                    <a
                      className="flex items-center"
                      href="/fiche_d_inscription_gea.pdf"
                      download
                    >
                      <FileUp className="mr-2 h-5 w-5" />
                      Fiche d'inscription
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
