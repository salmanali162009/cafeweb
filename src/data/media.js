import heroPosterImg from '../assets/images/hero-poster.jpg';
import loungeCornerImg from '../assets/images/lounge-corner.jpg';
import espressoGlassImg from '../assets/images/espresso-glass.jpg';
import espressoPourImg from '../assets/images/espresso-pour.jpg';
import hearthFlamesImg from '../assets/images/hearth-flames.jpg';
import hearthSmokeImg from '../assets/images/hearth-smoke.jpg';
import steakPlateImg from '../assets/images/steak-plate.jpg';
import wagyuBurgerImg from '../assets/images/wagyu-burger.jpg';
import icedEspressoImg from '../assets/images/iced-espresso.jpg';
import chocolateTartImg from '../assets/images/chocolate-tart.jpg';
import roastedBeansImg from '../assets/images/roasted-beans.jpg';
import baristaBarImg from '../assets/images/barista-bar.jpg';

/**
 * Centralized Media Manifest for COALYARD Concept Demo
 * Uses local bespoke illustrative concept visuals + licensed royalty-free stock footage/stills.
 * No third-party identifiable restaurant signage is presented as COALYARD's actual venue.
 */
export const MEDIA_ASSETS = {
  heroVideo: {
    src: '/media/hero-ambient.mp4',
    type: 'video/mp4',
  },
  heroPoster: {
    src: heroPosterImg,
    alt: 'Illustrative architectural concept of an industrial dining counter with dark concrete, blackened steel columns, and warm copper pendant lights',
    disclosure: 'Illustrative concept visual & stock footage · VAYEN Digital Demo',
  },
  introPrimary: {
    src: loungeCornerImg,
    alt: 'Illustrative industrial café lounge corner with leather banquette, dark travertine table, and warm bronze lamp',
    caption: '01 / Concrete, leather & warm copper glow (Illustrative concept)',
  },
  introSecondary: {
    src: espressoGlassImg,
    alt: 'Rich single-origin espresso with dense golden crema served in smoked glass on weathered wood',
    caption: '02 / Small-batch espresso extraction',
  },
  signatureWide: {
    src: hearthFlamesImg,
    alt: 'Open charcoal-hearth grill glowing with warm embers beneath rising kitchen smoke',
    caption: '03 / Open-flame hearth searing — stock culinary study',
  },
  signatureAside: {
    src: espressoPourImg,
    alt: 'Dark-roast coffee pouring into a matte metallic vessel surrounded by roasted beans and dried citrus',
    caption: '04 / Botanical & dark-roast infusion craft',
  },
  featured: {
    steak: {
      src: steakPlateImg,
      alt: 'Charcoal-grilled beef cut served on a matte black ceramic plate beside coarse sea salt',
    },
    burger: {
      src: wagyuBurgerImg,
      alt: 'Double-smashed brioche burger with melted aged cheddar photographed against a charcoal backdrop',
    },
    coffee: {
      src: icedEspressoImg,
      alt: 'Chilled dark-roast espresso topped with velvety golden crema in heavy glassware',
    },
    dessert: {
      src: chocolateTartImg,
      alt: 'Warm dark chocolate brownie dessert topped with vanilla gelato and glossy dark cocoa glaze',
    },
  },
  atmosphereVideo: {
    src: '/media/atmosphere-hearth.mp4',
    type: 'video/mp4',
  },
  atmospherePoster: {
    src: hearthSmokeImg,
    alt: 'Atmospheric close-up of open-hearth grilling with rising smoke and mineral salt seasoning',
    caption: 'Atmospheric stock study · Open-flame hearth craft',
  },
  locationVisual: {
    src: loungeCornerImg,
    alt: 'Illustrative industrial-luxury evening seating area representing the COALYARD Al Barsha dining ambiance',
    caption: 'Al - 73 37 St, Al Barsha Third · Architectural Concept Visual',
  },
  gallery: [
    {
      id: 'gal-interior',
      src: heroPosterImg,
      title: 'Monolithic Espresso Counter',
      caption: 'Illustrative architectural concept — blackened steel, poured concrete, and hammered copper pendants.',
      alt: 'Dark concrete espresso bar illuminated by hammered copper pendant lamps',
    },
    {
      id: 'gal-hearth',
      src: hearthFlamesImg,
      title: 'Charcoal Hearth Ember',
      caption: 'Stock culinary photography — live open-fire grilling over cast-iron grates.',
      alt: 'Open-flame charcoal grill grates with glowing embers',
    },
    {
      id: 'gal-lounge',
      src: loungeCornerImg,
      title: 'Evening Leather Banquette',
      caption: 'Illustrative concept study — textured concrete wall paired with warm bronze table lighting.',
      alt: 'Industrial leather banquette seating lit by a warm bronze lamp',
    },
    {
      id: 'gal-pour',
      src: espressoPourImg,
      title: 'Spiced Citrus Extraction',
      caption: 'Stock beverage study — dark-roast pour framed by whole roasted Arabica beans.',
      alt: 'Coffee poured into a brushed dark vessel surrounded by roasted beans',
    },
    {
      id: 'gal-bar',
      src: baristaBarImg,
      title: 'Late-Night Brew Station',
      caption: 'Stock hospitality still — precision steam calibration under warm amber lights.',
      alt: 'Barista operating an espresso machine steam wand in moody evening lighting',
    },
    {
      id: 'gal-roast',
      src: roastedBeansImg,
      title: 'Dark-Roast Texture',
      caption: 'Stock macro study — freshly roasted whole coffee beans.',
      alt: 'Close-up macro photograph of dark roasted coffee beans',
    },
  ],
};
