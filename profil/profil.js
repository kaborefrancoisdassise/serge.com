document.addEventListener('DOMContentLoaded', function() {
    // Données du profil
    const profileData = {
        nom: "KABORE François d'Assise",
        titre: "Ingénieur Réseaux et Systèmes Informatiques",
        entreprise: "Genious Group's",
        photo: "/image/moi.png",
        presentation: "Ingénieur en réseaux et systèmes informatiques, je conçois, développe et administre des infrastructures numériques robustes et performantes.Passionné par les technologies innovantes, je mets mon expertise au service de la création d’applications web et mobiles adaptées aux besoins des entreprises et des particuliers.",
        siteWeb: "https://geniousgroup@gmail.com",
        email: "francoisdassise4@gmail.com",
        reseauxSociaux: {
            whatsapp: "+22607401417",
            facebook: "https://www.facebook.com/profile.php?id=61560552830697",
            telegram: "https://t.me/François d'Assise KABORE",
            twitter: "https://twitter.com/François d'Assise KABORE",
            linkedin: "https://www.linkedin.com/in/francois-d-assise-kabore-37938a2b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
        },
        fichiers: [
            { nom: "CV - Votre Nom.pdf", url: "/files/cv.pdf", type: "CV" },
            { nom: "Portfolio 2024.pdf", url: "#", type: "Portfolio" },
            { nom: "Mon Entreprise.pdf", url: "#", type: "Présentation" }
        ],
        contact: {
            societe: "Genious Group's",
            adresse: "Adresse complète, Ouagadougou, Burkina Faso",
            telephone1: "+226 07 40 14 17",
            telephone2: "+226 01 41 67 81",
            horaires: "Lun-Ven: 8h00 - 17h00"
        }
    };

    // Fonction pour gérer le téléchargement des fichiers
    function handleDownload(filename, url) {
        // Crée un lien temporaire
        const link = document.createElement("a");
        link.href = url;
        link.download = filename; // indique le nom du fichier
        document.body.appendChild(link); // nécessaire pour Firefox
        link.click(); // simule le clic
        document.body.removeChild(link); // supprime le lien
    }

    // Fonction pour gérer les clics sur les réseaux sociaux
    function handleSocialClick(platform, url) {
        if (platform === 'whatsapp') {
            window.open(`https://wa.me/${url.replace(/\s+/g, '')}`, '_blank');
        } else {
            window.open(url, '_blank');
        }
    }

    // Ajout des écouteurs d'événements pour les boutons de réseaux sociaux
    document.querySelector('.whatsapp-btn').addEventListener('click', function() {
        handleSocialClick('whatsapp', profileData.reseauxSociaux.whatsapp);
    });

    document.querySelector('.facebook-btn').addEventListener('click', function() {
        handleSocialClick('facebook', profileData.reseauxSociaux.facebook);
    });

    document.querySelector('.telegram-btn').addEventListener('click', function() {
        handleSocialClick('telegram', profileData.reseauxSociaux.telegram);
    });

    document.querySelector('.twitter-btn').addEventListener('click', function() {
        handleSocialClick('twitter', profileData.reseauxSociaux.twitter);
    });

    document.querySelector('.linkedin-btn').addEventListener('click', function() {
        handleSocialClick('linkedin', profileData.reseauxSociaux.linkedin);
    });

    // Ajout des écouteurs d'événements pour les boutons de téléchargement
    document.querySelector('.cv-file').addEventListener('click', function() {
        handleDownload(profileData.fichiers[0].nom, profileData.fichiers[0].url);
    });

    document.querySelector('.portfolio-file').addEventListener('click', function() {
        handleDownload(profileData.fichiers[1].nom, profileData.fichiers[1].url);
    });

    document.querySelector('.presentation-file').addEventListener('click', function() {
        handleDownload(profileData.fichiers[2].nom, profileData.fichiers[2].url);
    });
});