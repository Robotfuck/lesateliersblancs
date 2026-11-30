// Current owner-confirmed B1 facts. Update this module when property terms change.
export const property = {
  id: "B1",
  status: "available",
  address: "19 rue de la Gare",
  postalCode: "94230",
  city: "Cachan",
  country: "France",
  floor: "3e et dernier étage",
  type: "Bureaux",
  area: {
    squareMetres: 281.3,
    publicLabel: "281 m²",
    label: "Surface du plateau",
  },
  building: "Bâtiment 1",
  station: "Arcueil–Cachan",
  transit: "RER B",
  technicalDetails: [
    { label: "Niveau", value: "3e et dernier étage (R+3), bâtiment 1" },
    { label: "Accès", value: "Ascenseur et escalier" },
    { label: "Division", value: "Division possible en deux surfaces à peu près égales, environ 140 m² chacune." },
    { label: "Installations", value: "Climatisation réversible ; normes thermiques récentes annoncées par le propriétaire." },
    { label: "Sanitaires", value: "Privatifs, accessibles PMR" },
    { label: "ERP", value: "Conforme ERP de 5e catégorie" },
  ],
  financialTerms: [
    { label: "Type de bail", value: "Bail commercial 3/6/9 ans" },
    { label: "Loyer", value: "180 € HT HC / m² / an" },
    { label: "Régime fiscal", value: "TVA" },
    { label: "Indexation", value: "Annuelle selon l’indice ILAT" },
    { label: "Paiement", value: "Trimestriel d’avance" },
    { label: "Dépôt de garantie", value: "3 mois de loyer HT HC" },
    { label: "Taxe annuelle sur les bureaux", value: "5,95 € HT / m² / an, selon l’utilisation" },
    { label: "Stationnement", value: "1 080 € HT / place / an ; nombre de places à préciser" },
    { label: "Charges locatives", value: "41 € HT / m² / an" },
    { label: "Taxe foncière", value: "Montant à confirmer" },
  ],
  location: {
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=19%20Rue%20de%20la%20Gare%2C%2094230%20Cachan",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2628.0624930988583!2d2.3272823000000002!3d48.799785899999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e67119c0f318e5%3A0xd2391e67ecc3e96f!2s19%20Rue%20de%20la%20Gare%2C%2094230%20Cachan!5e0!3m2!1sfr!2sfr!4v1796051662726!5m2!1sfr!2sfr",
  },
  contact: {
    email: "constance.diderot@me.com",
    secondaryEmail: "disderot@me.com",
    phone: null,
    privacyNoticeApproved: false,
  },
  hero: {
  "src": "/images/b1/B1-Sunny-Interior-5.jpg",
  "alt": "Vue verticale du plateau B1, avec fenêtres à droite et plafond à structure apparente.",
  "width": 1512,
  "height": 2016
},
  photos: [
  {
    "src": "/images/b1/B1-Sunny-Interior-1.jpg",
    "alt": "Vue intérieure du plateau B1 face aux baies vitrées, avec structure et réseaux apparents.",
    "caption": "Les grandes baies vitrées",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Interior-2.jpg",
    "alt": "Vue du plateau B1 avec fenêtres à droite et portes vertes à gauche.",
    "caption": "Le plateau, côté fenêtres",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Interior-3.jpg",
    "alt": "Vue du plateau B1 avec fenêtres à gauche et portes vertes à droite.",
    "caption": "Un espace lumineux et ouvert",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Interior-4.jpg",
    "alt": "Vue intérieure du plateau B1 le long des baies vitrées.",
    "caption": "La lumière naturelle",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Interior-5.jpg",
    "alt": "Vue verticale du plateau B1, avec fenêtres à droite et plafond à structure apparente.",
    "caption": "Le plateau B1",
    "width": 1512,
    "height": 2016
  },
  {
    "src": "/images/b1/B1-Sunny-Exterior-1.jpg",
    "alt": "Vue sur les bâtiments, les toitures et les cheminements du quartier depuis le site.",
    "caption": "Le quartier depuis le site",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Exterior-2.jpg",
    "alt": "Façade du bâtiment avec coursives et escaliers extérieurs donnant sur la cour.",
    "caption": "La façade et les accès",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Exterior-3.jpg",
    "alt": "Vue sur les jardins et les bâtiments voisins, avec des arbres d’automne.",
    "caption": "Les jardins et les vues extérieures",
    "width": 1936,
    "height": 1296
  },
  {
    "src": "/images/b1/B1-Sunny-Exterior-4.jpg",
    "alt": "Vue de face du bâtiment et de son escalier extérieur depuis la cour.",
    "caption": "Le bâtiment depuis la cour",
    "width": 1512,
    "height": 2016
  }
],
};

export const statusLabel = {
  available: "B1 disponible",
  reserved: "B1 sous option",
  rented: "B1 loué",
}[property.status] ?? "B1 — disponibilité à confirmer";
