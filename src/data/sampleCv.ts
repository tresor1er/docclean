import type { CvData } from '../types/cv';
import { uid } from '../lib/utils';

/** CV d'exemple (personne fictive) pour le bouton « Charger un exemple ». */
export function createSampleCv(): CvData {
  return {
    personal: {
      fullName: 'Amina Diallo',
      title: 'Développeuse web full-stack · Recherche stage de fin d’études',
      email: 'amina.diallo@example.com',
      phone: '+225 07 00 00 00 00',
      city: 'Abidjan, Côte d’Ivoire',
      linkedin: 'linkedin.com/in/amina-diallo',
      github: 'github.com/amina-diallo',
    },
    summary:
      'Étudiante en dernière année de licence professionnelle en informatique, passionnée par le développement web. J’ai conçu plusieurs applications React et Node.js, dont un outil de gestion de stocks utilisé par une PME. À la recherche d’un stage de 6 mois pour contribuer à des produits utiles et progresser en équipe.',
    experiences: [
      {
        id: uid(),
        role: 'Stagiaire développeuse web',
        company: 'Studio Pixel',
        location: 'Abidjan',
        startDate: 'Juil. 2024',
        endDate: 'Sept. 2024',
        current: false,
        description:
          'Développement de 6 composants React réutilisables intégrés aux sites vitrines de 12 clients\nRéduction de 40 % du temps de chargement des pages (optimisation des images, lazy loading)\nParticipation aux revues de code et aux rituels agiles (daily, rétrospectives)',
      },
      {
        id: uid(),
        role: 'Développeuse freelance',
        company: 'Indépendante',
        location: 'À distance',
        startDate: 'Janv. 2024',
        endDate: '',
        current: true,
        description:
          'Création d’un site e-commerce pour une boutique locale (catalogue, panier, paiement Mobile Money)\nMise en place d’un tableau de bord de ventes avec Node.js et PostgreSQL\nSuivi client : cadrage du besoin, livraison et formation',
      },
    ],
    education: [
      {
        id: uid(),
        degree: 'Licence professionnelle Informatique (Génie logiciel)',
        school: 'Institut Supérieur de Technologie',
        location: 'Abidjan',
        startDate: '2022',
        endDate: '2025',
        description: 'Mention Bien\nProjet de fin d’études : plateforme de gestion de stocks',
      },
      {
        id: uid(),
        degree: 'Baccalauréat scientifique',
        school: 'Lycée Moderne',
        location: 'Abidjan',
        startDate: '2019',
        endDate: '2022',
        description: '',
      },
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Git', 'Figma', 'Méthode agile'],
    languages: [
      { id: uid(), name: 'Français', level: 'Langue maternelle' },
      { id: uid(), name: 'Anglais', level: 'Intermédiaire (B1-B2)' },
    ],
  };
}
