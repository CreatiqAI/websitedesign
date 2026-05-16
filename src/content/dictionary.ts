export type Locale = 'en' | 'zh';

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
  };
  home: {
    heroTagline: string;
    heroCta: string;
    philosophyHeading: string;
    philosophyBody: string;
    philosophyPullQuote: string;
    modalitiesHeading: string;
    modalitiesIntro: string;
    modalitiesViewAll: string;
    testimonialsHeading: string;
    beginHeading: string;
    beginBody: string;
    beginCta: string;
  };
  about: {
    heroHeading: string;
    heroSubheading: string;
    originHeading: string;
    originBody: string;
    founderHeading: string;
    founderName: string;
    founderBio: string;
    founderCredentials: string;
    valuesHeading: string;
    values: { title: string; body: string }[];
    galleryHeading: string;
  };
  services: {
    heroHeading: string;
    heroSubheading: string;
    inquireCta: string;
    items: {
      slug: string;
      name: string;
      teaser: string;
      duration: string;
      description: string;
      benefits: string[];
    }[];
  };
  contact: {
    heroHeading: string;
    heroSubheading: string;
    form: {
      name: string;
      email: string;
      phone: string;
      modality: string;
      modalityPlaceholder: string;
      date: string;
      message: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
    };
    locationHeading: string;
    addressLabel: string;
    hoursLabel: string;
    socialsHeading: string;
  };
  testimonials: { quote: string; attribution: string }[];
  footer: {
    rights: string;
    credit: string;
  };
  music: {
    enablePrompt: string;
    toggleAriaPlay: string;
    toggleAriaPause: string;
    trayHeading: string;
    volume: string;
    close: string;
  };
}
