import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    cover: Schema.Attribute.Media<'files' | 'images'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsServiceSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_sections';
  info: {
    displayName: 'Service Section';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.service-section-cards', true>;
    description: Schema.Attribute.String;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsServiceSectionCards extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_section_cards';
  info: {
    displayName: 'Service Section - Cards';
  };
  attributes: {
    description: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTeamSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_team_sections';
  info: {
    displayName: 'Team Section';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.team-section-cards', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTeamSectionCards extends Struct.ComponentSchema {
  collectionName: 'components_sections_team_section_cards';
  info: {
    displayName: 'Team Section - Cards';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Media<'images' | 'files'>;
    profession: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.hero-section': SectionsHeroSection;
      'sections.service-section': SectionsServiceSection;
      'sections.service-section-cards': SectionsServiceSectionCards;
      'sections.team-section': SectionsTeamSection;
      'sections.team-section-cards': SectionsTeamSectionCards;
    }
  }
}
